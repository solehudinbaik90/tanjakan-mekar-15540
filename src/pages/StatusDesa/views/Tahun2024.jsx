// Tampilan hasil konversi otomatis dari bundle: status_desa/index_1r2ctxl.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="sts">
          <section className="sts-hero">
            <div className="container">
              <nav aria-label="breadcrumb">
                <ol className="sts-crumb">
                  <li><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link></li>
                  <li><span>Profil Desa</span></li>
                  <li aria-current="page">Status Desa</li>
                </ol>
              </nav>
              <h1>Status Desa Tanjakan Mekar</h1>
              <p>Hasil pengukuran Kementerian Desa: Indeks Desa Membangun (IDM), Indeks Desa, dan capaian Tujuan Pembangunan Berkelanjutan (SDGs) Desa.</p>
              <nav className="sts-tahun" aria-label="Pilih tahun"> <Link to="/status-desa?tahun=2021" className="">2021</Link><Link to="/status-desa?tahun=2022" className="">2022</Link><Link to="/status-desa?tahun=2023" className="">2023</Link><Link to="/status-desa?tahun=2024" className="aktif" aria-current="page">2024</Link><Link to="/status-desa?tahun=2025" className="">2025</Link><Link to="/status-desa?tahun=2026" className="">2026</Link> </nav>
            </div>
          </section>
          <div className="container sts-wrap">
            <div className="sts-card sts-utama mb-4">
              <div className="sts-cincin" style={{ "--p": "71.65", "--c": "#2563eb" }} role="img" aria-label="Skor 0,7165">
                <div><small>Skor IDM</small><b style={{ color: "#2563eb" }}>0,7165</b><small>dari 1</small></div>
              </div>
              <div>
                <span className="sts-badge" style={{ background: "#dbeafe", color: "#2563eb" }}><i className="fa-solid fa-calendar"></i> Tahun 2024 · Indeks Desa Membangun</span>
                <div className="sts-status" style={{ color: "#2563eb" }}><i className="fa-solid fa-rocket me-2"></i>Desa Maju</div>
                <p className="text-muted mb-2" style={{ maxWidth: "640px" }}>Desa memiliki potensi sumber daya sosial, ekonomi, dan lingkungan yang baik serta mampu mengelolanya untuk kesejahteraan masyarakat.</p>
                <span className="sts-delta" style={{ color: "#15803d" }}> <i className="fa-solid fa-arrow-trend-up"></i> Naik 0,0373 dibanding 2023 </span>
                <div className="sts-fakta">
                  <div><small>Peringkat nasional</small><b>37.393</b></div>
                  <div><small>Persentil nasional</small><b>49,9</b></div>
                  <div><small>Rata-rata kecamatan</small><b>0,8056</b></div>
                  <div><small>Rata-rata kabupaten</small><b>0,7678</b></div>
                </div>
              </div>
            </div>
            <div className="sts-card p-4 mb-4">
              <h2 className="sts-judul"><i className="fa-solid fa-route"></i> Perjalanan Status Desa</h2>
              <p className="sts-sub">2021–2024 diukur dengan IDM (skala 0–1); mulai 2025 dengan Indeks Desa (skala 0–100). Klik tahun untuk melihat rincian.</p>
              <div className="sts-jalan"><Link to="/status-desa?tahun=2021" className=""> <span className="titik" style={{ background: "#ca8a04", color: "#fff" }}><i className="fa-solid fa-seedling"></i></span> <b>2021</b> <small>Berkembang</small> <small>IDM 0,6735</small> </Link> <Link to="/status-desa?tahun=2022" className=""> <span className="titik" style={{ background: "#ca8a04", color: "#fff" }}><i className="fa-solid fa-seedling"></i></span> <b>2022</b> <small>Berkembang</small> <small>IDM 0,6735</small> </Link> <Link to="/status-desa?tahun=2023" className=""> <span className="titik" style={{ background: "#ca8a04", color: "#fff" }}><i className="fa-solid fa-seedling"></i></span> <b>2023</b> <small>Berkembang</small> <small>IDM 0,6792</small> </Link> <Link to="/status-desa?tahun=2024" className="aktif"> <span className="titik" style={{ background: "#2563eb", color: "#fff" }}><i className="fa-solid fa-rocket"></i></span> <b>2024</b> <small>Maju</small> <small>IDM 0,7165</small> </Link> <Link to="/status-desa?tahun=2025" className=""> <span className="titik" style={{ background: "#2563eb", color: "#fff" }}><i className="fa-solid fa-rocket"></i></span> <b>2025</b> <small>Maju</small> <small>Indeks Desa 74,33</small> </Link> <Link to="/status-desa?tahun=2026" className=""> <span className="titik" style={{ background: "#94a3b8", color: "#fff" }}><i className="fa-solid fa-hourglass-half"></i></span> <b>2026</b> <small>Menunggu rilis</small> <small>Indeks Desa</small> </Link></div>
            </div>
            <div className="row g-4 mb-4">
              <div className="col-lg-8">
                <div className="sts-card p-4 h-100">
                  <h2 className="sts-judul"><i className="fa-solid fa-layer-group"></i> Komponen IDM 2024</h2>
                  <p className="sts-sub">IDM adalah rata-rata dari tiga indeks ketahanan desa.</p>
                  <div className="sts-komp">
                    <div>
                      <span className="ik" style={{ background: "#dcfce7", color: "#16a34a" }}><i className="fa-solid fa-people-roof"></i></span> <small className="fw-bold text-muted text-uppercase" style={{ fontSize: ".68rem", letterSpacing: ".4px" }}>Ketahanan Sosial</small> <b>0,7829</b>
                      <div className="sts-bar"><span style={{ width: "78.29%", background: "#16a34a" }}></span></div>
                      <p>Kesehatan, pendidikan, modal sosial, dan permukiman.</p>
                    </div>
                    <div>
                      <span className="ik" style={{ background: "#ffedd5", color: "#ea580c" }}><i className="fa-solid fa-coins"></i></span> <small className="fw-bold text-muted text-uppercase" style={{ fontSize: ".68rem", letterSpacing: ".4px" }}>Ketahanan Ekonomi</small> <b>0,7000</b>
                      <div className="sts-bar"><span style={{ width: "70%", background: "#ea580c" }}></span></div>
                      <p>Keragaman produksi, akses pasar, kredit, dan logistik.</p>
                    </div>
                    <div>
                      <span className="ik" style={{ background: "#cffafe", color: "#0891b2" }}><i className="fa-solid fa-leaf"></i></span> <small className="fw-bold text-muted text-uppercase" style={{ fontSize: ".68rem", letterSpacing: ".4px" }}>Ketahanan Lingkungan</small> <b>0,6667</b>
                      <div className="sts-bar"><span style={{ width: "66.67%", background: "#0891b2" }}></span></div>
                      <p>Kualitas lingkungan, potensi dan tanggap bencana.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="sts-card p-4 h-100">
                  <h2 className="sts-judul"><i className="fa-solid fa-scale-balanced"></i> Perbandingan</h2>
                  <p className="sts-sub">Skor IDM 2024 terhadap rata-rata wilayah.</p>
                  <ul className="sts-banding p-0 m-0">
                    <li>
                      <div className="baris"><span>Desa ini</span><b className="text-dark">0,7165</b></div>
                      <div className="sts-bar"><span style={{ width: "71.65%", background: "#2563eb" }}></span></div>
                    </li>
                    <li>
                      <div className="baris"><span>Rata-rata kecamatan</span><b className="text-dark">0,8056</b></div>
                      <div className="sts-bar"><span style={{ width: "80.56%", background: "#94a3b8" }}></span></div>
                    </li>
                    <li>
                      <div className="baris"><span>Rata-rata kabupaten</span><b className="text-dark">0,7678</b></div>
                      <div className="sts-bar"><span style={{ width: "76.78%", background: "#cbd5e1" }}></span></div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="sts-card p-4 mb-4">
              <h2 className="sts-judul"><i className="fa-solid fa-globe"></i> Capaian SDGs Desa</h2>
              <p className="sts-sub">Skor 18 Tujuan Pembangunan Berkelanjutan Desa (0–100). <b>Data SDGs tahun 2024 belum tersedia; ditampilkan data tahun 2026.</b></p>
              <div className="sts-sdgs-top mb-4">
                <div className="sts-cincin" style={{ "--p": "39.698888888889", "--c": "#0f766e", width: "180px", height: "180px" }}>
                  <div style={{ width: "142px", height: "142px" }}><small>Rata-rata</small><b style={{ color: "#0f766e" }}>39,70</b><small>skor SDGs</small></div>
                </div>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="fw-bold small text-success mb-2"><i className="fa-solid fa-medal me-1"></i> Capaian tertinggi</div>
                    <ul className="sts-sorot">
                      <li><span className="no" style={{ background: "#fcc30b" }}>7</span><span className="flex-grow-1">Desa Berenergi Bersih dan Terbarukan</span><b>98,54</b></li>
                      <li><span className="no" style={{ background: "#26bde2" }}>6</span><span className="flex-grow-1">Desa Layak Air Bersih dan Sanitasi</span><b>81,16</b></li>
                      <li><span className="no" style={{ background: "#00689d" }}>16</span><span className="flex-grow-1">Desa Damai Berkeadilan</span><b>70,26</b></li>
                    </ul>
                  </div>
                  <div className="col-md-6">
                    <div className="fw-bold small text-danger mb-2"><i className="fa-solid fa-bullseye me-1"></i> Perlu diprioritaskan</div>
                    <ul className="sts-sorot">
                      <li><span className="no" style={{ background: "#19486a" }}>17</span><span className="flex-grow-1">Kemitraan Untuk Pembangunan Desa</span><b>0,00</b></li>
                      <li><span className="no" style={{ background: "#0a97d9" }}>14</span><span className="flex-grow-1">Desa Peduli Lingkungan Laut</span><b>0,00</b></li>
                      <li><span className="no" style={{ background: "#3f7e44" }}>13</span><span className="flex-grow-1">Desa Tanggap Perubahan Iklim</span><b>0,00</b></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="sts-sdgs">
                <div className="sts-g">
                  <span className="no" style={{ background: "#e5243b" }}>1</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Tanpa Kemiskinan</span><span className="sk" style={{ color: "#e5243b" }}>45,53</span></div>
                    <div className="sts-bar"><span style={{ width: "45.53%", background: "#e5243b" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#dda63a" }}>2</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Tanpa Kelaparan</span><span className="sk" style={{ color: "#dda63a" }}>37,76</span></div>
                    <div className="sts-bar"><span style={{ width: "37.76%", background: "#dda63a" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#4c9f38" }}>3</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Sehat dan Sejahtera</span><span className="sk" style={{ color: "#4c9f38" }}>51,89</span></div>
                    <div className="sts-bar"><span style={{ width: "51.89%", background: "#4c9f38" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#c5192d" }}>4</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Pendidikan Desa Berkualitas</span><span className="sk" style={{ color: "#c5192d" }}>36,56</span></div>
                    <div className="sts-bar"><span style={{ width: "36.56%", background: "#c5192d" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#ff3a21" }}>5</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Keterlibatan Perempuan Desa</span><span className="sk" style={{ color: "#ff3a21" }}>65,36</span></div>
                    <div className="sts-bar"><span style={{ width: "65.36%", background: "#ff3a21" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#26bde2" }}>6</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Layak Air Bersih dan Sanitasi</span><span className="sk" style={{ color: "#26bde2" }}>81,16</span></div>
                    <div className="sts-bar"><span style={{ width: "81.16%", background: "#26bde2" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#fcc30b" }}>7</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Berenergi Bersih dan Terbarukan</span><span className="sk" style={{ color: "#fcc30b" }}>98,54</span></div>
                    <div className="sts-bar"><span style={{ width: "98.54%", background: "#fcc30b" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#a21942" }}>8</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Pertumbuhan Ekonomi Desa Merata</span><span className="sk" style={{ color: "#a21942" }}>25,28</span></div>
                    <div className="sts-bar"><span style={{ width: "25.28%", background: "#a21942" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#fd6925" }}>9</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Infrastruktur dan Inovasi Desa Sesuai Kebutuhan</span><span className="sk" style={{ color: "#fd6925" }}>46,24</span></div>
                    <div className="sts-bar"><span style={{ width: "46.24%", background: "#fd6925" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#dd1367" }}>10</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Tanpa Kesenjangan</span><span className="sk" style={{ color: "#dd1367" }}>44,78</span></div>
                    <div className="sts-bar"><span style={{ width: "44.78%", background: "#dd1367" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#fd9d24" }}>11</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Kawasan Pemukiman Desa Aman dan Nyaman</span><span className="sk" style={{ color: "#fd9d24" }}>39,00</span></div>
                    <div className="sts-bar"><span style={{ width: "39%", background: "#fd9d24" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#bf8b2e" }}>12</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Konsumsi dan Produksi Desa Sadar Lingkungan</span><span className="sk" style={{ color: "#bf8b2e" }}>14,00</span></div>
                    <div className="sts-bar"><span style={{ width: "14%", background: "#bf8b2e" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#3f7e44" }}>13</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Tanggap Perubahan Iklim</span><span className="sk" style={{ color: "#3f7e44" }}>0,00</span></div>
                    <div className="sts-bar"><span style={{ width: "0%", background: "#3f7e44" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#0a97d9" }}>14</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Peduli Lingkungan Laut</span><span className="sk" style={{ color: "#0a97d9" }}>0,00</span></div>
                    <div className="sts-bar"><span style={{ width: "0%", background: "#0a97d9" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#56c02b" }}>15</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Peduli Lingkungan Darat</span><span className="sk" style={{ color: "#56c02b" }}>16,00</span></div>
                    <div className="sts-bar"><span style={{ width: "16%", background: "#56c02b" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#00689d" }}>16</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Desa Damai Berkeadilan</span><span className="sk" style={{ color: "#00689d" }}>70,26</span></div>
                    <div className="sts-bar"><span style={{ width: "70.26%", background: "#00689d" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#19486a" }}>17</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Kemitraan Untuk Pembangunan Desa</span><span className="sk" style={{ color: "#19486a" }}>0,00</span></div>
                    <div className="sts-bar"><span style={{ width: "0%", background: "#19486a" }}></span></div>
                  </div>
                </div>
                <div className="sts-g">
                  <span className="no" style={{ background: "#7b4f9d" }}>18</span>
                  <div className="isi">
                    <div className="d-flex justify-content-between gap-2"><span className="nm">Kelembagaan Desa Dinamis dan Budaya Desa Adaptif</span><span className="sk" style={{ color: "#7b4f9d" }}>42,22</span></div>
                    <div className="sts-bar"><span style={{ width: "42.22%", background: "#7b4f9d" }}></span></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="small text-muted text-center"><i className="fa-solid fa-circle-info me-1"></i> Sumber: Sistem Informasi Desa, Kementerian Desa dan Pembangunan Daerah Tertinggal · diperbarui 13 November 2026. Lihat data resmi: <a href="https://sid.kemendesa.go.id/idm?tahun=2024&kode=3301180011" target="_blank" rel="noopener">IDM</a> · <a href="https://sid.kemendesa.go.id/indeks-desa?tahun=2025&kode=3301180011" target="_blank" rel="noopener">Indeks Desa</a> · <a href="https://sid.kemendesa.go.id/sdgs" target="_blank" rel="noopener">SDGs Desa</a></div>
          </div>
        </div>
      </main>
    </>
  );
}
