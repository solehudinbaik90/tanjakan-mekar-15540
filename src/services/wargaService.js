import { supabase, unwrap } from '@/lib/supabase';

// Layanan Mandiri warga. Semua panggilan membawa token sesi (hasil login_warga); validasi dilakukan di database.

export async function loginWarga(nik, pin) {
  const r = unwrap(await supabase.rpc('login_warga', { p_nik: nik, p_pin: pin }));
  if (!r?.ok) throw new Error(r?.pesan || 'Gagal masuk.');
  return r; // { token, nama, harus_ganti_pin, berlaku_sampai }
}

export const logoutWarga = async (token) => unwrap(await supabase.rpc('logout_warga', { p_token: token }));
export const profilWarga = async (token) => unwrap(await supabase.rpc('profil_warga', { p_token: token }));

export async function gantiPin(token, pinLama, pinBaru) {
  return unwrap(await supabase.rpc('ganti_pin_warga', { p_token: token, p_pin_lama: pinLama, p_pin_baru: pinBaru }));
}

export const daftarJenisSurat = async () => unwrap(await supabase.rpc('daftar_jenis_surat'));

export async function ajukanSurat(token, { jenisSuratId, keperluan, noHp }) {
  return unwrap(await supabase.rpc('ajukan_surat_warga', {
    p_token: token, p_jenis_surat_id: Number(jenisSuratId), p_keperluan: keperluan, p_no_hp: noHp || null,
  }));
}

export const daftarSuratSaya = async (token) => unwrap(await supabase.rpc('daftar_surat_saya', { p_token: token }));
export const batalkanPengajuan = async (token, id) => unwrap(await supabase.rpc('batalkan_pengajuan_warga', { p_token: token, p_id: id }));

/** Sesi tidak valid/kedaluwarsa? (RPC melempar errcode 28000 dengan pesan ini) */
export const sesiBerakhir = (e) => /sesi berakhir/i.test(e?.message || '');
