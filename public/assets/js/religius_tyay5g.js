/* ==========================================================================
   LAYANAN KEAGAMAAN DIGITAL (RELIGIUS) - pembaca kitab suci 6 agama + suara/tilawah
   Dipakai: religius.php (publik) & modules/warga/religius.php (portal warga).
   Konfigurasi lewat atribut pada <div id="rlg">:
     data-hanya="islam"  -> hanya kitab itu yang ditampilkan/boleh dibuka (portal warga)
   Tombol dengan atribut data-buka-kitab="islam" membuka pembaca kitab tersebut.
   ========================================================================== */
(function () {
  'use strict';
  // Escape teks dari API eksternal sebelum disisipkan ke HTML (pencegahan XSS)
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  const $ = (id) => document.getElementById(id);
  const akar = $('rlg');
  if (!akar) return;
  // data-hanya="islam" (portal warga): hanya kitab sesuai agama warga yang tampil & dapat dibuka
  const hanya = (akar.dataset.hanya || '').trim();
  // Endpoint server untuk kitab berterjemahan otomatis (Hindu, Buddha, Khonghucu)
  const apiDasar = akar.dataset.api || 'religius_api.php';
  const KITAB_OTOMATIS = ['hindu', 'buddha', 'khonghucu'];

  // =========================================================================
  // STATE
  // =========================================================================
  let kitabAktif = null, cacheData = {}, daftarAyatAktif = [], ukuranFontTerjemahan = 15;
  let suaraWanitaIndonesia = null, suaraWanitaInggris = null, suaraArab = null, suaraMandarin = null;
  let sesiBab = 0, timerTerjemah = null;   // pemuatan bab & penerjemahan bertahap
  let sedangMembacaSemua = false, indexBacaBerjalan = 0, kecepatanBaca = 0.95;
  let sesiBaca = 0;                 // dinaikkan tiap berhenti → callback lama diabaikan
  let sedangTilawah = false;        // audio Arab yang sedang diputar (bukan speechSynthesis)
  const audioTilawah = new Audio();
  audioTilawah.preload = 'auto';
  const kataKunciWanita = ['gadis', 'damayanti', 'google bahasa indonesia', 'female', 'woman', 'siti', 'putri', 'zira', 'samantha', 'karen', 'susan', 'aria', 'jenny', 'google us english', 'google uk english female'];
  const namaQari = { '01': 'Abdullah Al-Juhany', '02': 'Abdul Muhsin Al-Qasim', '03': 'Abdurrahman As-Sudais', '04': 'Ibrahim Al-Dossari', '05': 'Misyari Rasyid Al-Afasi', '06': 'Yasser Al-Dosari' };

  // =========================================================================
  // 1. SUARA (WEB SPEECH API) — wanita ID / EN, cadangan suara Arab perangkat
  // =========================================================================
  function muatSuara() {
    if (!('speechSynthesis' in window)) return;
    const semua = window.speechSynthesis.getVoices();
    if (!semua.length) return;
    const pilih = (fl) => { const d = semua.filter(fl); return d.find(v => kataKunciWanita.some(k => v.name.toLowerCase().includes(k))) || d[0] || null; };
    suaraWanitaIndonesia = pilih(v => { const l = v.lang.toLowerCase().replace('_', '-'); return l.startsWith('id') || l.startsWith('in-'); });
    suaraWanitaInggris = pilih(v => v.lang.toLowerCase().startsWith('en'));
    suaraArab = pilih(v => v.lang.toLowerCase().startsWith('ar'));
    suaraMandarin = pilih(v => v.lang.toLowerCase().startsWith('zh') || v.lang.toLowerCase().startsWith('cmn'));
    perbaruiLabelSuara();
  }
  const isIslam = () => kitabAktif && kitabAktif.id === 'islam';
  const modeBaca = () => isIslam() ? $('select-mode-baca').value : 'terjemah';
  const qariAktif = () => $('select-qari').value || '05';

  function perbaruiLabelSuara() {
    const el = $('label-voice-aktif');
    if (!el) return;
    if (isIslam() && modeBaca() !== 'terjemah') {
      el.textContent = 'Tilawah: ' + namaQari[qariAktif()] + (modeBaca() === 'arab_terjemah' ? ' + Terjemahan' : '');
      return;
    }
    const v = suaraWanitaIndonesia;
    const dasar = 'Suara Wanita ID';
    el.textContent = v ? `${dasar} (${v.name.replace('Microsoft ', '').split(' - ')[0]})` : dasar;
  }

  if ('speechSynthesis' in window) { muatSuara(); window.speechSynthesis.onvoiceschanged = muatSuara; }

  // Membacakan teks; callback hanya dipanggil bila sesi belum dihentikan
  function ucapkanTeks(teks, selesai, bahasa) {
    const s = sesiBaca;
    const lanjut = () => { if (s === sesiBaca && selesai) selesai(); };
    if (!('speechSynthesis' in window)) { tampilkanToast('Peramban ini tidak mendukung pembaca suara otomatis.'); return lanjut(); }
    window.speechSynthesis.cancel();
    const lang = bahasa || 'id-ID';
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = lang;
    const suara = lang.startsWith('ar') ? suaraArab : lang.startsWith('en') ? suaraWanitaInggris : lang.startsWith('zh') ? suaraMandarin : suaraWanitaIndonesia;
    if (suara) u.voice = suara;
    u.pitch = lang.startsWith('ar') ? 1 : 1.08;
    u.rate = lang.startsWith('ar') ? 0.85 : kecepatanBaca;
    u.onend = lanjut;
    u.onerror = (ev) => { if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return; lanjut(); };
    window.speechSynthesis.speak(u);
  }

  // Tilawah ayat berbahasa Arab: audio qari per ayat (EQuran.id); cadangan suara Arab perangkat
  function putarTilawah(ayat, selesai) {
    const s = sesiBaca;
    let beres = false;   // 'ended' & 'error' bisa sama-sama terpicu: lanjutkan hanya sekali
    const lanjut = () => { if (beres || s !== sesiBaca) return; beres = true; sedangTilawah = false; if (selesai) selesai(); };
    const cadangan = () => {
      if (beres || s !== sesiBaca) return;
      beres = true;
      sedangTilawah = false;
      if (suaraArab && ayat.teksAsli) { ucapkanTeks(ayat.teksAsli, selesai, 'ar-SA'); }
      else { tampilkanToast('Audio tilawah ayat ' + ayat.nomor + ' tidak dapat diputar.'); if (selesai) selesai(); }
    };
    const url = ayat.audio && ayat.audio[qariAktif()];
    if (!url || !/^https:\/\//.test(url)) return cadangan();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    sedangTilawah = true;
    audioTilawah.onended = lanjut;
    audioTilawah.onerror = cadangan;
    audioTilawah.src = url;
    const p = audioTilawah.play();
    if (p && p.catch) p.catch(err => { if (err && err.name === 'AbortError') return; cadangan(); });
  }

  // Bahasa suara per ayat: Indonesia; bila terjemahan belum siap, bahasa teks sumber
  const bahasaTts = (a) => a.bahasa === 'en' ? 'en-US' : a.bahasa === 'zh' ? 'zh-CN' : 'id-ID';
  function teksTerjemahan(ayat) {
    if (ayat.bahasa === 'en') return `Verse ${ayat.nomor}. ${ayat.terjemahan}`;
    if (ayat.bahasa === 'zh') return ayat.teksAsli;
    return `Ayat ${ayat.nomor}. ${ayat.terjemahan}`;
  }

  // Bacakan satu ayat sesuai mode: arab | arab_terjemah | terjemah
  function bacaAyatDenganMode(ayat, mode, selesai) {
    if (mode === 'arab') return putarTilawah(ayat, selesai);
    if (mode === 'arab_terjemah') return putarTilawah(ayat, () => ucapkanTeks(teksTerjemahan(ayat), selesai, bahasaTts(ayat)));
    return ucapkanTeks(teksTerjemahan(ayat), selesai, bahasaTts(ayat));
  }

  function bacaSatuAyat(nomor, mode) {
    hentikanVoice();
    const ayat = daftarAyatAktif.find(a => a.nomor === nomor);
    if (!ayat) return;
    mode = mode || 'terjemah';
    sorotAyatAktif(nomor, false);
    perbaruiUiKontrolVoice(true, (mode === 'terjemah' ? 'Membacakan terjemahan ayat ' : 'Tilawah ayat ') + nomor + '...');
    bacaAyatDenganMode(ayat, mode, () => { hapusSorotanAyat(); perbaruiUiKontrolVoice(false, 'Selesai membacakan'); });
  }

  function mulaiBacaSemuaAyat() {
    if (!daftarAyatAktif.length) return;
    hentikanVoice();
    sedangMembacaSemua = true;
    indexBacaBerjalan = 0;
    prosesBacaBerurutan();
  }

  function prosesBacaBerurutan() {
    if (!sedangMembacaSemua || indexBacaBerjalan >= daftarAyatAktif.length) {
      hentikanVoice();
      $('status-voice-teks').textContent = 'Pembacaan bab selesai';
      return;
    }
    const ayat = daftarAyatAktif[indexBacaBerjalan];
    const mode = modeBaca();
    sorotAyatAktif(ayat.nomor, true);
    perbaruiUiKontrolVoice(true, `${mode === 'terjemah' ? 'Membacakan' : 'Tilawah'} ayat ${ayat.nomor} dari ${daftarAyatAktif.length}...`);
    bacaAyatDenganMode(ayat, mode, () => { if (sedangMembacaSemua) { indexBacaBerjalan++; prosesBacaBerurutan(); } });
  }

  function jedaAtauLanjutVoice() {
    const btn = $('btn-jeda-voice');
    const setBtn = (jeda) => { btn.innerHTML = jeda ? '<i class="fa-solid fa-play"></i> Lanjut' : '<i class="fa-solid fa-pause"></i> Jeda'; $('status-voice-teks').textContent = jeda ? 'Bacaan dijeda' : 'Melanjutkan bacaan...'; };
    if (sedangTilawah) {
      if (audioTilawah.paused) { audioTilawah.play().catch(() => {}); setBtn(false); } else { audioTilawah.pause(); setBtn(true); }
      return;
    }
    if (!('speechSynthesis' in window)) return;
    if (window.speechSynthesis.paused) { window.speechSynthesis.resume(); setBtn(false); }
    else if (window.speechSynthesis.speaking) { window.speechSynthesis.pause(); setBtn(true); }
  }

  function hentikanVoice() {
    sesiBaca++;
    sedangMembacaSemua = false;
    sedangTilawah = false;
    audioTilawah.onended = null; audioTilawah.onerror = null;
    try { audioTilawah.pause(); } catch (e) {}
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    hapusSorotanAyat();
    perbaruiUiKontrolVoice(false, 'Siap membacakan');
  }

  function ubahKecepatanVoice() { kecepatanBaca = parseFloat($('select-kecepatan-voice').value) || 0.95; }

  function perbaruiUiKontrolVoice(aktif, status) {
    $('status-voice-teks').textContent = status;
    $('btn-baca-semua').classList.toggle('hidden', aktif);
    $('btn-jeda-voice').classList.toggle('hidden', !aktif);
    $('btn-stop-voice').classList.toggle('hidden', !aktif);
    if (aktif) $('btn-jeda-voice').innerHTML = '<i class="fa-solid fa-pause"></i> Jeda';
  }

  function sorotAyatAktif(nomor, gulir) {
    hapusSorotanAyat();
    const el = $(`ayat-${nomor}`);
    if (el) { el.classList.add('ayat-sedang-dibaca'); if (gulir) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  }
  function hapusSorotanAyat() { document.querySelectorAll('#rlg .ayat-sedang-dibaca').forEach(el => el.classList.remove('ayat-sedang-dibaca')); }

  // =========================================================================
  // 2. KONFIGURASI 6 KITAB SUCI
  // =========================================================================
  const konfigurasiKitab = [
    { id: 'islam', agama: 'Islam', namaKitab: 'Al-Qur\'an Al-Karim', subJudulSampul: '114 Surah • Arab, Latin & Terjemahan',
      kutipan: 'Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan.', sumberKutipan: 'QS. Al-‘Alaq: 1', sumberApi: 'EQuran.id API v2',
      ikon: 'fa-book-quran', ikonOrnamen: 'fa-star-and-crescent', kelasEmblem: '',
      gradienSampul: 'bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-900', warnaPita: 'bg-amber-300', warnaHeader: 'bg-emerald-700',
      warnaBadge: 'bg-emerald-100 text-emerald-800', fontAsli: 'font-arab text-right text-2xl md:text-3xl', bahasaTerjemahan: 'id', fitur: 'Tilawah & Suara' },
    { id: 'kristen', agama: 'Kristen Protestan', agamaPendek: 'Kristen', namaKitab: 'Alkitab (PL & PB)', subJudulSampul: '66 Kitab • Terjemahan Baru',
      kutipan: 'Firman-Mu itu pelita bagi kakiku dan terang bagi jalanku.', sumberKutipan: 'Mazmur 119:105', sumberApi: 'Bolls.life Open Bible API (TB)',
      ikon: 'fa-book-bible', ikonOrnamen: 'fa-cross', kelasEmblem: '',
      gradienSampul: 'bg-gradient-to-br from-blue-900 via-blue-800 to-sky-900', warnaPita: 'bg-sky-300', warnaHeader: 'bg-blue-700',
      warnaBadge: 'bg-blue-100 text-blue-800', fontAsli: '', bahasaTerjemahan: 'id', fitur: 'Suara Pembaca' },
    { id: 'katolik', agama: 'Katolik', namaKitab: 'Alkitab Katolik', subJudulSampul: 'Perjanjian Lama & Baru',
      kutipan: 'Kasihilah sesamamu manusia seperti dirimu sendiri.', sumberKutipan: 'Matius 22:39', sumberApi: 'Bolls.life Open Bible API (TB)',
      ikon: 'fa-cross', ikonOrnamen: 'fa-dove', kelasEmblem: '',
      gradienSampul: 'bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-950', warnaPita: 'bg-amber-300', warnaHeader: 'bg-indigo-700',
      warnaBadge: 'bg-indigo-100 text-indigo-800', fontAsli: '', bahasaTerjemahan: 'id', fitur: 'Suara Pembaca' },
    { id: 'hindu', agama: 'Hindu', namaKitab: 'Bhagavad Gita', subJudulSampul: '18 Adhyaya • 700 Sloka',
      kutipan: 'Engkau berhak atas kewajibanmu, tetapi tidak atas hasil dari perbuatanmu.', sumberKutipan: 'Bhagavad Gita 2.47', sumberApi: 'Vedic Scriptures · terjemahan Indonesia otomatis',
      ikon: 'fa-om', ikonOrnamen: 'fa-sun', kelasEmblem: '',
      gradienSampul: 'bg-gradient-to-br from-orange-700 via-amber-600 to-red-800', warnaPita: 'bg-yellow-300', warnaHeader: 'bg-orange-600',
      warnaBadge: 'bg-orange-100 text-orange-800', fontAsli: 'font-sanskerta text-left text-xl md:text-2xl bg-orange-50/60 p-3 rounded-lg border border-orange-100', bahasaTerjemahan: 'id', fitur: 'Suara Pembaca' },
    { id: 'buddha', agama: 'Buddha', namaKitab: 'Dhammapada', subJudulSampul: '26 Vagga • 423 Syair Pali',
      kutipan: 'Kebencian tidak akan berakhir bila dibalas kebencian; kebencian akan berakhir oleh cinta kasih.', sumberKutipan: 'Dhammapada 5', sumberApi: 'SuttaCentral · terjemahan Indonesia otomatis',
      ikon: 'fa-dharmachakra', ikonOrnamen: 'fa-dharmachakra', kelasEmblem: 'emblem-buddha',
      gradienSampul: 'bg-gradient-to-br from-amber-700 via-yellow-600 to-amber-900', warnaPita: 'bg-red-500', warnaHeader: 'bg-amber-600',
      warnaBadge: 'bg-amber-100 text-amber-800', fontAsli: 'italic text-left text-base md:text-lg font-medium bg-amber-50/70 p-3 rounded-lg border border-amber-100 text-amber-950', bahasaTerjemahan: 'id', fitur: 'Suara Pembaca' },
    { id: 'khonghucu', agama: 'Khonghucu', namaKitab: 'Si Shu - Lun Yu', subJudulSampul: '20 Bab Sabda Suci',
      kutipan: 'Apa yang diri sendiri tiada inginkan, janganlah diberikan kepada orang lain.', sumberKutipan: 'Lun Yu XV:24', sumberApi: 'Chinese Classics · terjemahan Indonesia otomatis',
      ikon: 'fa-book-open', ikonOrnamen: 'fa-yin-yang', kelasEmblem: '',
      gradienSampul: 'bg-gradient-to-br from-red-800 via-rose-800 to-red-950', warnaPita: 'bg-amber-300', warnaHeader: 'bg-red-700',
      warnaBadge: 'bg-red-100 text-red-800', fontAsli: 'font-mandarin text-left text-xl md:text-2xl bg-red-50/50 p-3 rounded-lg border border-red-100', bahasaTerjemahan: 'id', fitur: 'Suara Pembaca' }
  ];

  // Pola bunga kehidupan pada sampul (motif lintas tradisi)
  const polaSampul = `<svg class="book-cover-pola" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="1"><circle cx="50" cy="50" r="16"/><circle cx="66" cy="50" r="16"/><circle cx="34" cy="50" r="16"/><circle cx="58" cy="36.1" r="16"/><circle cx="42" cy="36.1" r="16"/><circle cx="58" cy="63.9" r="16"/><circle cx="42" cy="63.9" r="16"/><circle cx="50" cy="50" r="32"/></g></svg>`;

  function renderGridKitab() {
    if (!$('grid-kitab')) return;
    $('grid-kitab').innerHTML = konfigurasiKitab.map((k, idx) => (hanya && k.id !== hanya) ? '' : `
      <div class="book-scene">
        <div id="book-card-${idx}" data-idx="${idx}" role="button" tabindex="0" aria-label="Buka ${esc(k.namaKitab)} (${esc(k.agama)})" class="book-wrapper">
          <div class="book-pages">
            <div class="border-b border-slate-200 pb-2">
              <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Lembaran Pembuka</span>
              <p class="text-[11px] sm:text-xs italic text-slate-700 mt-1 leading-relaxed">“${esc(k.kutipan)}”</p>
            </div>
            <div class="flex items-center justify-between pt-2">
              <span class="text-[10px] sm:text-[11px] font-semibold text-teal-700"><i class="fa-solid fa-volume-high mr-1"></i>${esc(k.fitur)}</span>
              <span class="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs shadow"><i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </div>
          <div class="book-cover ${k.gradienSampul}">
            ${polaSampul}
            <div class="book-cover-frame"></div>
            <div class="absolute -bottom-1 right-5 sm:right-7 w-3 sm:w-3.5 h-7 sm:h-8 ${k.warnaPita} rounded-t-sm shadow opacity-90"></div>
            <div class="flex items-center justify-between relative z-10 gap-1">
              <span class="text-[9px] sm:text-[11px] font-bold uppercase tracking-widest bg-black/25 px-2 sm:px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/15 truncate"><span class="sm:hidden">${esc(k.agamaPendek || k.agama)}</span><span class="hidden sm:inline">${esc(k.agama)}</span></span>
              <i class="fa-solid ${k.ikonOrnamen} text-white/40 text-sm sm:text-lg shrink-0"></i>
            </div>
            <div class="my-auto text-center relative z-10 px-1 sm:px-2">
              <div class="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-3 rounded-2xl bg-white/15 border border-amber-200/40 flex items-center justify-center text-2xl sm:text-3xl shadow-inner rlg-emblem ${k.kelasEmblem}">
                <i class="fa-solid ${k.ikon}"></i>
              </div>
              <h3 class="text-[15px] sm:text-xl font-bold tracking-tight text-white leading-snug">${esc(k.namaKitab)}</h3>
              <p class="text-[10px] sm:text-xs text-white/80 mt-1 font-medium leading-snug">${esc(k.subJudulSampul)}</p>
            </div>
            <div class="relative z-10 hidden sm:flex items-center justify-between text-[11px] text-white/75 border-t border-white/15 pt-2.5 pr-7">
              <span><i class="fa-solid fa-headphones mr-1"></i>${esc(k.fitur)}</span>
              <span class="font-semibold text-white/90">Buka <i class="fa-solid fa-chevron-right text-[9px] ml-0.5"></i></span>
            </div>
          </div>
        </div>
      </div>`).join('');
    document.querySelectorAll('#grid-kitab .book-wrapper').forEach(el => {
      const idx = parseInt(el.dataset.idx, 10);
      el.addEventListener('click', () => klikBukuKitab(idx));
      el.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); klikBukuKitab(idx); } });
    });
  }

  function klikBukuKitab(index) {
    const el = $(`book-card-${index}`);
    el.classList.add('is-opening');
    setTimeout(() => { el.classList.remove('is-opening'); bukaModalKitab(index); }, 280);
  }

  // Kutipan kebajikan bergilir (6 agama)
  let idxKutip = 0, timerKutip = null;
  function tampilKutipan(i) {
    idxKutip = (i + konfigurasiKitab.length) % konfigurasiKitab.length;
    const k = konfigurasiKitab[idxKutip], wadah = $('rlg-kutip');
    wadah.classList.add('ganti');
    setTimeout(() => {
      $('rlg-kutip-teks').textContent = '“' + k.kutipan + '”';
      $('rlg-kutip-sumber').textContent = k.sumberKutipan + ' · ' + k.agama;
      wadah.classList.remove('ganti');
    }, 350);
    document.querySelectorAll('#rlg-kutip-titik button').forEach((b, j) => { b.classList.toggle('aktif', j === idxKutip); b.setAttribute('aria-current', j === idxKutip ? 'true' : 'false'); });
  }
  function mulaiKutipan() {
    if (!$('rlg-kutip')) return;
    $('rlg-kutip-titik').innerHTML = konfigurasiKitab.map((k, j) => `<button type="button" class="rlg-titik" aria-label="Kutipan ${esc(k.agama)}"></button>`).join('');
    document.querySelectorAll('#rlg-kutip-titik button').forEach((b, j) => b.addEventListener('click', () => { tampilKutipan(j); aturUlangTimer(); }));
    tampilKutipan(0);
    aturUlangTimer();
  }
  function aturUlangTimer() {
    clearInterval(timerKutip);
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timerKutip = setInterval(() => { if (!document.hidden) tampilKutipan(idxKutip + 1); }, 7000);
  }

  function tampilkanLoading(pesan) {
    $('konten-ayat').innerHTML = `<div class="text-center py-16 text-slate-500"><i class="fa-solid fa-circle-notch fa-spin text-3xl mb-3 text-teal-600"></i><p class="text-sm font-medium">${esc(pesan)}</p></div>`;
  }

  function tampilkanErrorApi(pesan, urlSumber) {
    daftarAyatAktif = [];
    $('select-ayat').innerHTML = '';
    $('info-jumlah-ayat').textContent = 'Menampilkan 0 ayat/pasal';
    $('konten-ayat').innerHTML = `
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-900 space-y-2">
        <p class="font-bold"><i class="fa-solid fa-triangle-exclamation mr-1.5"></i>Kendala Koneksi ke Server Sumber Kitab</p>
        <p>${esc(pesan)} Periksa koneksi internet Anda lalu coba lagi.</p>
        ${urlSumber ? `<p class="text-xs text-amber-700 break-all">Sumber: <code>${esc(urlSumber)}</code></p>` : ''}
        <button type="button" id="btn-coba-lagi" class="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold"><i class="fa-solid fa-rotate-right"></i> Coba lagi</button>
      </div>`;
    $('btn-coba-lagi').addEventListener('click', onUbahSelectUtama);
  }

  async function ambilJson(url, ms = 20000) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally { clearTimeout(t); }
  }

  // Muat langsung dari sumber; bila gagal (jaringan/CSP hosting), pakai cadangan server sendiri
  async function ambilJsonCadangan(urlLangsung, qsCadangan, ms) {
    try { return await ambilJson(urlLangsung, ms); }
    catch (e) { return await ambilJson(`${apiDasar}?${qsCadangan}`, ms || 30000); }
  }

  async function bukaModalKitab(index) {
    if (!konfigurasiKitab[index] || (hanya && konfigurasiKitab[index].id !== hanya)) return;
    hentikanVoice();
    kitabAktif = konfigurasiKitab[index];
    muatSuara();

    $('modal-header').className = `rlg-kepala-modal px-5 py-3.5 ${kitabAktif.warnaHeader} text-white flex items-center justify-between shrink-0`;
    $('modal-icon').className = `fa-solid ${kitabAktif.ikon}`;
    $('modal-title').textContent = kitabAktif.namaKitab;
    $('modal-subtitle').textContent = `${kitabAktif.agama} • Sumber: ${kitabAktif.sumberApi}`;
    $('input-cari').value = '';
    ['select-utama', 'select-kedua', 'select-ayat'].forEach(id => { $(id).innerHTML = ''; });   // jangan tampilkan pilihan kitab sebelumnya
    $('wadah-tilawah').classList.toggle('hidden', !isIslam());
    infoTerjemahan(null);
    perbaruiLabelSuara();

    $('modal-kitab').classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    const wadah2 = $('wadah-select-kedua'), l1 = $('label-select-1'), l2 = $('label-select-2');
    if (kitabAktif.id === 'islam') {
      wadah2.classList.remove('hidden'); l1.textContent = '1. Pilih Surah (1-114)'; l2.textContent = '2. Golongan Surah';
      $('select-kedua').innerHTML = `<option value="semua">Semua Surah (114)</option><option value="Mekah">Makkiyah</option><option value="Madinah">Madaniyah</option>`;
      await initApiIslam();
    } else if (kitabAktif.id === 'kristen' || kitabAktif.id === 'katolik') {
      wadah2.classList.remove('hidden'); l1.textContent = '1. Pilih Kitab (66 Kitab)'; l2.textContent = '2. Pilih Pasal';
      await initApiAlkitab();
    } else if (KITAB_OTOMATIS.includes(kitabAktif.id)) {
      wadah2.classList.add('hidden');
      l1.textContent = { hindu: '1. Pilih Adhyaya / Bab (1-18)', buddha: '1. Pilih Vagga Dhammapada (1-26)', khonghucu: '1. Pilih Bab Lun Yu (1-20)' }[kitabAktif.id];
      await initApiOtomatis();
    }
  }

  // ---------- A. ISLAM (EQURAN.ID V2) ----------
  async function initApiIslam() {
    tampilkanLoading('Menghubungkan ke EQuran.id (114 Surah)...');
    try {
      if (!cacheData.islamSurah) cacheData.islamSurah = (await ambilJsonCadangan('https://equran.id/api/v2/surat', 'kitab=islam&aksi=mentah&bab=daftar')).data;
      renderDropdownSurahIslam('semua');
      await muatSurahIslam(1);
    } catch (e) { tampilkanErrorApi('Gagal memuat daftar surah.', 'https://equran.id/api/v2/surat'); }
  }
  function renderDropdownSurahIslam(filter) {
    const list = filter === 'semua' ? cacheData.islamSurah : cacheData.islamSurah.filter(s => s.tempatTurun === filter);
    $('select-utama').innerHTML = list.map(s => `<option value="${parseInt(s.nomor, 10)}">${parseInt(s.nomor, 10)}. ${esc(s.namaLatin)} (${esc(s.arti)})</option>`).join('');
  }
  async function muatSurahIslam(nomor) {
    hentikanVoice();
    nomor = parseInt(nomor, 10) || 1;
    tampilkanLoading('Memuat ayat Arab, transliterasi, terjemahan & tilawah...');
    try {
      const data = (await ambilJsonCadangan(`https://equran.id/api/v2/surat/${nomor}`, `kitab=islam&aksi=mentah&bab=${nomor}`)).data;
      $('deskripsi-bab-aktif').innerHTML = `<strong>QS. ${esc(data.namaLatin)}</strong> (${esc(data.arti)}) • ${esc(data.tempatTurun)} • ${parseInt(data.jumlahAyat, 10)} Ayat`;
      daftarAyatAktif = data.ayat.map(a => ({ nomor: parseInt(a.nomorAyat, 10), teksAsli: a.teksArab, transliterasi: a.teksLatin, terjemahan: a.teksIndonesia, audio: a.audio || null }));
      selesaiMuatAyat();
    } catch (e) { tampilkanErrorApi('Gagal memuat isi surah.', `https://equran.id/api/v2/surat/${nomor}`); }
  }

  // ---------- B. ALKITAB (BOLLS.LIFE - TB) ----------
  async function initApiAlkitab() {
    tampilkanLoading('Menghubungkan ke Bolls.life (Alkitab Terjemahan Baru)...');
    try {
      if (!cacheData.alkitabBooks) cacheData.alkitabBooks = await ambilJsonCadangan('https://bolls.life/get-books/TB/', 'kitab=alkitab&aksi=mentah&bab=daftar');
      $('select-utama').innerHTML = cacheData.alkitabBooks.map(b =>
        `<option value="${parseInt(b.bookid, 10)}" data-chapters="${parseInt(b.chapters, 10)}">${parseInt(b.bookid, 10)}. ${esc(b.name)} (${parseInt(b.chapters, 10)} Pasal)</option>`).join('');
      isiDropdownPasalAlkitab();
      await muatPasalAlkitab();
    } catch (e) { tampilkanErrorApi('Gagal terhubung ke Bolls.life Bible API.', 'https://bolls.life/get-books/TB/'); }
  }
  function isiDropdownPasalAlkitab() {
    const opt = $('select-utama').selectedOptions[0];
    const total = parseInt(opt && opt.getAttribute('data-chapters'), 10) || 1;
    let html = '';
    for (let i = 1; i <= total; i++) html += `<option value="${i}">Pasal ${i}</option>`;
    $('select-kedua').innerHTML = html;
  }
  async function muatPasalAlkitab() {
    hentikanVoice();
    const bookId = parseInt($('select-utama').value, 10) || 1;
    const bookName = $('select-utama').selectedOptions[0].text.split(' (')[0];
    const pasal = parseInt($('select-kedua').value, 10) || 1;
    tampilkanLoading(`Memuat ${bookName} Pasal ${pasal}...`);
    try {
      const verses = await ambilJsonCadangan(`https://bolls.life/get-text/TB/${bookId}/${pasal}/`, `kitab=alkitab&aksi=mentah&bab=${bookId}&pasal=${pasal}`);
      $('deskripsi-bab-aktif').innerHTML = `<strong>${esc(bookName)} Pasal ${pasal}</strong> • Alkitab Terjemahan Baru (${verses.length} Ayat)`;
      daftarAyatAktif = verses.map(v => ({ nomor: parseInt(v.verse, 10), teksAsli: '', transliterasi: '', terjemahan: String(v.text || '').replace(/<[^>]*>?/gm, '').trim() }));
      selesaiMuatAyat();
    } catch (e) { tampilkanErrorApi('Gagal memuat pasal Alkitab.', `https://bolls.life/get-text/TB/${bookId}/${pasal}/`); }
  }

  // ---------- C. HINDU / BUDDHA / KHONGHUCU: teks + terjemahan Indonesia otomatis dari server ----------
  // Server (religius_api.php) mengunduh teks sumber, menerjemahkannya ke Bahasa Indonesia secara
  // bertahap (mesin penerjemah MyMemory) dan menyimpannya, sehingga terjemahan cukup dibuat sekali.
  const satuanAyat = () => ({ hindu: 'Sloka', buddha: 'Syair', khonghucu: 'Pasal' }[kitabAktif.id] || 'Ayat');

  function infoTerjemahan(d) {
    const el = $('rlg-info-terjemahan');
    if (!el) return;
    if (!d) { el.classList.add('hidden'); el.innerHTML = ''; return; }
    const total = d.ayat.length, siap = total - d.sisa;
    let status = '';
    if (d.sisa > 0 && d.kuota_habis) status = `<span class="text-amber-700 font-semibold"><i class="fa-solid fa-hourglass-half mr-1"></i>Kuota penerjemah harian sedang habis: ${d.sisa} ${esc(satuanAyat().toLowerCase())} sementara ditampilkan dalam bahasa sumber dan akan diterjemahkan otomatis nanti.</span>`;
    else if (d.sisa > 0) status = `<span class="text-teal-700 font-semibold"><i class="fa-solid fa-circle-notch fa-spin mr-1"></i>Menerjemahkan ke Bahasa Indonesia… ${siap}/${total}</span>`;
    el.innerHTML = `<i class="fa-solid fa-language mr-1.5"></i>Terjemahan Bahasa Indonesia dibuat oleh mesin penerjemah otomatis (${esc(d.penyedia || 'MyMemory')}), bukan terjemahan resmi.${status ? '<br>' + status : ''}`;
    el.classList.remove('hidden');
  }

  function petakanAyat(a) {
    const siap = a.id !== null && a.id !== undefined && a.id !== '';
    const zh = a.bahasa_sumber && a.bahasa_sumber.startsWith('zh');
    return {
      nomor: parseInt(a.nomor, 10), teksAsli: a.asli || '', transliterasi: a.translit || '',
      terjemahan: siap ? a.id : (zh ? '' : (a.sumber || '')),
      bahasa: siap ? 'id' : (zh ? 'zh' : 'en'),
      sumberAsing: a.sumber || ''
    };
  }

  async function initApiOtomatis() {
    const kitab = kitabAktif.id;
    tampilkanLoading('Memuat daftar bab...');
    try {
      if (!cacheData['daftar_' + kitab]) {
        const d = await ambilJson(`${apiDasar}?kitab=${encodeURIComponent(kitab)}&aksi=daftar`, 45000);
        if (!d || !d.ok || !Array.isArray(d.bab) || !d.bab.length) throw new Error('daftar');
        cacheData['daftar_' + kitab] = d.bab;
      }
      if (!kitabAktif || kitabAktif.id !== kitab) return;
      $('select-utama').innerHTML = cacheData['daftar_' + kitab].map(b =>
        `<option value="${esc(b.bab)}">${esc(b.judul)}${b.jumlah ? ` (${parseInt(b.jumlah, 10)} ${esc(satuanAyat())})` : ''}</option>`).join('');
      await muatBabOtomatis(cacheData['daftar_' + kitab][0].bab);
    } catch (e) { tampilkanErrorApi('Gagal memuat daftar bab.', ''); }
  }

  async function muatBabOtomatis(bab) {
    hentikanVoice();
    clearTimeout(timerTerjemah);
    const s = ++sesiBab, kitab = kitabAktif.id;
    tampilkanLoading('Memuat teks & terjemahan Bahasa Indonesia...');
    try {
      const d = await ambilJson(`${apiDasar}?kitab=${encodeURIComponent(kitab)}&bab=${encodeURIComponent(bab)}`, 60000);
      if (s !== sesiBab) return;
      if (!d || !d.ok) throw new Error('bab');
      const opt = $('select-utama').selectedOptions[0];
      $('deskripsi-bab-aktif').innerHTML = `<strong>${esc(kitabAktif.namaKitab)}</strong> • ${esc(opt ? opt.text : '')}`;
      daftarAyatAktif = d.ayat.map(petakanAyat);
      selesaiMuatAyat();
      infoTerjemahan(d);
      if (d.sisa > 0 && !d.kuota_habis) timerTerjemah = setTimeout(() => lanjutTerjemahan(kitab, bab, s, 1), 500);
    } catch (e) { if (s === sesiBab) tampilkanErrorApi('Gagal memuat isi bab.', ''); }
  }

  // Minta server melanjutkan terjemahan; ayat yang selesai diperbarui di tempat (tanpa menggulir ulang)
  async function lanjutTerjemahan(kitab, bab, s, putaran) {
    if (s !== sesiBab || $('modal-kitab').classList.contains('hidden') || putaran > 80) return;
    let d;
    try { d = await ambilJson(`${apiDasar}?kitab=${encodeURIComponent(kitab)}&bab=${encodeURIComponent(bab)}`, 60000); } catch (e) { d = null; }
    if (s !== sesiBab) return;
    if (!d || !d.ok) { timerTerjemah = setTimeout(() => lanjutTerjemahan(kitab, bab, s, putaran + 1), 4000); return; }
    d.ayat.forEach(a => {
      const baru = petakanAyat(a);
      const lama = daftarAyatAktif.find(x => x.nomor === baru.nomor);
      if (!lama || lama.bahasa === 'id' || baru.bahasa !== 'id') return;
      Object.assign(lama, baru);
      const el = document.querySelector(`#ayat-${baru.nomor} .teks-terjemahan`);
      if (el) { el.textContent = baru.terjemahan; el.removeAttribute('lang'); el.classList.remove('rlg-belum'); }
      const lbl = document.querySelector(`#ayat-${baru.nomor} .rlg-label-sumber`);
      if (lbl) lbl.remove();
    });
    infoTerjemahan(d);
    if (d.sisa > 0 && !d.kuota_habis) timerTerjemah = setTimeout(() => lanjutTerjemahan(kitab, bab, s, putaran + 1), 400);
  }

  // ---------- NAVIGASI & RENDER ----------
  async function onUbahSelectUtama() {
    const val = $('select-utama').value;
    $('input-cari').value = '';
    if (!kitabAktif) return;
    if (kitabAktif.id === 'islam') { if (!cacheData.islamSurah) return initApiIslam(); await muatSurahIslam(val); }
    else if (kitabAktif.id === 'kristen' || kitabAktif.id === 'katolik') { if (!cacheData.alkitabBooks) return initApiAlkitab(); isiDropdownPasalAlkitab(); await muatPasalAlkitab(); }
    else if (KITAB_OTOMATIS.includes(kitabAktif.id)) { if (!cacheData['daftar_' + kitabAktif.id]) return initApiOtomatis(); await muatBabOtomatis(val); }
  }
  async function onUbahSelectKedua() {
    const val = $('select-kedua').value;
    $('input-cari').value = '';
    if (kitabAktif.id === 'islam') { renderDropdownSurahIslam(val); const s = $('select-utama').value; if (s) await muatSurahIslam(s); }
    else if (kitabAktif.id === 'kristen' || kitabAktif.id === 'katolik') await muatPasalAlkitab();
  }

  function selesaiMuatAyat() {
    $('select-ayat').innerHTML = daftarAyatAktif.map(a => `<option value="ayat-${a.nomor}">Ayat ${a.nomor}</option>`).join('');
    renderDaftarAyat(daftarAyatAktif);
  }

  const angkaArab = (n) => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

  function renderDaftarAyat(list) {
    const wadah = $('konten-ayat');
    $('info-jumlah-ayat').textContent = `Menampilkan ${list.length} ayat/pasal`;
    if (!list.length) { wadah.innerHTML = `<div class="text-center py-12 text-slate-400 text-sm">Tidak ditemukan ayat yang sesuai dengan kata kunci pencarian.</div>`; return; }
    const islam = isIslam();
    wadah.innerHTML = list.map(a => `
      <div id="ayat-${a.nomor}" class="bg-white p-4 sm:p-5 rounded-xl border border-slate-200/90 shadow-sm hover:border-emerald-200 transition scroll-mt-4">
        <div class="flex items-center justify-between mb-3 gap-2 flex-wrap">
          <span class="inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-bold ${kitabAktif.warnaBadge}">Ayat ${a.nomor}</span>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${islam ? `<button type="button" data-aksi="tilawah" data-no="${a.nomor}" class="text-xs text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold transition" title="Dengarkan bacaan ayat berbahasa Arab"><i class="fa-solid fa-book-quran"></i> Tilawah</button>` : ''}
            <button type="button" data-aksi="dengar" data-no="${a.nomor}" class="text-xs text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold transition" title="Dengarkan suara pembaca terjemahan"><i class="fa-solid fa-volume-high"></i> ${islam ? 'Terjemahan' : 'Dengarkan'}</button>
            <button type="button" data-aksi="salin" data-no="${a.nomor}" class="text-xs text-slate-500 hover:text-slate-700 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg hover:bg-slate-100 transition" title="Salin ayat"><i class="fa-regular fa-copy"></i> Salin</button>
          </div>
        </div>
        ${a.teksAsli ? `<p class="${kitabAktif.fontAsli} text-slate-900 mb-3"${islam ? ' dir="rtl" lang="ar"' : ''}>${esc(a.teksAsli)}${islam ? ` <span class="rlg-nomor-arab">﴿${angkaArab(a.nomor)}﴾</span>` : ''}</p>` : ''}
        ${a.transliterasi ? `<p class="text-xs md:text-sm italic text-teal-700 mb-2 font-medium">${esc(a.transliterasi)}</p>` : ''}
        ${a.bahasa && a.bahasa !== 'id' ? `<span class="rlg-label-sumber inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5 mb-1.5"><i class="fa-solid fa-hourglass-half"></i> ${a.bahasa === 'zh' ? 'Terjemahan sedang disiapkan' : 'Bahasa Inggris · menunggu terjemahan'}</span>` : ''}
        <p class="text-slate-700 leading-relaxed teks-terjemahan${a.bahasa && a.bahasa !== 'id' ? ' rlg-belum' : ''}" style="font-size:${ukuranFontTerjemahan}px"${a.bahasa === 'en' ? ' lang="en"' : ''}>${esc(a.terjemahan)}</p>
      </div>`).join('');
  }

  // Delegasi klik tombol ayat (tanpa onclick inline per ayat)
  $('konten-ayat').addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-aksi]');
    if (!b) return;
    const no = parseInt(b.dataset.no, 10);
    if (b.dataset.aksi === 'tilawah') bacaSatuAyat(no, 'arab');
    else if (b.dataset.aksi === 'dengar') bacaSatuAyat(no, 'terjemah');
    else if (b.dataset.aksi === 'salin') salinAyat(no);
  });

  function lompatKeAyat() {
    const el = $($('select-ayat').value);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('ring-2', 'ring-teal-500');
    setTimeout(() => el.classList.remove('ring-2', 'ring-teal-500'), 1800);
  }

  function filterAyat() {
    const q = $('input-cari').value.toLowerCase();
    renderDaftarAyat(daftarAyatAktif.filter(a =>
      (a.terjemahan && a.terjemahan.toLowerCase().includes(q)) || (a.sumberAsing && a.sumberAsing.toLowerCase().includes(q)) || (a.transliterasi && a.transliterasi.toLowerCase().includes(q)) || (a.teksAsli && a.teksAsli.toLowerCase().includes(q))));
  }

  function ubahUkuranTeks(d) {
    ukuranFontTerjemahan = Math.min(24, Math.max(13, ukuranFontTerjemahan + d));
    document.querySelectorAll('#rlg .teks-terjemahan').forEach(el => { el.style.fontSize = ukuranFontTerjemahan + 'px'; });
  }

  let toastTimer = null;
  function tampilkanToast(pesan) {
    const t = $('toast-salin');
    t.textContent = pesan; t.classList.add('tampil');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('tampil'), 2400);
  }

  function salinAyat(nomor) {
    const ayat = daftarAyatAktif.find(a => a.nomor === nomor);
    if (!ayat) return;
    const opt = $('select-utama').selectedOptions[0];
    const teks = `${kitabAktif.namaKitab} (${opt ? opt.text : ''} - Ayat ${ayat.nomor}):\n${ayat.teksAsli ? ayat.teksAsli + '\n' : ''}${ayat.terjemahan}`;
    const ok = () => tampilkanToast(`Ayat ${nomor} berhasil disalin.`);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(teks).then(ok).catch(() => salinCadangan(teks, ok));
    else salinCadangan(teks, ok);
  }
  function salinCadangan(teks, cb) {
    const ta = document.createElement('textarea'); ta.value = teks; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); cb(); } catch (e) { tampilkanToast('Gagal menyalin.'); }
    ta.remove();
  }

  function tutupModal() {
    hentikanVoice();
    sesiBab++; clearTimeout(timerTerjemah);
    $('modal-kitab').classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('modal-kitab').classList.contains('hidden')) tutupModal(); });
  $('modal-kitab').addEventListener('click', (e) => { if (e.target.id === 'modal-kitab') tutupModal(); });
  window.addEventListener('pagehide', () => { try { audioTilawah.pause(); } catch (e) {} if ('speechSynthesis' in window) window.speechSynthesis.cancel(); });

  // Fungsi yang dipanggil atribut onchange/onclick di markup
  Object.assign(window, { onUbahSelectUtama, onUbahSelectKedua, lompatKeAyat, filterAyat, mulaiBacaSemuaAyat, jedaAtauLanjutVoice,
    hentikanVoice, ubahKecepatanVoice, ubahUkuranTeks, tutupModal, perbaruiLabelSuara });

  // Tombol pembuka langsung: <button data-buka-kitab="islam">
  document.querySelectorAll('[data-buka-kitab]').forEach(el => el.addEventListener('click', (ev) => {
    ev.preventDefault();
    const idx = konfigurasiKitab.findIndex(k => k.id === el.dataset.bukaKitab);
    if (idx >= 0) bukaModalKitab(idx);
  }));

  renderGridKitab();
  mulaiKutipan();
})();
