// Bagian beranda: BeritaTerkini (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function BeritaTerkini() {
  return (
    <section className="section berita-sec">
      <div className="section-header">
        <h2 className="section-title">Berita Terkini</h2>
        <Link to="/berita" className="section-link">Semua Berita <i className="fa-solid fa-arrow-right"></i></Link>
      </div>
      <div className="berita-grid">
        <div className="berita-card">
          <div className="berita-img"><img src="/assets/img/_kecil/w640/artikel_artikel_1780244494_ff9358.webp" alt="Fitur Artikel & Berita Desa pada BEDESA PRO" loading="lazy" decoding="async" /></div>
          <div className="berita-date"><i className="fa-regular fa-calendar"></i> 31 May 2026</div>
          <div className="berita-body">
            <h6 className="berita-title">Fitur Artikel &amp; Berita Desa pada BEDESA PRO</h6>
            <p className="berita-excerpt">Informasi yang cepat, akurat, dan mudah diakses menjadi kebutuhan penting dal...</p>
            <Link to="/berita/fitur-artikel-dan-berita-desa-pada-bedesa-pro" className="berita-btn">Baca Selengkapnya</Link>
          </div>
        </div>
        <div className="berita-card">
          <div className="berita-img"><img src="/assets/img/_kecil/w640/artikel_artikel_1780243609_ee1029.webp" alt="Fitur Lapak Desa pada BEDESA PRO" loading="lazy" decoding="async" /></div>
          <div className="berita-date"><i className="fa-regular fa-calendar"></i> 31 May 2026</div>
          <div className="berita-body">
            <h6 className="berita-title">Fitur Lapak Desa Tanjakan Mekar</h6>
            <p className="berita-excerpt">Perkembangan teknologi digital membuka peluang besar bagi desa untuk meningka...</p>
            <Link to="/berita/fitur-lapak-desa-pada-bedesa-pro" className="berita-btn">Baca Selengkapnya</Link>
          </div>
        </div>
        <div className="berita-card">
          <div className="berita-img"><img src="/assets/img/_kecil/w640/artikel_artikel_1780243358_5f3469.webp" alt="Fitur Sensus Penduduk pada Website Desa Tanjakan Mekar" loading="lazy" decoding="async" /></div>
          <div className="berita-date"><i className="fa-regular fa-calendar"></i> 31 May 2026</div>
          <div className="berita-body">
            <h6 className="berita-title">Fitur Sensus Penduduk pada Website Desa Tanjakan Mekar</h6>
            <p className="berita-excerpt">Solusi Digital Pendataan Warga dari BE IT SOLUTIONDi era transformasi digital...</p>
            <Link to="/berita/fitur-sensus-penduduk-pada-website-desa-bedesa-pro" className="berita-btn">Baca Selengkapnya</Link>
          </div>
        </div>
        <div className="berita-card">
          <div className="berita-img"><img src="/assets/img/_kecil/w640/artikel_artikel_1780242905_9a0ffa.webp" alt="Manfaat Website untuk Desa di Era Digital" loading="lazy" decoding="async" /></div>
          <div className="berita-date"><i className="fa-regular fa-calendar"></i> 31 May 2026</div>
          <div className="berita-body">
            <h6 className="berita-title">Manfaat Website untuk Desa di Era Digital</h6>
            <p className="berita-excerpt">Di era digital saat ini, website desa menjadi salah satu sarana penting untuk...</p>
            <Link to="/berita/manfaat-website-untuk-desa-di-era-digital" className="berita-btn">Baca Selengkapnya</Link>
          </div>
        </div>
        <div className="berita-card">
          <div className="berita-img"><img src="/assets/img/_kecil/w640/artikel_artikel_1778432567_b12a97.webp" alt="Desa Digital: Kunci Sukses Transformasi & Peningkatan Kesejahteraan Desa Abad 21" loading="lazy" decoding="async" /></div>
          <div className="berita-date"><i className="fa-regular fa-calendar"></i> 11 May 2026</div>
          <div className="berita-body">
            <h6 className="berita-title">Desa Digital: Kunci Sukses Transformasi &amp; Peningkatan Kesejahteraan Desa Abad 21</h6>
            <p className="berita-excerpt">Di era perkembangan teknologi yang semakin pesat, konsep desa digital menjadi...</p>
            <Link to="/berita/desa-digital-kunci-sukses-transformasi-dan-peningkatan-kesejahteraan-d" className="berita-btn">Baca Selengkapnya</Link>
          </div>
        </div>
        <div className="berita-card">
          <div className="berita-img"><img src="/assets/img/_kecil/w640/artikel_artikel_1778415644_85dc16.webp" alt="Prioritas & Aturan Penggunaan Dana Desa 2026: Panduan Strategis Pembangunan Berkelanjutan" loading="lazy" decoding="async" /></div>
          <div className="berita-date"><i className="fa-regular fa-calendar"></i> 10 May 2026</div>
          <div className="berita-body">
            <h6 className="berita-title">Prioritas &amp; Aturan Penggunaan Dana Desa 2026: Panduan Strategis Pembangunan Berkelanjutan</h6>
            <p className="berita-excerpt">"Dana Desa merupakan instrumen fiskal yang sangat vital bagi percepatan pemba...</p>
            <Link to="/berita/prioritas-dan-aturan-penggunaan-dana-desa-2026-panduan-strategis-pemba" className="berita-btn">Baca Selengkapnya</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
