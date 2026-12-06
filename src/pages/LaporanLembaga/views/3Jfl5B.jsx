// Tampilan hasil konversi otomatis dari bundle: laporan_lembaga/index_3jfl5b.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="detail-kegiatan-page">
          <div className="container">
            <div className="mb-4">
              <div className="breadcrumb-modern"><Link to="/"><i className="fa-solid fa-house me-1"></i> Beranda</Link> <span className="sep">/</span> <Link to="/laporan-kegiatan?tab=lembaga">Laporan Lembaga</Link> <span className="sep">/</span> <span className="active">Detail Kegiatan</span></div>
            </div>
            <div className="row g-4">
              <div className="col-lg-8">
                <Link to="/lembaga-desa?lembaga=tp-pkk" className="chip-lembaga"> <img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="" /> TIM PENGGERAK PKK </Link>
                <h1 className="judul-kegiatan">Rapat koordinasi</h1>
                <div className="d-flex flex-wrap align-items-center gap-3 mb-4 text-muted small fw-medium"><span><i className="fa-regular fa-calendar text-primary me-1"></i> Sabtu, 10 Oktober 2026</span> <span><i className="fa-solid fa-location-dot text-primary me-1"></i> balai desa</span> <span><i className="fa-solid fa-users text-primary me-1"></i> 5 peserta</span></div>
                <div className="kegiatan-img-wrapper"><img id="fotoUtama" src="https://demo.bedesapro.web.id/assets/img/kegiatan_lembaga/kegl_1791644551_fe1d2db1.webp" alt="Rapat koordinasi" data-i="0" /></div>
                <div className="mb-4"></div>
                <div className="kegiatan-deskripsi">
                  <h5 className="fw-bold text-dark mb-3" style={{ whiteSpace: "normal" }}>Uraian Kegiatan</h5>
                  balai desa tes kegiatan pkk desa,maju bersama membangun desa
                </div>
              </div>
              <div className="col-lg-4">
                <div className="card info-panel p-4">
                  <h5 className="fw-bold text-dark mb-4 border-bottom pb-3"><i className="fa-solid fa-circle-info text-primary me-2"></i> Informasi Laporan</h5>
                  <ul className="info-list">
                    <li><span className="info-label"><i className="fa-solid fa-people-group me-1"></i> Lembaga</span> <span className="info-value"><Link to="/lembaga-desa?lembaga=tp-pkk" className="text-decoration-none fw-bold" style={{ color: "#be185d" }}>TIM PENGGERAK PKK</Link></span></li>
                    <li><span className="info-label"><i className="fa-solid fa-bars-progress me-1"></i> Status Pelaksanaan</span> <span className="info-value mt-1"><span className="badge bg-success px-3 py-2 rounded-pill" style={{ fontSize: ".85rem" }}><i className="fa-solid fa-check-double me-1"></i> Selesai</span></span></li>
                    <li><span className="info-label"><i className="fa-solid fa-location-dot me-1"></i> Tempat</span> <span className="info-value text-primary fw-bold">balai desa</span></li>
                    <li><span className="info-label"><i className="fa-solid fa-users me-1"></i> Jumlah Peserta</span> <span className="info-value">5 orang</span></li>
                    <li><span className="info-label"><i className="fa-solid fa-user-tie me-1"></i> Dilaporkan Oleh</span> <span className="info-value">ALMAIDA</span></li>
                    <li><span className="info-label"><i className="fa-solid fa-clock-rotate-left me-1"></i> Dilaporkan Pada</span> <span className="info-value fw-normal text-muted" style={{ fontSize: ".9rem" }}>10 Oct 2026, 22:02 WIB</span></li>
                  </ul>
                  <div className="mt-4 pt-4 border-top d-grid gap-2 aksi-cetak"><a href="https://wa.me/?text=Rapat%20koordinasi%20-%20TP-PKK%0Ahttps%3A%2F%2Fdemo.bedesapro.web.id%2Flaporan_lembaga.php%3Ft%3Dff0b22efc4daae7b0eac4a216f9779da" target="_blank" rel="noopener" className="btn btn-success rounded-pill fw-bold"><i className="fa-brands fa-whatsapp me-1"></i> Bagikan ke WhatsApp</a> <button type="button" className="btn btn-outline-secondary rounded-pill fw-bold" onClick={h("window.print()")}><i className="fa-solid fa-print me-1"></i> Cetak</button> <Link to="/laporan-kegiatan?lembaga=tp-pkk" className="btn btn-light border rounded-pill fw-bold text-primary shadow-sm"><i className="fa-solid fa-arrow-left me-1"></i> Laporan TP-PKK lainnya</Link></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal fade" id="lbModal" tabIndex="-1" aria-hidden="true" aria-label="Foto kegiatan">
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content">
              <div className="modal-body p-0 position-relative text-center"><button type="button" className="btn-close btn-close-white position-absolute top-0 end-0 m-2" data-bs-dismiss="modal" aria-label="Tutup" style={{ zIndex: "10", backgroundColor: "rgba(0,0,0,.6)", borderRadius: "50%", padding: "8px" }}></button> <img id="lbImg" alt="" /></div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
