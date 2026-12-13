import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import LoginTampilan from '@/pages/Login/Login';
import { useAuth, useWarga } from '@/context';
import { registerFormHandler } from '@/services/formService';

/**
 * Login portal (tampilan asli dipertahankan). Satu form untuk dua jenis pengguna:
 *  - Warga  : NIK 16 digit + PIN 6 digit  -> Layanan Mandiri (/layanan-mandiri)
 *  - Petugas: alamat email + kata sandi   -> Panel Petugas (/admin)
 */
export default function LoginPortal() {
  const { login } = useWarga();
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const dari = location.state?.from;

  useEffect(() => registerFormHandler('login', async ({ username = '', password = '' }) => {
    const u = username.trim();
    try {
      if (/^\d{16}$/.test(u)) {
        await login(u, password.trim());
        navigate(dari && dari.startsWith('/layanan-mandiri') ? dari : '/layanan-mandiri', { replace: true });
        return { ok: true, message: 'Berhasil masuk.' };
      }
      if (u.includes('@')) {
        await signIn(u, password);
        navigate(dari && dari.startsWith('/admin') ? dari : '/admin', { replace: true });
        return { ok: true, message: 'Berhasil masuk.' };
      }
      return { ok: false, message: 'Warga masuk dengan NIK 16 digit + PIN 6 digit. Petugas masuk dengan alamat email.' };
    } catch (e) {
      return { ok: false, message: e.message };
    }
  }), [login, signIn, navigate, dari]);

  return <LoginTampilan />;
}
