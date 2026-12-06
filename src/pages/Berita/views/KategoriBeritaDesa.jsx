// Tampilan hasil konversi otomatis dari bundle: artikel/index_1948ioi.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="ar">
          <section className="ar-hero">
            <div className="container">
              <div className="ar-crumb ar-in"><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link> <span className="mx-1">/</span> Berita</div>
              <h1 className="ar-in" style={{ "--d": "1" }}>Berita Desa</h1>
              <p className="ar-in" style={{ "--d": "2" }}>Kabar terbaru seputar kegiatan, pembangunan, pengumuman, dan layanan pemerintah desa.</p>
              <form action="artikel.php" method="GET" className="ar-cari ar-in" style={{ "--d": "3" }} role="search"> <input type="hidden" name="kat" defaultValue="1" /> <input type="search" name="q" defaultValue="" placeholder="Cari judul atau isi berita..." aria-label="Cari berita" /> <button type="submit"><i className="fa-solid fa-magnifying-glass"></i> <span>Cari</span></button> </form>
              <div className="ar-stat ar-in" style={{ "--d": "4" }}>
                <div><b>7</b><span>Artikel terbit</span></div>
                <div><b>539</b><span>Kali dibaca</span></div>
                <div><b>1</b><span>Kategori</span></div>
                <div><b>31 Mei 2026</b><span>Terakhir diperbarui</span></div>
              </div>
            </div>
          </section>
          <div className="container">
            <div className="ar-panel ar-in" style={{ "--d": "5" }}>
              <div className="ar-chips" aria-label="Kategori"><Link to="/berita" className="ar-chip "><i className="fa-solid fa-layer-group"></i>Semua <span className="n">7</span></Link> <Link to="/berita?kategori=berita-desa" className="ar-chip on">Berita Desa <span className="n">7</span></Link><Link to="/berita?kategori=pengumuman" className="ar-chip ">Pengumuman <span className="n">0</span></Link><Link to="/berita?kategori=teknologi" className="ar-chip ">Teknologi <span className="n">0</span></Link></div>
              <div className="ar-seg" role="group" aria-label="Urutkan"><Link to="/berita?kategori=berita-desa" className="on"><i className="fa-regular fa-clock me-1"></i>Terbaru</Link> <a href="/artikel?kat=1&urut=populer" className=""><i className="fa-solid fa-fire me-1"></i>Terpopuler</a></div>
            </div>
            <div className="ar-info"><b>7</b> artikel di <b>Berita Desa</b><Link to="/berita"><i className="fa-solid fa-xmark me-1"></i>Hapus filter</Link></div>
            <div className="row g-4 mt-1">
              <div className="col-lg-8">
                <Link to="/berita/fitur-artikel-dan-berita-desa-pada-bedesa-pro" className="ar-head mb-4 ar-in" style={{ "--d": "6" }}>
                  <div className="im">
                    <span className="ar-utama">Berita Utama</span>
                    <picture>
                      <source type="image/webp" srcSet="assets/img/artikel/artikel_1780244494.webp" />
                      <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1780244494.png" alt="Fitur Artikel & Berita Desa pada BEDESA PRO" fetchPriority="high" decoding="async" />
                    </picture>
                  </div>
                  <div className="tx">
                    <span className="ar-label"><i className="fa-solid fa-tag"></i>Berita Desa</span>
                    <h2>Fitur Artikel &amp; Berita Desa pada BEDESA PRO</h2>
                    <p>Informasi yang cepat, akurat, dan mudah diakses menjadi kebutuhan penting dalam pemerintahan desa modern. Untuk mendukung keterbukaan informasi dan komunikasi dengan masyarakat, BEDESA PRO menghadirkan fitur Artikel &amp; Be...</p>
                    <div className="ar-meta"><span><i className="fa-regular fa-calendar"></i>31 Mei 2026</span><span><i className="fa-regular fa-eye"></i>102 kali dibaca</span><span><i className="fa-regular fa-clock"></i>± 4 menit baca</span></div>
                    <span className="ar-baca">Baca selengkapnya <i className="fa-solid fa-arrow-right"></i></span>
                  </div>
                </Link>
                <div className="ar-grid">
                  <Link to="/berita/fitur-lapak-desa-pada-bedesa-pro" className="ar-card ar-in" style={{ "--d": "6" }}>
                    <div className="im">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/artikel/artikel_1780243609.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1780243609.png" alt="Fitur Lapak Desa pada BEDESA PRO" loading="lazy" decoding="async" />
                      </picture>
                      <span className="ar-label">Berita Desa</span>
                    </div>
                    <div className="bd">
                      <h3>Fitur Lapak Desa pada BEDESA PRO</h3>
                      <p>Perkembangan teknologi digital membuka peluang besar bagi desa untuk meningkatkan perekonomian masyarakat melalui pemasaran online. Untuk mendukung hal tersebut...</p>
                      <div className="ar-meta"><span><i className="fa-regular fa-calendar"></i>31 Mei 2026</span><span><i className="fa-regular fa-eye"></i>69</span><span><i className="fa-regular fa-clock"></i>3 mnt</span></div>
                    </div>
                  </Link>
                  <Link to="/berita/fitur-sensus-penduduk-pada-website-desa-bedesa-pro" className="ar-card ar-in" style={{ "--d": "7" }}>
                    <div className="im">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/artikel/artikel_1780243358.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1780243358.png" alt="Fitur Sensus Penduduk pada Website Desa BEDESA PRO" loading="lazy" decoding="async" />
                      </picture>
                      <span className="ar-label">Berita Desa</span>
                    </div>
                    <div className="bd">
                      <h3>Fitur Sensus Penduduk pada Website Desa BEDESA PRO</h3>
                      <p>Solusi Digital Pendataan Warga dari BE IT SOLUTIONDi era transformasi digital, kebutuhan akan sistem pendataan penduduk yang cepat, akurat, dan terintegrasi men...</p>
                      <div className="ar-meta"><span><i className="fa-regular fa-calendar"></i>31 Mei 2026</span><span><i className="fa-regular fa-eye"></i>74</span><span><i className="fa-regular fa-clock"></i>3 mnt</span></div>
                    </div>
                  </Link>
                  <Link to="/berita/manfaat-website-untuk-desa-di-era-digital" className="ar-card ar-in" style={{ "--d": "8" }}>
                    <div className="im">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/artikel/artikel_1780242905.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1780242905.png" alt="Manfaat Website untuk Desa di Era Digital" loading="lazy" decoding="async" />
                      </picture>
                      <span className="ar-label">Berita Desa</span>
                    </div>
                    <div className="bd">
                      <h3>Manfaat Website untuk Desa di Era Digital</h3>
                      <p>Di era digital saat ini, website desa menjadi salah satu sarana penting untuk mendukung kemajuan dan keterbukaan informasi di lingkungan pemerintahan desa. Keha...</p>
                      <div className="ar-meta"><span><i className="fa-regular fa-calendar"></i>31 Mei 2026</span><span><i className="fa-regular fa-eye"></i>71</span><span><i className="fa-regular fa-clock"></i>3 mnt</span></div>
                    </div>
                  </Link>
                  <Link to="/berita/desa-digital-kunci-sukses-transformasi-dan-peningkatan-kesejahteraan-d" className="ar-card ar-in" style={{ "--d": "9" }}>
                    <div className="im">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/artikel/artikel_1778432567.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1778432567.png" alt="Desa Digital: Kunci Sukses Transformasi & Peningkatan Kesejahteraan Desa Abad 21" loading="lazy" decoding="async" />
                      </picture>
                      <span className="ar-label">Berita Desa</span>
                    </div>
                    <div className="bd">
                      <h3>Desa Digital: Kunci Sukses Transformasi &amp; Peningkatan Kesejahteraan Desa Abad 21</h3>
                      <p>Di era perkembangan teknologi yang semakin pesat, konsep desa digital menjadi salah satu langkah strategis dalam mendorong kemajuan desa menuju masyarakat yang...</p>
                      <div className="ar-meta"><span><i className="fa-regular fa-calendar"></i>11 Mei 2026</span><span><i className="fa-regular fa-eye"></i>81</span><span><i className="fa-regular fa-clock"></i>3 mnt</span></div>
                    </div>
                  </Link>
                  <Link to="/berita/prioritas-dan-aturan-penggunaan-dana-desa-2026-panduan-strategis-pemba" className="ar-card ar-in" style={{ "--d": "10" }}>
                    <div className="im">
                      <picture><img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1778415644.webp" alt="Prioritas & Aturan Penggunaan Dana Desa 2026: Panduan Strategis Pembangunan Berkelanjutan" loading="lazy" decoding="async" /></picture>
                      <span className="ar-label">Berita Desa</span>
                    </div>
                    <div className="bd">
                      <h3>Prioritas &amp; Aturan Penggunaan Dana Desa 2026: Panduan Strategis Pembangunan Berkelanjutan</h3>
                      <p>"Dana Desa merupakan instrumen fiskal yang sangat vital bagi percepatan pembangunan dan pemerataan kesejahteraan di pedesaan Indonesia. Seiring bergantinya tahu...</p>
                      <div className="ar-meta"><span><i className="fa-regular fa-calendar"></i>10 Mei 2026</span><span><i className="fa-regular fa-eye"></i>64</span><span><i className="fa-regular fa-clock"></i>7 mnt</span></div>
                    </div>
                  </Link>
                  <Link to="/berita/pentingnya-website-desa-dalam-mendukung-pelayanan-dan-transparansi" className="ar-card ar-in" style={{ "--d": "11" }}>
                    <div className="im">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/artikel/artikel_1777309696.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1777309696.png" alt="Pentingnya Website Desa dalam Mendukung Pelayanan dan Transparansi" loading="lazy" decoding="async" />
                      </picture>
                      <span className="ar-label">Berita Desa</span>
                    </div>
                    <div className="bd">
                      <h3>Pentingnya Website Desa dalam Mendukung Pelayanan dan Transparansi</h3>
                      <p>Di era digital seperti sekarang, keberadaan website desa bukan lagi sekadar pelengkap, melainkan menjadi kebutuhan penting dalam mendukung kemajuan dan keterbuk...</p>
                      <div className="ar-meta"><span><i className="fa-regular fa-calendar"></i>28 Apr 2026</span><span><i className="fa-regular fa-eye"></i>78</span><span><i className="fa-regular fa-clock"></i>1 mnt</span></div>
                    </div>
                  </Link>
                </div>
              </div>
              <aside className="col-lg-4">
                <div className="ar-side">
                  <div className="ar-box ar-in" style={{ "--d": "7" }}>
                    <h4><i className="fa-solid fa-fire"></i>Paling Banyak Dibaca</h4>
                    <Link to="/berita/fitur-artikel-dan-berita-desa-pada-bedesa-pro" className="ar-pop">
                      <span className="no">1</span>
                      <span className="th">
                        <picture>
                          <source type="image/webp" srcSet="assets/img/artikel/artikel_1780244494.webp" />
                          <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1780244494.png" alt="" loading="lazy" decoding="async" />
                        </picture>
                      </span>
                      <span style={{ minWidth: "0" }}><b>Fitur Artikel &amp; Berita Desa pada BEDESA PRO</b><small><i className="fa-regular fa-eye me-1"></i>102 · 31 Mei 2026</small></span>
                    </Link>
                    <Link to="/berita/desa-digital-kunci-sukses-transformasi-dan-peningkatan-kesejahteraan-d" className="ar-pop">
                      <span className="no">2</span>
                      <span className="th">
                        <picture>
                          <source type="image/webp" srcSet="assets/img/artikel/artikel_1778432567.webp" />
                          <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1778432567.png" alt="" loading="lazy" decoding="async" />
                        </picture>
                      </span>
                      <span style={{ minWidth: "0" }}><b>Desa Digital: Kunci Sukses Transformasi &amp; Peningkatan Kesejahteraan Desa Abad 21</b><small><i className="fa-regular fa-eye me-1"></i>81 · 11 Mei 2026</small></span>
                    </Link>
                    <Link to="/berita/pentingnya-website-desa-dalam-mendukung-pelayanan-dan-transparansi" className="ar-pop">
                      <span className="no">3</span>
                      <span className="th">
                        <picture>
                          <source type="image/webp" srcSet="assets/img/artikel/artikel_1777309696.webp" />
                          <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1777309696.png" alt="" loading="lazy" decoding="async" />
                        </picture>
                      </span>
                      <span style={{ minWidth: "0" }}><b>Pentingnya Website Desa dalam Mendukung Pelayanan dan Transparansi</b><small><i className="fa-regular fa-eye me-1"></i>78 · 28 Apr 2026</small></span>
                    </Link>
                    <Link to="/berita/fitur-sensus-penduduk-pada-website-desa-bedesa-pro" className="ar-pop">
                      <span className="no">4</span>
                      <span className="th">
                        <picture>
                          <source type="image/webp" srcSet="assets/img/artikel/artikel_1780243358.webp" />
                          <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1780243358.png" alt="" loading="lazy" decoding="async" />
                        </picture>
                      </span>
                      <span style={{ minWidth: "0" }}><b>Fitur Sensus Penduduk pada Website Desa BEDESA PRO</b><small><i className="fa-regular fa-eye me-1"></i>74 · 31 Mei 2026</small></span>
                    </Link>
                    <Link to="/berita/manfaat-website-untuk-desa-di-era-digital" className="ar-pop">
                      <span className="no">5</span>
                      <span className="th">
                        <picture>
                          <source type="image/webp" srcSet="assets/img/artikel/artikel_1780242905.webp" />
                          <img src="https://demo.bedesapro.web.id/assets/img/artikel/artikel_1780242905.png" alt="" loading="lazy" decoding="async" />
                        </picture>
                      </span>
                      <span style={{ minWidth: "0" }}><b>Manfaat Website untuk Desa di Era Digital</b><small><i className="fa-regular fa-eye me-1"></i>71 · 31 Mei 2026</small></span>
                    </Link>
                  </div>
                  <div className="ar-box ar-in" style={{ "--d": "8" }}>
                    <h4><i className="fa-solid fa-tags"></i>Kategori</h4>
                    <div className="ar-list"><Link to="/berita?kategori=berita-desa" className="on"><span>Berita Desa</span><span className="n">7</span></Link><Link to="/berita?kategori=pengumuman" className=""><span>Pengumuman</span><span className="n">0</span></Link><Link to="/berita?kategori=teknologi" className=""><span>Teknologi</span><span className="n">0</span></Link></div>
                  </div>
                  <div className="ar-box ar-in" style={{ "--d": "9" }}>
                    <h4><i className="fa-solid fa-box-archive"></i>Arsip Bulanan</h4>
                    <div className="ar-list"><Link to="/berita?arsip=2026-05" className=""><span>Mei 2026</span><span className="n">6</span></Link><Link to="/berita?arsip=2026-04" className=""><span>April 2026</span><span className="n">1</span></Link></div>
                  </div>
                </div>
              </aside>
            </div>
            <div className="mt-5">
              <section className="sg-wrap" id="sgSinergi" aria-label="Sinergi Program">
                <div className="sg-head"><span className="sg-title"><i className="fa-solid fa-handshake-angle"></i>Sinergi Program</span></div>
                <div className="sg-viewport">
                  <div className="sg-track" style={{ "--sg-dur": "55s" }}>
                    <div className="sg-set">
                      <div className="sg-item" style={{ "--i": "0" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="MBG" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                      <div className="sg-item" style={{ "--i": "1" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="Kemendes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "2" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="Simkopdes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "3" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="Bumdesa" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                      <div className="sg-item" style={{ "--i": "4" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="Lapor" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                      <div className="sg-item" style={{ "--i": "5" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="Desa Kami" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                      <div className="sg-item" style={{ "--i": "6" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="Komdigi" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                      <div className="sg-item" style={{ "--i": "7" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="Cortex" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                      <div className="sg-item" style={{ "--i": "8" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="MBG" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                      <div className="sg-item" style={{ "--i": "9" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="Kemendes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "10" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="Simkopdes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "11" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="Bumdesa" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                      <div className="sg-item" style={{ "--i": "12" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="Lapor" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                      <div className="sg-item" style={{ "--i": "13" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="Desa Kami" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                      <div className="sg-item" style={{ "--i": "14" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="Komdigi" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                      <div className="sg-item" style={{ "--i": "15" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="Cortex" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                      <div className="sg-item" style={{ "--i": "16" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="MBG" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                      <div className="sg-item" style={{ "--i": "17" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="Kemendes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "18" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="Simkopdes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "19" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="Bumdesa" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                      <div className="sg-item" style={{ "--i": "20" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="Lapor" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                      <div className="sg-item" style={{ "--i": "21" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="Desa Kami" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                      <div className="sg-item" style={{ "--i": "22" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="Komdigi" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                      <div className="sg-item" style={{ "--i": "23" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="Cortex" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                    </div>
                    <div className="sg-set" aria-hidden="true">
                      <div className="sg-item" style={{ "--i": "0" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                      <div className="sg-item" style={{ "--i": "1" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "2" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "3" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                      <div className="sg-item" style={{ "--i": "4" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                      <div className="sg-item" style={{ "--i": "5" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                      <div className="sg-item" style={{ "--i": "6" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                      <div className="sg-item" style={{ "--i": "7" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                      <div className="sg-item" style={{ "--i": "8" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                      <div className="sg-item" style={{ "--i": "9" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "10" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "11" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                      <div className="sg-item" style={{ "--i": "12" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                      <div className="sg-item" style={{ "--i": "13" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                      <div className="sg-item" style={{ "--i": "14" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                      <div className="sg-item" style={{ "--i": "15" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                      <div className="sg-item" style={{ "--i": "16" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                      <div className="sg-item" style={{ "--i": "17" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "18" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                      <div className="sg-item" style={{ "--i": "19" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                      <div className="sg-item" style={{ "--i": "20" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                      <div className="sg-item" style={{ "--i": "21" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                      <div className="sg-item" style={{ "--i": "22" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                      <div className="sg-item" style={{ "--i": "23" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
