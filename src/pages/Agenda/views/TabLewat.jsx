// Tampilan hasil konversi otomatis dari bundle: agenda/index_10qiya6.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="agp">
          <div className="agp-hero">
            <div className="container">
              <h1><i className="fa-solid fa-calendar-days me-2"></i>Agenda DESA PEKUNCEN</h1>
              <p>Jadwal kegiatan dan acara desa yang akan datang.</p>
            </div>
          </div>
          <div className="container agp-wrap">
            <nav className="agp-tabs" aria-label="Pilih agenda"> <Link to="/agenda" className="">Akan Datang<span className="n">(1)</span></Link> <Link to="/agenda?tab=lewat" className="aktif">Sudah Lewat<span className="n">(4)</span></Link> </nav>
            <div className="agp-bulan">Desember 2026</div>
            <div className="agp-list">
              <article className="agp-item" style={{ "--ag-w": "#2563eb" }}>
                <div className="agp-tgl" aria-hidden="true">
                  <div className="b">DES</div>
                  <div className="h">1</div>
                  <div className="d">Sel</div>
                </div>
                <div style={{ minWidth: "0" }}>
                  <div className="agp-chips"><span className="agp-chip" style={{ background: "#eef2f7", color: "#2563eb" }}><i className="fa-solid fa-people-group"></i>Rapat</span></div>
                  <h2 className="agp-judul">Rapat koordinasi</h2>
                  <ul className="agp-meta">
                    <li><i className="fa-regular fa-calendar"></i>Selasa, 1 Desember 2026</li>
                    <li><i className="fa-regular fa-clock"></i>08:00 – 10:00 WIB</li>
                    <li><i className="fa-solid fa-location-dot"></i>Kantor Desa</li>
                    <li><i className="fa-solid fa-user-tie"></i>Pemerintah desa</li>
                  </ul>
                  <p className="agp-ket">Rapat koordinasi</p>
                </div>
              </article>
            </div>
            <div className="agp-bulan">November 2026</div>
            <div className="agp-list">
              <article className="agp-item" style={{ "--ag-w": "#9333ea" }}>
                <div className="agp-tgl" aria-hidden="true">
                  <div className="b">NOV</div>
                  <div className="h">28</div>
                  <div className="d">Sab</div>
                </div>
                <div style={{ minWidth: "0" }}>
                  <div className="agp-chips"><span className="agp-chip" style={{ background: "#eef2f7", color: "#9333ea" }}><i className="fa-solid fa-champagne-glasses"></i>Acara</span></div>
                  <h2 className="agp-judul">Kunjungan Bapak Bupati</h2>
                  <ul className="agp-meta">
                    <li><i className="fa-regular fa-calendar"></i>Sabtu, 28 November 2026</li>
                    <li><i className="fa-regular fa-clock"></i>09:25 – 15:25 WIB</li>
                    <li><i className="fa-solid fa-location-dot"></i>Kantor Desa</li>
                    <li><i className="fa-solid fa-user-tie"></i>Pemerintah Desa</li>
                  </ul>
                  <p className="agp-ket">Kunjungan Bapak Bupati</p>
                </div>
              </article>
              <article className="agp-item" style={{ "--ag-w": "#2563eb" }}>
                <div className="agp-tgl" aria-hidden="true">
                  <div className="b">NOV</div>
                  <div className="h">14</div>
                  <div className="d">Sab</div>
                </div>
                <div style={{ minWidth: "0" }}>
                  <div className="agp-chips"><span className="agp-chip" style={{ background: "#eef2f7", color: "#2563eb" }}><i className="fa-solid fa-people-group"></i>Rapat</span></div>
                  <h2 className="agp-judul">Laporan keuangan bumdes</h2>
                  <ul className="agp-meta">
                    <li><i className="fa-regular fa-calendar"></i>Sabtu, 14 November 2026</li>
                    <li><i className="fa-regular fa-clock"></i>07:08 – 11:08 WIB</li>
                    <li><i className="fa-solid fa-location-dot"></i>Balai desa</li>
                    <li><i className="fa-solid fa-user-tie"></i>Bumdes</li>
                  </ul>
                  <p className="agp-ket">Laporan keuangan bumdes</p>
                </div>
              </article>
              <article className="agp-item" style={{ "--ag-w": "#0891b2" }}>
                <div className="agp-tgl" aria-hidden="true">
                  <div className="b">NOV</div>
                  <div className="h">12</div>
                  <div className="d">Kam</div>
                </div>
                <div style={{ minWidth: "0" }}>
                  <div className="agp-chips"><span className="agp-chip" style={{ background: "#eef2f7", color: "#0891b2" }}><i className="fa-solid fa-person-digging"></i>Kegiatan</span></div>
                  <h2 className="agp-judul">Musyawarah desa</h2>
                  <ul className="agp-meta">
                    <li><i className="fa-regular fa-calendar"></i>Kamis, 12 November 2026</li>
                    <li><i className="fa-regular fa-clock"></i>08:01 – 11:01 WIB</li>
                    <li><i className="fa-solid fa-location-dot"></i>Balai Desa</li>
                    <li><i className="fa-solid fa-user-tie"></i>BPD</li>
                  </ul>
                  <p className="agp-ket">Musyawarah desa</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
