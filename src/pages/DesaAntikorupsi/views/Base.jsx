// Tampilan hasil konversi otomatis dari bundle: desa_antikorupsi/index.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <div className="scroll-progress" id="scrollProgress"></div>
      <div className="topbar">
        <div className="container topbar-inner"><span><i className="fa-solid fa-location-dot"></i> Pemerintah Desa Pekuncen</span> <span className="topbar-motto">Desa Antikorupsi <i>•</i> Transparan <i>•</i> Akuntabel <i>•</i> Berintegritas</span></div>
      </div>
      <header className="navbar" id="navbar">
        <div className="container nav-inner">
          <Link to="/desa-antikorupsi" className="brand" aria-label="Beranda Portal Desa Antikorupsi"> <img src="/assets/img/logo_1794293495_24ff162b.png" alt="Logo Desa Pekuncen" className="brand-logo" /> <span className="brand-text"><strong>DESA PEKUNCEN</strong><small>Portal Desa Antikorupsi</small></span> </Link>
          <nav className="nav-links" aria-label="Menu utama"> <Link to="/desa-antikorupsi" className="">Beranda</Link> <Link to="/desa-antikorupsi">Tata Laksana</Link><Link to="/desa-antikorupsi">Pengawasan</Link><Link to="/desa-antikorupsi">Kualitas Pelayanan Publik</Link><Link to="/desa-antikorupsi">Partisipasi Masyarakat</Link><Link to="/desa-antikorupsi">Kearifan Lokal</Link> <Link to="/desa-antikorupsi">Kontak Kami</Link> </nav>
          <div className="nav-actions"><button className="icon-btn" id="themeToggle" aria-label="Ganti mode terang/gelap" title="Mode terang/gelap"><i className="fa-solid fa-moon"></i></button> <button className="icon-btn menu-btn" id="menuBtn" aria-label="Buka menu" aria-expanded="false"><span></span><span></span><span></span></button></div>
        </div>
      </header>
      <div className="drawer-backdrop" id="drawerBackdrop"></div>
      <aside className="drawer" id="drawer" aria-hidden="true">
        <div className="drawer-head"><strong>Desa Pekuncen</strong><button className="icon-btn" id="drawerClose" aria-label="Tutup menu"><i className="fa-solid fa-xmark"></i></button></div>
        <nav> <Link to="/desa-antikorupsi" className=""><i className="fa-solid fa-house"></i> Beranda</Link> <Link to="/desa-antikorupsi"><i className="fa-solid fa-landmark"></i> Tata Laksana</Link><Link to="/desa-antikorupsi"><i className="fa-solid fa-magnifying-glass-chart"></i> Pengawasan</Link><Link to="/desa-antikorupsi"><i className="fa-solid fa-building-user"></i> Kualitas Pelayanan Publik</Link><Link to="/desa-antikorupsi"><i className="fa-solid fa-handshake-angle"></i> Partisipasi Masyarakat</Link><Link to="/desa-antikorupsi"><i className="fa-solid fa-seedling"></i> Kearifan Lokal</Link> <Link to="/desa-antikorupsi"><i className="fa-solid fa-paper-plane"></i> Kontak Kami</Link> <Link to="/"><i className="fa-solid fa-globe"></i> Website Utama Desa</Link> </nav>
        <div className="drawer-foot"><Link to="/pengaduan" className="btn btn-primary btn-block"><i className="fa-solid fa-bullhorn"></i> Sampaikan Aduan</Link></div>
      </aside>
      <main id="main">
        <section className="hero" id="beranda">
          <div className="blob b1"></div>
          <div className="blob b2"></div>
          <div className="container hero-grid">
            <div>
              <span className="eyebrow-pill reveal"><i className="fa-solid fa-shield-halved"></i> Desa Antikorupsi</span>
              <h1 className="reveal d1">Desa Pekuncen <span className="grad">Berintegritas</span></h1>
              <p className="lead reveal d2">Mewujudkan pemerintahan desa yang bersih, transparan, akuntabel, partisipatif, dan berorientasi pada kepentingan masyarakat Kecamatan Kroya, Kabupaten Cilacap.</p>
              <div className="typed-line reveal d3"><span id="typed" data-words={"[\"Bersih dari korupsi.\",\"Transparan dalam anggaran.\",\"Akuntabel dalam bekerja.\",\"Bersama warga membangun desa.\"]"}></span></div>
              <div className="hero-cta reveal d4"><Link to="/desa-antikorupsi" className="btn btn-light">Jelajahi Komponen <i className="fa-solid fa-arrow-right"></i></Link> <Link to="/pengaduan" className="btn btn-ghost"><i className="fa-solid fa-bullhorn"></i> Sampaikan Aduan</Link></div>
              <div className="hero-sejak reveal d4"><i className="fa-solid fa-flag"></i> Berkomitmen sebagai Desa Antikorupsi sejak 2026</div>
            </div>
            <div className="hero-visual reveal d2" aria-hidden="true">
              <div className="shield"><i className="fa-solid fa-shield-halved main"></i><img className="seal-logo" src="/assets/img/logo_1794293495_24ff162b.png" alt="" /></div>
              <div className="chip c1"><i className="fa-solid fa-eye"></i> Transparan</div>
              <div className="chip c2"><i className="fa-solid fa-scale-balanced"></i> Akuntabel</div>
              <div className="chip c3"><i className="fa-solid fa-people-group"></i> Partisipatif</div>
            </div>
          </div>
          <div className="wave"><svg viewBox="0 0 1440 70" preserveAspectRatio="none"><path d="M0,40 C240,80 480,0 720,30 C960,60 1200,10 1440,40 L1440,70 L0,70 Z"></path></svg></div>
        </section>
        <section className="stats">
          <div className="container">
            <div className="stats-box reveal">
              <div className="stat"><b data-count="5">0</b><span>Komponen Utama</span></div>
              <div className="stat"><b data-count="2">0</b><span>Jenis Layanan Surat Daring</span></div>
              <div className="stat"><b data-count="1">0</b><span>Aduan Warga Diterima</span></div>
              <div className="stat"><b data-count="24" data-suffix="/7">0</b><span>Kanal Aduan Online</span></div>
            </div>
          </div>
        </section>
        <section className="section" id="komponen">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">5 Komponen</span>
              <h2>Komponen Desa Antikorupsi</h2>
              <p>Lima komponen utama menjadi dasar penguatan tata kelola Desa Antikorupsi Desa Pekuncen.</p>
            </div>
            <div className="grid g3">
              <Link to="/desa-antikorupsi" className="card pilar reveal d1">
                <span className="num">01</span>
                <div className="ico"><i className="fa-solid fa-landmark"></i></div>
                <h3>Tata Laksana</h3>
                <p>Tata kelola pemerintahan desa yang tertib, transparan, dan akuntabel.</p>
                <span className="more">Lihat komponen <i className="fa-solid fa-arrow-right"></i></span>
              </Link>
              <Link to="/desa-antikorupsi" className="card pilar reveal d2">
                <span className="num">02</span>
                <div className="ico"><i className="fa-solid fa-magnifying-glass-chart"></i></div>
                <h3>Pengawasan</h3>
                <p>Pengawasan terhadap pemerintahan, pembangunan, dan keuangan desa.</p>
                <span className="more">Lihat komponen <i className="fa-solid fa-arrow-right"></i></span>
              </Link>
              <Link to="/desa-antikorupsi" className="card pilar reveal d3">
                <span className="num">03</span>
                <div className="ico"><i className="fa-solid fa-building-user"></i></div>
                <h3>Kualitas Pelayanan Publik</h3>
                <p>Pelayanan yang mudah, cepat, transparan, dan berorientasi masyarakat.</p>
                <span className="more">Lihat komponen <i className="fa-solid fa-arrow-right"></i></span>
              </Link>
              <Link to="/desa-antikorupsi" className="card pilar reveal d1">
                <span className="num">04</span>
                <div className="ico"><i className="fa-solid fa-handshake-angle"></i></div>
                <h3>Partisipasi Masyarakat</h3>
                <p>Mendorong masyarakat aktif dalam pembangunan dan pengawasan desa.</p>
                <span className="more">Lihat komponen <i className="fa-solid fa-arrow-right"></i></span>
              </Link>
              <Link to="/desa-antikorupsi" className="card pilar reveal d2">
                <span className="num">05</span>
                <div className="ico"><i className="fa-solid fa-seedling"></i></div>
                <h3>Kearifan Lokal</h3>
                <p>Menguatkan gotong royong dan nilai lokal sebagai fondasi integritas.</p>
                <span className="more">Lihat komponen <i className="fa-solid fa-arrow-right"></i></span>
              </Link>
              <div className="card reveal d3" style={{ background: "linear-gradient(145deg,var(--g800),var(--g600))", color: "#fff", border: "0" }}>
                <div className="ico" style={{ background: "rgba(255,255,255,.15)", boxShadow: "none" }}><i className="fa-solid fa-bullhorn"></i></div>
                <h3>Ada yang ingin disampaikan?</h3>
                <p style={{ color: "#d4efe3" }}>Kirim aduan, saran, atau pertanyaan Anda langsung kepada Pemerintah Desa.</p>
                <Link to="/pengaduan" className="btn btn-light" style={{ marginTop: "16px", alignSelf: "flex-start" }}>Sampaikan Aduan</Link>
              </div>
            </div>
          </div>
        </section>
        <section className="section alt">
          <div className="container split">
            <div className="reveal">
              <span className="kicker">Komitmen Kami</span>
              <h2>Desa bersih dimulai dari keterbukaan</h2>
              <p style={{ color: "var(--teks2)" }}>Pemerintah Desa Pekuncen berkomitmen menjalankan pemerintahan yang jujur, terbuka, dan melibatkan warga di setiap tahap, dari perencanaan hingga pertanggungjawaban.</p>
              <ul className="checklist">
                <li><i className="fa-solid fa-check"></i> Informasi APBDes dapat diakses oleh seluruh warga</li>
                <li><i className="fa-solid fa-check"></i> Layanan publik dengan standar dan waktu yang jelas</li>
                <li><i className="fa-solid fa-check"></i> Kanal pengaduan terbuka dan ditindaklanjuti</li>
                <li><i className="fa-solid fa-check"></i> Warga dilibatkan dalam musyawarah dan pengawasan</li>
              </ul>
            </div>
            <div className="panel reveal d2">
              <h3>Target Penguatan Integritas</h3>
              <p>Target capaian pelaksanaan Desa Antikorupsi Desa Pekuncen</p>
              <div className="meter">
                <div className="lbl"><span>Tata Laksana</span><span>100%</span></div>
                <div className="bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Tata Laksana"><i data-w="100"></i></div>
              </div>
              <div className="meter">
                <div className="lbl"><span>Pengawasan</span><span>100%</span></div>
                <div className="bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Pengawasan"><i data-w="100"></i></div>
              </div>
              <div className="meter">
                <div className="lbl"><span>Pelayanan Publik</span><span>100%</span></div>
                <div className="bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Pelayanan Publik"><i data-w="100"></i></div>
              </div>
              <div className="meter">
                <div className="lbl"><span>Partisipasi</span><span>100%</span></div>
                <div className="bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Partisipasi"><i data-w="100"></i></div>
              </div>
              <div className="meter" style={{ margin: "0" }}>
                <div className="lbl"><span>Kearifan Lokal</span><span>100%</span></div>
                <div className="bar" role="progressbar" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100" aria-label="Kearifan Lokal"><i data-w="100"></i></div>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="tata-laksana">
          <div className="container">
            <div className="komp-head reveal">
              <div className="ico"><i className="fa-solid fa-landmark"></i></div>
              <div>
                <span className="kicker">Komponen 01</span>
                <h2>Tata Laksana</h2>
                <p>Keterbukaan anggaran, regulasi, dan informasi publik desa.</p>
              </div>
            </div>
            <div className="grid g2">
              <div className="info reveal">
                <h4><i className="fa-solid fa-coins"></i> APB Desa Tahun 2026</h4>
                <div className="apb-mini">
                  <div>
                    <div className="baris"><span>Pendapatan · realisasi <b>100%</b></span><b>Rp 1.296.977.700 / Rp 1.296.977.700</b></div>
                    <div className="bar"><i data-w="100"></i></div>
                  </div>
                  <div>
                    <div className="baris"><span>Belanja · realisasi <b>100%</b></span><b>Rp 431.676.000 / Rp 431.676.000</b></div>
                    <div className="bar"><i data-w="100"></i></div>
                  </div>
                </div>
                <div style={{ marginTop: "16px", display: "flex", gap: "8px", flexWrap: "wrap" }}><Link to="/apbdes" className="btn btn-primary btn-sm"><i className="fa-solid fa-chart-pie"></i> Rincian APBDes</Link><Link to="/struktur-desa" className="btn btn-outline btn-sm"><i className="fa-solid fa-sitemap"></i> Struktur Pemerintahan (7 perangkat)</Link></div>
              </div>
              <div className="info reveal d1">
                <h4><i className="fa-solid fa-scale-balanced"></i> Produk Hukum Berlaku</h4>
                <ul className="daftar">
                  <li>
                    <div><b>Peraturan desa tentang pungutan Desa</b><small>Peraturan Desa (Perdes) · No. 0008866 · 2026</small></div>
                    <span className="aksi"><button type="button" className="btn btn-outline btn-sm" data-pdf="assets/dokumen/hukum/hukum_1778315038_69feef1e71727.pdf" data-judul="Peraturan desa tentang pungutan Desa"><i className="fa-regular fa-file-pdf"></i> Lihat</button></span>
                  </li>
                </ul>
                <div style={{ marginTop: "12px" }}><Link to="/produk-hukum" className="more">Semua produk hukum (1) <i className="fa-solid fa-arrow-right"></i></Link></div>
              </div>
            </div>
            <div className="info reveal" style={{ marginTop: "18px" }}>
              <h4><i className="fa-solid fa-folder-open"></i> Informasi Publik</h4>
              <ul className="daftar">
                <li>
                  <div><b>File Laporan Aset Desa Tahun 2026</b><small>Informasi Berkala · 2026</small></div>
                  <span className="aksi"><a className="btn btn-outline btn-sm" href="/assets/dokumen/publik/dokumen_1778211587_69fd5b0326068.xlsx" download=""><i className="fa-solid fa-download"></i> Unduh</a></span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="section alt" id="pengawasan">
          <div className="container">
            <div className="komp-head reveal">
              <div className="ico"><i className="fa-solid fa-magnifying-glass-chart"></i></div>
              <div>
                <span className="kicker">Komponen 02</span>
                <h2>Pengawasan</h2>
                <p>Warga, BPD, dan aparat bersama mengawasi pemerintahan, pembangunan, dan keuangan desa.</p>
              </div>
            </div>
            <div className="grid g2">
              <div className="info reveal">
                <h4><i className="fa-solid fa-inbox"></i> Penanganan Aduan Warga</h4>
                <div className="angka">
                  <div><b data-count="1">0</b><span>Aduan masuk</span></div>
                  <div><b data-count="0">0</b><span>Sedang diproses</span></div>
                  <div><b data-count="0">0</b><span>Selesai</span></div>
                </div>
                <p style={{ color: "var(--teks2)", fontSize: ".84rem", margin: "12px 0 0" }}>Sebanyak <b>0%</b> aduan sudah atau sedang ditindaklanjuti.</p>
                <div style={{ marginTop: "14px" }}><Link to="/pengaduan" className="btn btn-primary btn-sm"><i className="fa-solid fa-bullhorn"></i> Sampaikan Aduan</Link></div>
              </div>
              <div className="info reveal d1">
                <h4><i className="fa-solid fa-user-shield"></i> Pengawasan Bersama</h4>
                <ul className="checklist" style={{ marginTop: "0" }}>
                  <li><i className="fa-solid fa-check"></i><span>APBDes dan realisasinya dipublikasikan di website — <Link to="/apbdes" style={{ color: "var(--g600)" }}>lihat APBDes</Link></span></li>
                  <li><i className="fa-solid fa-check"></i><span>Progres pembangunan dapat dipantau warga — <Link to="/pembangunan" style={{ color: "var(--g600)" }}>lihat pembangunan</Link></span></li>
                  <li><i className="fa-solid fa-check"></i><span><Link to="/lembaga-desa?lembaga=bpd" style={{ color: "var(--g600)" }}>Badan Permusyawaratan Desa</Link> menjalankan fungsi pengawasan kinerja pemerintah desa</span></li>
                  <li><i className="fa-solid fa-check"></i><span>Setiap surat yang diterbitkan dapat diverifikasi keasliannya — <Link to="/cek-surat" style={{ color: "var(--g600)" }}>cek surat</Link></span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="pelayanan-publik">
          <div className="container">
            <div className="komp-head reveal">
              <div className="ico"><i className="fa-solid fa-building-user"></i></div>
              <div>
                <span className="kicker">Komponen 03</span>
                <h2>Kualitas Pelayanan Publik</h2>
                <p>Pelayanan yang mudah, cepat, transparan, dan dapat dinilai langsung oleh warga.</p>
              </div>
            </div>
            <div className="grid g3">
              <div className="info reveal">
                <h4><i className="fa-solid fa-clock"></i> Jam Pelayanan</h4>
                <ul className="daftar">
                  <li><span>Senin – Jumat, 08.00 – 16.00</span></li>
                </ul>
                <p style={{ color: "var(--teks2)", fontSize: ".8rem", margin: "10px 0 0" }}>Pengajuan surat secara daring dapat dilakukan kapan saja melalui Layanan Mandiri.</p>
              </div>
              <div className="info reveal d1">
                <h4><i className="fa-solid fa-file-signature"></i> Layanan Surat Daring</h4>
                <div className="angka" style={{ gridTemplateColumns: "1fr 1fr", marginBottom: "12px" }}>
                  <div><b data-count="2">0</b><span>Jenis surat</span></div>
                  <div><b data-count="3">0</b><span>Surat selesai</span></div>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}><Link to="/login" className="btn btn-primary btn-sm"><i className="fa-solid fa-user-check"></i> Layanan Mandiri</Link><Link to="/cek-surat" className="btn btn-outline btn-sm"><i className="fa-solid fa-qrcode"></i> Cek Keaslian Surat</Link></div>
              </div>
              <div className="info reveal d2">
                <h4><i className="fa-solid fa-face-smile"></i> Survei Kepuasan Masyarakat</h4>
                <div className="kosong">Belum ada hasil survei.</div>
                <div style={{ marginTop: "14px" }}><Link to="/survey-skm" className="btn btn-outline btn-sm"><i className="fa-solid fa-star"></i> Isi Survei</Link></div>
              </div>
            </div>
            <div className="info reveal" style={{ marginTop: "18px" }}>
              <h4><i className="fa-solid fa-list-check"></i> Surat yang dapat diajukan daring</h4>
              <div className="chips"><span><i className="fa-regular fa-file-lines"></i>Keterangan Kurang Mampu</span><span><i className="fa-regular fa-file-lines"></i>Surat Keterangan Domisili</span></div>
            </div>
          </div>
        </section>
        <section className="section alt" id="partisipasi">
          <div className="container">
            <div className="komp-head reveal">
              <div className="ico"><i className="fa-solid fa-handshake-angle"></i></div>
              <div>
                <span className="kicker">Komponen 04</span>
                <h2>Partisipasi Masyarakat</h2>
                <p>Warga terlibat dalam perencanaan, pelaksanaan, dan pengawasan pembangunan desa.</p>
              </div>
            </div>
            <div className="grid g2">
              <div className="info reveal">
                <h4><i className="fa-solid fa-calendar-days"></i> Agenda Terdekat</h4>
                <ul className="daftar">
                  <li>
                    <div><b>Menyambut tahun baru 2027</b><small>31 Des 2026 · 20:00 · Kantor Desa</small></div>
                  </li>
                </ul>
                <div style={{ marginTop: "12px" }}><Link to="/agenda" className="more">Semua agenda <i className="fa-solid fa-arrow-right"></i></Link></div>
              </div>
              <div className="info reveal d1">
                <h4><i className="fa-solid fa-comments"></i> Kanal Partisipasi Warga</h4>
                <div className="chips"><Link to="/pengaduan"><i className="fa-solid fa-bullhorn"></i> Aduan &amp; aspirasi</Link> <Link to="/survey-skm"><i className="fa-solid fa-star"></i> Survei kepuasan</Link> <Link to="/agenda"><i className="fa-solid fa-people-line"></i> Musyawarah &amp; agenda</Link> <Link to="/pembangunan"><i className="fa-solid fa-person-digging"></i> Pantau pembangunan</Link> <Link to="/lapak"><i className="fa-solid fa-store"></i> Lapak warga</Link> <Link to="/pendaftaran"><i className="fa-solid fa-user-plus"></i> Daftar Layanan Mandiri</Link></div>
              </div>
            </div>
          </div>
        </section>
        <section className="section" id="kearifan-lokal">
          <div className="container">
            <div className="komp-head reveal">
              <div className="ico"><i className="fa-solid fa-seedling"></i></div>
              <div>
                <span className="kicker">Komponen 05</span>
                <h2>Kearifan Lokal</h2>
                <p>Gotong royong dan nilai budaya setempat menjadi fondasi integritas warga dan aparatur.</p>
              </div>
            </div>
            <div className="grid g2">
              <div className="info reveal">
                <h4><i className="fa-solid fa-people-group"></i> Lembaga Kemasyarakatan</h4>
                <div className="chips"><Link to="/lembaga-desa?lembaga=bpd"><i className="fa-solid fa-people-roof"></i>BPD</Link><Link to="/lembaga-desa?lembaga=tp-pkk"><i className="fa-solid fa-hands-holding-child"></i>TP-PKK</Link><Link to="/lembaga-desa?lembaga=karang-taruna"><i className="fa-solid fa-people-group"></i>KARANG TARUNA</Link><Link to="/lembaga-desa?lembaga=satlinmas"><i className="fa-solid fa-shield"></i>LINMAS</Link><Link to="/lembaga-desa?lembaga=lpm"><i className="fa-solid fa-handshake"></i>LPM</Link><Link to="/lembaga-desa?lembaga=bumdes"><i className="fa-solid fa-store"></i>BUMDes</Link></div>
                <p style={{ color: "var(--teks2)", fontSize: ".84rem", margin: "12px 0 0" }}>Lembaga kemasyarakatan menjadi wadah gotong royong dan musyawarah warga dalam membangun desa.</p>
              </div>
              <div className="info reveal d1">
                <h4><i className="fa-solid fa-images"></i> Kegiatan Warga</h4>
                <div className="galeri"><Link to="/galeri" title="Kegiatan bersih-bersih"><img src="https://demo.bedesapro.web.id/assets/img/galeri/galeri_1779200997_6a0c73e5c8f42.jpg" alt="Kegiatan bersih-bersih" loading="lazy" onError={h("this.style.display='none'")} /></Link></div>
                <div style={{ marginTop: "12px" }}><Link to="/galeri" className="more">Galeri kegiatan <i className="fa-solid fa-arrow-right"></i></Link></div>
              </div>
            </div>
          </div>
        </section>
        <section className="section alt">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">Alur Pengaduan</span>
              <h2>Bagaimana aduan Anda ditangani?</h2>
              <p>Proses sederhana, jelas, dan dapat dipantau.</p>
            </div>
            <div className="steps">
              <div className="step reveal">
                <div className="dot"><i className="fa-solid fa-pen-to-square"></i></div>
                <h4>1. Sampaikan</h4>
                <p>Isi formulir aduan atau datang langsung ke kantor desa.</p>
              </div>
              <div className="step reveal d1">
                <div className="dot"><i className="fa-solid fa-clipboard-check"></i></div>
                <h4>2. Verifikasi</h4>
                <p>Petugas memeriksa kelengkapan dan kebenaran laporan.</p>
              </div>
              <div className="step reveal d2">
                <div className="dot"><i className="fa-solid fa-gears"></i></div>
                <h4>3. Tindak Lanjut</h4>
                <p>Laporan diproses oleh pihak yang berwenang.</p>
              </div>
              <div className="step reveal d3">
                <div className="dot"><i className="fa-solid fa-comments"></i></div>
                <h4>4. Umpan Balik</h4>
                <p>Status dan tanggapan dapat dipantau melalui halaman aduan.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="section-head reveal">
              <span className="kicker">Tanya Jawab</span>
              <h2>Pertanyaan yang sering diajukan</h2>
            </div>
            <div className="accordion">
              <div className="acc reveal">
                <button className="acc-q" aria-expanded="false">Apa itu Desa Antikorupsi? <i className="fa-solid fa-chevron-down"></i></button>
                <div className="acc-a">
                  <div>Desa Antikorupsi adalah program pembangunan budaya antikorupsi di tingkat desa melalui penguatan tata laksana, pengawasan, pelayanan publik, partisipasi masyarakat, dan kearifan lokal.</div>
                </div>
              </div>
              <div className="acc reveal d1">
                <button className="acc-q" aria-expanded="false">Bagaimana cara menyampaikan aduan? <i className="fa-solid fa-chevron-down"></i></button>
                <div className="acc-a">
                  <div>Gunakan halaman <Link to="/pengaduan">Pengaduan</Link>, hubungi <a href="https://wa.me/6287776668179" target="_blank" rel="noopener">WhatsApp desa</a>, atau datang langsung pada jam layanan.</div>
                </div>
              </div>
              <div className="acc reveal d2">
                <button className="acc-q" aria-expanded="false">Apakah identitas pelapor dirahasiakan? <i className="fa-solid fa-chevron-down"></i></button>
                <div className="acc-a">
                  <div>Data pelapor hanya diakses petugas yang berwenang menangani aduan dan tidak dipublikasikan.</div>
                </div>
              </div>
              <div className="acc reveal d3">
                <button className="acc-q" aria-expanded="false">Di mana saya bisa melihat informasi anggaran desa? <i className="fa-solid fa-chevron-down"></i></button>
                <div className="acc-a">
                  <div>Informasi APBDes dan realisasinya dipublikasikan di halaman <Link to="/apbdes">APBDes</Link> website desa dan papan informasi di kantor desa. Lihat juga bagian <Link to="/desa-antikorupsi">Tata Laksana</Link>.</div>
                </div>
              </div>
              <div className="acc reveal d4">
                <button className="acc-q" aria-expanded="false">Bagaimana memastikan surat dari kantor desa asli? <i className="fa-solid fa-chevron-down"></i></button>
                <div className="acc-a">
                  <div>Pindai kode QR pada surat atau masukkan nomor surat di halaman <Link to="/cek-surat">Cek Keaslian Surat</Link>.</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <section className="cta-strip" id="kontak-cta">
        <div className="container cta-inner reveal">
          <div>
            <h3>Melihat sesuatu yang janggal? Suarakan.</h3>
            <p>Setiap laporan warga membantu menjaga desa tetap bersih dan transparan.</p>
          </div>
          <Link to="/pengaduan" className="btn btn-light"><i className="fa-solid fa-bullhorn"></i> Sampaikan Aduan</Link>
        </div>
      </section>
      <footer className="footer" id="kontak">
        <div className="container footer-grid">
          <div className="footer-col">
            <h4>Desa Pekuncen</h4>
            <p style={{ display: "block" }}>Portal Desa Antikorupsi Desa Pekuncen, Kecamatan Kroya, Kabupaten Cilacap.</p>
            <div className="socials"><Link to="/" aria-label="Website utama desa"><i className="fa-solid fa-globe"></i></Link> <a href="https://wa.me/6287776668179" target="_blank" rel="noopener" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a> <a href="mailto:beitsolution2010@gmail.com" aria-label="Email"><i className="fa-solid fa-envelope"></i></a></div>
          </div>
          <div className="footer-col">
            <h4>Portal</h4>
            <Link to="/desa-antikorupsi">Beranda</Link><Link to="/pengaduan">Sampaikan Aduan</Link><Link to="/apbdes">APBDes</Link><Link to="/">Website Utama Desa</Link>
          </div>
          <div className="footer-col">
            <h4>Komponen</h4>
            <Link to="/desa-antikorupsi">Tata Laksana</Link><Link to="/desa-antikorupsi">Pengawasan</Link><Link to="/desa-antikorupsi">Kualitas Pelayanan Publik</Link><Link to="/desa-antikorupsi">Partisipasi Masyarakat</Link><Link to="/desa-antikorupsi">Kearifan Lokal</Link>
          </div>
          <div className="footer-col">
            <h4>Hubungi Kami</h4>
            <p><i className="fa-solid fa-location-dot"></i><span>Jalan Raya mataram no.10, Kecamatan Kroya, Kabupaten Cilacap</span></p>
            <p><i className="fa-solid fa-clock"></i><span>Senin – Jumat, 08.00 – 16.00</span></p>
            <p><i className="fa-solid fa-phone"></i><a href="tel:087776668179" style={{ padding: "0" }}>087776668179</a></p>
            <p><i className="fa-solid fa-envelope"></i><a href="mailto:beitsolution2010@gmail.com" style={{ padding: "0" }}>beitsolution2010@gmail.com</a></p>
          </div>
        </div>
        <div className="container footer-bottom"><span>© 2026 Pemerintah Desa Pekuncen · BEDESA PRO</span></div>
      </footer>
      <nav className="bottom-nav" aria-label="Navigasi cepat"> <Link to="/desa-antikorupsi" className=""><i className="fa-solid fa-house"></i><span>Beranda</span></Link> <Link to="/desa-antikorupsi"><i className="fa-solid fa-landmark"></i><span>Tata Laksana</span></Link> <Link to="/desa-antikorupsi"><i className="fa-solid fa-magnifying-glass-chart"></i><span>Awas</span></Link> <Link to="/desa-antikorupsi"><i className="fa-solid fa-handshake-angle"></i><span>Partisipasi</span></Link> <Link to="/desa-antikorupsi"><i className="fa-solid fa-paper-plane"></i><span>Kontak</span></Link> </nav>
      <div className="pdf-modal" id="pdfModal" aria-hidden="true">
        <div className="pdf-box" role="dialog" aria-modal="true" aria-label="Pratinjau dokumen">
          <div className="pdf-bar">
            <strong id="pdfTitle">Dokumen</strong>
            <div><Link to="/desa-antikorupsi" id="pdfDownload" className="btn btn-primary btn-sm" download=""><i className="fa-solid fa-download"></i> Unduh</Link><button type="button" className="icon-btn" id="pdfClose" aria-label="Tutup"><i className="fa-solid fa-xmark"></i></button></div>
          </div>
          <iframe id="pdfFrame" title="Dokumen PDF"></iframe>
        </div>
      </div>
      <button className="to-top" id="toTop" aria-label="Kembali ke atas"><i className="fa-solid fa-arrow-up"></i></button>
    </>
  );
}
