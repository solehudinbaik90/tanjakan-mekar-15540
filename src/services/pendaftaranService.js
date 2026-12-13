import { pesanGalat, supabase, unwrap } from '@/lib/supabase';
import { aman, rentang } from './_paging';

// ---- publik ----
export async function daftarLayananMandiri({ nik, tglLahir, noHp, email }) {
  return unwrap(await supabase.rpc('daftar_layanan_mandiri', {
    p_nik: nik, p_tgl_lahir: tglLahir, p_no_hp: noHp, p_email: email || null,
  })); // -> kode pendaftaran
}

// ---- staf ----
export async function listPendaftaran({ status = '', q = '', page = 1, pageSize = 10 } = {}) {
  let query = supabase
    .from('pendaftaran_mandiri')
    .select('id, kode_pendaftaran, nik, tgl_lahir, nama, no_hp, email, cocok_data, penduduk_id, status, catatan, diproses_at, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(...rentang(page, pageSize));
  if (status) query = query.eq('status', status);
  const s = aman(q);
  if (s) query = query.or(`nik.ilike.%${s}%,nama.ilike.%${s}%,kode_pendaftaran.ilike.%${s}%,no_hp.ilike.%${s}%`);
  const { data, error, count } = await query;
  if (error) throw new Error(pesanGalat(error));
  return { rows: data, total: count ?? 0 };
}

export async function putuskanPendaftaran(id, { status, catatan }, userId) {
  return unwrap(await supabase.from('pendaftaran_mandiri').update({
    status, catatan: catatan?.trim() || null, diproses_oleh: userId, diproses_at: new Date().toISOString(),
  }).eq('id', id).select().single());
}

/** Setujui: membuat akun warga & mengembalikan PIN awal (tampilkan sekali ke petugas). */
export async function setujuiPendaftaran(id, catatan) {
  return unwrap(await supabase.rpc('setujui_pendaftaran', { p_id: id, p_catatan: catatan || null }));
}
