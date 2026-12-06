// Skrip inline bawaan halaman. Dijalankan lewat adapter hooks/useLegacyScripts.
export default {
  s8ef40735c1: [
  "",
  "(function () {",
  "    var salin = document.querySelector('.skd-bagi .salin'), cetak = document.querySelector('.skd-bagi .cetak');",
  "    if (cetak) cetak.addEventListener('click', function () { window.print(); });",
  "    if (salin) salin.addEventListener('click', function () {",
  "        var url = salin.dataset.url, ok = function () {",
  "            salin.classList.add('ok'); salin.innerHTML = '<i class=\"fa-solid fa-check\"></i>'; salin.title = 'Tautan disalin';",
  "            setTimeout(function () { salin.classList.remove('ok'); salin.innerHTML = '<i class=\"fa-solid fa-link\"></i>'; salin.title = 'Salin tautan'; }, 2000);",
  "        };",
  "        if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(url).then(ok).catch(function () {}); return; }",
  "        var t = document.createElement('textarea'); t.value = url; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';",
  "        document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) {} document.body.removeChild(t);",
  "    });",
  "})();",
  ""
].join('\n'),
};
