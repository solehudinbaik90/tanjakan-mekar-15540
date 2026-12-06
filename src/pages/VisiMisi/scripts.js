// Skrip inline bawaan halaman. Dijalankan lewat adapter hooks/useLegacyScripts.
export default {
  s1390c7526e: [
  "",
  "// Animasi muncul halus saat bagian terlihat di layar",
  "(function () {",
  "    var el = document.querySelectorAll('.vm-reveal');",
  "    if (!('IntersectionObserver' in window)) { el.forEach(function (e) { e.classList.add('in'); }); return; }",
  "    var io = new IntersectionObserver(function (entries) {",
  "        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });",
  "    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });",
  "    el.forEach(function (e) { io.observe(e); });",
  "})();",
  ""
].join('\n'),
};
