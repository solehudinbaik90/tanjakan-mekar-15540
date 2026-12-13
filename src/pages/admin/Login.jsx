import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import bootstrapCss from 'bootstrap/dist/css/bootstrap.min.css?inline';
import adminCss from '@/styles/admin.css?inline';
import { Alert, Button, Input, SupabaseBanner } from '@/components/common';
import { useAuth } from '@/context';
import { useDocumentMeta, useStyles } from '@/hooks';
import { site } from '@/data/site';
import { isSupabaseConfigured } from '@/lib/supabase';
import { ORDER } from '@/utils/styleManager';

/** Login petugas (Supabase Auth, email + kata sandi). */
export default function Login() {
  useStyles('bootstrap', bootstrapCss, ORDER.bootstrap);
  useStyles('admin', adminCss, ORDER.page);
  useDocumentMeta('Login Petugas');
  const { signIn, session, profile, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const tujuan = location.state?.from || '/admin';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');

  if (!loading && session && profile) return <Navigate to={tujuan} replace />;

  const kirim = async (e) => {
    e.preventDefault(); setGalat(''); setBusy(true);
    try { await signIn(email.trim(), password); navigate(tujuan, { replace: true }); }
    catch (err) { setGalat(err.message); }
    finally { setBusy(false); }
  };

  return (
    <div className="adm-login">
      <div className="card shadow-lg">
        <form className="card-body p-4 p-sm-5" onSubmit={kirim}>
          <div className="text-center mb-4">
            <img src={site.logo} alt="" width="64" height="64" className="mb-2" />
            <h1 className="h5 fw-bold mb-0">Panel Petugas</h1>
            <small className="text-muted">{site.nama}</small>
          </div>
          {!isSupabaseConfigured && <SupabaseBanner />}
          {galat && <Alert type="danger">{galat}</Alert>}
          <Input label="Email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Kata sandi" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" loading={busy} disabled={!isSupabaseConfigured} icon="fa-right-to-bracket" className="w-100">Masuk</Button>
          {session && !profile && !loading && <Alert type="warning" className="mt-3 mb-0">Akun belum terdaftar sebagai petugas.</Alert>}
        </form>
      </div>
    </div>
  );
}
