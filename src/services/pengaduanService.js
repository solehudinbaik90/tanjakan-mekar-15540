import { pesanGalat, supabase, unwrap } from '@/lib/supabase';
import { aman, rentang } from './_paging';
import { unggahFoto } from './storageService';

// ---- publik ----
export async function kirimPengaduan(f, fotoFile) {
  const foto = await unggahFoto('pengaduan', fotoFile);
  return unwrap(await supabase.rpc('kirim_pengaduan', {
    p_nama: f.nama || null, p_no_hp: f.noHp || null, p_email: f.email || null, p_anonim: Boolean(f.anonim),
    p_kategori: f.kategori, p_judul: f.judul, p_isi: f.isi, p_lokasi: f.lokasi || null, p_foto_path: foto,
  })); // -> kode tiket (string)
}

export async function cekPengaduan(kode) {
  return unwrap(await supabase.rpc('cek_pengaduan', { p_kode: kode }));
}

// ---- staf ----
export async function listPengaduan({ status = '', q = '', page = 1, pageSize = 10 } = {}) {
  let query = supabase
    .from('pengaduan')
    .select('id, kode_tiket, nama, no_hp, email, anonim, kategori, judul, isi, lokasi, foto_path, status, tanggapan, ditanggapi_at, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(...rentang(page, pageSize));
  if (status) query = query.eq('status', status);
  const s = aman(q);
  if (s) query = query.or(`judul.ilike.%${s}%,kode_tiket.ilike.%${s}%,nama.ilike.%${s}%`);
  const { data, error, count } = await query;
  if (error) throw new Error(pesanGalat(error));
  return { rows: data, total: count ?? 0 };
}

export async function tanggapiPengaduan(id, { status, tanggapan }, userId) {
  return unwrap(await supabase.from('pengaduan').update({
    status, tanggapan: tanggapan?.trim() || null, ditangani_oleh: userId, ditanggapi_at: new Date().toISOString(),
  }).eq('id', id).select().single());
}
