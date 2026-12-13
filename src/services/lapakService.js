import { pesanGalat, supabase, unwrap } from '@/lib/supabase';
import { aman, rentang } from './_paging';
import { unggahFoto } from './storageService';

// Kolom yang boleh dibaca publik (sama dengan GRANT SELECT di 0003_rls.sql). JANGAN pakai select('*') sebagai anon.
const KOLOM_PUBLIK = 'id, slug, nama_usaha, nama_pemilik, no_wa, kategori, deskripsi, harga_mulai, alamat, dusun, link_sosial, foto_path, created_at';

// ---- publik ----
export async function listLapakPublik({ kategori = '', q = '' } = {}) {
  let query = supabase.from('lapak').select(KOLOM_PUBLIK).eq('status', 'disetujui').order('created_at', { ascending: false }).limit(60);
  if (kategori) query = query.eq('kategori', kategori);
  const s = aman(q);
  if (s) query = query.or(`nama_usaha.ilike.%${s}%,deskripsi.ilike.%${s}%`);
  return unwrap(await query);
}

export async function daftarLapak(f, fotoFile) {
  const foto = await unggahFoto('lapak', fotoFile);
  return unwrap(await supabase.rpc('daftar_lapak', {
    p_nama_usaha: f.namaUsaha, p_nama_pemilik: f.namaPemilik, p_no_wa: f.noWa, p_email: f.email || null,
    p_kategori: f.kategori, p_deskripsi: f.deskripsi, p_harga_mulai: f.hargaMulai ? Number(f.hargaMulai) : null,
    p_alamat: f.alamat || null, p_dusun: f.dusun || null, p_link_sosial: f.linkSosial || null, p_foto_path: foto,
  }));
}

// ---- staf ----
export async function listLapak({ status = '', q = '', page = 1, pageSize = 10 } = {}) {
  let query = supabase
    .from('lapak')
    .select('id, slug, nama_usaha, nama_pemilik, no_wa, email, kategori, deskripsi, harga_mulai, alamat, dusun, link_sosial, foto_path, status, catatan, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(...rentang(page, pageSize));
  if (status) query = query.eq('status', status);
  const s = aman(q);
  if (s) query = query.or(`nama_usaha.ilike.%${s}%,nama_pemilik.ilike.%${s}%`);
  const { data, error, count } = await query;
  if (error) throw new Error(pesanGalat(error));
  return { rows: data, total: count ?? 0 };
}

export async function putuskanLapak(id, { status, catatan }, userId) {
  return unwrap(await supabase.from('lapak').update({
    status, catatan: catatan?.trim() || null, diproses_oleh: userId, diproses_at: new Date().toISOString(),
  }).eq('id', id).select().single());
}
