// Skrip inline bawaan halaman. Dijalankan lewat adapter hooks/useLegacyScripts.
export default {
  sb7e6018c92: [
  "",
  "// Garis \"Perjalanan Status\" di HP: geser agar tahun terpilih terlihat (tanpa menggulir halaman)",
  "(function () {",
  "    var j = document.querySelector('.sts-jalan'), a = j && j.querySelector('a.aktif');",
  "    if (j && a && j.scrollWidth > j.clientWidth) j.scrollLeft = a.offsetLeft - (j.clientWidth - a.offsetWidth) / 2;",
  "})();",
  ""
].join('\n'),
};
