// Manajer <style> terkelola: CSS tiap halaman dipasang saat halaman tampil dan dilepas saat ditinggalkan,
// persis seperti situs multi-halaman aslinya (tidak ada kebocoran CSS antarhalaman).
// `order` menjaga urutan cascade: bootstrap (0) < global (10) < vendor (15) < halaman (20).
export const ORDER = { bootstrap: 0, global: 10, vendor: 15, page: 20 };

const registry = new Map(); // id -> { el, order, count }

export function addStyle(id, css, order = ORDER.page) {
  const existing = registry.get(id);
  if (existing) {
    existing.count += 1;
    return () => removeStyle(id);
  }
  const el = document.createElement('style');
  el.setAttribute('data-managed', id);
  el.textContent = css;
  const next = [...registry.values()].sort((a, b) => a.order - b.order).find((s) => s.order > order);
  if (next) document.head.insertBefore(el, next.el);
  else document.head.appendChild(el);
  registry.set(id, { el, order, count: 1 });
  return () => removeStyle(id);
}

function removeStyle(id) {
  const entry = registry.get(id);
  if (!entry) return;
  entry.count -= 1;
  if (entry.count <= 0) {
    entry.el.remove();
    registry.delete(id);
  }
}
