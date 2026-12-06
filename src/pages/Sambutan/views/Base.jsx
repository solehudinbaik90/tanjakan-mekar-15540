// Tampilan hasil konversi otomatis dari bundle: sambutan/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="skd">
          <section className="skd-hero">
            <div className="container">
              <nav aria-label="breadcrumb">
                <ol className="skd-crumb">
                  <li><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link></li>
                  <li><span>Profil Desa</span></li>
                  <li aria-current="page">Kata Sambutan</li>
                </ol>
              </nav>
              <span className="skd-kicker"><i className="fa-solid fa-comment-dots"></i> Profil Desa</span>
              <h1>Kata Sambutan Kepala Desa</h1>
              <p>Pemerintah Desa Pekuncen · Kec. Kroya, Kab. Cilacap</p>
            </div>
          </section>
          <div className="container skd-wrap">
            <div className="row g-4">
              <div className="col-lg-4">
                <aside className="skd-card skd-profil" aria-label="Profil Kepala Desa">
                  <div className="skd-foto"><img src="https://demo.bedesapro.web.id/assets/img/kades/kades_1795080111_722291f0.png" alt="Foto Dahlan Akib, Kepala Desa" loading="eager" decoding="async" /> <span className="lencana" aria-hidden="true"><i className="fa-solid fa-quote-right"></i></span></div>
                  <div>
                    <h2 className="skd-nama">Dahlan Akib</h2>
                    <span className="skd-jabatan"><i className="fa-solid fa-user-tie"></i>Kepala Desa</span>
                  </div>
                  <ul className="skd-info">
                    <li>
                      <span className="ik"><i className="fa-solid fa-landmark"></i></span>
                      <div><small>Pemerintahan</small><span>Desa Pekuncen</span></div>
                    </li>
                    <li>
                      <span className="ik"><i className="fa-solid fa-location-dot"></i></span>
                      <div><small>Wilayah</small><span>Kec. Kroya, Kab. Cilacap, Prov. Jawa Tengah</span></div>
                    </li>
                  </ul>
                  <div className="skd-bagi"><span className="skd-bagi-label">Bagikan</span> <a className="wa" href="https://api.whatsapp.com/send?text=Kata%20Sambutan%20Kepala%20Desa%20Desa%20Pekuncen%20-%20https%3A%2F%2Fdemo.bedesapro.web.id%2Fsambutan.php" target="_blank" rel="noopener" title="Bagikan ke WhatsApp" aria-label="Bagikan ke WhatsApp"><i className="fa-brands fa-whatsapp"></i></a> <a className="fb" href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdemo.bedesapro.web.id%2Fsambutan.php" target="_blank" rel="noopener" title="Bagikan ke Facebook" aria-label="Bagikan ke Facebook"><i className="fa-brands fa-facebook-f"></i></a> <button type="button" className="salin" data-url="/sambutan.php" title="Salin tautan" aria-label="Salin tautan halaman"><i className="fa-solid fa-link"></i></button> <button type="button" className="cetak" title="Cetak halaman" aria-label="Cetak halaman"><i className="fa-solid fa-print"></i></button></div>
                </aside>
              </div>
              <div className="col-lg-8">
                <article className="skd-card skd-isi">
                  <header className="skd-kepala">
                    <h2>Kata Sambutan</h2>
                    <div className="skd-meta"><span><i className="fa-regular fa-clock"></i> ± 1 menit baca</span> <span><i className="fa-regular fa-calendar"></i> Diperbarui 19 November 2026</span></div>
                  </header>
                  <div className="skd-teks">
                    <p>"Assalamu'alaikum Wr. Wb. Selamat datang di portal resmi Desa Panimbawang Melalui website ini, kami hadirkan keterbukaan informasi dan kemudahan layanan administratif sebagai bentuk komitmen kami melayani warga dengan tulus dan inovatif."rrrrr</p>
                  </div>
                  <div className="skd-ttd">
                    <div><small>Hormat kami,</small> <b>Dahlan Akib</b> <span>Kepala Desa Pekuncen</span></div>
                  </div>
                </article>
                <section className="skd-jelajah" aria-label="Jelajahi profil desa">
                  <h2><i className="fa-solid fa-compass"></i> Kenali Desa Pekuncen Lebih Dekat</h2>
                  <div className="row g-3">
                    <div className="col-sm-6"><Link to="/visi-misi" className="skd-card skd-link"> <span className="ik" style={{ background: "#eff6ff", color: "#2563eb" }}><i className="fa-solid fa-bullseye"></i></span> <span><b>Visi &amp; Misi</b><small>Arah dan tujuan pembangunan desa</small></span> <i className="fa-solid fa-arrow-right panah"></i> </Link></div>
                    <div className="col-sm-6"><Link to="/sejarah-desa" className="skd-card skd-link"> <span className="ik" style={{ background: "#fffbeb", color: "#b45309" }}><i className="fa-solid fa-landmark"></i></span> <span><b>Sejarah Desa</b><small>Asal-usul dan perjalanan desa</small></span> <i className="fa-solid fa-arrow-right panah"></i> </Link></div>
                    <div className="col-sm-6"><Link to="/struktur-desa" className="skd-card skd-link"> <span className="ik" style={{ background: "#f5f3ff", color: "#7c3aed" }}><i className="fa-solid fa-sitemap"></i></span> <span><b>Struktur Pemerintahan</b><small>Perangkat dan aparatur desa</small></span> <i className="fa-solid fa-arrow-right panah"></i> </Link></div>
                    <div className="col-sm-6"><Link to="/statistik" className="skd-card skd-link"> <span className="ik" style={{ background: "#ecfdf5", color: "#0ba360" }}><i className="fa-solid fa-chart-pie"></i></span> <span><b>Statistik Penduduk</b><small>Data kependudukan terkini</small></span> <i className="fa-solid fa-arrow-right panah"></i> </Link></div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
