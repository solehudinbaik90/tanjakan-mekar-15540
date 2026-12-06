// Slider utama + hitung mundur hari besar + cuaca + tombol survei/antikorupsi.
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function HeroSlider() {
  return (
    <section className="hero-slider" id="heroSlider">
      <div className="hero-topbar">
        <div className="hero-kiri">
          <div className="skm-btn-wrap" id="skmBtnWrap"><Link to="/survey-skm" className="skm-btn" aria-label="Survey Kepuasan (SKM)"> <span className="skm-ic"><i className="fa-solid fa-face-smile-beam"></i></span> <span className="skm-tx"><small>Bagaimana pelayanan kami?</small><b>Survey Kepuasan</b></span> <i className="fa-solid fa-chevron-right skm-arrow"></i> </Link></div>
          <Link to="/desa-antikorupsi" className="dak-cap" aria-label="Desa Anti Korupsi - buka Portal Desa Antikorupsi">
            <span className="dak-segel" aria-hidden="true">
              <svg className="dak-cincin" viewBox="0 0 60 60">
                <defs><path id="dakLingkar" d="M30,30 m-21,0 a21,21 0 1,1 42,0 a21,21 0 1,1 -42,0"></path></defs>
                <text>
                  <textPath href="#dakLingkar" startOffset="0">Desa Anti Korupsi • Integritas •</textPath>
                </text>
              </svg>
              <i className="fa-solid fa-shield-halved"></i>
            </span>
            <span className="dak-tx"><b>Desa Anti Korupsi</b><small>Bersih<i>•</i>Transparan<i>•</i>Akuntabel</small></span> <i className="fa-solid fa-chevron-right dak-panah"></i>
          </Link>
        </div>
        <div className="countdown-hari-besar" id="countdownHariBesar" style={{ "--warna-tema-hb": "#0d18af" }}>
          <div className="countdown-judul">Ramadan 1448 H (Puasa)</div>
          <div className="countdown-timer" id="countdownTimerBody">
            <div className="countdown-item"><span id="cdHari">00</span><small>Hari</small></div>
            <div className="countdown-item"><span id="cdJam">00</span><small>Jam</small></div>
            <div className="countdown-item"><span id="cdMenit">00</span><small>Menit</small></div>
            <div className="countdown-item"><span id="cdDetik">00</span><small>Detik</small></div>
          </div>
        </div>
      </div>
      <div className="duka-flower-layer" id="lapisanBungaDukaFull"></div>
      <div className="duka-ticker-bar" id="dukaTickerBar">
        <div className="duka-ticker-label"><i className="fa-solid fa-heart-crack"></i> Berita Duka</div>
        <div className="duka-ticker-viewport">
          <div className="duka-ticker-track" id="dukaTickerTrack"><span>Turut berduka cita atas meninggalnya <b>ABASIA</b> dalam usia <b>42 tahun</b> pada <b>28 Jul 2026</b> pukul <b>20:00 WIB</b> di RSUD — Dusun 01 RT 002/RW. Semoga husnul khotimah, amal ibadahnya diterima, dan keluarga yang ditinggalkan diberi ketabahan.</span> <span className="pemisah-duka">✦</span> <span>Turut berduka cita atas meninggalnya <b>ABASIA</b> dalam usia <b>42 tahun</b> pada <b>28 Jul 2026</b> pukul <b>20:00 WIB</b> di RSUD — Dusun 01 RT 002/RW. Semoga husnul khotimah, amal ibadahnya diterima, dan keluarga yang ditinggalkan diberi ketabahan.</span> <span className="pemisah-duka">✦</span></div>
        </div>
        <button type="button" className="duka-ticker-close" onClick={h("document.getElementById('dukaTickerBar').style.display='none'; document.getElementById('lapisanBungaDukaFull').style.display='none'; document.getElementById('heroSlider').classList.add('duka-tutup');")} title="Tutup"> <i className="fa-solid fa-xmark"></i> </button>
      </div>
      <div className="hero-slide active" style={{ backgroundImage: "url('assets/img/_kecil/w1600/slider_slider_1796201777_f4a40a95_73aeb2.webp')" }}></div>
      <div className="hero-slide " style={{ backgroundImage: "url('assets/img/_kecil/w1600/slider_slider_1796201560_fe6721df_68f5f0.webp')" }}></div>
      <div className="hero-slide " style={{ backgroundImage: "url('assets/img/slider/slider_1796202134_d2f21666.webp')" }}></div>
      <div className="hero-content">
        <h1 className="visually-hidden">Website Resmi Pemerintah DESA Tanjakan Mekar</h1>
        <div id="slideTitle" style={{ margin: "0 0 8px" }}></div>
        <p id="slideDesc">Untuk Indonesia Maju</p>
      </div>
      <div className="slider-dots"><button className="slider-dot active" data-slide="0"></button> <button className="slider-dot " data-slide="1"></button> <button className="slider-dot " data-slide="2"></button></div>
      <button className="slider-nav prev" onClick={h("changeSlide(-1)")}><i className="fa-solid fa-chevron-left"></i></button> <button className="slider-nav next" onClick={h("changeSlide(1)")}><i className="fa-solid fa-chevron-right"></i></button>
      <div className="hero-cuaca-bawah">
        <div id="cg_dd1834ed_wrap" className="cg-wrap">
          <div id="cg_dd1834ed_pill" className="" onClick={h("cgToggle_cg_dd1834ed()")}><i className="fa-solid fa-cloud cg-ikon-cuaca cg-anim-berawan"></i> <span className="cg-suhu">32°C</span> <i className="fa-solid fa-chevron-down cg-chev"></i></div>
          <div id="cg_dd1834ed_panel">
            <div className="cg-sec">
              <div className="cg-sec-title"><i className="fa-solid fa-cloud-sun"></i>Cuaca Saat Ini</div>
              <div className="cg-cuaca-row">
                <i className="fa-solid fa-cloud cg-cuaca-ikon cg-anim-berawan"></i>
                <div>
                  <div className="cg-cuaca-suhu">32°C</div>
                  <div className="cg-cuaca-desk">Berawan Tebal</div>
                </div>
              </div>
              <div className="cg-cuaca-angin"><i className="fa-solid fa-wind"></i>Angin 2 km/jam</div>
              <div className="cg-cuaca-lokasi"><i className="fa-solid fa-location-dot me-1"></i>DESA PEKUNCEN, Kec. KROYA, CILACAP <span className="cg-lokasi-sub">JAWA TENGAH</span></div>
            </div>
            <div className="cg-sec">
              <div className="cg-sec-title"><i className="fa-solid fa-hill-rockslide"></i>Info Gempa Terkini (BMKG)</div>
              <div className="cg-gempa-row">
                <div className="cg-gempa-mag cg-kecil">M4.4</div>
                <div>
                  <div className="cg-gempa-wilayah">Pusat gempa berada di laut 73 km barat Seluma</div>
                  <div className="cg-gempa-meta">04 Des 2026 · 17:07:59 WIB<br /> Kedalaman 25 km</div>
                  <span className="cg-gempa-jarak"><i className="fa-solid fa-ruler me-1"></i>±577 km dari desa</span>
                </div>
              </div>
            </div>
            <div className="cg-footer"><a href="https://www.bmkg.go.id/" target="_blank" rel="noopener">Sumber: Open-Meteo &amp; BMKG</a></div>
          </div>
        </div>
      </div>
    </section>
  );
}
