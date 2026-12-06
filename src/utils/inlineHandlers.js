// Atribut on* pada HTML asli (onclick="...", onerror="...") dipertahankan perilakunya lewat h("kode").
// `this` = elemen yang diberi handler; mengembalikan false berarti preventDefault (seperti HTML biasa).
const cache = new Map();

export function h(code) {
  // form.submit() tidak memicu event submit; requestSubmit() memicu sehingga bisa dicegat router.
  const src = code.replace(/\.submit\(\)/g, '.requestSubmit()');
  let fn = cache.get(src);
  if (!fn) {
    // eslint-disable-next-line no-new-func
    fn = new Function('event', src);
    cache.set(src, fn);
  }
  return function handler(event) {
    const result = fn.call(event.currentTarget, event);
    if (result === false) event.preventDefault();
    return result;
  };
}
