// Skrip inline bawaan halaman. Dijalankan lewat adapter hooks/useLegacyScripts.
export default {
  s42189b750a: [
  "",
  "document.addEventListener('DOMContentLoaded', function() {",
  "    var kartuStat = document.querySelectorAll('.animasi-scroll-rk');",
  "    if ('IntersectionObserver' in window && kartuStat.length > 0) {",
  "        var obs = new IntersectionObserver(function(entries, o) {",
  "            entries.forEach(function(entry, idx) {",
  "                if (entry.isIntersecting) {",
  "                    setTimeout(function() { entry.target.classList.add('animasi-masuk'); }, idx * 60);",
  "                    o.unobserve(entry.target);",
  "                }",
  "            });",
  "        }, { threshold: 0.15 });",
  "        kartuStat.forEach(function(el) { obs.observe(el); });",
  "    } else {",
  "        kartuStat.forEach(function(el) { el.classList.add('animasi-masuk'); });",
  "    }",
  "});",
  ""
].join('\n'),
};
