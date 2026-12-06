// Tampilan hasil konversi otomatis dari bundle: lembaga_desa/index_3inynb.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="ld">
          <section className="ld-hero">
            <div className="container">
              <nav className="ld-crumb" aria-label="breadcrumb"><Link to="/">Beranda</Link> / <Link to="/lembaga-desa">Lembaga DESA</Link> / BUMDes</nav>
              <div className="ld-d-head">
                <div className="ld-d-logo"><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1786849191_781.png" alt="Logo Badan Usaha Milik Desa" /></div>
                <div style={{ minWidth: "0" }}>
                  <span className="ld-eyebrow"><i className="fa-solid fa-building-columns"></i>Lembaga DESA</span>
                  <h1>Badan Usaha Milik Desa</h1>
                  <div className="ld-d-meta"><span><i className="fa-solid fa-tag me-1"></i>BUMDes</span> <span><i className="fa-solid fa-gavel me-1"></i>Dasar hukum: 34556667</span></div>
                </div>
              </div>
            </div>
          </section>
          <div className="container">
            <div className="ld-kpi">
              <div className="ld-k">
                <span className="ld-k-ic" style={{ background: "#eff6ff", color: "#1d4ed8" }}><i className="fa-solid fa-user-tie"></i></span>
                <div style={{ minWidth: "0" }}><b>0</b><small>Pengurus</small></div>
              </div>
              <div className="ld-k">
                <span className="ld-k-ic" style={{ background: "#f5f3ff", color: "#6d28d9" }}><i className="fa-solid fa-file-lines"></i></span>
                <div style={{ minWidth: "0" }}><b>0</b><small>Total laporan kegiatan</small></div>
              </div>
              <div className="ld-k">
                <span className="ld-k-ic" style={{ background: "#ecfdf5", color: "#047857" }}><i className="fa-solid fa-calendar-check"></i></span>
                <div style={{ minWidth: "0" }}><b>0</b><small>Kegiatan tahun 2026</small></div>
              </div>
              <div className="ld-k">
                <span className="ld-k-ic" style={{ background: "#fff7ed", color: "#c2410c" }}><i className="fa-solid fa-clock-rotate-left"></i></span>
                <div style={{ minWidth: "0" }}><b style={{ fontSize: ".95rem" }}>-</b><small>Kegiatan terakhir</small></div>
              </div>
            </div>
            <nav className="ld-subnav" aria-label="Bagian halaman"> <Link to="/lembaga-desa?lembaga=bumdes"><i className="fa-solid fa-sitemap"></i>Struktur Organisasi<span className="c">0</span></Link> <Link to="/lembaga-desa?lembaga=bumdes"><i className="fa-solid fa-file-lines"></i>Laporan Kegiatan<span className="c">0</span></Link> <Link to="/lembaga-desa" className="ms-auto d-none d-sm-inline-flex"><i className="fa-solid fa-arrow-left"></i>Semua lembaga</Link> </nav>
            <section id="struktur" className="ld-sec">
              <div className="ld-h">
                <h2><i className="fa-solid fa-sitemap"></i>Struktur Organisasi</h2>
                <small>0 pengurus</small>
              </div>
              <div className="ld-kosong"><i className="fa-solid fa-user-group"></i>Data pengurus Badan Usaha Milik Desa belum diinput oleh admin desa.</div>
            </section>
            <section id="laporan" className="ld-sec">
              <div className="ld-h">
                <h2><i className="fa-solid fa-file-lines"></i>Laporan Kegiatan</h2>
              </div>
              <div className="ld-kosong"><i className="fa-regular fa-folder-open"></i>BUMDes belum mempublikasikan laporan kegiatan.</div>
            </section>
            <div className="ld-info">
              <i className="fa-solid fa-location-dot"></i>
              <div><b className="text-dark d-block mb-1">Alamat Kantor / Sekretariat</b>g</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
