// Tampilan hasil konversi otomatis dari bundle: pembangunan/index_1r2ctxn.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="pbp">
          <section className="pbp-hero">
            <div className="container">
              <span className="pbp-kicker"><i className="fa-solid fa-helmet-safety"></i> Transparansi Pembangunan</span>
              <h1>Pembangunan Desa Pekuncen</h1>
              <p>Informasi terbuka mengenai kegiatan pembangunan fisik dan infrastruktur: lokasi, anggaran, sumber dana, pelaksana, dan perkembangan pekerjaan.</p>
              <nav className="pbp-tahun" aria-label="Pilih tahun anggaran"> <Link to="/pembangunan?tahun=2026" className="aktif">2026</Link> </nav>
            </div>
          </section>
          <div className="container pbp-wrap">
            <div className="row g-3">
              <div className="col-6 col-lg-3">
                <div className="pbp-stat">
                  <div className="ik" style={{ background: "#eff6ff", color: "#2563eb" }}><i className="fa-solid fa-layer-group"></i></div>
                  <div><small>Total Kegiatan</small><b>1</b><span className="sub">Tahun Anggaran 2026</span></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="pbp-stat">
                  <div className="ik" style={{ background: "#f0fdf4", color: "#16a34a" }}><i className="fa-solid fa-circle-check"></i></div>
                  <div><small>Selesai</small><b>0</b><span className="sub">kegiatan</span></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="pbp-stat">
                  <div className="ik" style={{ background: "#fff7ed", color: "#ea580c" }}><i className="fa-solid fa-person-digging"></i></div>
                  <div><small>Sedang Berjalan</small><b>1</b><span className="sub">0 direncanakan</span></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="pbp-stat">
                  <div className="ik" style={{ background: "#fefce8", color: "#ca8a04" }}><i className="fa-solid fa-sack-dollar"></i></div>
                  <div className="text-truncate"><small>Total Anggaran</small><b title="Rp 30.000.000">Rp 30 Jt</b><span className="sub">seluruh sumber dana</span></div>
                </div>
              </div>
            </div>
            <div className="row g-3 mt-1">
              <div className="col-lg-5">
                <div className="pbp-card p-4 h-100">
                  <h2 className="pbp-judul mb-3"><i className="fa-solid fa-chart-pie"></i> Capaian Pekerjaan</h2>
                  <div className="d-flex align-items-center gap-4">
                    <div className="pbp-donat" style={{ "--p": "60" }} role="img" aria-label="Rata-rata progres 60 persen">
                      <div><b>60%</b><small>rata-rata</small></div>
                    </div>
                    <ul className="list-unstyled mb-0 small flex-grow-1">
                      <li className="d-flex justify-content-between align-items-center py-1 border-bottom border-light"><span><i className="fa-solid fa-person-digging me-2" style={{ color: "#2563eb" }}></i>Berjalan</span> <b className="text-dark">1</b></li>
                      <li className="d-flex justify-content-between align-items-center py-1 border-bottom border-light"><span><i className="fa-solid fa-circle-check me-2" style={{ color: "#16a34a" }}></i>Selesai</span> <b className="text-dark">0</b></li>
                      <li className="d-flex justify-content-between align-items-center py-1 border-bottom border-light"><span><i className="fa-solid fa-clipboard-list me-2" style={{ color: "#7c3aed" }}></i>Direncanakan</span> <b className="text-dark">0</b></li>
                      <li className="d-flex justify-content-between align-items-center py-1 border-bottom border-light"><span><i className="fa-solid fa-circle-pause me-2" style={{ color: "#dc2626" }}></i>Tertunda</span> <b className="text-dark">0</b></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="pbp-card p-4 h-100">
                  <h2 className="pbp-judul mb-3"><i className="fa-solid fa-coins"></i> Anggaran per Sumber Dana</h2>
                  <ul className="pbp-sumber p-0 m-0">
                    <li>
                      <div className="baris"><span className="text-truncate">Dana Desa (DD)</span><b>Rp 30.000.000 <span className="text-muted fw-semibold">(100%)</span></b></div>
                      <div className="pbp-bar"><span style={{ width: "100%" }}></span></div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="pbp-toolbar">
              <h2 className="pbp-judul"><i className="fa-solid fa-list-check"></i> Daftar Kegiatan <span className="text-muted fw-semibold small ms-1">· Tahun Anggaran 2026</span></h2>
              <div className="d-flex flex-wrap gap-2 align-items-center w-100">
                <div className="pbp-cari"><i className="fa-solid fa-magnifying-glass"></i> <input type="search" id="pbpCari" className="form-control" placeholder="Cari nama kegiatan atau lokasi..." aria-label="Cari kegiatan" /></div>
                <div className="pbp-chip" role="group" aria-label="Saring status"><button type="button" className="aktif" data-status="">Semua <span className="n">1</span></button> <button type="button" data-status="Berjalan">Berjalan <span className="n">1</span></button></div>
              </div>
            </div>
            <div className="row g-4" id="pbpDaftar">
              <div className="col-sm-6 col-lg-4 pbp-kol" data-status="Berjalan" data-cari="perbaikan jalan utama desa jalan utama dana desa (dd) tkp desa">
                <article className="pbp-card pbp-item" tabIndex="0" role="button" data-id="1" aria-label="Detail Perbaikan Jalan utama desa">
                  <div className="pbp-foto"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w960/pembangunan_pembangunan_1778298785_beec5b.webp" alt="Perbaikan Jalan utama desa" loading="lazy" decoding="async" /> <span className="pbp-badge" style={{ background: "#eff6ff", color: "#2563eb" }}><i className="fa-solid fa-person-digging"></i>Berjalan</span> <span className="thn"><i className="fa-regular fa-calendar me-1"></i>2026</span> <span className="nfoto"><i className="fa-regular fa-images me-1"></i>2 foto</span></div>
                  <div className="pbp-isi">
                    <h3>Perbaikan Jalan utama desa</h3>
                    <div className="pbp-lok"><i className="fa-solid fa-location-dot"></i>Jalan utama</div>
                    <div className="pbp-info">
                      <div><small>Anggaran</small><span title="Rp 30.000.000">Rp 30.000.000</span></div>
                      <div><small>Sumber Dana</small><span title="Dana Desa (DD)">Dana Desa (DD)</span></div>
                    </div>
                    <div className="pbp-prog" style={{ "--warna": "#2563eb" }}>
                      <div className="baris"><span>Progres Fisik</span><b>60%</b></div>
                      <div className="pbp-bar" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"><span style={{ width: "60%" }}></span></div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="pbp-card pbp-kosong d-none mt-2" id="pbpTidakAda"><i className="fa-solid fa-magnifying-glass"></i> <b className="d-block text-dark mb-1">Tidak ada kegiatan yang cocok</b><span className="small">Coba kata kunci atau status lain.</span></div>
            <div className="pbp-card p-3 p-md-4 mt-4">
              <h2 className="pbp-judul mb-3"><i className="fa-solid fa-map-location-dot"></i> Peta Lokasi Pembangunan</h2>
              <div id="pbpPeta" aria-label="Peta lokasi kegiatan pembangunan"></div>
            </div>
          </div>
        </div>
        <div className="modal fade" id="modalProyek" tabIndex="-1" aria-labelledby="mpJudul" aria-hidden="true">
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
            <div className="modal-content">
              <div className="mp-foto" id="mpFotoWrap">
                <button type="button" className="mp-tutup" data-bs-dismiss="modal" aria-label="Tutup"><i className="fa-solid fa-xmark"></i></button> <img className="mp-latar" id="mpLatar" alt="" aria-hidden="true" /> <img id="mpFoto" alt="" title="Klik untuk memperbesar" /> <button type="button" className="mp-perbesar" id="mpPerbesar"><i className="fa-solid fa-expand me-1"></i>Perbesar</button> <span className="mp-hitung d-none" id="mpHitung"></span> <button type="button" className="mp-nav kiri d-none" id="mpPrev" aria-label="Foto sebelumnya"><i className="fa-solid fa-chevron-left"></i></button> <button type="button" className="mp-nav kanan d-none" id="mpNext" aria-label="Foto berikutnya"><i className="fa-solid fa-chevron-right"></i></button>
                <div className="mp-titik" id="mpTitik"></div>
              </div>
              <div className="mp-thumbs d-none" id="mpThumbs"></div>
              <div className="modal-body p-4">
                <div className="d-flex flex-wrap gap-2 mb-2"><span className="pbp-badge" id="mpStatus"></span> <span className="pbp-badge" style={{ background: "#f1f5f9", color: "#475569" }}><i className="fa-regular fa-calendar"></i><span id="mpTahun"></span></span></div>
                <h3 className="fw-bold text-dark mb-1" id="mpJudul" style={{ fontSize: "1.25rem" }}></h3>
                <div className="text-muted small mb-3"><i className="fa-solid fa-location-dot text-danger me-1"></i><span id="mpLokasi"></span></div>
                <div className="pbp-prog mb-4" id="mpProgWrap">
                  <div className="baris"><span>Progres Fisik</span><b id="mpProgres"></b></div>
                  <div className="pbp-bar"><span id="mpBar"></span></div>
                </div>
                <div className="mp-grid mb-3">
                  <div><small>Anggaran</small><span id="mpAnggaran"></span></div>
                  <div><small>Sumber Dana</small><span id="mpSumber"></span></div>
                  <div><small>Volume</small><span id="mpVolume"></span></div>
                  <div><small>Pelaksana</small><span id="mpPelaksana"></span></div>
                </div>
                <div id="mpKetWrap">
                  <small className="fw-bold text-uppercase text-muted" style={{ fontSize: ".66rem", letterSpacing: ".4px" }}>Keterangan</small>
                  <p className="mp-ket mb-0 mt-1" id="mpKet"></p>
                </div>
                <a id="mpMaps" className="btn btn-outline-primary rounded-pill fw-bold mt-3 d-none" target="_blank" rel="noopener"> <i className="fa-solid fa-diamond-turn-right me-1"></i> Buka di Google Maps </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mp-lb" id="mpLb" role="dialog" aria-modal="true" aria-label="Foto pembangunan layar penuh"><span className="hit" id="mpLbHit"></span> <button type="button" className="x" id="mpLbX" aria-label="Tutup"><i className="fa-solid fa-xmark"></i></button> <button type="button" className="ki" id="mpLbKi" aria-label="Sebelumnya"><i className="fa-solid fa-chevron-left"></i></button> <img id="mpLbImg" alt="" /> <button type="button" className="ka" id="mpLbKa" aria-label="Berikutnya"><i className="fa-solid fa-chevron-right"></i></button></div>
      </main>
      <script type="application/json" id="pbpData" dangerouslySetInnerHTML={{ __html: "{\"1\":{\"nama\":\"Perbaikan Jalan utama desa\",\"lokasi\":\"Jalan utama\",\"tahun\":2026,\"status\":\"Berjalan\",\"progres\":60,\"anggaran\":\"Rp 30.000.000\",\"sumber\":\"Dana Desa (DD)\",\"volume\":\"200 m\\/ unit\",\"pelaksana\":\"TKP Desa\",\"keterangan\":\"Perbaikan jalan desa\",\"foto\":\"assets\\/img\\/_kecil\\/w960\\/pembangunan_pembangunan_1778298785_beec5b.webp\",\"fotos\":[\"assets\\/img\\/_kecil\\/w960\\/pembangunan_pembangunan_1778298785_beec5b.webp\",\"assets\\/img\\/_kecil\\/w960\\/pembangunan_pembangunan_1794985249_f5d0e4fb_41d411.webp\"],\"fotos_besar\":[\"assets\\/img\\/_kecil\\/w1600\\/pembangunan_pembangunan_1778298785_beec5b.webp\",\"assets\\/img\\/_kecil\\/w1600\\/pembangunan_pembangunan_1794985249_f5d0e4fb_41d411.webp\"],\"lat\":-6.450985,\"lng\":106.909727}}" }} />
    </>
  );
}
