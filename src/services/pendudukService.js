import { pesanGalat, supabase, unwrap } from '@/lib/supabase';
import { parseCsv } from '@/utils/csv';
import { aman, rentang } from './_paging';

const KOLOM = 'id, nik, no_kk, nama, tgl_lahir, jenis_kelamin, alamat, dusun, rt, rw, created_at, akun_warga(id, aktif, pin_harus_ganti, terkunci_sampai, terakhir_login)';

/** Relasi satu-ke-satu bisa kembali sebagai objek atau array tergantung versi PostgREST. */
export const akunDari = (row) => [].concat(row?.akun_warga || [])[0] || null;

export async function listPenduduk({ q = '', page = 1, pageSize = 10 } = {}) {
  let query = supabase.from('penduduk').select(KOLOM, { count: 'exact' }).order('nama').range(...rentang(page, pageSize));
  const s = aman(q);
  if (s) query = query.or(`nama.ilike.%${s}%,nik.ilike.%${s}%,no_kk.ilike.%${s}%,dusun.ilike.%${s}%`);
  const { data, error, count } = await query;
  if (error) throw new Error(pesanGalat(error));
  return { rows: data, total: count ?? 0 };
}

const bersihkan = (f) => ({
  nik: f.nik.trim(), no_kk: f.no_kk?.trim() || null, nama: f.nama.trim(), tgl_lahir: f.tgl_lahir,
  jenis_kelamin: f.jenis_kelamin || null, alamat: f.alamat?.trim() || null, dusun: f.dusun?.trim() || null,
  rt: f.rt?.trim() || null, rw: f.rw?.trim() || null,
});

export async function simpanPenduduk(f, id) {
  const payload = bersihkan(f);
  if (id) return unwrap(await supabase.from('penduduk').update(payload).eq('id', id).select().single());
  return unwrap(await supabase.from('penduduk').insert(payload).select().single());
}

export const hapusPenduduk = async (id) => unwrap(await supabase.from('penduduk').delete().eq('id', id));

/** Buat akun / reset PIN. Mengembalikan PIN (tampilkan sekali ke petugas). */
export const terbitkanPin = async (pendudukId) => unwrap(await supabase.rpc('terbitkan_pin_warga', { p_penduduk_id: pendudukId }));
export const aturAkun = async (akunId, aktif) => unwrap(await supabase.rpc('atur_akun_warga', { p_akun_id: akunId, p_aktif: aktif }));

// ---------- Impor CSV ----------
const ALIAS = { nik: 'nik', no_kk: 'no_kk', nokk: 'no_kk', kk: 'no_kk', nama: 'nama', tgl_lahir: 'tgl_lahir', tanggal_lahir: 'tgl_lahir',
  jenis_kelamin: 'jenis_kelamin', jk: 'jenis_kelamin', alamat: 'alamat', dusun: 'dusun', rt: 'rt', rw: 'rw' };

function tanggalValid(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d && y >= 1900 && dt <= new Date();
}

function tanggal(s) {
  const v = String(s || '').trim();
  let y; let m; let d;
  let r = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (r) [, y, m, d] = r;
  else if ((r = v.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/))) [, d, m, y] = r;
  else return null;
  return tanggalValid(+y, +m, +d) ? `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null;
}

/** Ubah teks CSV -> { rows: [valid...], galat: ['Baris 3: ...'] }. Kolom wajib: nik, nama, tgl_lahir. */
export function bacaCsvPenduduk(teks) {
  const tabel = parseCsv(teks);
  if (tabel.length < 2) return { rows: [], galat: ['File kosong atau tanpa baris data.'] };
  const kepala = tabel[0].map((h) => ALIAS[h.trim().toLowerCase().replace(/[\s.-]+/g, '_')] || null);
  for (const w of ['nik', 'nama', 'tgl_lahir']) if (!kepala.includes(w)) return { rows: [], galat: [`Kolom wajib "${w}" tidak ada di baris judul.`] };

  const rows = [];
  const galat = [];
  const terlihat = new Set();
  tabel.slice(1).forEach((r, i) => {
    const o = {};
    kepala.forEach((k, j) => { if (k) o[k] = (r[j] ?? '').trim(); });
    const no = i + 2;
    const nik = (o.nik || '').replace(/\D/g, '');
    if (!/^\d{16}$/.test(nik)) return galat.push(`Baris ${no}: NIK harus 16 digit (${o.nik || 'kosong'}).`);
    if (terlihat.has(nik)) return galat.push(`Baris ${no}: NIK ganda di file.`);
    const tgl = tanggal(o.tgl_lahir);
    if (!tgl) return galat.push(`Baris ${no}: tanggal lahir tidak valid (pakai YYYY-MM-DD atau DD/MM/YYYY).`);
    if (!o.nama) return galat.push(`Baris ${no}: nama kosong.`);
    const kk = (o.no_kk || '').replace(/\D/g, '');
    if (kk && kk.length !== 16) return galat.push(`Baris ${no}: No. KK harus 16 digit.`);
    const jk = /^(l|laki)/i.test(o.jenis_kelamin || '') ? 'L' : /^(p|perempuan)/i.test(o.jenis_kelamin || '') ? 'P' : null;
    terlihat.add(nik);
    rows.push({ nik, no_kk: kk || null, nama: o.nama, tgl_lahir: tgl, jenis_kelamin: jk, alamat: o.alamat || null, dusun: o.dusun || null, rt: o.rt || null, rw: o.rw || null });
  });
  return { rows, galat };
}

/** Upsert per 200 baris berdasarkan NIK (data lama diperbarui). */
export async function imporPenduduk(rows, onProgress) {
  for (let i = 0; i < rows.length; i += 200) {
    const { error } = await supabase.from('penduduk').upsert(rows.slice(i, i + 200), { onConflict: 'nik' });
    if (error) throw new Error(`Gagal pada baris ${i + 1}–${Math.min(i + 200, rows.length)}: ${pesanGalat(error)}`);
    onProgress?.(Math.min(i + 200, rows.length), rows.length);
  }
}
