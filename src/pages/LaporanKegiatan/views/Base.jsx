// Tampilan hasil konversi otomatis dari bundle: laporan_kegiatan/index.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="lkx">
          <section className="lkx-hero">
            <div className="container">
              <nav aria-label="breadcrumb">
                <ol className="lkx-crumb">
                  <li><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link></li>
                  <li aria-current="page">Laporan Kegiatan</li>
                </ol>
              </nav>
              <h1>Laporan Kegiatan</h1>
              <p>Dokumentasi kegiatan warga dan pemerintahan Desa Pekuncen, diunggah secara berkala oleh pemerintah desa dan kepala dusun, pengurus RW, dan RT, serta lembaga desa (BPD, PKK, Karang Taruna, dan lainnya).</p>
              <span className="lkx-tag"><i className="fa-solid fa-map-location-dot"></i> Wilayah: Dusun → RW → RT</span>
            </div>
          </section>
          <div className="container lkx-wrap">
            <div className="row g-3 mb-4">
              <div className="col-6 col-lg-3">
                <div className="lkx-card lkx-stat">
                  <span className="ik" style={{ background: "#ecfdf5", color: "#065f46" }}><i className="fa-solid fa-book-open"></i></span>
                  <div><small>Total laporan</small><b>8</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="lkx-card lkx-stat">
                  <span className="ik" style={{ background: "#e0f2fe", color: "#0369a1" }}><i className="fa-solid fa-calendar-check"></i></span>
                  <div><small>Bulan ini</small><b>0</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="lkx-card lkx-stat">
                  <span className="ik" style={{ background: "#fffbeb", color: "#b45309" }}><i className="fa-solid fa-bolt"></i></span>
                  <div><small>7 hari terakhir</small><b>0</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="lkx-card lkx-stat">
                  <span className="ik" style={{ background: "#f5f3ff", color: "#7c3aed" }}><i className="fa-solid fa-map-location-dot"></i></span>
                  <div><small>Wilayah &amp; lembaga aktif</small><b>5</b></div>
                </div>
              </div>
            </div>
            <div className="row g-4">
              <div className="col-lg-7">
                <div className="lkx-card p-4 h-100">
                  <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                    <div>
                      <h2 className="lkx-judul"><i className="fa-solid fa-trophy"></i> Paling Aktif</h2>
                      <p className="lkx-sub mb-0">Jumlah laporan yang dipublikasikan. Klik wilayah atau lembaga untuk melihat kegiatannya.</p>
                    </div>
                    <div className="lkx-seg" role="tablist" aria-label="Tingkat wilayah"><button type="button" role="tab" className="aktif" data-rank="dusun" aria-selected="true">Dusun</button> <button type="button" role="tab" className="" data-rank="rw" aria-selected="false">RW</button> <button type="button" role="tab" className="" data-rank="rt" aria-selected="false">RT</button> <button type="button" role="tab" className="" data-rank="lembaga" aria-selected="false">Lembaga</button></div>
                  </div>
                  <div className="mt-3 " data-rank-panel="dusun">
                    <ul className="lkx-rank">
                      <li><Link to="/laporan-kegiatan?wilayah=dusun-1"> <span className="pos">1</span> <span className="isi"> <span className="d-flex justify-content-between gap-2"><span className="nm">Dusun 1</span><span className="n">2 <small className="text-muted fw-semibold">laporan</small></span></span> <span className="lkx-bar d-block"><span style={{ width: "100%" }}></span></span> <span className="ket d-block mt-1">terakhir 30 Jun 2026</span> </span> </Link></li>
                      <li><Link to="/laporan-kegiatan?wilayah=dusun-3"> <span className="pos">2</span> <span className="isi"> <span className="d-flex justify-content-between gap-2"><span className="nm">DUSUN 3</span><span className="n">1 <small className="text-muted fw-semibold">laporan</small></span></span> <span className="lkx-bar d-block"><span style={{ width: "50%" }}></span></span> <span className="ket d-block mt-1">terakhir 12 Nov 2026</span> </span> </Link></li>
                    </ul>
                  </div>
                  <div className="mt-3 d-none" data-rank-panel="rw">
                    <ul className="lkx-rank">
                      <li><Link to="/laporan-kegiatan?wilayah=rw-014"> <span className="pos">1</span> <span className="isi"> <span className="d-flex justify-content-between gap-2"><span className="nm">RW 014</span><span className="n">1 <small className="text-muted fw-semibold">laporan</small></span></span> <span className="lkx-bar d-block"><span style={{ width: "100%" }}></span></span> <span className="ket d-block mt-1"><i className="fa-solid fa-location-dot me-1"></i>Dusun 1 · terakhir 17 Jun 2026</span> </span> </Link></li>
                    </ul>
                  </div>
                  <div className="mt-3 d-none" data-rank-panel="rt">
                    <ul className="lkx-rank">
                      <li><Link to="/laporan-kegiatan?wilayah=rt-001-rw-014"> <span className="pos">1</span> <span className="isi"> <span className="d-flex justify-content-between gap-2"><span className="nm">RT 001 / RW 014</span><span className="n">1 <small className="text-muted fw-semibold">laporan</small></span></span> <span className="lkx-bar d-block"><span style={{ width: "100%" }}></span></span> <span className="ket d-block mt-1"><i className="fa-solid fa-location-dot me-1"></i>Dusun 1 · terakhir 30 Jun 2026</span> </span> </Link></li>
                    </ul>
                  </div>
                  <div className="mt-3 d-none" data-rank-panel="lembaga">
                    <ul className="lkx-rank">
                      <li><Link to="/laporan-kegiatan?lembaga=tp-pkk"> <span className="pos">1</span> <span className="isi"> <span className="d-flex justify-content-between gap-2"><span className="nm">TP-PKK</span><span className="n">3 <small className="text-muted fw-semibold">laporan</small></span></span> <span className="lkx-bar d-block"><span style={{ width: "100%" }}></span></span> <span className="ket d-block mt-1"><i className="fa-solid fa-people-group me-1"></i>TIM PENGGERAK PKK · terakhir 17 Nov 2026</span> </span> </Link></li>
                    </ul>
                  </div>
                  <div className="small text-muted mt-3"><i className="fa-solid fa-landmark me-1"></i>2 laporan tingkat desa (tanpa wilayah khusus).</div>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="lkx-card p-4 h-100">
                  <h2 className="lkx-judul"><i className="fa-solid fa-chart-column"></i> Kegiatan 6 Bulan Terakhir</h2>
                  <p className="lkx-sub">Jumlah laporan per bulan berdasarkan tanggal kegiatan.</p>
                  <div className="lkx-tren" role="img" aria-label="Grafik jumlah kegiatan 6 bulan terakhir">
                    <div><b>0</b><span className="b nol" style={{ height: "3%" }}></span><small>Jul 26</small></div>
                    <div><b>0</b><span className="b nol" style={{ height: "3%" }}></span><small>Agu</small></div>
                    <div><b>0</b><span className="b nol" style={{ height: "3%" }}></span><small>Sep</small></div>
                    <div><b>1</b><span className="b " style={{ height: "33%" }}></span><small>Okt</small></div>
                    <div><b>3</b><span className="b " style={{ height: "100%" }}></span><small>Nov</small></div>
                    <div><b>0</b><span className="b nol" style={{ height: "3%" }}></span><small>Des</small></div>
                  </div>
                </div>
              </div>
            </div>
            <form method="GET" action="#kegiatanGrid" className="lkx-card lkx-filter" id="filterBar" role="search">
              <div className="cari"><i className="fa-solid fa-magnifying-glass"></i><input type="search" name="q" className="form-control" defaultValue="" placeholder="Cari judul atau tempat kegiatan..." aria-label="Cari kegiatan" /></div>
              <select name="f_sumber" id="f_sumber" className="form-select" aria-label="Sumber laporan" style={{ flex: "0 1 210px" }}>
                <option value="">Semua laporan</option>
                <option value="desa">Pemerintah &amp; wilayah</option>
                <optgroup label="Lembaga desa">
                  <option value="lembaga">Semua lembaga desa</option>
                  <option value="l:2">TP-PKK</option>
                </optgroup>
              </select>
              <select name="f_dusun" id="f_dusun" className="form-select" aria-label="Dusun">
                <option value="">Semua dusun</option>
                <option value="Dusun 1">Dusun 1</option>
                <option value="DUSUN 3">DUSUN 3</option>
              </select>
              <select name="f_rw" id="f_rw" className="form-select" aria-label="RW">
                <option value="">Semua RW</option>
                <option value="14" data-dusun="Dusun 1">RW 014</option>
              </select>
              <select name="f_rt" id="f_rt" className="form-select" aria-label="RT">
                <option value="">Semua RT</option>
                <option value="14-1" data-rw="14" data-dusun="Dusun 1">RT 001 / RW 014</option>
              </select>
              <select name="f_bulan" className="form-select" aria-label="Bulan">
                <option value="">Semua bulan</option>
                <option value="2026-11">Nov 2026</option>
                <option value="2026-10">Okt 2026</option>
                <option value="2026-06">Jun 2026</option>
                <option value="2026-04">Apr 2026</option>
              </select>
              <button type="submit" className="btn btn-primary rounded-pill fw-bold px-4" style={{ height: "40px" }}><i className="fa-solid fa-filter me-1"></i>Terapkan</button> <span className="ms-auto fw-bold small text-muted text-nowrap">8 laporan</span>
            </form>
            <div className="row g-4" id="kegiatanGrid">
              <div className="col-md-6 col-lg-4">
                <article className="lkx-card lkx-item">
                  <button type="button" className="lkx-foto" data-foto="assets/img/kegiatan_lembaga/kegl_1795013637_9edde0a3.webp" data-judul="koordinasi pengurus" aria-label="Perbesar foto koordinasi pengurus"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan_lembaga/kegl_1795013637_9edde0a3.webp" alt="koordinasi pengurus" loading="lazy" decoding="async" onError={h("this.parentNode.classList.add('lkx-gagal');this.remove()")} /> <span className="lkx-tgl"><b>17</b><small>Nov 2026</small></span> </button>
                  <div className="lkx-isi">
                    <span className="lkx-tipe" style={{ background: "#fdf2f8", color: "#be185d" }}><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="" style={{ width: "16px", height: "16px", objectFit: "contain", borderRadius: "4px" }} />Lembaga · TP-PKK</span>
                    <h3>koordinasi pengurus</h3>
                    <p>koordinasi pengurus</p>
                    <div className="lkx-meta"><span><i className="fa-solid fa-location-dot me-1 text-danger"></i>balai desa</span></div>
                    <div className="lkx-kaki"><span className="wil" title="TIM PENGGERAK PKK"><i className="fa-solid fa-people-group me-1" style={{ color: "#be185d" }}></i>TIM PENGGERAK PKK</span> <Link to="/laporan-lembaga/1068gkb">Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link></div>
                  </div>
                </article>
              </div>
              <div className="col-md-6 col-lg-4">
                <article className="lkx-card lkx-item">
                  <button type="button" className="lkx-foto" data-foto="assets/img/kegiatan_lembaga/kegl_1794834288_8f85e6c8.webp" data-judul="koordinasi pengurus" aria-label="Perbesar foto koordinasi pengurus"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan_lembaga/kegl_1794834288_8f85e6c8.webp" alt="koordinasi pengurus" loading="lazy" decoding="async" onError={h("this.parentNode.classList.add('lkx-gagal');this.remove()")} /> <span className="lkx-tgl"><b>16</b><small>Nov 2026</small></span> </button>
                  <div className="lkx-isi">
                    <span className="lkx-tipe" style={{ background: "#fdf2f8", color: "#be185d" }}><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="" style={{ width: "16px", height: "16px", objectFit: "contain", borderRadius: "4px" }} />Lembaga · TP-PKK</span>
                    <h3>koordinasi pengurus</h3>
                    <p>koorinasi pengurus PKK desa</p>
                    <div className="lkx-meta"><span><i className="fa-solid fa-location-dot me-1 text-danger"></i>balai desa</span></div>
                    <div className="lkx-kaki"><span className="wil" title="TIM PENGGERAK PKK"><i className="fa-solid fa-people-group me-1" style={{ color: "#be185d" }}></i>TIM PENGGERAK PKK</span> <Link to="/laporan-lembaga/9pdh9p">Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link></div>
                  </div>
                </article>
              </div>
              <div className="col-md-6 col-lg-4">
                <article className="lkx-card lkx-item">
                  <button type="button" className="lkx-foto" data-foto="assets/img/kegiatan/kegiatan_1794466412_4156d7ba.jpg" data-judul="Laporan dari kepala dusun-testing" aria-label="Perbesar foto Laporan dari kepala dusun-testing"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan/kegiatan_1794466412_4156d7ba.jpg" alt="Laporan dari kepala dusun-testing" loading="lazy" decoding="async" onError={h("this.parentNode.classList.add('lkx-gagal');this.remove()")} /> <span className="lkx-tgl"><b>12</b><small>Nov 2026</small></span> </button>
                  <div className="lkx-isi">
                    <span className="lkx-tipe" style={{ background: "#f5f3ff", color: "#7c3aed" }}><i className="fa-solid fa-layer-group"></i>Tingkat Dusun</span>
                    <h3>Laporan dari kepala dusun-testing</h3>
                    <p>Laporan kegiatan kepala dusun</p>
                    <div className="lkx-meta"><span><i className="fa-solid fa-user-pen me-1"></i>ABASIA</span></div>
                    <div className="lkx-kaki"><span className="wil" title="DUSUN 3"><i className="fa-solid fa-map-pin me-1" style={{ color: "#7c3aed" }}></i>DUSUN 3</span> <Link to="/kegiatan/3inyn9">Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link></div>
                  </div>
                </article>
              </div>
              <div className="col-md-6 col-lg-4">
                <article className="lkx-card lkx-item">
                  <button type="button" className="lkx-foto" data-foto="assets/img/kegiatan_lembaga/kegl_1791644551_fe1d2db1.webp" data-judul="Rapat koordinasi" aria-label="Perbesar foto Rapat koordinasi"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan_lembaga/kegl_1791644551_fe1d2db1.webp" alt="Rapat koordinasi" loading="lazy" decoding="async" onError={h("this.parentNode.classList.add('lkx-gagal');this.remove()")} /> <span className="lkx-tgl"><b>10</b><small>Okt 2026</small></span> </button>
                  <div className="lkx-isi">
                    <span className="lkx-tipe" style={{ background: "#fdf2f8", color: "#be185d" }}><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="" style={{ width: "16px", height: "16px", objectFit: "contain", borderRadius: "4px" }} />Lembaga · TP-PKK</span>
                    <h3>Rapat koordinasi</h3>
                    <p>balai desa tes kegiatan pkk desa,maju bersama membangun desa</p>
                    <div className="lkx-meta"><span><i className="fa-solid fa-location-dot me-1 text-danger"></i>balai desa</span></div>
                    <div className="lkx-kaki"><span className="wil" title="TIM PENGGERAK PKK"><i className="fa-solid fa-people-group me-1" style={{ color: "#be185d" }}></i>TIM PENGGERAK PKK</span> <Link to="/laporan-lembaga/3jfl5b">Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link></div>
                  </div>
                </article>
              </div>
              <div className="col-md-6 col-lg-4">
                <article className="lkx-card lkx-item">
                  <button type="button" className="lkx-foto" data-foto="assets/img/kegiatan/keg_rt_001_1782837018_383.jpg" data-judul="rrrr" aria-label="Perbesar foto rrrr"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan/keg_rt_001_1782837018_383.jpg" alt="rrrr" loading="lazy" decoding="async" onError={h("this.parentNode.classList.add('lkx-gagal');this.remove()")} /> <span className="lkx-tgl"><b>30</b><small>Jun 2026</small></span> </button>
                  <div className="lkx-isi">
                    <span className="lkx-tipe" style={{ background: "#ecfdf5", color: "#059669" }}><i className="fa-solid fa-layer-group"></i>Tingkat RT</span>
                    <h3>rrrr</h3>
                    <p>rrrr</p>
                    <div className="lkx-meta"><span><i className="fa-solid fa-location-dot me-1 text-danger"></i>lapangan rw</span></div>
                    <div className="lkx-kaki"><span className="wil" title="RT 001 / RW 014 · Dusun 1"><i className="fa-solid fa-map-pin me-1" style={{ color: "#059669" }}></i>RT 001 / RW 014 · Dusun 1</span> <Link to="/kegiatan/3inyn8">Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link></div>
                  </div>
                </article>
              </div>
              <div className="col-md-6 col-lg-4">
                <article className="lkx-card lkx-item">
                  <button type="button" className="lkx-foto" data-foto="assets/img/kegiatan/keg_rw_014_1781709803_271.webp" data-judul="gageaha" aria-label="Perbesar foto gageaha"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan/keg_rw_014_1781709803_271.webp" alt="gageaha" loading="lazy" decoding="async" onError={h("this.parentNode.classList.add('lkx-gagal');this.remove()")} /> <span className="lkx-tgl"><b>17</b><small>Jun 2026</small></span> </button>
                  <div className="lkx-isi">
                    <span className="lkx-tipe" style={{ background: "#e0f2fe", color: "#0369a1" }}><i className="fa-solid fa-layer-group"></i>Tingkat RW</span>
                    <h3>gageaha</h3>
                    <p>gbdsfgh</p>
                    <div className="lkx-meta"><span><i className="fa-solid fa-location-dot me-1 text-danger"></i>lapangan rw</span></div>
                    <div className="lkx-kaki"><span className="wil" title="RW 014 · Dusun 1"><i className="fa-solid fa-map-pin me-1" style={{ color: "#0369a1" }}></i>RW 014 · Dusun 1</span> <Link to="/kegiatan/3inyn6">Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link></div>
                  </div>
                </article>
              </div>
              <div className="col-md-6 col-lg-4">
                <article className="lkx-card lkx-item">
                  <button type="button" className="lkx-foto" data-foto="assets/img/kegiatan/kegiatan_1777374394_284.jpg" data-judul="kegiatan werga dalam penanggulangan banjir" aria-label="Perbesar foto kegiatan werga dalam penanggulangan banjir"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan/kegiatan_1777374394_284.jpg" alt="kegiatan werga dalam penanggulangan banjir" loading="lazy" decoding="async" onError={h("this.parentNode.classList.add('lkx-gagal');this.remove()")} /> <span className="lkx-tgl"><b>28</b><small>Apr 2026</small></span> </button>
                  <div className="lkx-isi">
                    <span className="lkx-tipe" style={{ background: "#fffbeb", color: "#b45309" }}><i className="fa-solid fa-layer-group"></i>Tingkat Desa</span>
                    <h3>kegiatan werga dalam penanggulangan banjir</h3>
                    <p>kegiatan werga dalam penanggulangan banjir</p>
                    <div className="lkx-meta"><span><i className="fa-solid fa-user-pen me-1"></i>Admin Desa</span></div>
                    <div className="lkx-kaki"><span className="wil" title="Tingkat Desa"><i className="fa-solid fa-map-pin me-1" style={{ color: "#b45309" }}></i>Tingkat Desa</span> <Link to="/kegiatan/3inyn3">Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link></div>
                  </div>
                </article>
              </div>
              <div className="col-md-6 col-lg-4">
                <article className="lkx-card lkx-item">
                  <button type="button" className="lkx-foto" data-foto="assets/img/kegiatan/kegiatan_1777374453_232.png" data-judul="Kegiatan bersama warga" aria-label="Perbesar foto Kegiatan bersama warga"> <img src="https://demo.bedesapro.web.id/assets/img/kegiatan/kegiatan_1777374453_232.png" alt="Kegiatan bersama warga" loading="lazy" decoding="async" onError={h("this.parentNode.classList.add('lkx-gagal');this.remove()")} /> <span className="lkx-tgl"><b>15</b><small>Apr 2026</small></span> </button>
                  <div className="lkx-isi">
                    <span className="lkx-tipe" style={{ background: "#fffbeb", color: "#b45309" }}><i className="fa-solid fa-layer-group"></i>Tingkat Desa</span>
                    <h3>Kegiatan bersama warga</h3>
                    <p>Kegiatan bersama warga</p>
                    <div className="lkx-meta"><span><i className="fa-solid fa-user-pen me-1"></i>Admin Desa</span></div>
                    <div className="lkx-kaki"><span className="wil" title="Tingkat Desa"><i className="fa-solid fa-map-pin me-1" style={{ color: "#b45309" }}></i>Tingkat Desa</span> <Link to="/kegiatan/3inyn5">Selengkapnya <i className="fa-solid fa-arrow-right"></i></Link></div>
                  </div>
                </article>
              </div>
            </div>
            <div className="lkx-card lkx-cta">
              <div>
                <b><i className="fa-solid fa-camera-retro me-2 text-success"></i>Punya kegiatan di wilayah Anda?</b>
                <div className="small text-muted mt-1">Kepala dusun, pengurus RW, pengurus RT, serta ketua &amp; anggota lembaga desa dapat mengunggah laporan kegiatan melalui portal setelah masuk dengan akun masing-masing.</div>
              </div>
              <Link to="/login" className="btn btn-success rounded-pill fw-bold px-4"><i className="fa-solid fa-right-to-bracket me-1"></i> Masuk Portal</Link>
            </div>
          </div>
        </div>
        <div className="modal fade" id="galModal" tabIndex="-1" aria-hidden="true" aria-label="Foto kegiatan">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-body p-0 position-relative text-center">
                <button type="button" className="btn-close btn-close-white position-absolute top-0 end-0 m-2" data-bs-dismiss="modal" aria-label="Tutup" style={{ zIndex: "10", backgroundColor: "rgba(0,0,0,.6)", borderRadius: "50%", padding: "8px" }}></button> <img id="galImg" alt="" style={{ width: "100%", maxHeight: "82vh", objectFit: "contain", borderRadius: "12px", background: "#111" }} />
                <div id="galCap" className="text-white small fw-bold mt-2" style={{ textShadow: "0 1px 3px #000" }}></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
