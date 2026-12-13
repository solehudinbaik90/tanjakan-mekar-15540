import { pesanGalat, supabase, unwrap } from '@/lib/supabase';
import { rentang } from './_paging';

// ---- publik ----
export async function kirimSurvey(f) {
  return unwrap(await supabase.rpc('kirim_survey', {
    p_layanan: f.layanan, p_nama: f.nama || null, p_jenis_kelamin: f.jenisKelamin, p_usia: f.usia,
    p_pendidikan: f.pendidikan, p_pekerjaan: f.pekerjaan, p_jawaban: f.jawaban, p_kritik_saran: f.kritikSaran || null,
  }));
}

// ---- staf ----
export async function ringkasanSurvey() {
  return unwrap(await supabase.from('v_skm_ringkasan').select('*'));
}

export async function listSurvey({ page = 1, pageSize = 10 } = {}) {
  const { data, error, count } = await supabase
    .from('survey_skm')
    .select('id, layanan, nama, jenis_kelamin, usia, pendidikan, pekerjaan, u1, u2, u3, u4, u5, u6, u7, u8, u9, kritik_saran, created_at', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(...rentang(page, pageSize));
  if (error) throw new Error(pesanGalat(error));
  return { rows: data, total: count ?? 0 };
}
