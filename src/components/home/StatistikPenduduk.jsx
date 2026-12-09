// Bagian beranda: StatistikPenduduk (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function StatistikPenduduk() {
  return (
    <section className="section sec-stat">
      <div className="stat-section stx">
        <div className="stx-panel">
          <span className="stx-eyebrow"><i className="fa-solid fa-chart-pie"></i> Data Kependudukan</span>
          <h2 className="stat-title">Statistik <span>Penduduk</span></h2>
          <p className="stat-subtitle">DESA Tanjakan Mekar, Rajeg</p>
          <div className="stx-rasio" aria-label="Rasio laki-laki 51 persen, perempuan 49 persen">
            <div className="stx-rasio-bar"><span style={{ "--w": "51%", "--c": "#06b6d4" }}></span><span style={{ "--w": "49%", "--c": "#ec4899" }}></span></div>
            <div className="stx-rasio-lbl"><span><i style={{ background: "#06b6d4" }}></i>L 51%</span><span><i style={{ background: "#ec4899" }}></i>P 49%</span></div>
          </div>
          <Link to="/statistik" className="stat-btn">Lihat Detail <i className="fa-solid fa-arrow-right"></i></Link>
        </div>
        <div className="stx-grid">
          <div className="stx-kartu" style={{ "--c": "#06b6d4", "--d": "0.00s" }}><span className="stx-ikon"><i className="fa-solid fa-person"></i></span> <span className="stx-angka" data-count="443">0</span> <span className="stx-lbl">Laki-laki</span> <span className="stx-bar"><span style={{ "--w": "51%" }}></span></span> <span className="stx-ket">51% penduduk</span></div>
          <div className="stx-kartu" style={{ "--c": "#ec4899", "--d": "0.07s" }}><span className="stx-ikon"><i className="fa-solid fa-person-dress"></i></span> <span className="stx-angka" data-count="421">0</span> <span className="stx-lbl">Perempuan</span> <span className="stx-bar"><span style={{ "--w": "49%" }}></span></span> <span className="stx-ket">49% penduduk</span></div>
          <div className="stx-kartu" style={{ "--c": "#10b981", "--d": "0.14s" }}><span className="stx-ikon"><i className="fa-solid fa-users"></i></span> <span className="stx-angka" data-count="868">0</span> <span className="stx-lbl">Total Penduduk</span> <span className="stx-bar"><span style={{ "--w": "100%" }}></span></span> <span className="stx-ket">penduduk aktif</span></div>
          <div className="stx-kartu" style={{ "--c": "#f59e0b", "--d": "0.21s" }}><span className="stx-ikon"><i className="fa-solid fa-map-location-dot"></i></span> <span className="stx-angka" data-count="4">0</span> <span className="stx-lbl">Dusun</span> <span className="stx-bar"><span style={{ "--w": "60%" }}></span></span> <span className="stx-ket">wilayah</span></div>
          <div className="stx-kartu" style={{ "--c": "#64748b", "--d": "0.28s" }}><span className="stx-ikon"><i className="fa-solid fa-cross"></i></span> <span className="stx-angka" data-count="1">0</span> <span className="stx-lbl">Meninggal</span> <span className="stx-bar"><span style={{ "--w": "4%" }}></span></span> <span className="stx-ket">tercatat</span></div>
          <div className="stx-kartu" style={{ "--c": "#f97316", "--d": "0.35s" }}><span className="stx-ikon"><i className="fa-solid fa-truck-moving"></i></span> <span className="stx-angka" data-count="0">0</span> <span className="stx-lbl">Pindah</span> <span className="stx-bar"><span style={{ "--w": "0%" }}></span></span> <span className="stx-ket">tercatat</span></div>
        </div>
      </div>
    </section>
  );
}
