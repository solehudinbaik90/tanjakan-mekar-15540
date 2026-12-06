// Bagian beranda: Agenda (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function Agenda() {
  return (
    <section className="section ag-section">
      <div className="section-header">
        <h2 className="section-title">Agenda DESA</h2>
        <Link to="/agenda" className="section-link">Lihat Semua <i className="fa-solid fa-arrow-right"></i></Link>
      </div>
      <div className="ag-grid">
        <article className="ag-card" style={{ "--ag-w": "#0891b2" }}>
          <div className="ag-tgl" aria-hidden="true"><span className="ag-bln">DES</span> <span className="ag-hari">31</span> <span className="ag-thn">2026</span></div>
          <div className="ag-isi">
            <div className="ag-chips"><span className="ag-kat"><i className="fa-solid fa-person-digging"></i>Kegiatan</span> <span className="ag-kapan">26 hari lagi</span></div>
            <h3 className="ag-judul">Menyambut tahun baru 2027</h3>
            <ul className="ag-meta">
              <li><i className="fa-regular fa-calendar"></i><span>Kamis, 31 Desember 2026</span></li>
              <li><i className="fa-regular fa-clock"></i><span>20:00 – 22:00 WIB</span></li>
              <li><i className="fa-solid fa-location-dot"></i><span>Kantor Desa</span></li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
