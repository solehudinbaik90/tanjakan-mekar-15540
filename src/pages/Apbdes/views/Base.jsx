// Tampilan hasil konversi otomatis dari bundle: apbdes/index.html
export default function View() {
  return (
    <>
      <main>
        <section className="hero-apbdes text-center">
          <div className="container hero-content">
            <span className="badge bg-warning text-dark mb-2 px-3 py-2 rounded-pill fw-bold slide-down">Transparansi Publik</span>
            <h1 className="display-5 fw-bold mb-3 slide-down delay-1">Laporan APBDes</h1>
            <p className="lead opacity-75 slide-down delay-2">Informasi Anggaran Pendapatan dan Belanja Desa Terkini.</p>
            <div className="mt-4 d-flex justify-content-center slide-down delay-3">
              <form action="" method="GET" className="d-flex gap-2 bg-white p-2 rounded-pill shadow">
                <select name="tahun" className="form-select border-0 bg-transparent fw-bold text-dark px-4" style={{ minWidth: "150px", cursor: "pointer" }} defaultValue="2026">
                  <option value="2026">Tahun 2026</option>
                </select>
                <button type="submit" className="btn btn-primary rounded-pill px-4 fw-bold">Tampilkan</button>
              </form>
            </div>
            <div className="mt-3 slide-down delay-3"><button type="button" className="btn btn-warning text-dark rounded-pill px-4 fw-bold shadow" data-bs-toggle="modal" data-bs-target="#modalLaporanResmi"> <i className="fa-solid fa-file-lines me-2"></i>Lihat Laporan Resmi (1 Dokumen) </button></div>
          </div>
        </section>
        <div className="container" style={{ marginTop: "-30px", position: "relative", zIndex: "10" }}>
          <div className="row g-4 mb-5">
            <div className="col-lg-3 col-md-6 detail-item delay-1">
              <div className="card-glass p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold text-dark mb-0"><i className="fa-solid fa-wallet text-primary me-2"></i> Pendapatan</h6>
                  <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 rounded-pill">100%</span>
                </div>
                <small className="text-muted d-block mb-2">Uang Masuk</small>
                <div className="mb-3">
                  <small className="text-muted fw-bold text-uppercase d-block mb-1">Anggaran</small>
                  <h5 className="fw-bold text-dark mb-0">Rp 1.296.977.700</h5>
                </div>
                <div>
                  <div className="d-flex justify-content-between small fw-bold text-muted mb-1"><span>Realisasi</span> <span className="text-primary">Rp 1.296.977.700</span></div>
                  <div className="progress-modern">
                    <div className="progress-bar-animated-custom bg-grad-blue" data-width="100%"></div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-top small">
                  <div className="d-flex justify-content-between text-danger mb-1"><span>Terpakai Belanja</span> <span className="fw-bold">-Rp 431.676.000</span></div>
                  <div className="d-flex justify-content-between fw-bold text-success"><span>Sisa Dana</span> <span>Rp 865.301.700</span></div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 detail-item delay-2">
              <div className="card-glass p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold text-dark mb-0"><i className="fa-solid fa-cart-shopping text-danger me-2"></i> Belanja</h6>
                  <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 rounded-pill">100%</span>
                </div>
                <small className="text-muted d-block mb-2">Uang Keluar</small>
                <div className="mb-3">
                  <small className="text-muted fw-bold text-uppercase d-block mb-1">Anggaran</small>
                  <h5 className="fw-bold text-dark mb-0">Rp 431.676.000</h5>
                </div>
                <div>
                  <div className="d-flex justify-content-between small fw-bold text-muted mb-1"><span>Realisasi</span> <span className="text-danger">Rp 431.676.000</span></div>
                  <div className="progress-modern">
                    <div className="progress-bar-animated-custom bg-grad-red" data-width="100%"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 detail-item delay-3">
              <div className="card-glass p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold text-dark mb-0"><i className="fa-solid fa-circle-down text-info me-2"></i> Penerimaan Pembiayaan</h6>
                  <span className="badge bg-info bg-opacity-10 text-info border border-info border-opacity-25 rounded-pill">0%</span>
                </div>
                <small className="text-muted d-block mb-2">Uang Masuk</small>
                <div className="mb-3">
                  <small className="text-muted fw-bold text-uppercase d-block mb-1">Anggaran</small>
                  <h5 className="fw-bold text-dark mb-0">Rp 0</h5>
                </div>
                <div>
                  <div className="d-flex justify-content-between small fw-bold text-muted mb-1"><span>Realisasi</span> <span className="text-info">Rp 0</span></div>
                  <div className="progress-modern">
                    <div className="progress-bar-animated-custom bg-grad-teal" data-width="0%"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 detail-item delay-4">
              <div className="card-glass p-4 h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold text-dark mb-0"><i className="fa-solid fa-circle-up text-warning me-2"></i> Pengeluaran Pembiayaan</h6>
                  <span className="badge bg-warning bg-opacity-10 text-warning border border-warning border-opacity-25 rounded-pill">0%</span>
                </div>
                <small className="text-muted d-block mb-2">Uang Keluar</small>
                <div className="mb-3">
                  <small className="text-muted fw-bold text-uppercase d-block mb-1">Anggaran</small>
                  <h5 className="fw-bold text-dark mb-0">Rp 0</h5>
                </div>
                <div>
                  <div className="d-flex justify-content-between small fw-bold text-muted mb-1"><span>Realisasi</span> <span className="text-warning">Rp 0</span></div>
                  <div className="progress-modern">
                    <div className="progress-bar-animated-custom bg-grad-orange" data-width="0%"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center mb-4">
            <div className="col-lg-10">
              <div className="card-glass p-4 detail-item">
                <div className="row text-center g-3">
                  <div className="col-md-4 border-end-md">
                    <div className="small text-muted text-uppercase fw-bold mb-1">Surplus/Defisit Anggaran</div>
                    <div className="h5 fw-bold text-dark mb-0">Rp 865.301.700</div>
                    <div className="text-muted" style={{ fontSize: ".7rem" }}>Pendapatan − Belanja</div>
                  </div>
                  <div className="col-md-4 border-end-md">
                    <div className="small text-muted text-uppercase fw-bold mb-1">Pembiayaan Netto</div>
                    <div className="h5 fw-bold text-dark mb-0">Rp 0</div>
                    <div className="text-muted" style={{ fontSize: ".7rem" }}>Penerimaan − Pengeluaran Pembiayaan</div>
                  </div>
                  <div className="col-md-4">
                    <div className="small text-muted text-uppercase fw-bold mb-1"><i className="fa-solid fa-scale-balanced me-1"></i>SiLPA</div>
                    <div className="h4 fw-bold text-success mb-0">Rp 865.301.700</div>
                    <div className="text-muted" style={{ fontSize: ".7rem" }}>Sisa Lebih Perhitungan Anggaran</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center mb-5">
            <div className="col-lg-10">
              <div className="text-center mb-4 detail-item delay-3">
                <h3 className="fw-bold text-dark">Rincian Pelaksanaan APBDes</h3>
                <p className="text-muted">Tahun Anggaran 2026</p>
              </div>
              <div className="accordion shadow-sm" id="accordionAPBDes" style={{ borderRadius: "15px", overflow: "hidden" }}>
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header" id="headingPendapatan">
                    <button className="accordion-button  py-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePendapatan" aria-expanded="true" aria-controls="collapsePendapatan">
                      <div className="d-flex align-items-center w-100 pe-3"><i className="fa-solid fa-wallet text-primary fs-5 me-3"></i> <span className="fw-bold fs-5">Pendapatan</span> <span className="ms-auto fw-bold text-dark">Rp 1.296.977.700</span></div>
                    </button>
                  </h2>
                  <div id="collapsePendapatan" className="accordion-collapse collapse show" aria-labelledby="headingPendapatan" data-bs-parent="#accordionAPBDes">
                    <div className="accordion-body bg-light p-4">
                      <ul className="list-group list-group-flush border-0">
                        <li className="list-group-item bg-transparent py-3 px-0">
                          <div className="row align-items-center">
                            <div className="col-md-5 mb-2 mb-md-0">
                              <h6 className="fw-bold text-dark mb-1">Pendapatan Asli Desa <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill fw-normal ms-1" style={{ fontSize: ".65rem" }}>Pendapatan Asli Desa</span></h6>
                              <small className="text-muted d-block">Anggaran: Rp 205.000.000</small> <small className="text-danger d-block mt-1"><i className="fa-solid fa-arrow-turn-down me-1"></i>Terpakai Belanja: Rp 431.676.000</small> <small className="fw-bold d-block text-danger">Sisa: Rp -226.676.000</small>
                            </div>
                            <div className="col-md-7">
                              <div className="d-flex justify-content-between align-items-center mb-1"><span className="small fw-bold text-success">Realisasi: Rp 205.000.000</span> <span className="badge bg-secondary rounded-pill">100%</span></div>
                              <div className="progress" style={{ height: "6px" }}>
                                <div className="progress-bar bg-success progress-bar-animated-custom" data-width="100%"></div>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li className="list-group-item bg-transparent py-3 px-0">
                          <div className="row align-items-center">
                            <div className="col-md-5 mb-2 mb-md-0">
                              <h6 className="fw-bold text-dark mb-1">Pendapatan Transfer <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill fw-normal ms-1" style={{ fontSize: ".65rem" }}>Pendapatan Transfer</span></h6>
                              <small className="text-muted d-block">Anggaran: Rp 1.079.923.700</small> <small className="text-danger d-block mt-1"><i className="fa-solid fa-arrow-turn-down me-1"></i>Terpakai Belanja: Rp 0</small> <small className="fw-bold d-block text-success">Sisa: Rp 1.079.923.700</small>
                            </div>
                            <div className="col-md-7">
                              <div className="d-flex justify-content-between align-items-center mb-1"><span className="small fw-bold text-success">Realisasi: Rp 1.079.923.700</span> <span className="badge bg-secondary rounded-pill">100%</span></div>
                              <div className="progress" style={{ height: "6px" }}>
                                <div className="progress-bar bg-success progress-bar-animated-custom" data-width="100%"></div>
                              </div>
                            </div>
                          </div>
                        </li>
                        <li className="list-group-item bg-transparent py-3 px-0">
                          <div className="row align-items-center">
                            <div className="col-md-5 mb-2 mb-md-0">
                              <h6 className="fw-bold text-dark mb-1">Pendapatan Lain-lain <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill fw-normal ms-1" style={{ fontSize: ".65rem" }}>Pendapatan Lain-lain</span></h6>
                              <small className="text-muted d-block">Anggaran: Rp 12.054.000</small>
                            </div>
                            <div className="col-md-7">
                              <div className="d-flex justify-content-between align-items-center mb-1"><span className="small fw-bold text-success">Realisasi: Rp 12.054.000</span> <span className="badge bg-secondary rounded-pill">100%</span></div>
                              <div className="progress" style={{ height: "6px" }}>
                                <div className="progress-bar bg-success progress-bar-animated-custom" data-width="100%"></div>
                              </div>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header" id="headingBelanja">
                    <button className="accordion-button collapsed py-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapseBelanja" aria-expanded="true" aria-controls="collapseBelanja">
                      <div className="d-flex align-items-center w-100 pe-3"><i className="fa-solid fa-cart-shopping text-danger fs-5 me-3"></i> <span className="fw-bold fs-5">Belanja</span> <span className="ms-auto fw-bold text-dark">Rp 431.676.000</span></div>
                    </button>
                  </h2>
                  <div id="collapseBelanja" className="accordion-collapse collapse " aria-labelledby="headingBelanja" data-bs-parent="#accordionAPBDes">
                    <div className="accordion-body bg-light p-4">
                      <div className="blok-bidang">
                        <div className="blok-bidang-judul">
                          <h6><i className="fa-solid fa-sitemap text-danger me-2"></i>BIDANG PENYELENGGARAAN PEMERINTAHAN DESA</h6>
                          <span className="fw-bold text-dark">Rp 431.676.000</span>
                        </div>
                        <div className="blok-sub">
                          <div className="blok-sub-judul"><span className="nama"><i className="fa-regular fa-folder-open text-warning me-1"></i>Penyelenggaran Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa</span> <span className="total">Rp 431.676.000</span></div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Penghasilan Tetap dan Tunjangan Kepala Desa</span> <span className="badge bg-secondary rounded-pill">100%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 52.920.000</span> <span>Realisasi: Rp 52.920.000</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="100%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Penghasilan Tetap dan Tunjangan Perangkat Desa</span> <span className="badge bg-secondary rounded-pill">100%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 378.756.000</span> <span>Realisasi: Rp 378.756.000</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="100%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Jaminan Sosial bagi Kepala Desa dan Perangkat Desa</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Operasional Pemerintah Desa (ATK, Honor PKPKD dan PPK D dll)</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Tunjangan BPD</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Operasional BPD (rapat, ATK, Makan Minum, Pakaian Seraga m, Listrik dll)</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Insentif/Operasional RT/RW</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Operasional Pemerintah Desa yang bersumber dari Dana Des a</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Tunjangan Kepala Desa dan Perangkat Desa dari Hasil Pengelolaan Tana h Kas Desa</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Jaminan Ketenagakerjaan RT/RW</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                        </div>
                        <div className="blok-sub">
                          <div className="blok-sub-judul"><span className="nama"><i className="fa-regular fa-folder-open text-warning me-1"></i>Penyediaan Sarana Prasarana Pemerintahan Desa</span> <span className="total">Rp 0</span></div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyediaan Sarana (Aset Tetap) Perkantoran/Pemerintahan</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Pemeliharaan Gedung/Prasarana Kantor Desa</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Pembangunan/Rehabilitasi/Peningkatan Gedung/Prasarana Kantor Desa ** )</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                        </div>
                        <div className="blok-sub">
                          <div className="blok-sub-judul"><span className="nama"><i className="fa-regular fa-folder-open text-warning me-1"></i>Pengelolaan Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan</span> <span className="total">Rp 0</span></div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyusunan, Pendataan, dan Pemutakhiran Profil Desa **)</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                        </div>
                        <div className="blok-sub">
                          <div className="blok-sub-judul"><span className="nama"><i className="fa-regular fa-folder-open text-warning me-1"></i>Penyelenggaraan Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan</span> <span className="total">Rp 0</span></div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyelenggaraan Musyawarah Perencanaan Desa/Pembahasan APBDes ( Reguler)</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyelenggaraan Musyawarah Desa Lainnya (Musdus, Rembug desa Non Reguler)</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Penyusunan Dokumen Perencanaan Desa (RPJMDesa/RKPDesa dll)</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Pengembangan Sistem Informasi Desa</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Dukungan Pelaksanaan &amp; Sosialisasi Pilkades, Penyaringan dan Penjaring an Perangkat Desa, dan Pemilih</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Belanja Modal</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                        </div>
                        <div className="blok-sub">
                          <div className="blok-sub-judul"><span className="nama"><i className="fa-regular fa-folder-open text-warning me-1"></i>Sub Bidang Pertanahan</span> <span className="total">Rp 0</span></div>
                          <div className="blok-rincian-item">
                            <div className="d-flex justify-content-between align-items-center mb-1"><span className="small text-dark fw-semibold">Adminstrasi Pajak Bumi dan Bangunan (PBB)</span> <span className="badge bg-secondary rounded-pill">0%</span></div>
                            <div className="d-flex justify-content-between small text-muted mb-1"><span>Anggaran: Rp 0</span> <span>Realisasi: Rp 0</span></div>
                            <div className="progress" style={{ height: "6px" }}>
                              <div className="progress-bar bg-success progress-bar-animated-custom" data-width="0%"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="blok-bidang">
                        <div className="blok-bidang-judul">
                          <h6><i className="fa-solid fa-sitemap text-danger me-2"></i>BIDANG PEMBINAAN KEMASYARAKATAN</h6>
                          <span className="fw-bold text-dark">Rp 0</span>
                        </div>
                        <div className="blok-sub">
                          <div className="blok-sub-judul"><span className="nama"><i className="fa-regular fa-folder-open text-warning me-1"></i>Sub Bidang Pendidikan</span> <span className="total">Rp 0</span></div>
                        </div>
                        <div className="blok-sub">
                          <div className="blok-sub-judul"><span className="nama"><i className="fa-regular fa-folder-open text-warning me-1"></i>Sub Bidang Kesehatan</span> <span className="total">Rp 0</span></div>
                        </div>
                      </div>
                      <div className="blok-bidang">
                        <div className="blok-bidang-judul">
                          <h6><i className="fa-solid fa-sitemap text-danger me-2"></i>BIDANG PEMBERDAYAAN MASYARAKAT</h6>
                          <span className="fw-bold text-dark">Rp 0</span>
                        </div>
                        <div className="text-muted small">Belum ada sub bidang.</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header" id="headingPenerimaanPembiayaan">
                    <button className="accordion-button collapsed py-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePenerimaanPembiayaan" aria-expanded="true" aria-controls="collapsePenerimaanPembiayaan">
                      <div className="d-flex align-items-center w-100 pe-3"><i className="fa-solid fa-circle-down text-info fs-5 me-3"></i> <span className="fw-bold fs-5">Penerimaan Pembiayaan</span> <span className="ms-auto fw-bold text-dark">Rp 0</span></div>
                    </button>
                  </h2>
                  <div id="collapsePenerimaanPembiayaan" className="accordion-collapse collapse " aria-labelledby="headingPenerimaanPembiayaan" data-bs-parent="#accordionAPBDes">
                    <div className="accordion-body bg-light p-4">
                      <div className="text-center py-4 text-muted">Belum ada rincian data Penerimaan Pembiayaan yang diinputkan untuk tahun ini.</div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item border-0 border-bottom">
                  <h2 className="accordion-header" id="headingPengeluaranPembiayaan">
                    <button className="accordion-button collapsed py-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePengeluaranPembiayaan" aria-expanded="true" aria-controls="collapsePengeluaranPembiayaan">
                      <div className="d-flex align-items-center w-100 pe-3"><i className="fa-solid fa-circle-up text-warning fs-5 me-3"></i> <span className="fw-bold fs-5">Pengeluaran Pembiayaan</span> <span className="ms-auto fw-bold text-dark">Rp 0</span></div>
                    </button>
                  </h2>
                  <div id="collapsePengeluaranPembiayaan" className="accordion-collapse collapse " aria-labelledby="headingPengeluaranPembiayaan" data-bs-parent="#accordionAPBDes">
                    <div className="accordion-body bg-light p-4">
                      <div className="text-center py-4 text-muted">Belum ada rincian data Pengeluaran Pembiayaan yang diinputkan untuk tahun ini.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal fade" id="modalLaporanResmi" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg overflow-hidden">
              <div className="modal-header bg-dark text-white border-0 py-3">
                <h5 className="modal-title fw-bold"><i className="fa-solid fa-file-lines me-2"></i>Laporan Resmi APBDes Tahun 2026</h5>
                <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body p-0">
                <div id="carouselLaporan" className="carousel slide" data-bs-interval="false">
                  <div className="carousel-inner">
                    <div className="carousel-item active" data-viewer-src="/assets/dokumen/apbdes/APBDes_2026_1790095609_a74f8614.pdf" data-file-src="/assets/dokumen/apbdes/APBDes_2026_1790095609_a74f8614.pdf" data-is-pdf="1">
                      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center px-3 py-2 bg-light border-bottom gap-2">
                        <div><span className="fw-bold text-dark"><i className="fa-solid fa-file-pdf text-danger me-2"></i>APBDes 2026</span> <span className="badge bg-secondary bg-opacity-10 text-secondary rounded-pill ms-2 text-uppercase">pdf</span></div>
                        <div className="d-flex gap-2"><a href="/assets/dokumen/apbdes/APBDes_2026_1790095609_a74f8614.pdf" target="_blank" rel="noopener" className="btn btn-sm btn-outline-primary rounded-pill"> <i className="fa-solid fa-up-right-from-square me-1"></i>Buka di Tab Baru </a> <a href="/assets/dokumen/apbdes/APBDes_2026_1790095609_a74f8614.pdf" download="" className="btn btn-sm btn-outline-dark rounded-pill"> <i className="fa-solid fa-download me-1"></i>Unduh </a></div>
                      </div>
                      <div className="ratio" style={{ "--bs-aspect-ratio": "min(120%, 850px)" }}>
                        <iframe className="lazy-viewer-frame" title="APBDes 2026" style={{ border: "0", background: "#f1f5f9" }}></iframe>
                      </div>
                      <div className="text-center small text-muted py-2 border-top bg-light"><i className="fa-solid fa-circle-info me-1"></i>Pratinjau tidak muncul? <a href="/assets/dokumen/apbdes/APBDes_2026_1790095609_a74f8614.pdf" target="_blank" rel="noopener">Buka file PDF langsung di sini</a>.</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
