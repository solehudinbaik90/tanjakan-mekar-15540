// Notifikasi ringan tanpa dependensi (dipakai formulir mode demo).
export function showToast(message, type = 'info') {
  const el = document.createElement('div');
  el.className = `bp-toast bp-toast-${type}`;
  el.setAttribute('role', 'status');
  el.textContent = message;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 300);
  }, 4200);
}
