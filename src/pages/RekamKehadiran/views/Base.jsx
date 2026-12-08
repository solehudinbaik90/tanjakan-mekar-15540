// Tampilan hasil konversi otomatis dari bundle: rekam_kehadiran/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="rk-page">
          <div className="container">
            <div className="text-center mb-4">
              <div className="breadcrumb-modern"><Link to="/"><i className="fa-solid fa-house me-1"></i> Beranda</Link> <span className="sep">/</span> <span className="active">Rekam Kehadiran</span></div>
            </div>
            <div className="text-center mb-4">
              <h2 className="page-title text-uppercase">Rekam Kehadiran Perangkat Desa</h2>
              <p className="text-muted mx-auto mb-0" style={{ maxWidth: "640px" }}>Transparansi kehadiran aparatur Desa Tanjakan Mekar di kantor desa, tercatat otomatis lewat presensi harian.</p>
            </div>
            <div className="row g-3 mb-4 align-items-stretch">
              <div className="col-md-5">
                <div className="rk-filter-box h-100 d-flex flex-column justify-content-center">
                  <form method="GET" className="d-flex align-items-end gap-2">
                    <div className="flex-grow-1"><label className="form-label small fw-bold text-secondary mb-1">Lihat Kehadiran Tanggal</label> <input type="date" name="tgl" className="form-control" defaultValue="2026-12-05" max="2026-12-05" /></div>
                    <button type="submit" className="btn btn-primary px-4 fw-bold"><i className="fa-solid fa-magnifying-glass"></i></button>
                  </form>
                </div>
              </div>
              <div className="col-md-7">
                <div className="rk-jadwal-box h-100 d-flex justify-content-between align-items-center libur">
                  <div>
                    <div className="fw-bold" style={{ fontSize: "1.05rem" }}>Sabtu, 05 Desember 2026</div>
                    <div className="small opacity-75 mt-1"><i className="fa-solid fa-umbrella-beach me-1"></i>Hari Libur</div>
                  </div>
                  <i className="fa-solid fa-mug-hot opacity-50" style={{ fontSize: "2.2rem" }}></i>
                </div>
              </div>
            </div>
            <div className="row g-3 mb-4">
              <div className="col-6 col-lg">
                <div className="rk-stat-card animasi-scroll-rk">
                  <div className="rk-stat-num text-success">0</div>
                  <div className="rk-stat-label">Hadir</div>
                </div>
              </div>
              <div className="col-6 col-lg">
                <div className="rk-stat-card animasi-scroll-rk">
                  <div className="rk-stat-num text-info">0</div>
                  <div className="rk-stat-label">Dinas Luar</div>
                </div>
              </div>
              <div className="col-6 col-lg">
                <div className="rk-stat-card animasi-scroll-rk">
                  <div className="rk-stat-num text-warning">0</div>
                  <div className="rk-stat-label">Izin</div>
                </div>
              </div>
              <div className="col-6 col-lg">
                <div className="rk-stat-card animasi-scroll-rk">
                  <div className="rk-stat-num" style={{ color: "#a855f7" }}>0</div>
                  <div className="rk-stat-label">Sakit</div>
                </div>
              </div>
              <div className="col-6 col-lg">
                <div className="rk-stat-card animasi-scroll-rk">
                  <div className="rk-stat-num text-danger">0</div>
                  <div className="rk-stat-label">Tanpa Keterangan</div>
                </div>
              </div>
            </div>
            <div className="rk-table-card">
              <div className="rk-empty"><i className="fa-solid fa-umbrella-beach"></i> Tanggal ini adalah <b>Sabtu</b>, hari libur kantor desa. Tidak ada jadwal kehadiran.</div>
            </div>
            <div className="text-center text-muted small mt-4"><i className="fa-solid fa-shield-halved me-1"></i> Demi privasi, lokasi presensi tidak ditampilkan di halaman publik ini.</div>
          </div>
        </div>
      </main>
    </>
  );
}
