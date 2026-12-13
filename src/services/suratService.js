import { pesanGalat, supabase, unwrap } from '@/lib/supabase';
import { aman, rentang } from './_paging';

// ---- publik ----
export async function cekSurat(kode) {
  return unwrap(await supabase.rpc('cek_surat', { p_kode: kode }));
}

// ---- staf ----
export async function listJenisSurat() {
  return unwrap(await supabase.from('jenis_surat').select('id, kode, nama, aktif').eq('aktif', true).order('nama'));
}

export async function listSurat({ status = '', q = '', page = 1, pageSize = 10 } = {}) {
  let query = supabase
    .from('surat')
    .select('id, nomor_surat, kode_verifikasi, nama_pemohon, nik, keperluan, status, sumber, no_hp, tanggal_terbit, berlaku_sampai, ditandatangani_oleh, catatan, created_at, jenis_surat(kode, nama)', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(...rentang(page, pageSize));
  if (status) query = query.eq('status', status);
  const s = aman(q);
  if (s) query = query.or(`nama_pemohon.ilike.%${s}%,nomor_surat.ilike.%${s}%,nik.ilike.%${s}%,kode_verifikasi.ilike.%${s}%`);
  const { data, error, count } = await query;
  if (error) throw new Error(pesanGalat(error));
  return { rows: data, total: count ?? 0 };
}

export async function buatSurat({ jenisSuratId, namaPemohon, nik, keperluan, ditandatanganiOleh }, userId) {
  return unwrap(await supabase.from('surat').insert({
    jenis_surat_id: Number(jenisSuratId), nama_pemohon: namaPemohon.trim(), nik: nik?.trim() || null,
    keperluan: keperluan?.trim() || null, ditandatangani_oleh: ditandatanganiOleh?.trim() || null, dibuat_oleh: userId,
  }).select().single());
}

export async function terbitkanSurat(id, { penandatangan, berlakuSampai } = {}) {
  return unwrap(await supabase.rpc('terbitkan_surat', { p_id: id, p_penandatangan: penandatangan || null, p_berlaku_sampai: berlakuSampai || null }));
}

export async function ubahStatusSurat(id, status, catatan, userId) {
  return unwrap(await supabase.from('surat').update({ status, catatan: catatan || null, diproses_oleh: userId }).eq('id', id).select().single());
}
