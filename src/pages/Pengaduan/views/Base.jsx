// Tampilan hasil konversi otomatis dari bundle: pengaduan/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="page-header-banner d-print-none">
          <div className="container">
            <h1>Layanan Pengaduan Masyarakat</h1>
            <p>Sampaikan aspirasi, keluhan, dan temuan Anda di lingkungan desa. Kami berkomitmen untuk menindaklanjuti setiap laporan demi kemajuan bersama.</p>
            <Link to="/login" className="btn btn-light text-danger rounded-pill px-4 py-2 fw-bold shadow-sm" style={{ fontSize: "0.9rem" }}> <i className="fa-solid fa-pen-clip me-2"></i> Buat Laporan Baru </Link>
          </div>
        </div>
        <div className="container mb-5 pb-4">
          <div className="row g-3 mb-5">
            <div className="col-6 col-lg-3">
              <div className="stat-box">
                <div className="stat-icon bg-primary bg-opacity-10 text-primary"><i className="fa-solid fa-inbox"></i></div>
                <div className="stat-info">
                  <h3>1</h3>
                  <span>Total Laporan</span>
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="stat-box">
                <div className="stat-icon bg-warning bg-opacity-10 text-warning"><i className="fa-solid fa-clock-rotate-left"></i></div>
                <div className="stat-info">
                  <h3>1</h3>
                  <span>Menunggu</span>
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="stat-box">
                <div className="stat-icon bg-info bg-opacity-10 text-info"><i className="fa-solid fa-spinner"></i></div>
                <div className="stat-info">
                  <h3>0</h3>
                  <span>Diproses</span>
                </div>
              </div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="stat-box">
                <div className="stat-icon bg-success bg-opacity-10 text-success"><i className="fa-solid fa-check-double"></i></div>
                <div className="stat-info">
                  <h3>0</h3>
                  <span>Selesai</span>
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex align-items-center mb-3">
            <h5 className="fw-bold text-dark mb-0 me-3">Transparansi Laporan</h5>
            <div className="flex-grow-1 border-top border-2 opacity-25"></div>
          </div>
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4 bg-transparent" style={{ border: "1px solid #e2e8f0 !important" }}>
            <div className="table-responsive" style={{ overflowX: "hidden" }}>
              <table className="table align-middle mb-0 table-report bg-white">
                <thead className="table-light">
                  <tr>
                    <th className="text-center" width="5%">No</th>
                    <th width="15%">Tanggal Masuk</th>
                    <th width="35%">Judul &amp; Isi Laporan</th>
                    <th width="30%">Tanggapan Desa</th>
                    <th className="text-center" width="15%">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="text-center text-muted fw-bold">1</td>
                    <td className="text-nowrap"><span className="d-block fw-bold text-dark"><i className="fa-regular fa-calendar-days me-1 d-md-none text-muted"></i>01 Jun 2026</span> <span className="small text-muted d-none d-md-block">17:27 WIB</span></td>
                    <td>
                      <div className="fw-bold text-dark mb-1" style={{ fontSize: "0.95rem" }}>Jalan Rusak</div>
                      <div className="text-muted small text-truncate-2" title="Jalan rusak , jalan rusak">Jalan rusak , jalan rusak</div>
                    </td>
                    <td><span className="text-muted small fst-italic">Belum ada tanggapan</span></td>
                    <td className="text-center text-nowrap"><span className="badge bg-warning text-dark px-3 py-2 rounded-pill shadow-sm" style={{ fontSize: "0.7rem" }}> <i className="fa-solid fa-clock me-1"></i> Menunggu </span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="alert alert-light border shadow-sm rounded-4 p-3 p-md-4 d-flex align-items-center gap-3 mt-4">
            <div className="bg-primary bg-opacity-10 text-primary rounded-circle d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: "45px", height: "45px" }}><i className="fa-solid fa-user-shield fs-5"></i></div>
            <div>
              <h6 className="fw-bold text-dark mb-1" style={{ fontSize: "0.9rem" }}>Privasi Terjamin</h6>
              <p className="text-muted mb-0" style={{ fontSize: "0.75rem" }}>Identitas pelapor dan lampiran disembunyikan pada halaman publik. Informasi tersebut hanya dapat diakses oleh Aparatur Desa.</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
