import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured } from '@/lib/supabase';
import { wargaService } from '@/services';

const KUNCI = 'bp_warga_token';
const WargaContext = createContext(null);

const baca = () => { try { return localStorage.getItem(KUNCI) || null; } catch { return null; } };
const tulis = (t) => { try { if (t) localStorage.setItem(KUNCI, t); else localStorage.removeItem(KUNCI); } catch { /* abaikan */ } };

/** Sesi warga Layanan Mandiri (token dari login_warga). Token berlaku 8 jam di server. */
export function WargaProvider({ children }) {
  const [token, setToken] = useState(baca);
  const [profil, setProfil] = useState(null);
  const [loading, setLoading] = useState(Boolean(baca()) && isSupabaseConfigured);

  const bersihkan = useCallback(() => { tulis(null); setToken(null); setProfil(null); }, []);

  const muatProfil = useCallback(async (t) => {
    try { setProfil(await wargaService.profilWarga(t)); }
    catch (e) { if (wargaService.sesiBerakhir(e)) bersihkan(); }
    finally { setLoading(false); }
  }, [bersihkan]);

  useEffect(() => {
    if (!token || !isSupabaseConfigured) { setLoading(false); return; }
    muatProfil(token);
  }, [token, muatProfil]);

  const login = useCallback(async (nik, pin) => {
    const r = await wargaService.loginWarga(nik, pin);
    tulis(r.token); setProfil(null); setLoading(true); setToken(r.token);
    return r;
  }, []);

  const logout = useCallback(async () => {
    const t = token;
    bersihkan();
    if (t) wargaService.logoutWarga(t).catch(() => {});
  }, [token, bersihkan]);

  /** Jalankan fn(token); bila sesi berakhir, otomatis keluar. */
  const denganSesi = useCallback(async (fn) => {
    try { return await fn(token); }
    catch (e) { if (wargaService.sesiBerakhir(e)) bersihkan(); throw e; }
  }, [token, bersihkan]);

  const value = useMemo(
    () => ({ token, profil, loading, masuk: Boolean(token), login, logout, denganSesi, muatUlang: () => muatProfil(token) }),
    [token, profil, loading, login, logout, denganSesi, muatProfil]
  );
  return <WargaContext.Provider value={value}>{children}</WargaContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWarga() {
  const ctx = useContext(WargaContext);
  if (!ctx) throw new Error('useWarga harus dipakai di dalam <WargaProvider>');
  return ctx;
}
