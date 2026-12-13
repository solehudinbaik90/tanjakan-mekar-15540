import { pesanGalat, supabase } from '@/lib/supabase';

const BATAS = { pengaduan: 3 * 1024 * 1024, lapak: 2 * 1024 * 1024 };
const TIPE = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

/** Unggah foto ke folder 'masuk/' bucket tertentu; mengembalikan path (dikirim ke RPC). */
export async function unggahFoto(bucket, file) {
  if (!file) return null;
  const ext = TIPE[file.type];
  if (!ext) throw new Error('Format foto harus JPG, PNG, atau WebP.');
  if (file.size > BATAS[bucket]) throw new Error(`Ukuran foto maksimal ${BATAS[bucket] / 1024 / 1024} MB.`);
  const path = `masuk/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
  if (error) throw new Error(pesanGalat(error));
  return path;
}

export const urlPublik = (bucket, path) => (path ? supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl : null);

/** Bucket privat (pengaduan): tautan sementara untuk staf. */
export async function urlSementara(bucket, path, detik = 300) {
  if (!path) return null;
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, detik);
  return error ? null : data.signedUrl;
}
