import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, pesanGalat, supabase } from '@/lib/supabase';

const AuthContext = createContext(null);

/** Sesi login staf (Supabase Auth) + profil peran dari tabel `profiles`. */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  const muatProfil = useCallback(async (userId) => {
    if (!userId) { setProfile(null); return; }
    const { data, error } = await supabase.from('profiles').select('id, nama, peran, aktif').eq('id', userId).maybeSingle();
    setProfile(!error && data?.aktif ? data : null);
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) return undefined;
    let batal = false;
    supabase.auth.getSession().then(async ({ data }) => {
      if (batal) return;
      setSession(data.session);
      await muatProfil(data.session?.user?.id);
      if (!batal) setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      // jangan memanggil Supabase langsung di dalam callback ini (bisa deadlock) -> tunda
      setTimeout(() => muatProfil(s?.user?.id), 0);
    });
    return () => { batal = true; sub.subscription.unsubscribe(); };
  }, [muatProfil]);

  const signIn = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(pesanGalat(error));
    await muatProfil(data.user.id);
    return data;
  }, [muatProfil]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setProfile(null);
  }, []);

  const value = useMemo(
    () => ({ session, user: session?.user ?? null, profile, loading, isAdmin: profile?.peran === 'admin', signIn, signOut }),
    [session, profile, loading, signIn, signOut]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  return ctx;
}
