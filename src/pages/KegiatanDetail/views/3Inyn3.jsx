// Tampilan hasil konversi otomatis dari bundle: detail_kegiatan/index_3inyn3.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="detail-kegiatan-page">
          <div className="container">
            <div className="mb-4">
              <div className="breadcrumb-modern"><Link to="/"><i className="fa-solid fa-house me-1"></i> Beranda</Link> <span className="sep">/</span> <Link to="/laporan-kegiatan">Laporan Kegiatan</Link> <span className="sep">/</span> <span className="active">Detail Kegiatan</span></div>
            </div>
            <div className="row g-4">
              <div className="col-lg-8">
                <h1 className="judul-kegiatan">kegiatan werga dalam penanggulangan banjir</h1>
                <div className="d-flex flex-wrap align-items-center gap-3 mb-4 text-muted small fw-medium"><span><i className="fa-regular fa-calendar text-primary me-1"></i> 28 April 2026</span> <span><i className="fa-solid fa-map-location-dot text-primary me-1"></i> Dusun 01</span></div>
                <div className="kegiatan-img-wrapper"><img src="https://demo.bedesapro.web.id/assets/img/kegiatan/kegiatan_1777374394_284.jpg" alt="kegiatan werga dalam penanggulangan banjir" /></div>
                <div className="kegiatan-deskripsi">
                  <h5 className="fw-bold text-dark mb-3">Deskripsi Kegiatan</h5>
                  kegiatan werga dalam penanggulangan banjir
                </div>
              </div>
              <div className="col-lg-4">
                <div className="card info-panel p-4">
                  <h5 className="fw-bold text-dark mb-4 border-bottom pb-3"><i className="fa-solid fa-circle-info text-primary me-2"></i> Informasi Laporan</h5>
                  <ul className="info-list">
                    <li><span className="info-label"><i className="fa-solid fa-bars-progress me-1"></i> Status Pelaksanaan</span> <span className="info-value mt-1"> <span className="badge bg-success px-3 py-2 rounded-pill" style={{ fontSize: "0.85rem" }}> <i className="fa-solid fa-check-double me-1"></i> Selesai </span> </span></li>
                    <li><span className="info-label"><i className="fa-solid fa-map-location-dot me-1"></i> Wilayah Pelaksanaan</span> <span className="info-value text-primary fw-bold">Dusun 01</span></li>
                    <li><span className="info-label"><i className="fa-solid fa-user-tie me-1"></i> Dilaporkan Oleh</span> <span className="info-value">Admin Desa</span></li>
                    <li><span className="info-label"><i className="fa-solid fa-clock-rotate-left me-1"></i> Dilaporkan Pada</span> <span className="info-value fw-normal text-muted" style={{ fontSize: "0.9rem" }}> 28 Apr 2026, 18:06 WIB </span></li>
                  </ul>
                  <div className="mt-4 pt-4 border-top text-center"><Link to="/laporan-kegiatan" className="btn btn-light border w-100 rounded-pill fw-bold text-primary shadow-sm"> <i className="fa-solid fa-arrow-left me-1"></i> Kembali ke Galeri </Link></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
