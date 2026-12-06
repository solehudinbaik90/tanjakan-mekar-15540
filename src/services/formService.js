import { hasApi, request } from './api';

const LABEL = {
  kmtForm: 'komentar',
  formLogin: 'login',
  formSkm: 'survey-skm',
  formVerif: 'verifikasi-pendaftaran',
};

/** Jenis formulir dari id/action-nya (dipakai sebagai endpoint & kunci penyimpanan demo). */
export function formKind(form) {
  return LABEL[form.id] || form.id || (form.getAttribute('action') || 'form').replace(/\W+/g, '-');
}

/**
 * Kirim formulir. Dengan VITE_API_URL => POST ke `${API}/${kind}`.
 * Tanpa API (mode demo) => disimpan di localStorage dan login/verifikasi ditolak dengan pesan jelas.
 */
export async function submitForm(kind, payload) {
  if (hasApi()) {
    const res = await request(`/${kind}`, { method: 'POST', body: payload });
    return { ok: true, message: res?.message || 'Berhasil dikirim.' };
  }
  if (kind === 'login' || kind === 'verifikasi-pendaftaran') {
    return { ok: false, message: 'Mode demo: login & pendaftaran memerlukan backend. Atur VITE_API_URL pada file .env.' };
  }
  const key = `bp_demo_${kind}`;
  let list = [];
  try { list = JSON.parse(localStorage.getItem(key) || '[]'); } catch { list = []; }
  list.push({ ...payload, _waktu: new Date().toISOString() });
  try { localStorage.setItem(key, JSON.stringify(list)); } catch { /* penyimpanan penuh/dimatikan */ }
  return { ok: true, message: 'Mode demo: data tersimpan di perangkat ini (belum terhubung ke server).' };
}
