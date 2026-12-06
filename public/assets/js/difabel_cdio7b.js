/* =============================================================================
   DIFABEL TOOLS — panel aksesibilitas website publik (BEDESA PRO)
   Fitur: Kontras, Mode Gelap, Perbesar/Standar/Perkecil Font, Stabilo,
          Garis Panduan, Reset. Pilihan disimpan di localStorage perangkat
          pengunjung (bukan data pribadi). Tampilan: assets/css/difabel.css
   ============================================================================= */
(function () {
    'use strict';
    if (window.__bpDifabel) return;
    window.__bpDifabel = true;

    var KUNCI = 'bp_difabel_v1';
    var LVL_MIN = -2, LVL_MAKS = 4, LANGKAH = 0.12;          // font: 76% .. 148%
    var html = document.documentElement;
    var st = { kontras: false, gelap: false, stabilo: false, panduan: false, font: 0 };

    function muat() {
        try { var d = JSON.parse(localStorage.getItem(KUNCI) || '{}'); for (var k in st) if (k in d) st[k] = d[k]; } catch (e) {}
        st.font = Math.max(LVL_MIN, Math.min(LVL_MAKS, parseInt(st.font, 10) || 0));
        if (st.kontras && st.gelap) st.gelap = false;
    }
    function simpan() { try { localStorage.setItem(KUNCI, JSON.stringify(st)); } catch (e) {} }

    // ---------------------------------------------------------------- Font
    // Ukuran asli setiap elemen teks dicatat sekali, lalu dikali faktor.
    // Bekerja untuk CSS berbasis px maupun rem tanpa merusak tata letak lain.
    var asli = new WeakMap(), tersentuh = [];
    var LEWATI = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, PATH: 1, IMG: 1, VIDEO: 1, IFRAME: 1, CANVAS: 1, BR: 1, HR: 1, I: 0 };
    function punyaTeks(el) {
        if (/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName)) return true;
        for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim() !== '') return true;
        return false;
    }
    function terapkanFont(akar) {
        var f = 1 + st.font * LANGKAH;
        var semua = (akar || document.body).querySelectorAll('*');
        for (var i = 0; i < semua.length; i++) {
            var el = semua[i];
            if (LEWATI[el.tagName] === 1 || el.closest('#bpDifabel')) continue;
            if (!asli.has(el)) {
                if (st.font === 0 || !punyaTeks(el)) continue;
                var px = parseFloat(getComputedStyle(el).fontSize);
                if (!px) continue;
                asli.set(el, px); tersentuh.push(el);
            }
            if (st.font === 0) el.style.removeProperty('font-size');
            else el.style.setProperty('font-size', (asli.get(el) * f).toFixed(2) + 'px', 'important');
        }
    }
    function resetFont() {
        tersentuh.forEach(function (el) { el.style.removeProperty('font-size'); });
        tersentuh = []; asli = new WeakMap();
    }
    // Konten yang dimuat belakangan (AJAX, slider) ikut menyesuaikan
    var antre = null;
    var pengamat = new MutationObserver(function (m) {
        if (st.font === 0) return;
        clearTimeout(antre);
        antre = setTimeout(function () {
            m.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.nodeType === 1 && !n.closest('#bpDifabel')) terapkanFont(n.parentNode || n); }); });
        }, 150);
    });

    // ---------------------------------------------------------------- Terapkan semua
    function terapkan() {
        html.classList.toggle('dfb-kontras', !!st.kontras);
        html.classList.toggle('dfb-gelap', !!st.gelap);
        html.classList.toggle('dfb-stabilo', !!st.stabilo);
        html.classList.toggle('dfb-panduan', !!st.panduan);
        if (document.body) terapkanFont();
        perbaruiTombol();
    }

    // ---------------------------------------------------------------- Panel
    var ITEM = [
        { id: 'kontras', k: '<i class="fa-solid fa-circle-half-stroke"></i>', n: 'Kontras', toggle: true },
        { id: 'gelap',   k: '<i class="fa-solid fa-moon"></i>',               n: 'Mode Gelap', toggle: true },
        { id: 'besar',   k: 'A+', n: 'Perbesar Font' },
        { id: 'standar', k: 'Aa', n: 'Font Standar' },
        { id: 'kecil',   k: 'A-', n: 'Perkecil Font' },
        { id: 'stabilo', k: '<i class="fa-solid fa-highlighter"></i>',        n: 'Stabilo', toggle: true },
        { id: 'panduan', k: '<i class="fa-solid fa-ruler-horizontal"></i>',   n: 'Garis Panduan', toggle: true },
        { id: 'reset',   k: '<i class="fa-solid fa-rotate-right"></i>',       n: 'Reset' }
    ];
    var akar, pemicu, panel, live, garis;

    function bangun() {
        akar = document.createElement('div');
        akar.id = 'bpDifabel';
        var li = ITEM.map(function (it) {
            return '<li><button type="button" class="dfb-item" data-aksi="' + it.id + '"' + (it.toggle ? ' aria-pressed="false"' : '') + '>' +
                '<span class="dfb-k" aria-hidden="true">' + it.k + '</span><span class="dfb-n">' + it.n + '</span><span class="dfb-s"></span></button></li>';
        }).join('');
        akar.innerHTML =
            '<button type="button" class="dfb-pemicu" aria-expanded="false" aria-controls="dfbPanel" aria-label="Buka Difabel Tools (alat bantu aksesibilitas)">' +
                '<span class="dfb-ikon" aria-hidden="true"><i class="fa-solid fa-universal-access"></i></span>' +
                '<span class="dfb-label" aria-hidden="true">Difabel<br>Tools</span>' +
            '</button>' +
            '<div class="dfb-panel" id="dfbPanel" role="dialog" aria-modal="false" aria-label="Difabel Tools">' +
                '<div class="dfb-kepala"><b><i class="fa-solid fa-universal-access"></i> Difabel Tools</b>' +
                '<button type="button" class="dfb-tutup" aria-label="Tutup Difabel Tools"><i class="fa-solid fa-xmark"></i></button></div>' +
                '<ul class="dfb-daftar">' + li + '</ul>' +
                '<span class="dfb-lvl" id="dfbLvl"></span>' +
            '</div>' +
            '<div class="dfb-garis" aria-hidden="true"></div>' +
            '<div class="visually-hidden" aria-live="polite" id="dfbLive"></div>';
        document.body.appendChild(akar);
        pemicu = akar.querySelector('.dfb-pemicu');
        panel = akar.querySelector('.dfb-panel');
        live = akar.querySelector('#dfbLive');
        garis = akar.querySelector('.dfb-garis');

        pemicu.addEventListener('click', function () { akar.classList.contains('dfb-buka') ? tutup() : buka(); });
        akar.querySelector('.dfb-tutup').addEventListener('click', function () { tutup(true); });
        akar.querySelectorAll('.dfb-item').forEach(function (b) { b.addEventListener('click', function () { aksi(b.dataset.aksi); }); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && akar.classList.contains('dfb-buka')) tutup(true); });
        document.addEventListener('click', function (e) { if (akar.classList.contains('dfb-buka') && !akar.contains(e.target)) tutup(); });

        // Garis panduan mengikuti kursor / sentuhan
        var gerak = function (y) { if (st.panduan) garis.style.top = y + 'px'; };
        document.addEventListener('mousemove', function (e) { gerak(e.clientY); }, { passive: true });
        document.addEventListener('touchmove', function (e) { if (e.touches[0]) gerak(e.touches[0].clientY); }, { passive: true });
        document.addEventListener('touchstart', function (e) { if (e.touches[0]) gerak(e.touches[0].clientY); }, { passive: true });
        garis.style.top = Math.round(window.innerHeight / 2) + 'px';

        // Stabilo di layar sentuh: ketuk teks untuk menyorot
        document.addEventListener('click', function (e) {
            if (!st.stabilo || akar.contains(e.target)) return;
            var t = e.target.closest && e.target.closest('p, li, h1, h2, h3, h4, h5, h6, td, th, blockquote, figcaption, label');
            var lama = document.querySelector('.dfb-tersorot');
            if (lama && lama !== t) lama.classList.remove('dfb-tersorot');
            if (t) t.classList.add('dfb-tersorot');
        });

        // (Label sapaan "Difabel Tools" di samping ikon ditiadakan: hanya ikon yang tampil
        //  sampai diklik; judul "Difabel Tools" ada di kepala panel.)
    }

    // ---------------------------------------------------------------- Posisi ikon
    // Ikon dijaga agar tidak menumpuk tumpukan tombol mengambang kanan-bawah
    // (AI Desa, WhatsApp, email) yang jumlah & tingginya bisa berubah.
    var JARAK = 32;
    function aturPosisi() {
        if (!pemicu) return;
        pemicu.style.removeProperty('top');                     // kembali ke posisi CSS
        var tumpukan = document.querySelectorAll('.floating-widget-container, .float-ai');
        var ikon = pemicu.querySelector('.dfb-ikon').getBoundingClientRect();
        if (!ikon.height) return;
        var batas = Infinity;
        tumpukan.forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (!r.height || getComputedStyle(el).display === 'none') return;
            if (r.right < ikon.left - 4 || r.left > ikon.right + 4) return;   // tidak sejajar kolom kanan
            batas = Math.min(batas, r.top);
        });
        if (batas === Infinity || ikon.bottom + JARAK <= batas) return;
        var bawahNav = 0, nav = document.querySelector('.navbar-public');
        if (nav) bawahNav = Math.max(0, nav.getBoundingClientRect().bottom);
        var tengah = batas - JARAK - ikon.height / 2;
        tengah = Math.max(tengah, bawahNav + ikon.height / 2 + 8);
        pemicu.style.top = Math.round(tengah) + 'px';
    }
    var tPosisi = null;
    function jadwalPosisi() { clearTimeout(tPosisi); tPosisi = setTimeout(aturPosisi, 120); }

    function buka() {
        akar.classList.add('dfb-buka'); akar.classList.remove('dfb-sapa');
        pemicu.setAttribute('aria-expanded', 'true');
        setTimeout(function () { var b = panel.querySelector('.dfb-item'); if (b) b.focus({ preventScroll: true }); }, 60);
    }
    function tutup(kembalikanFokus) {
        akar.classList.remove('dfb-buka');
        pemicu.setAttribute('aria-expanded', 'false');
        if (kembalikanFokus) pemicu.focus({ preventScroll: true });
    }
    function umumkan(t) { if (live) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); } }

    function aksi(id) {
        switch (id) {
            case 'kontras': st.kontras = !st.kontras; if (st.kontras) st.gelap = false; umumkan('Kontras ' + (st.kontras ? 'aktif' : 'nonaktif')); break;
            case 'gelap':   st.gelap = !st.gelap; if (st.gelap) st.kontras = false; umumkan('Mode gelap ' + (st.gelap ? 'aktif' : 'nonaktif')); break;
            case 'besar':   if (st.font < LVL_MAKS) st.font++; umumkan('Ukuran font ' + persen() + ' persen'); break;
            case 'kecil':   if (st.font > LVL_MIN) st.font--; umumkan('Ukuran font ' + persen() + ' persen'); break;
            case 'standar': st.font = 0; umumkan('Ukuran font standar'); break;
            case 'stabilo': st.stabilo = !st.stabilo; if (!st.stabilo) { var t = document.querySelector('.dfb-tersorot'); if (t) t.classList.remove('dfb-tersorot'); } umumkan('Stabilo ' + (st.stabilo ? 'aktif' : 'nonaktif')); break;
            case 'panduan': st.panduan = !st.panduan; umumkan('Garis panduan ' + (st.panduan ? 'aktif' : 'nonaktif')); break;
            case 'reset':
                st = { kontras: false, gelap: false, stabilo: false, panduan: false, font: 0 };
                var s = document.querySelector('.dfb-tersorot'); if (s) s.classList.remove('dfb-tersorot');
                umumkan('Semua pengaturan aksesibilitas dikembalikan'); break;
        }
        if (st.font === 0) resetFont();
        simpan(); terapkan();
    }
    function persen() { return Math.round((1 + st.font * LANGKAH) * 100); }

    function perbaruiTombol() {
        if (!akar) return;
        ['kontras', 'gelap', 'stabilo', 'panduan'].forEach(function (k) {
            var b = akar.querySelector('[data-aksi="' + k + '"]');
            if (b) { b.setAttribute('aria-pressed', st[k] ? 'true' : 'false'); b.querySelector('.dfb-s').textContent = st[k] ? 'AKTIF' : ''; }
        });
        var bs = akar.querySelector('[data-aksi="besar"]'), kc = akar.querySelector('[data-aksi="kecil"]');
        bs.disabled = st.font >= LVL_MAKS; kc.disabled = st.font <= LVL_MIN;
        bs.style.opacity = bs.disabled ? .55 : ''; kc.style.opacity = kc.disabled ? .55 : '';
        akar.querySelector('[data-aksi="standar"] .dfb-s').textContent = st.font !== 0 ? persen() + '%' : '';
        akar.querySelector('#dfbLvl').textContent = 'Ukuran font: ' + persen() + '%';
    }

    // ---------------------------------------------------------------- Mulai
    muat();
    // Kelas warna diterapkan secepatnya agar tidak berkedip
    html.classList.toggle('dfb-kontras', !!st.kontras);
    html.classList.toggle('dfb-gelap', !!st.gelap);
    function mulai() {
        bangun(); terapkan();
        pengamat.observe(document.body, { childList: true, subtree: true });
        aturPosisi();
        window.addEventListener('resize', jadwalPosisi);
        window.addEventListener('scroll', jadwalPosisi, { passive: true });
        setTimeout(aturPosisi, 1200);                           // widget mengambang dimuat belakangan
        if (window.ResizeObserver) {
            var fw = document.querySelector('.floating-widget-container');
            if (fw) new ResizeObserver(jadwalPosisi).observe(fw);
        }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai); else mulai();
    // Gambar/font web selesai dimuat bisa mengubah ukuran; terapkan ulang sekali
    window.addEventListener('load', function () { if (st.font !== 0) terapkanFont(); aturPosisi(); });
})();
