// Footer portal (markup dari bundle).
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function Footer() {
  return (
      <footer className="footer" id="footer">
        <div className="ft-dekor" aria-hidden="true">
          <div className="ft-kabut"></div>
          <div className="ft-awan a1"></div>
          <div className="ft-awan a2"></div>
          <div className="ft-awan a3"></div>
          <div className="ft-watermark"><span>DESA TANJAKAN MEKAR</span><span>DESA TANJAKAN MEKAR</span><span>DESA TANJAKAN MEKAR</span><span>DESA TANJAKAN MEKAR</span></div>
          <div className="ft-burung-grup g1"><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.62s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.7s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.66s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.74s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.6s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.68s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg></div>
          <div className="ft-burung-grup g2"><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.7s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.64s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.72s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.66s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.62s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg><svg className="ft-burung" viewBox="0 0 24 12" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M1 5 Q6 0 12 6 Q18 0 23 5"><animate attributeName="d" dur="0.7s" repeatCount="indefinite" values="M1 5 Q6 0 12 6 Q18 0 23 5;M1 8 Q6 10 12 6 Q18 10 23 8;M1 5 Q6 0 12 6 Q18 0 23 5"></animate></path></svg></div>
        </div>
        <div className="container">
          <div className="row g-4 justify-content-between">
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <Link to="/" className="text-decoration-none d-flex align-items-center mb-3">
                <img src="/assets/img/logo.png" alt="Logo PEKUNCEN" style={{ width: "38px", height: "38px", objectFit: "contain" }} className="me-3 drop-shadow" onError={h("this.onerror=null; this.outerHTML='<i class=\\'fa-solid fa-landmark me-3 fs-3 text-white\\'></i>';")} />
                <div style={{ flex: "1" }}><span className="footer-brand">DESA TANJAKAN MEKAR</span></div>
              </Link>
              <p className="footer-text mt-1 text-justify" style={{ whiteSpace: "pre-line", wordBreak: "break-word" }}>Portal informasi dan layanan digital administrasi pemerintahan desa. Membangun wilayah mandiri, transparan, dan inovatif melalui pemanfaatan teknologi informasi untuk pelayanan masyarakat yang lebih baik.</p>
            </div>
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <h6 className="text-white fw-bold mb-3 text-uppercase footer-heading">Hubungi Kami</h6>
              <ul className="list-unstyled contact-list">
                <li><i className="fa-solid fa-location-dot"></i> <span> Jalan Raya mataram no.10<br /> Kec. KROYA, Kab. CILACAP<br /> Prov. JAWA TENGAH </span></li>
                <li><i className="fa-solid fa-phone"></i> <span>087776668179</span></li>
                <li><i className="fa-brands fa-whatsapp"></i> <a href="https://wa.me/6287776668179" target="_blank" className="text-decoration-none text-light opacity-75 hover-opacity-100"> 087776668179 (Chat WA) </a></li>
                <li><i className="fa-solid fa-envelope"></i> <span style={{ wordBreak: "break-all" }}>beitsolution2010@gmail.com</span></li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <h6 className="text-white fw-bold mb-3 text-uppercase footer-heading">Media Sosial</h6>
              <p className="footer-text mb-2">Ikuti kami untuk mendapatkan update berita dan kegiatan terbaru.</p>
              <div className="social-icons"><a href="https://www.facebook.com/share/1CcwBuJhsp/?mibextid=wwXIfr" target="_blank" className="social-icon facebook" title="Facebook"> <i className="fa-brands fa-facebook"></i> </a> <a href="https://www.instagram.com/pemdestanjungberingin238?igsh=czU1dDN1dHU3M25y" target="_blank" className="social-icon instagram" title="Instagram"> <i className="fa-brands fa-instagram"></i> </a> <a href="https://www.youtube.com/watch?v=GzEjXeeCJw8" target="_blank" className="social-icon tiktok" title="TikTok"> <i className="fa-brands fa-tiktok"></i> </a> <a href="https://www.youtube.com/watch?v=GzEjXeeCJw8" target="_blank" className="social-icon whatsapp" title="WhatsApp"> <i className="fa-brands fa-whatsapp"></i> </a> <a href="https://www.youtube.com/watch?v=GzEjXeeCJw8" target="_blank" className="social-icon youtube" title="YouTube"> <i className="fa-brands fa-youtube"></i> </a></div>
            </div>
            <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
              <div className="widget-wrapper w-100">
                <div className="widget-counter mt-4 pt-3 border-top border-secondary border-opacity-25">
                  <h6 className="text-uppercase fw-bold text-white mb-3" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}><i className="bi bi-graph-up-arrow text-info me-2"></i> Statistik Pengunjung</h6>
                  <div className="row g-2 text-light">
                    <div className="col-12">
                      <div className="d-flex align-items-center justify-content-between bg-white bg-opacity-10 rounded-3 px-3 py-2 border border-light border-opacity-10"><span className="small d-flex align-items-center text-white fw-semibold"> <span className="w-counter-pulse me-2"></span> Sedang Online </span> <strong className="text-success fw-black small fs-6" style={{ textShadow: "0 0 5px rgba(34, 197, 94, 0.4)" }}>4</strong></div>
                    </div>
                    <div className="col-6 col-md-12">
                      <div className="d-flex align-items-center justify-content-between bg-white bg-opacity-10 rounded-3 px-3 py-2 border border-light border-opacity-10"><span className="small text-white fw-semibold"><i className="bi bi-calendar-day me-2 text-info"></i> Hari Ini</span> <strong className="text-white fw-bold small fs-6">13</strong></div>
                    </div>
                    <div className="col-6 col-md-12">
                      <div className="d-flex align-items-center justify-content-between bg-white bg-opacity-10 rounded-3 px-3 py-2 border border-light border-opacity-10"><span className="small text-white fw-semibold"><i className="bi bi-calendar-week me-2 text-success"></i> Minggu Ini</span> <strong className="text-white fw-bold small fs-6">204</strong></div>
                    </div>
                    <div className="col-6 col-md-12">
                      <div className="d-flex align-items-center justify-content-between bg-white bg-opacity-10 rounded-3 px-3 py-2 border border-light border-opacity-10"><span className="small text-white fw-semibold"><i className="bi bi-calendar-month me-2 text-warning"></i> Bulan Ini</span> <strong className="text-white fw-bold small fs-6">195</strong></div>
                    </div>
                    <div className="col-6 col-md-12">
                      <div className="d-flex align-items-center justify-content-between bg-white bg-opacity-10 rounded-3 px-3 py-2 border border-light border-opacity-10"><span className="small text-white fw-semibold"><i className="bi bi-calendar-check me-2" style={{ color: "#38bdf8" }}></i> Tahun Ini</span> <strong className="fw-black small fs-6" style={{ color: "#38bdf8", textShadow: "0 0 5px rgba(56, 189, 248, 0.4)" }}>2,543</strong></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-8 mb-3 mb-md-0 footer-bottom-links"><Link to="/halaman/kebijakan-privasi">Kebijakan Privasi</Link> <span className="separator">|</span> <Link to="/halaman/ketentuan-hukum">Ketentuan Hukum</Link> <span className="separator">|</span> <Link to="/halaman/aturan-desa">Aturan Desa</Link></div>
              <div className="col-md-4 text-center text-md-end copyright-text">© 2026 <strong className="text-white">DESA PEKUNCEN</strong>.<br className="d-block d-md-none" /> All Rights Reserved.</div>
            </div>
          </div>
        </div>
      </footer>
  );
}
