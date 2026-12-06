// Tampilan hasil konversi otomatis dari bundle: bantuan/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="bsx">
          <section className="bsx-hero">
            <div className="container">
              <nav aria-label="breadcrumb">
                <ol className="bsx-crumb">
                  <li><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link></li>
                  <li aria-current="page">Bantuan Sosial</li>
                </ol>
              </nav>
              <h1>Transparansi Bantuan Sosial</h1>
              <p>Program bantuan pemerintah dan desa yang sedang berjalan di Desa Pekuncen, beserta jumlah dan sebaran penerima manfaat yang telah ditetapkan secara sah.</p>
              <span className="bsx-tag"><i className="fa-solid fa-map-location-dot"></i> Wilayah: Dusun → RW → RT</span> <span className="bsx-tag"><i className="fa-solid fa-shield-halved"></i> Identitas disensor sebagian</span>
            </div>
          </section>
          <div className="container bsx-wrap">
            <div className="row g-3 mb-4">
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#ecfeff", color: "#0e7490" }}><i className="fa-solid fa-gift"></i></span>
                  <div><small>Program aktif</small><b>3</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#eff6ff", color: "#1d4ed8" }}><i className="fa-solid fa-users"></i></span>
                  <div><small>Total penerima</small><b>1</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#f5f3ff", color: "#7c3aed" }}><i className="fa-solid fa-people-roof"></i></span>
                  <div><small>Penerima keluarga (KK)</small><b>1</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#fff7ed", color: "#ea580c" }}><i className="fa-solid fa-user"></i></span>
                  <div><small>Penerima perorangan</small><b>0</b></div>
                </div>
              </div>
            </div>
            <div className="row g-4 mb-4">
              <div className="col-lg-8">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                  <h2 className="bsx-judul mb-0"><i className="fa-solid fa-hand-holding-heart"></i> Program Bantuan Aktif</h2>
                </div>
                <div className="row g-3" id="daftarProgram">
                  <div className="col-md-6 bsx-item" data-cari="bpnt bantuan pangan non tunai">
                    <div className="bsx-card bsx-prog">
                      <div className="d-flex justify-content-between align-items-start gap-2"><span className="ik"><i className="fa-solid fa-gift"></i></span> <span className="bsx-sasaran"><i className="fa-solid fa-people-roof me-1"></i>Per Keluarga (KK)</span></div>
                      <h3>BPNT</h3>
                      <p>Bantuan Pangan Non Tunai</p>
                      <div className="kaki">
                        <div className="d-flex justify-content-between align-items-end gap-2 mb-2">
                          <div><small>Penerima ditetapkan</small><br /><b>0</b> <span className="text-muted small">KK</span></div>
                          <Link to="/bantuan?program=bpnt" className="btn btn-primary btn-sm rounded-pill px-3 fw-bold">Lihat Penerima <i className="fa-solid fa-arrow-right ms-1"></i></Link>
                        </div>
                        <div className="bsx-bar"><span style={{ width: "0%" }}></span></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 bsx-item" data-cari="pkh program keluarga harapan">
                    <div className="bsx-card bsx-prog">
                      <div className="d-flex justify-content-between align-items-start gap-2"><span className="ik"><i className="fa-solid fa-gift"></i></span> <span className="bsx-sasaran"><i className="fa-solid fa-people-roof me-1"></i>Per Keluarga (KK)</span></div>
                      <h3>PKH</h3>
                      <p>Program Keluarga Harapan</p>
                      <div className="kaki">
                        <div className="d-flex justify-content-between align-items-end gap-2 mb-2">
                          <div><small>Penerima ditetapkan</small><br /><b>0</b> <span className="text-muted small">KK</span></div>
                          <Link to="/bantuan?program=pkh" className="btn btn-primary btn-sm rounded-pill px-3 fw-bold">Lihat Penerima <i className="fa-solid fa-arrow-right ms-1"></i></Link>
                        </div>
                        <div className="bsx-bar"><span style={{ width: "0%" }}></span></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 bsx-item" data-cari="blt dana desa ta.2026 bantuan langsung tunai dana desa">
                    <div className="bsx-card bsx-prog">
                      <div className="d-flex justify-content-between align-items-start gap-2"><span className="ik"><i className="fa-solid fa-gift"></i></span> <span className="bsx-sasaran"><i className="fa-solid fa-people-roof me-1"></i>Per Keluarga (KK)</span></div>
                      <h3>BLT Dana Desa TA.2026</h3>
                      <p>Bantuan Langsung Tunai Dana Desa</p>
                      <div className="kaki">
                        <div className="d-flex justify-content-between align-items-end gap-2 mb-2">
                          <div><small>Penerima ditetapkan</small><br /><b>1</b> <span className="text-muted small">KK</span></div>
                          <Link to="/bantuan?program=blt-dana-desa" className="btn btn-primary btn-sm rounded-pill px-3 fw-bold">Lihat Penerima <i className="fa-solid fa-arrow-right ms-1"></i></Link>
                        </div>
                        <div className="bsx-bar"><span style={{ width: "100%" }}></span></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bsx-card bsx-kosong d-none mt-2" id="programKosong"><i className="fa-solid fa-magnifying-glass"></i>Tidak ada program yang cocok.</div>
              </div>
              <div className="col-lg-4">
                <div className="bsx-card p-4 h-100 bsx-sebaran-card">
                  <h2 className="bsx-judul"><i className="fa-solid fa-map-location-dot"></i> Sebaran Penerima</h2>
                  <p className="bsx-sub">Jumlah penerima per dusun beserta rincian RW/RT, seluruh program.</p>
                  <ul className="bsx-sebar">
                    <li>
                      <div className="baris"><span><i className="fa-solid fa-location-dot text-danger me-1"></i>Dusun 01</span><b>1</b></div>
                      <div className="bsx-bar"><span style={{ width: "100%" }}></span></div>
                      <div className="bsx-rinci"><span>RT 001: 1</span></div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bsx-card p-4">
              <h2 className="bsx-judul"><i className="fa-solid fa-circle-info"></i> Informasi Penting</h2>
              <p className="bsx-sub">Ketentuan umum penyaluran dan pengawasan bantuan sosial di desa.</p>
              <div className="bsx-info">
                <div>
                  <span className="ik" style={{ background: "#ecfdf5", color: "#15803d" }}><i className="fa-solid fa-circle-check"></i></span>
                  <div><b>Hanya penerima yang ditetapkan</b><span>Data yang tampil adalah penerima yang sudah ditetapkan melalui musyawarah desa / verifikasi resmi.</span></div>
                </div>
                <div>
                  <span className="ik" style={{ background: "#eff6ff", color: "#1d4ed8" }}><i className="fa-solid fa-file-signature"></i></span>
                  <div><b>Ingin mengusulkan?</b><span>Warga yang merasa layak dapat mengusulkan diri melalui RT/Kepala Dusun atau datang ke kantor desa dengan membawa KTP dan KK.</span></div>
                </div>
                <div>
                  <span className="ik" style={{ background: "#fef2f2", color: "#dc2626" }}><i className="fa-solid fa-bullhorn"></i></span>
                  <div><b>Laporkan ketidaksesuaian</b><span>Temukan penerima yang tidak tepat sasaran? Sampaikan melalui <Link to="/pengaduan">layanan pengaduan</Link>; identitas pelapor dirahasiakan.</span></div>
                </div>
                <div>
                  <span className="ik" style={{ background: "#fffbeb", color: "#b45309" }}><i className="fa-solid fa-hand"></i></span>
                  <div><b>Bantuan tidak dipungut biaya</b><span>Penyaluran bantuan sosial gratis. Laporkan bila ada pihak yang meminta imbalan.</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
