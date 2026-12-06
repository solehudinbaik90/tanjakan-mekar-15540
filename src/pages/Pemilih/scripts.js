// Skrip inline bawaan halaman. Dijalankan lewat adapter hooks/useLegacyScripts.
export default {
  s4cfa55b94d: [
  "",
  "document.addEventListener('DOMContentLoaded', function () {",
  "    var gerakMinim = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;",
  "    setTimeout(function () { document.querySelectorAll('.pm [data-w]').forEach(function (b) { b.style.width = b.dataset.w + '%'; }); }, gerakMinim ? 0 : 250);",
  "    document.querySelectorAll('[data-hitung]').forEach(function (el) {",
  "        var akhir = parseInt(el.dataset.hitung, 10) || 0, mulai = null;",
  "        if (gerakMinim || !akhir) { el.textContent = akhir.toLocaleString('id-ID'); return; }",
  "        (function langkah(t) { if (!mulai) mulai = t; var k = Math.min(1, (t - mulai) / 900); el.textContent = Math.round(akhir * (1 - Math.pow(1 - k, 3))).toLocaleString('id-ID'); if (k < 1) requestAnimationFrame(langkah); })(performance.now());",
  "    });",
  "    var c = document.getElementById('pmCari'); if (!c) return;",
  "    var baris = [].slice.call(document.querySelectorAll('#pmTabel tbody tr')), kosong = document.getElementById('pmTidakAda');",
  "    c.addEventListener('input', function () {",
  "        var q = c.value.trim().toLowerCase(), n = 0;",
  "        baris.forEach(function (r) { var ok = !q || (r.dataset.cari || '').indexOf(q) !== -1; r.hidden = !ok; if (ok && !r.classList.contains('sub')) n++; });",
  "        kosong.hidden = n > 0;",
  "    });",
  "});",
  ""
].join('\n'),
};
