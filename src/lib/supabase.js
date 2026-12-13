import { createClient } from '@supabase/supabase-js';

// Isi di file .env (lihat .env.example). Pakai ANON/publishable key — JANGAN pernah memakai service_role key di frontend.
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

// Bila belum dikonfigurasi, klien tetap dibuat (placeholder) agar aplikasi tidak error saat dimuat;
// halaman yang membutuhkan data menampilkan banner konfigurasi.
export const supabase = createClient(url || 'http://localhost:54321', anonKey || 'anon-key-belum-diatur', {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
});

/** Ubah galat Supabase/jaringan menjadi pesan Bahasa Indonesia yang aman ditampilkan. */
export function pesanGalat(error) {
  if (!isSupabaseConfigured) return 'Supabase belum dikonfigurasi. Isi VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY di file .env.';
  const msg = String(error?.message || error || '');
  if (/failed to fetch|networkerror|load failed/i.test(msg)) return 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
  if (error?.code === '42501' || /permission denied|row-level security/i.test(msg)) return 'Akses ditolak.';
  if (error?.code === 'PGRST202') return 'Fungsi database belum terpasang. Jalankan migrasi SQL di folder supabase/migrations.';
  if (/invalid login credentials/i.test(msg)) return 'Email atau kata sandi salah.';
  if (/email not confirmed/i.test(msg)) return 'Email belum dikonfirmasi.';
  return msg || 'Terjadi kesalahan.';
}

/** Lempar Error berpesan ramah bila respons Supabase berisi error; kembalikan data bila sukses. */
export function unwrap({ data, error }) {
  if (error) throw new Error(pesanGalat(error));
  return data;
}
