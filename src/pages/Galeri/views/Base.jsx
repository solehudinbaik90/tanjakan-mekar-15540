// Tampilan hasil konversi otomatis dari bundle: galeri/index.html
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="hero-galeri text-center">
          <div className="container position-relative z-2">
            <span className="badge bg-white text-primary rounded-pill px-3 py-2 mb-3 fw-bold shadow-sm" style={{ fontSize: "0.75rem" }}><i className="fa-solid fa-camera-retro me-1"></i> Dokumentasi Visual</span>
            <h1 className="fw-black mb-2" style={{ fontSize: "2.8rem", textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}>Galeri Kegiatan Desa</h1>
            <p className="opacity-75 mb-0 fw-medium fs-6 max-w-2xl mx-auto">Kumpulan momen, aktivitas pembangunan, dan kegiatan kemasyarakatan yang menjadi rekam jejak kemajuan desa kita.</p>
          </div>
        </div>
        <div className="container" style={{ marginBottom: "80px" }}>
          <div className="row g-4">
            <div className="col-sm-6 col-lg-4">
              <div className="card-galeri btn-detail-galeri" data-bs-toggle="modal" data-bs-target="#modalDetailGaleri" data-img="assets/img/galeri/galeri_1779200997_6a0c73e5c8f42.jpg" data-judul="Kegiatan bersih-bersih" data-tgl="19 May 2026" data-lokasi="Kegiatan bersih-bersih di balai desa" data-desc="Kegiatan bersih-bersih di balai desa">
                <div className="img-wrapper">
                  <img src="https://demo.bedesapro.web.id/assets/img/galeri/galeri_1779200997_6a0c73e5c8f42.jpg" alt="Kegiatan bersih-bersih" loading="lazy" onError={h("this.src='https://placehold.co/600x400?text=Foto+Tidak+Tersedia'")} />
                  <div className="overlay-icon"><i className="fa-solid fa-magnifying-glass-plus"></i></div>
                </div>
                <div className="card-body">
                  <h5 className="card-title">Kegiatan bersih-bersih</h5>
                  <div className="card-meta"><span className="text-primary"><i className="fa-solid fa-location-dot"></i> Kegiatan bersih-bersih di balai desa</span> <span><i className="fa-regular fa-calendar"></i> 19 May 2026</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal fade" id="modalDetailGaleri" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0 rounded-4 shadow-lg overflow-hidden">
              <div className="modal-header bg-white border-0 position-absolute w-100 p-3" style={{ zIndex: "10" }}><button type="button" className="btn-close bg-white rounded-circle p-2 shadow-sm" data-bs-dismiss="modal" aria-label="Close"></button></div>
              <div className="bg-dark text-center p-3 p-md-4 pt-5"><img id="m_img" className="modal-galeri-img shadow" alt="Gambar Kegiatan" /></div>
              <div className="modal-body p-4 p-md-5 bg-white">
                <h3 className="fw-black text-dark mb-3" id="m_judul">Judul Kegiatan</h3>
                <div className="d-flex flex-wrap gap-3 mb-4 pb-3 border-bottom"><span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill fw-bold fs-6"> <i className="fa-solid fa-location-dot me-2"></i><span id="m_lokasi">Lokasi</span> </span> <span className="badge bg-secondary bg-opacity-10 text-secondary px-3 py-2 rounded-pill fw-bold fs-6"> <i className="fa-regular fa-calendar me-2"></i><span id="m_tgl">Tanggal</span> </span></div>
                <h6 className="fw-bold text-muted mb-2 text-uppercase" style={{ letterSpacing: "1px" }}>Deskripsi Kegiatan</h6>
                <p className="text-dark" id="m_desc" style={{ lineHeight: "1.8", textAlign: "justify", fontSize: "1.05rem" }}></p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
