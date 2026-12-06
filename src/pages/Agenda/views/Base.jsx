// Tampilan hasil konversi otomatis dari bundle: agenda/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="agp">
          <div className="agp-hero">
            <div className="container">
              <h1><i className="fa-solid fa-calendar-days me-2"></i>Agenda tanjakan Mekar</h1>
              <p>Jadwal kegiatan dan acara desa yang akan datang.</p>
            </div>
          </div>
          <div className="container agp-wrap">
            <nav className="agp-tabs" aria-label="Pilih agenda"> <Link to="/agenda" className="aktif">Akan Datang<span className="n">(1)</span></Link> <Link to="/agenda?tab=lewat" className="">Sudah Lewat<span className="n">(4)</span></Link> </nav>
            <div className="agp-bulan">Desember 2026</div>
            <div className="agp-list">
              <article className="agp-item" style={{ "--ag-w": "#0891b2" }}>
                <div className="agp-tgl" aria-hidden="true">
                  <div className="b">DES</div>
                  <div className="h">31</div>
                  <div className="d">Kam</div>
                </div>
                <div style={{ minWidth: "0" }}>
                  <div className="agp-chips"><span className="agp-chip" style={{ background: "#eef2f7", color: "#0891b2" }}><i className="fa-solid fa-person-digging"></i>Kegiatan</span> <span className="agp-chip" style={{ background: "#f1f5f9", color: "#475569" }}>26 hari lagi</span></div>
                  <h2 className="agp-judul">Menyambut tahun baru 2027</h2>
                  <ul className="agp-meta">
                    <li><i className="fa-regular fa-calendar"></i>Kamis, 31 Desember 2026</li>
                    <li><i className="fa-regular fa-clock"></i>20:00 – 22:00 WIB</li>
                    <li><i className="fa-solid fa-location-dot"></i>Kantor Desa</li>
                    <li><i className="fa-solid fa-user-tie"></i>Pemerintah desa</li>
                  </ul>
                  <p className="agp-ket">Menyambut tahun baru 2027</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
