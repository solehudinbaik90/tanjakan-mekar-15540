// Adapter skrip inline bawaan halaman.
//
// Banyak widget halaman asli (peta, grafik, slider, kalkulator, dsb.) ditulis sebagai skrip inline yang bekerja
// langsung pada DOM. Skrip itu dijalankan di sini setelah markup JSX-nya terpasang, dengan:
//   - DOMContentLoaded / load dijalankan segera setelah skrip selesai dievaluasi,
//   - setiap timer, listener window/document, dan observer dicatat lalu dibersihkan saat halaman ditinggalkan.
export function runLegacyScripts(codes, label = 'halaman') {
  const timers = [];
  const listeners = [];
  const observers = [];
  let deferred = [];

  const win = window;
  const doc = document;
  const orig = {
    setInterval: win.setInterval,
    setTimeout: win.setTimeout,
    winAdd: win.addEventListener,
    docAdd: doc.addEventListener,
    IO: win.IntersectionObserver,
    MO: win.MutationObserver,
    RO: win.ResizeObserver,
  };
  const trackedAdd = (target, add) =>
    function (type, fn, opts) {
      if ((target === doc && type === 'DOMContentLoaded') || (target === win && type === 'load')) {
        deferred.push(fn);
        return;
      }
      listeners.push([target, type, fn, opts]);
      return add.call(target, type, fn, opts);
    };
  const track = (Base) => (Base ? class extends Base { constructor(...a) { super(...a); observers.push(this); } } : Base);

  const patch = () => {
    win.setInterval = (...a) => { const id = orig.setInterval.apply(win, a); timers.push(['i', id]); return id; };
    win.setTimeout = (...a) => { const id = orig.setTimeout.apply(win, a); timers.push(['t', id]); return id; };
    win.addEventListener = trackedAdd(win, orig.winAdd);
    doc.addEventListener = trackedAdd(doc, orig.docAdd);
    win.IntersectionObserver = track(orig.IO);
    win.MutationObserver = track(orig.MO);
    win.ResizeObserver = track(orig.RO);
  };
  const restore = () => {
    win.setInterval = orig.setInterval;
    win.setTimeout = orig.setTimeout;
    win.addEventListener = orig.winAdd;
    doc.addEventListener = orig.docAdd;
    win.IntersectionObserver = orig.IO;
    win.MutationObserver = orig.MO;
    win.ResizeObserver = orig.RO;
  };

  patch();
  try {
    codes.forEach((code, i) => {
      try {
        (0, eval)(code); // eval global: deklarasi top-level tetap global seperti <script> klasik
      } catch (err) {
        console.error(`[legacy:${label}#${i}]`, err);
      }
      const run = deferred;
      deferred = [];
      run.forEach((fn) => {
        try { fn.call(doc, new Event('DOMContentLoaded')); } catch (err) { console.error(`[legacy:${label}#${i}]`, err); }
      });
    });
  } finally {
    restore();
  }

  return function cleanup() {
    timers.forEach(([kind, id]) => (kind === 'i' ? clearInterval(id) : clearTimeout(id)));
    listeners.forEach(([target, type, fn, opts]) => target.removeEventListener(type, fn, opts));
    observers.forEach((o) => { try { o.disconnect(); } catch { /* sudah dilepas */ } });
  };
}
