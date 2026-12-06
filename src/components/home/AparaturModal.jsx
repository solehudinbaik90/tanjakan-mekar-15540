// Bagian beranda: AparaturModal (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function AparaturModal() {
  return (
    <div className="modal fade" id="apxModal" tabIndex="-1" aria-labelledby="apxNama" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content apx-modal">
          <button type="button" className="btn-close apx-tutup" data-bs-dismiss="modal" aria-label="Tutup"></button>
          <div className="apx-m-head">
            <img id="apxFoto" alt="" />
            <div className="apx-m-nm">
              <h3 id="apxNama"></h3>
              <p id="apxJabatan"></p>
              <span id="apxLogin" className="apx-login"></span>
            </div>
          </div>
          <div className="apx-m-body">
            <dl id="apxRinci" className="apx-dl"></dl>
            <div id="apxSosmed" className="d-flex gap-2 mt-2"></div>
            <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top"><button type="button" className="btn btn-light btn-sm rounded-pill px-3 text-nowrap" id="apxPrev" aria-label="Aparatur sebelumnya"><i className="fa-solid fa-chevron-left"></i><span className="d-none d-sm-inline ms-1">Sebelumnya</span></button> <Link to="/struktur-desa" className="small fw-bold text-decoration-none text-nowrap"><i className="fa-solid fa-sitemap me-1"></i>Struktur organisasi</Link> <button type="button" className="btn btn-light btn-sm rounded-pill px-3 text-nowrap" id="apxNext" aria-label="Aparatur berikutnya"><span className="d-none d-sm-inline me-1">Berikutnya</span><i className="fa-solid fa-chevron-right"></i></button></div>
          </div>
        </div>
      </div>
    </div>
  );
}
