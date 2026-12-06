// Bagian beranda: Layanan (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function Layanan() {
  return (
    <div className="container">
      <div className="mandiri-wrapper">
        <div className="row align-items-center g-4">
          <div className="col-md-4 mandiri-left">
            <div className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-desktop fs-1 text-secondary opacity-50 d-none d-sm-block"></i>
              <div className="ml-judul">
                <h2 className="ml-j1">LAYANAN</h2>
                <h2 className="ml-j2">MANDIRI</h2>
                <span className="ml-sub">Akses mandiri surat &amp; data warga</span>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="mandiri-center-box">
              <div className="ml3d" aria-hidden="false">
                <div className="ml3d-badan" style={{ "--ml-logo": "url(\"/assets/img/logo_1794293495_24ff162b.png\")" }}><img src="/assets/img/logo_1794293495_24ff162b.png" alt="Logo DESA" loading="lazy" decoding="async" onError={h("this.closest('.ml3d').style.display='none'")} /> <span className="ml3d-glasir"></span><span className="ml3d-kilau"></span></div>
              </div>
              <Link to="/login" className="btn-mandiri-login"> <span>Login Layanan Mandiri</span> <i className="fa-solid fa-lock"></i> </Link> <Link to="/layanan" className="btn-mandiri-syarat"> <i className="fa-solid fa-list-check"></i><span>Persyaratan Layanan</span><i className="fa-solid fa-arrow-right"></i> </Link> <Link to="/cek-surat" className="btn-mandiri-cek" title="Periksa keaslian surat dari kode atau QR pada surat"> <i className="fa-solid fa-shield-halved"></i><span>Cek Keaslian Surat</span> </Link>
            </div>
          </div>
          <div className="col-md-4 mandiri-right">
            <div className="bubble-chat-modern">Hubungi Pemerintah DESA untuk mendapatkan PIN</div>
            <div className="text-center w-100 pt-3">
              <i className="fa-solid fa-users-line text-secondary opacity-25" style={{ fontSize: "5rem" }}></i>
              <div className="small fw-bold text-secondary mt-2 opacity-75">Layanan Daring 24/7</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
