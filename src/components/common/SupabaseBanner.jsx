import { isSupabaseConfigured } from '@/lib/supabase';
import Alert from './Alert';

/** Peringatan bila .env Supabase belum diisi. */
export default function SupabaseBanner() {
  if (isSupabaseConfigured) return null;
  return (
    <Alert type="warning">
      <strong>Backend belum terhubung.</strong> Isi <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> pada file <code>.env</code>, lalu jalankan ulang aplikasi.
    </Alert>
  );
}
