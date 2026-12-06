/*!
 * BEDESA PRO — Proteksi Konten (halaman publik)
 * Pencegah ringan: blokir menu klik kanan, seret/simpan/tekan-lama gambar, pintasan simpan/lihat-sumber/devtools,
 * dan (opsional) seleksi teks. Kolom isian (input/textarea/select/contenteditable) & elemen .pk-boleh tetap normal,
 * agar formulir, pencarian, dan fitur aksesibilitas tidak terganggu.
 * Pengaturan dibaca dari atribut data-opsi (diisi server dari Admin Web > Proteksi Konten).
 */
(function () {
    'use strict';
    var el = document.currentScript, o = {};
    try { o = JSON.parse(el && el.getAttribute('data-opsi') || '{}'); } catch (e) { o = {}; }
    if (!o.aktif) return;

    function bolehDiKolom(t) {
        if (!t || !t.closest) return false;
        return !!t.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""], .pk-boleh');
    }
    function gambar(t) {
        if (!t || !t.closest) return false;
        if (t.closest('img, picture, video, canvas, svg')) return true;
        // elemen berlatar gambar (kartu/hero) juga dianggap gambar
        try { var bg = getComputedStyle(t).backgroundImage; return bg && bg !== 'none' && bg.indexOf('url(') !== -1; } catch (e) { return false; }
    }

    // ---- Pemberitahuan kecil (dibatasi agar tidak mengganggu) ----
    var toast = null, tTunda = 0, tLalu = 0;
    function beritahu() {
        var now = Date.now(); if (now - tLalu < 1500) return; tLalu = now;
        if (!toast) {
            toast = document.createElement('div');
            toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
            toast.style.cssText = 'position:fixed;left:50%;top:18px;transform:translate(-50%,-12px);z-index:2147483646;background:rgba(15,23,42,.92);color:#fff;padding:10px 16px;border-radius:999px;font:600 13px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);opacity:0;transition:opacity .2s,transform .2s;pointer-events:none;max-width:90vw;text-align:center';
            document.body.appendChild(toast);
        }
        toast.textContent = '🔒 ' + (o.pesan || 'Konten website ini dilindungi.');
        toast.style.opacity = '1'; toast.style.transform = 'translate(-50%,0)';
        clearTimeout(tTunda);
        tTunda = setTimeout(function () { toast.style.opacity = '0'; toast.style.transform = 'translate(-50%,-12px)'; }, 1800);
    }

    // ---- Klik kanan (desktop) & tekan-lama (Android memicu contextmenu) ----
    document.addEventListener('contextmenu', function (e) {
        if (bolehDiKolom(e.target)) return;
        if (o.klik_kanan || (o.gambar && gambar(e.target))) { e.preventDefault(); beritahu(); }
    }, true);

    // ---- Gambar: seret ke desktop/tab lain ----
    if (o.gambar) {
        document.addEventListener('dragstart', function (e) {
            if (gambar(e.target) || (e.target && e.target.tagName === 'A' && e.target.querySelector && e.target.querySelector('img'))) { e.preventDefault(); }
        }, true);
        var tandai = function (root) { (root.querySelectorAll ? root.querySelectorAll('img') : []).forEach(function (im) { im.setAttribute('draggable', 'false'); }); };
        tandai(document);
        if ('MutationObserver' in window) new MutationObserver(function (m) { m.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.tagName === 'IMG') n.setAttribute('draggable', 'false'); else tandai(n); } }); }); })
            .observe(document.documentElement, { childList: true, subtree: true });
    }

    // ---- Seleksi & salin teks (opsional) ----
    if (o.seleksi) {
        ['selectstart', 'copy', 'cut'].forEach(function (ev) {
            document.addEventListener(ev, function (e) { if (bolehDiKolom(e.target)) return; e.preventDefault(); if (ev !== 'selectstart') beritahu(); }, true);
        });
    }

    // ---- Pintasan keyboard ----
    document.addEventListener('keydown', function (e) {
        var k = (e.key || '').toLowerCase(), mod = e.ctrlKey || e.metaKey;
        if (o.pintasan) {
            var blok = e.key === 'F12'
                || (mod && !e.shiftKey && !e.altKey && (k === 's' || k === 'u' || k === 'p'))
                || (mod && (e.shiftKey || e.altKey) && (k === 'i' || k === 'j' || k === 'c'))   // DevTools (Win/Linux: Ctrl+Shift, Mac: Cmd+Opt)
                || (e.metaKey && e.altKey && k === 'u');                                        // lihat sumber (Mac)
            if (blok && !(k === 'c' && bolehDiKolom(e.target) && !e.shiftKey && !e.altKey)) { e.preventDefault(); e.stopPropagation(); beritahu(); return; }
        }
        if (o.seleksi && mod && (k === 'a' || k === 'c' || k === 'x') && !bolehDiKolom(e.target)) { e.preventDefault(); beritahu(); }
    }, true);

    // ---- PrintScreen: kosongkan clipboard (efektif di sebagian browser desktop saja) ----
    if (o.printscreen) {
        document.addEventListener('keyup', function (e) {
            if (e.key !== 'PrintScreen') return;
            try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText('').catch(function () {}); } catch (x) {}
            beritahu();
        }, true);
    }
})();
