// Klien HTTP tipis. Isi VITE_API_URL di .env bila backend tersedia.
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const hasApi = () => Boolean(BASE);

export async function request(path, { method = 'GET', body, headers } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.status === 204 ? null : res.json();
}
