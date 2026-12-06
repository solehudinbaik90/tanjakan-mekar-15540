// Bagian beranda: Sambutan (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function Sambutan() {
  return (
    <section className="section">
      <div className="kades-card">
        <div className="kades-inner">
          <div className="kades-photo-section">
            <div className="kades-photo-wrapper">
              <div className="kades-photo-glow"></div>
              <div className="kades-photo-ring"></div>
              <div className="kades-photo"><img src="/assets/img/_kecil/w480/kades_kades_1795080111_722291f0_511e78.webp" alt="Kepala DESA" loading="lazy" decoding="async" /></div>
            </div>
            <h5 className="kades-name">DAHLAN AKIB</h5>
            <span className="kades-position">Kepala Desa</span>
          </div>
          <div className="kades-content">
            <div className="kades-kepala-hp">
              <span className="kades-label-hp">Sambutan Kepala DESA</span>
              <h5 className="kades-name">DAHLAN AKIB</h5>
              <span className="kades-position">Kepala Desa</span>
            </div>
            <h3 className="kades-content-title">Sambutan Kepala DESA</h3>
            <div className="kades-text">
              <p>"Assalamu'alaikum Wr. Wb. Selamat datang di portal resmi Desa Panimbawang Melalui website ini, kami hadirkan keterbukaan informasi dan kemudahan layanan administratif sebagai bentuk komitmen kami melayani warga dengan tulus dan inovatif."rrrrr</p>
            </div>
            <Link to="/sambutan" className="kades-btn">Baca Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
