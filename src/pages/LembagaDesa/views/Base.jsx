// Tampilan hasil konversi otomatis dari bundle: lembaga_desa/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="ld">
          <section className="ld-hero">
            <div className="container">
              <nav className="ld-crumb" aria-label="breadcrumb"><Link to="/">Beranda</Link> / Lembaga DESA</nav>
              <span className="ld-eyebrow"><i className="fa-solid fa-building-columns"></i>Kelembagaan</span>
              <h1>Lembaga Desa Tanjakan Mekar</h1>
              <p>Lembaga dan organisasi kemasyarakatan yang bermitra dengan pemerintah desa. Lihat struktur organisasi dan laporan kegiatan masing-masing lembaga.</p>
              <div className="ld-cari"><i className="fa-solid fa-magnifying-glass"></i><input type="search" id="ldCari" placeholder="Cari lembaga (mis. PKK, BPD, Karang Taruna)..." aria-label="Cari lembaga" autoComplete="off" /></div>
            </div>
          </section>
          <div className="container">
            <div className="ld-kpi">
              <div className="ld-k">
                <span className="ld-k-ic" style={{ background: "#f5f3ff", color: "#6d28d9" }}><i className="fa-solid fa-building-columns"></i></span>
                <div style={{ minWidth: "0" }}><b>6</b><small>Lembaga terdaftar</small></div>
              </div>
              <div className="ld-k">
                <span className="ld-k-ic" style={{ background: "#eff6ff", color: "#1d4ed8" }}><i className="fa-solid fa-user-tie"></i></span>
                <div style={{ minWidth: "0" }}><b>17</b><small>Total pengurus</small></div>
              </div>
              <div className="ld-k">
                <span className="ld-k-ic" style={{ background: "#ecfdf5", color: "#047857" }}><i className="fa-solid fa-file-lines"></i></span>
                <div style={{ minWidth: "0" }}><b>3</b><small>Total laporan kegiatan</small></div>
              </div>
              <div className="ld-k">
                <span className="ld-k-ic" style={{ background: "#fff7ed", color: "#c2410c" }}><i className="fa-solid fa-bolt"></i></span>
                <div style={{ minWidth: "0" }}><b>1<span style={{ fontSize: ".75rem", color: "#94a3b8", fontWeight: "700" }}> / 6</span></b><small>Lembaga aktif melapor · terakhir 17 Nov 2026</small></div>
              </div>
            </div>
            <div className="ld-h">
              <h2><i className="fa-solid fa-people-group"></i>Daftar Lembaga</h2>
              <small id="ldInfo">6 lembaga</small>
            </div>
            <div className="ld-grid" id="ldGrid">
              <Link to="/lembaga-desa?lembaga=bpd" className="ld-card ld-rv" style={{ "--d": "0", "--c1": "#2563eb", "--c2": "#7c3aed", "--f": "-0s" }} data-cari="badan permusyawaratan desa bpd">
                <div className="ld-in">
                  <span className="ld-glare" aria-hidden="true"></span>
                  <div className="ld-card-top">
                    <span className="ld-logo"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983269_7ebdafc9.webp" alt="" loading="lazy" /></span>
                    <div className="ld-card-t"><b>Badan Permusyawaratan Desa</b><span className="ld-sing">BPD</span></div>
                  </div>
                  <div className="ld-ketua" title="Ketua"><i className="fa-solid fa-crown"></i>NURDIN</div>
                  <div className="ld-stat"><span><b>5</b>Pengurus</span> <span><b>0</b>Laporan</span></div>
                  <div className="ld-akhir"><span className="dot "></span>Belum ada laporan kegiatan</div>
                  <span className="ld-cta">Profil &amp; laporan <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/lembaga-desa?lembaga=bumdes" className="ld-card ld-rv" style={{ "--d": "1", "--c1": "#0891b2", "--c2": "#10b981", "--f": "-1.5s" }} data-cari="badan usaha milik desa bumdes">
                <div className="ld-in">
                  <span className="ld-glare" aria-hidden="true"></span>
                  <div className="ld-card-top">
                    <span className="ld-logo"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1786849191_781.png" alt="" loading="lazy" /></span>
                    <div className="ld-card-t"><b>Badan Usaha Milik Desa</b><span className="ld-sing">BUMDes</span></div>
                  </div>
                  <div className="ld-stat"><span><b>0</b>Pengurus</span> <span><b>0</b>Laporan</span></div>
                  <div className="ld-akhir"><span className="dot "></span>Belum ada laporan kegiatan</div>
                  <span className="ld-cta">Profil &amp; laporan <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/lembaga-desa?lembaga=karang-taruna" className="ld-card ld-rv" style={{ "--d": "2", "--c1": "#db2777", "--c2": "#f97316", "--f": "-3s" }} data-cari="karang taruna karang taruna">
                <div className="ld-in">
                  <span className="ld-glare" aria-hidden="true"></span>
                  <div className="ld-card-top">
                    <span className="ld-logo"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1786849232_236.png" alt="" loading="lazy" /></span>
                    <div className="ld-card-t"><b>KARANG TARUNA</b></div>
                  </div>
                  <div className="ld-stat"><span><b>0</b>Pengurus</span> <span><b>0</b>Laporan</span></div>
                  <div className="ld-akhir"><span className="dot "></span>Belum ada laporan kegiatan</div>
                  <span className="ld-cta">Profil &amp; laporan <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/lembaga-desa?lembaga=lpm" className="ld-card ld-rv" style={{ "--d": "3", "--c1": "#7c3aed", "--c2": "#ec4899", "--f": "-4.5s" }} data-cari="lembaga pemberdayaan masyarakat lpm">
                <div className="ld-in">
                  <span className="ld-glare" aria-hidden="true"></span>
                  <div className="ld-card-top">
                    <span className="ld-logo"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983236_266e7f8b.jpg" alt="" loading="lazy" /></span>
                    <div className="ld-card-t"><b>LEMBAGA PEMBERDAYAAN MASYARAKAT</b><span className="ld-sing">LPM</span></div>
                  </div>
                  <div className="ld-stat"><span><b>0</b>Pengurus</span> <span><b>0</b>Laporan</span></div>
                  <div className="ld-akhir"><span className="dot "></span>Belum ada laporan kegiatan</div>
                  <span className="ld-cta">Profil &amp; laporan <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/lembaga-desa?lembaga=satlinmas" className="ld-card ld-rv" style={{ "--d": "4", "--c1": "#059669", "--c2": "#84cc16", "--f": "-0s" }} data-cari="satlinmas linmas">
                <div className="ld-in">
                  <span className="ld-glare" aria-hidden="true"></span>
                  <div className="ld-card-top">
                    <span className="ld-logo"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983246_d08b9f6b.png" alt="" loading="lazy" /></span>
                    <div className="ld-card-t"><b>SATLINMAS</b><span className="ld-sing">LINMAS</span></div>
                  </div>
                  <div className="ld-ketua" title="Ketua"><i className="fa-solid fa-crown"></i>AMBO</div>
                  <div className="ld-stat"><span><b>4</b>Pengurus</span> <span><b>0</b>Laporan</span></div>
                  <div className="ld-akhir"><span className="dot "></span>Belum ada laporan kegiatan</div>
                  <span className="ld-cta">Profil &amp; laporan <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>
              <Link to="/lembaga-desa?lembaga=tp-pkk" className="ld-card ld-rv" style={{ "--d": "5", "--c1": "#ea580c", "--c2": "#eab308", "--f": "-1.5s" }} data-cari="tim penggerak pkk tp-pkk">
                <div className="ld-in">
                  <span className="ld-glare" aria-hidden="true"></span>
                  <div className="ld-card-top">
                    <span className="ld-logo"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="" loading="lazy" /></span>
                    <div className="ld-card-t"><b>TIM PENGGERAK PKK</b><span className="ld-sing">TP-PKK</span></div>
                  </div>
                  <div className="ld-ketua" title="Ketua"><i className="fa-solid fa-crown"></i>ALMAIDA</div>
                  <div className="ld-stat"><span><b>8</b>Pengurus</span> <span><b>3</b>Laporan</span></div>
                  <div className="ld-akhir"><span className="dot on"></span>Kegiatan terakhir 17 Nov 2026</div>
                  <span className="ld-cta">Profil &amp; laporan <i className="fa-solid fa-arrow-right"></i></span>
                </div>
              </Link>
            </div>
            <div className="ld-kosong mt-2" id="ldTidakAda" hidden><i className="fa-solid fa-magnifying-glass"></i>Lembaga tidak ditemukan.</div>
            <div className="ld-h">
              <h2><i className="fa-solid fa-newspaper"></i>Laporan Kegiatan Terbaru</h2>
              <Link to="/laporan-kegiatan?tab=lembaga">Lihat semua <i className="fa-solid fa-arrow-right ms-1"></i></Link>
            </div>
            <div className="ld-lap-grid"><Link to="/laporan-lembaga/1068gkb" className="ld-lap ld-rv" style={{ "--d": "0" }}> <span className="ld-lap-img"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan_lembaga/kegl_1795013637_9edde0a3.webp" alt="" loading="lazy" decoding="async" /> <span className="ld-lap-tgl"><b>17</b>Nov 2026</span> </span> <span className="ld-lap-b"> <span className="ld-lap-lb"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="" />TP-PKK</span> <b className="ld-lap-j">koordinasi pengurus</b> <span className="ld-lap-d">koordinasi pengurus</span> <span className="ld-lap-m"> <span title="balai desa"><i className="fa-solid fa-location-dot"></i>balai desa</span> <span><i className="fa-solid fa-users"></i>3 peserta</span> </span> <span className="ld-lap-cta">Baca laporan <i className="fa-solid fa-arrow-right"></i></span> </span> </Link> <Link to="/laporan-lembaga/9pdh9p" className="ld-lap ld-rv" style={{ "--d": "1" }}> <span className="ld-lap-img"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan_lembaga/kegl_1794834288_8f85e6c8.webp" alt="" loading="lazy" decoding="async" /> <span className="ld-lap-tgl"><b>16</b>Nov 2026</span> </span> <span className="ld-lap-b"> <span className="ld-lap-lb"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="" />TP-PKK</span> <b className="ld-lap-j">koordinasi pengurus</b> <span className="ld-lap-d">koorinasi pengurus PKK desa</span> <span className="ld-lap-m"> <span title="balai desa"><i className="fa-solid fa-location-dot"></i>balai desa</span> <span><i className="fa-solid fa-users"></i>5 peserta</span> </span> <span className="ld-lap-cta">Baca laporan <i className="fa-solid fa-arrow-right"></i></span> </span> </Link> <Link to="/laporan-lembaga/3jfl5b" className="ld-lap ld-rv" style={{ "--d": "2" }}> <span className="ld-lap-img"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan_lembaga/kegl_1791644551_fe1d2db1.webp" alt="" loading="lazy" decoding="async" /> <span className="ld-lap-tgl"><b>10</b>Okt 2026</span> </span> <span className="ld-lap-b"> <span className="ld-lap-lb"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="" />TP-PKK</span> <b className="ld-lap-j">Rapat koordinasi</b> <span className="ld-lap-d">balai desa tes kegiatan pkk desa,maju bersama membangun desa</span> <span className="ld-lap-m"> <span title="balai desa"><i className="fa-solid fa-location-dot"></i>balai desa</span> <span><i className="fa-solid fa-users"></i>5 peserta</span> </span> <span className="ld-lap-cta">Baca laporan <i className="fa-solid fa-arrow-right"></i></span> </span> </Link></div>
          </div>
        </div>
      </main>
    </>
  );
}
