// Memuat skrip klasik (non-module) satu kali saja, mis. widget aksesibilitas & kit peta.
const scripts = new Map();

export function loadScript(src, attrs = {}) {
  if (scripts.has(src)) return scripts.get(src);
  const p = new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = src;
    el.async = false;
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    el.onload = () => resolve();
    el.onerror = () => {
      scripts.delete(src);
      reject(new Error(`Gagal memuat ${src}`));
    };
    document.body.appendChild(el);
  });
  scripts.set(src, p);
  return p;
}
