/**
 * ==========================================================================
 * BEDESA PRO - SUARA ARTIKEL (Text-to-Speech, Web Speech API)
 * --------------------------------------------------------------------------
 * - Memakai mesin suara bawaan browser/perangkat pengunjung (speechSynthesis).
 *   Tidak ada layanan pihak ketiga; isi artikel tidak dikirim ke mana pun.
 * - Pilihan suara pria/wanita: dicari dari daftar suara Bahasa Indonesia di
 *   perangkat berdasarkan nama suara yang dikenal (mis. Microsoft Ardi/Andika =
 *   pria, Microsoft Gadis / Google Bahasa Indonesia / Damayanti = wanita).
 *   Bila perangkat tidak punya suara dengan jenis tersebut, dipakai suara
 *   Indonesia yang ada dengan nada disesuaikan (lebih rendah untuk pria).
 * - Teks dibagi per kalimat (<= 220 karakter) agar tidak terputus di Chrome.
 * - Browser modern melarang suara diputar sebelum ada interaksi pengguna.
 *   Bila putar otomatis ditolak, pemutar meminta satu ketukan/klik di mana saja
 *   lalu langsung mulai membacakan.
 * ==========================================================================
 */
(function (w) {
    'use strict';
    var ss = w.speechSynthesis;
    var DUKUNG = !!(ss && w.SpeechSynthesisUtterance);

    var POLA_WANITA = /(gadis|damayanti|female|wanita|perempuan|google bahasa indonesia|\bsiti\b|\bayu\b|\bdewi\b|\bintan\b|\bsari\b|\bputri\b)/i;
    var POLA_PRIA = /(ardi|andika|\bmale\b|\bpria\b|laki|\bbudi\b|\bagus\b|\brizki\b|\bjoko\b)/i;

    function suaraIndonesia() {
        if (!DUKUNG) return [];
        return ss.getVoices().filter(function (v) { return /^(id|in)([-_]|$)/i.test(v.lang || ''); });
    }

    /** Tebak jenis suara dari namanya: 'wanita' | 'pria' | '' (tidak diketahui). */
    function jenisSuara(v) {
        var n = (v && (v.name + ' ' + (v.voiceURI || ''))) || '';
        if (POLA_WANITA.test(n)) return 'wanita';
        if (POLA_PRIA.test(n)) return 'pria';
        return '';
    }

    /** Pilih suara & nada untuk jenis yang diminta. */
    function pilihSuara(jenis) {
        var id = suaraIndonesia();
        var cocok = id.filter(function (v) { return jenisSuara(v) === jenis; });
        // utamakan suara lokal (lebih stabil & tanpa jeda jaringan), lalu suara "Natural/Online"
        cocok.sort(function (a, b) { return (b.localService === true) - (a.localService === true); });
        if (cocok.length) return { voice: cocok[0], pitch: 1, perkiraan: false };
        var lain = id.filter(function (v) { return jenisSuara(v) === ''; })[0] || id[0] || null;
        // tidak ada suara dengan jenis yang diminta -> atur nada agar mendekati
        return { voice: lain, pitch: jenis === 'pria' ? 0.7 : 1.15, perkiraan: true };
    }

    /** Tunggu daftar suara siap (Chrome memuatnya secara asinkron). */
    function siapSuara(cb) {
        if (!DUKUNG) return cb();
        if (ss.getVoices().length) return cb();
        var sudah = false;
        var selesai = function () { if (sudah) return; sudah = true; cb(); };
        try { ss.addEventListener('voiceschanged', selesai, { once: true }); } catch (e) { ss.onvoiceschanged = selesai; }
        setTimeout(selesai, 1500);
    }

    /** Pecah teks menjadi potongan <= maks karakter, utamakan batas kalimat. */
    function pecah(teks, maks) {
        maks = maks || 220;
        teks = (teks || '').replace(/\s+/g, ' ').trim();
        if (!teks) return [];
        var kal = teks.match(/[^.!?…]+[.!?…]+["')\]]*|[^.!?…]+$/g) || [teks];
        var hasil = [], buf = '';
        kal.forEach(function (k) {
            k = k.trim(); if (!k) return;
            if (k.length > maks) {
                if (buf) { hasil.push(buf); buf = ''; }
                var bagian = k.replace(/([,;:])\s+/g, '$1\u0001').split('\u0001'), b2 = '';   // tanpa lookbehind (kompatibel Safari lama)
                bagian.forEach(function (p) {
                    while (p.length > maks) { var i = p.lastIndexOf(' ', maks); if (i < 40) i = maks; hasil.push((b2 + ' ' + p.slice(0, i)).trim()); b2 = ''; p = p.slice(i).trim(); }
                    if ((b2 + ' ' + p).trim().length > maks) { hasil.push(b2.trim()); b2 = p; } else { b2 = (b2 + ' ' + p).trim(); }
                });
                if (b2) hasil.push(b2);
                return;
            }
            if ((buf + ' ' + k).trim().length > maks) { if (buf) hasil.push(buf); buf = k; }
            else buf = (buf + ' ' + k).trim();
        });
        if (buf) hasil.push(buf);
        return hasil;
    }

    /**
     * Pembaca berurutan.
     * potongan: [{teks, el}] ; opsi: {jenis, kecepatan, onMulai, onPotongan(i, total, el), onSelesai, onDiblokir, onBerhenti}
     */
    function Pembaca(potongan, opsi) {
        this.p = potongan; this.o = opsi || {}; this.i = 0; this.status = 'diam'; this.token = 0;
        this.jenis = this.o.jenis || 'wanita'; this.kecepatan = this.o.kecepatan || 1;
        this.pilihan = null;
    }
    Pembaca.prototype._bicara = function () {
        var self = this, tok = ++this.token;
        if (this.i >= this.p.length) { this.status = 'selesai'; this.i = 0; if (this.o.onSelesai) this.o.onSelesai(); return; }
        if (!this.pilihan) this.pilihan = pilihSuara(this.jenis);
        var bag = this.p[this.i];
        var u = new SpeechSynthesisUtterance(bag.teks);
        u.lang = (this.pilihan.voice && this.pilihan.voice.lang) || 'id-ID';
        if (this.pilihan.voice) u.voice = this.pilihan.voice;
        u.pitch = this.pilihan.pitch; u.rate = this.kecepatan; u.volume = 1;
        var mulai = false;
        u.onstart = function () { if (tok !== self.token) return; mulai = true; self._mulaiTerjadi = true; };
        u.onend = function () { if (tok !== self.token || self.status !== 'baca') return; self.i++; self._bicara(); };
        u.onerror = function (e) {
            if (tok !== self.token) return;
            var err = (e && e.error) || '';
            if (err === 'interrupted' || err === 'canceled') return;
            if (err === 'not-allowed') { self.status = 'diblokir'; if (self.o.onDiblokir) self.o.onDiblokir(); return; }
            self.i++; if (self.status === 'baca') self._bicara();   // lewati potongan yang gagal
        };
        if (this.o.onPotongan) this.o.onPotongan(this.i, this.p.length, bag.el);
        ss.speak(u);
        // Safari/iOS kadang diam tanpa error bila belum ada interaksi -> anggap diblokir
        if (!this._mulaiTerjadi) {
            setTimeout(function () {
                if (tok === self.token && !mulai && !self._mulaiTerjadi && self.status === 'baca' && !ss.speaking) {
                    ss.cancel(); self.status = 'diblokir'; if (self.o.onDiblokir) self.o.onDiblokir();
                }
            }, 1800);
        }
    };
    Pembaca.prototype.putar = function () {
        if (!DUKUNG || !this.p.length) return;
        ss.cancel(); this.status = 'baca';
        if (this.o.onMulai) this.o.onMulai();
        this._bicara();
    };
    Pembaca.prototype.jeda = function () {   // jeda = hentikan potongan aktif, lanjut dari awal potongan yang sama
        if (this.status !== 'baca') return;
        this.status = 'jeda'; this.token++; ss.cancel();
    };
    Pembaca.prototype.berhenti = function () {
        this.status = 'diam'; this.token++; this.i = 0; ss.cancel();
        if (this.o.onBerhenti) this.o.onBerhenti();
    };
    Pembaca.prototype.setKecepatan = function (k) {
        this.kecepatan = k;
        if (this.status === 'baca') { this.token++; ss.cancel(); this._bicara(); }
    };

    w.SuaraArtikel = {
        dukung: DUKUNG, suaraIndonesia: suaraIndonesia, jenisSuara: jenisSuara, pilihSuara: pilihSuara,
        siapSuara: siapSuara, pecah: pecah, Pembaca: Pembaca
    };
})(window);
