/*!
 * BEDESA PRO - PetaKit: perangkat peta Leaflet bersama (publik & admin)
 * - Peta dasar: OpenStreetMap, Google Jalan/Satelit/Hybrid, Topografi, Minimalis Terang
 * - Kontrol: ganti peta dasar, layar penuh, lokasi saya, kembali ke wilayah desa, skala
 * - Batas desa (GeoJSON) + sorotan wilayah (area di luar desa diredupkan) + luas & keliling
 * - Ikon pin seragam, ikon kantor desa berdenyut, legenda yang bisa dilipat
 * Semua teks dari data dimasukkan via textContent / escape (aman dari XSS).
 */
(function (w) {
    'use strict';

    var GOOGLE = ['mt0', 'mt1', 'mt2', 'mt3'];
    var BASEMAP = {
        osm:         { nama: 'Peta Jalan (OSM)', ikon: 'fa-road', url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', o: { maxZoom: 19, attribution: '&copy; OpenStreetMap' } },
        g_streets:   { nama: 'Google Jalan', ikon: 'fa-map', url: 'https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', o: { maxZoom: 20, subdomains: GOOGLE, attribution: '&copy; Google' } },
        g_satellite: { nama: 'Satelit', ikon: 'fa-satellite', url: 'https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', o: { maxZoom: 20, subdomains: GOOGLE, attribution: '&copy; Google' } },
        g_hybrid:    { nama: 'Satelit + Label', ikon: 'fa-earth-asia', url: 'https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', o: { maxZoom: 20, subdomains: GOOGLE, attribution: '&copy; Google' } },
        topo:        { nama: 'Topografi', ikon: 'fa-mountain', url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', o: { maxZoom: 17, attribution: '&copy; OpenStreetMap, SRTM | &copy; OpenTopoMap' } },
        // Kunci lama "carto_light" dipertahankan (data pengaturan lama), kini memakai Esri Light Gray
        // karena ubin CARTO sekarang meminta API key.
        carto_light: { nama: 'Minimalis Terang', ikon: 'fa-sun', url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', o: { maxZoom: 16, attribution: 'Tiles &copy; Esri' } }
    };

    function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function warnaAman(s, d) { return /^#[0-9a-f]{3,8}$/i.test(String(s)) ? s : (d || '#2563eb'); }
    function kelasAman(s) { return String(s || '').replace(/[^a-z0-9 -]/gi, ''); }

    function basemap(kunci) { var b = BASEMAP[kunci] || BASEMAP.osm; return L.tileLayer(b.url, b.o); }

    /** Pin bulat-tetes dengan ikon Font Awesome. */
    function ikonPin(warna, fa, ukuran, label) {
        var u = ukuran || 30;
        return L.divIcon({
            className: 'pk-pin',
            html: '<span class="pk-pin-b" style="--c:' + warnaAman(warna) + ';width:' + u + 'px;height:' + u + 'px"><i class="fa-solid ' + kelasAman(fa) + '"></i></span>' +
                  (label ? '<span class="pk-pin-l">' + esc(label) + '</span>' : ''),
            iconSize: [u, u], iconAnchor: [u / 2, u], popupAnchor: [0, -u + 2], tooltipAnchor: [u / 2, -u / 2]
        });
    }

    /** Kantor desa: logo (atau ikon) dengan cincin berdenyut. */
    function ikonDesa(logoUrl) {
        var isi = logoUrl ? '<img src="' + esc(logoUrl) + '" alt="">' : '<i class="fa-solid fa-landmark-flag"></i>';
        return L.divIcon({ className: 'pk-desa', html: '<span class="pk-desa-r"></span><span class="pk-desa-b">' + isi + '</span>', iconSize: [46, 46], iconAnchor: [23, 23], popupAnchor: [0, -24] });
    }

    // ---------- luas & keliling GeoJSON (rumus bola, cukup akurat untuk skala desa) ----------
    var R = 6378137;
    function luasCincin(c) {
        var a = 0, n = c.length; if (n < 3) return 0;
        for (var i = 0; i < n; i++) {
            var p1 = c[i], p2 = c[(i + 1) % n];
            a += (p2[0] - p1[0]) * Math.PI / 180 * (2 + Math.sin(p1[1] * Math.PI / 180) + Math.sin(p2[1] * Math.PI / 180));
        }
        return Math.abs(a * R * R / 2);
    }
    function jarak(a, b) {
        var r = Math.PI / 180, dLat = (b[1] - a[1]) * r, dLng = (b[0] - a[0]) * r;
        var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
        return 2 * R * Math.asin(Math.sqrt(h));
    }
    function poligon(geo) {   // daftar poligon [[cincin luar], [lubang]...]
        var out = [];
        function geom(g) {
            if (!g) return;
            if (g.type === 'Polygon') out.push(g.coordinates);
            else if (g.type === 'MultiPolygon') g.coordinates.forEach(function (p) { out.push(p); });
            else if (g.type === 'GeometryCollection') (g.geometries || []).forEach(geom);
        }
        if (!geo) return out;
        if (geo.type === 'FeatureCollection') (geo.features || []).forEach(function (f) { geom(f && f.geometry); });
        else if (geo.type === 'Feature') geom(geo.geometry);
        else geom(geo);
        return out;
    }
    function ukurGeo(geo) {
        var luas = 0, kel = 0, pol = poligon(geo);
        pol.forEach(function (p) {
            p.forEach(function (c, i) { luas += (i === 0 ? 1 : -1) * luasCincin(c); });
            var c0 = p[0] || []; for (var i = 1; i < c0.length; i++) kel += jarak(c0[i - 1], c0[i]);
        });
        return { poligon: pol.length, luasKm2: luas / 1e6, kelilingKm: kel / 1000 };
    }

    /**
     * Gambar batas desa. opsi: { garis, isi, opasitas, sorot (redupkan luar desa, bawaan true), nama }
     * @return { layer, ukur, bounds } atau null bila GeoJSON kosong/tidak valid
     */
    function batas(map, geo, opsi) {
        opsi = opsi || {};
        if (!geo || typeof geo !== 'object') return null;
        var grup = L.featureGroup();
        var gaya = { color: warnaAman(opsi.garis, '#dc2626'), weight: 3, dashArray: null, fillColor: warnaAman(opsi.isi, '#2563eb'), fillOpacity: isFinite(opsi.opasitas) ? +opsi.opasitas : 0.15 };
        var lyr;
        try {
            lyr = L.geoJSON(geo, {
                style: function () { return gaya; },
                pointToLayer: function (f, ll) { return L.circleMarker(ll, { radius: 6, color: gaya.color, fillColor: gaya.fillColor, fillOpacity: .9, weight: 2 }); }
            });
        } catch (e) { return null; }
        var pol = poligon(geo);
        if (pol.length && opsi.sorot !== false) {
            // "Topeng": dunia dengan lubang berbentuk desa -> area luar desa sedikit diredupkan
            var dunia = [[-89, -179.9], [-89, 179.9], [89, 179.9], [89, -179.9]];
            var lubang = pol.map(function (p) { return p[0].map(function (c) { return [c[1], c[0]]; }); });
            L.polygon([dunia].concat(lubang), { stroke: false, fillColor: '#0f172a', fillOpacity: .28, interactive: false }).addTo(grup);
        }
        lyr.addTo(grup);
        var ukur = ukurGeo(geo);
        if (opsi.nama && pol.length) {
            lyr.bindTooltip(esc(opsi.nama) + (ukur.luasKm2 ? ' · ' + ukur.luasKm2.toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' km²' : ''), { sticky: true, className: 'pk-tip' });
        }
        grup.addTo(map);
        var b = null; try { b = lyr.getBounds(); if (!b.isValid()) b = null; } catch (e) { b = null; }
        return { layer: grup, ukur: ukur, bounds: b };
    }

    // ---------- kontrol ----------
    function tombol(posisi, ikon, judul, aksi) {
        var C = L.Control.extend({
            options: { position: posisi },
            onAdd: function () {
                var d = L.DomUtil.create('div', 'leaflet-bar pk-btn');
                var a = L.DomUtil.create('a', '', d); a.href = '#'; a.title = judul; a.setAttribute('role', 'button'); a.setAttribute('aria-label', judul);
                a.innerHTML = '<i class="fa-solid ' + ikon + '"></i>';
                L.DomEvent.disableClickPropagation(d);
                L.DomEvent.on(a, 'click', function (e) { L.DomEvent.preventDefault(e); aksi(a); });
                return d;
            }
        });
        return new C();
    }

    function layarPenuh(map) {
        var wadah = map.getContainer().closest('.pk-wadah') || map.getContainer();
        var kontrol = tombol('topleft', 'fa-expand', 'Layar penuh', function (a) {
            var aktif = !wadah.classList.contains('pk-penuh');
            wadah.classList.toggle('pk-penuh', aktif);
            document.documentElement.classList.toggle('pk-kunci', aktif);
            a.innerHTML = '<i class="fa-solid ' + (aktif ? 'fa-compress' : 'fa-expand') + '"></i>';
            a.title = aktif ? 'Keluar layar penuh' : 'Layar penuh';
            setTimeout(function () { map.invalidateSize(); }, 120);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && wadah.classList.contains('pk-penuh')) kontrol.getContainer().querySelector('a').click();
        });
        return kontrol.addTo(map);
    }

    function lokasiSaya(map) {
        var tanda = null;
        return tombol('topleft', 'fa-location-crosshairs', 'Lokasi saya', function (a) {
            if (!navigator.geolocation) return;
            a.classList.add('pk-muat');
            navigator.geolocation.getCurrentPosition(function (p) {
                a.classList.remove('pk-muat');
                var ll = [p.coords.latitude, p.coords.longitude];
                if (tanda) map.removeLayer(tanda);
                tanda = L.layerGroup([L.circle(ll, { radius: Math.min(p.coords.accuracy, 500), color: '#2563eb', weight: 1, fillOpacity: .12 }),
                                      L.circleMarker(ll, { radius: 7, color: '#fff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }).bindTooltip('Lokasi Anda')]).addTo(map);
                map.flyTo(ll, Math.max(map.getZoom(), 16), { duration: .7 });
            }, function () { a.classList.remove('pk-muat'); alertHalus(map, 'Lokasi Anda tidak dapat diakses. Izinkan akses lokasi di browser.'); }, { enableHighAccuracy: true, timeout: 10000 });
        }).addTo(map);
    }

    function alertHalus(map, pesan) {
        var el = L.DomUtil.create('div', 'pk-toast', map.getContainer()); el.textContent = pesan;
        setTimeout(function () { el.classList.add('hilang'); setTimeout(function () { el.remove(); }, 400); }, 2800);
    }

    function kembali(map, ambilBatas) {
        return tombol('topleft', 'fa-house', 'Kembali ke wilayah desa', function () {
            var b = ambilBatas();
            if (b && b.isValid && b.isValid()) map.flyToBounds(b, { padding: [30, 30], maxZoom: 16, duration: .7 });
            else if (Array.isArray(b) && b.length) map.flyTo(b, 15, { duration: .7 });
        }).addTo(map);
    }

    /**
     * Buat peta lengkap. opsi:
     *  pusat [lat,lng], zoom, provider (kunci BASEMAP), basemaps (daftar kunci untuk pemilih; bawaan semua),
     *  scroll (zoom dengan roda tetikus; bawaan false sampai peta diklik), layarPenuh, lokasiSaya (bawaan true)
     * @return { map, kontrolLayer, setBatasAwal(fn) }
     */
    function buat(el, opsi) {
        opsi = opsi || {};
        var map = L.map(el, { scrollWheelZoom: !!opsi.scroll, zoomControl: true }).setView(opsi.pusat || [-2.5, 118], opsi.zoom || 13);
        var kunci = (opsi.basemaps || Object.keys(BASEMAP));
        var awal = BASEMAP[opsi.provider] ? opsi.provider : 'osm';
        if (kunci.indexOf(awal) < 0) kunci.unshift(awal);
        var dasar = {}, aktif = null;
        kunci.forEach(function (k) { if (BASEMAP[k]) dasar['<i class="fa-solid ' + BASEMAP[k].ikon + ' pk-li"></i>' + BASEMAP[k].nama] = (k === awal ? (aktif = basemap(k)) : basemap(k)); });
        aktif.addTo(map);
        var kontrolLayer = opsi.kontrolLayer === false ? null : L.control.layers(dasar, null, { position: 'topright', collapsed: true }).addTo(map);
        L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map);
        if (opsi.layarPenuh !== false) layarPenuh(map);
        var batasAwal = null;
        kembali(map, function () { return typeof batasAwal === 'function' ? batasAwal() : batasAwal; });
        if (opsi.lokasiSaya !== false) lokasiSaya(map);
        if (!opsi.scroll) {
            map.getContainer().addEventListener('click', function () { map.scrollWheelZoom.enable(); });
            map.getContainer().addEventListener('mouseleave', function () { map.scrollWheelZoom.disable(); });
        }
        return { map: map, kontrolLayer: kontrolLayer, setBatasAwal: function (b) { batasAwal = b; } };
    }

    /** Legenda yang bisa dilipat. item: [{warna, ikon, label, jumlah}] */
    function legenda(map, judul, item, posisi) {
        var C = L.Control.extend({
            options: { position: posisi || 'bottomright' },
            onAdd: function () {
                var d = L.DomUtil.create('div', 'pk-legenda');
                var h = L.DomUtil.create('button', 'pk-legenda-h', d); h.type = 'button';
                h.innerHTML = '<i class="fa-solid fa-list-ul"></i><span></span><i class="fa-solid fa-chevron-down pk-cv"></i>';
                h.querySelector('span').textContent = judul || 'Legenda';
                var isi = L.DomUtil.create('div', 'pk-legenda-b', d);
                (item || []).forEach(function (x) {
                    var r = L.DomUtil.create('div', 'pk-legenda-r', isi);
                    var ic = L.DomUtil.create('span', 'pk-legenda-i', r); ic.style.setProperty('--c', warnaAman(x.warna));
                    ic.innerHTML = '<i class="fa-solid ' + kelasAman(x.ikon || 'fa-circle') + '"></i>';
                    var t = L.DomUtil.create('span', '', r); t.textContent = x.label;
                    if (x.jumlah != null) { var j = L.DomUtil.create('b', '', r); j.textContent = x.jumlah; }
                });
                if (window.matchMedia && window.matchMedia('(max-width: 575.98px)').matches) d.classList.add('tutup');
                L.DomEvent.on(h, 'click', function () { d.classList.toggle('tutup'); });
                L.DomEvent.disableClickPropagation(d); L.DomEvent.disableScrollPropagation(d);
                return d;
            }
        });
        return new C().addTo(map);
    }

    w.PetaKit = { BASEMAP: BASEMAP, basemap: basemap, buat: buat, batas: batas, ukurGeo: ukurGeo, ikonPin: ikonPin, ikonDesa: ikonDesa, legenda: legenda, esc: esc };
})(window);
