// Tampilan hasil konversi otomatis dari bundle: bantuan/index_3inyn5.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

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
                  <li><Link to="/bantuan">Bantuan Sosial</Link></li>
                  <li aria-current="page">BPNT</li>
                </ol>
              </nav>
              <h1>BPNT</h1>
              <p>Bantuan Pangan Non Tunai</p>
              <span className="bsx-tag"><i className="fa-solid fa-people-roof"></i> Sasaran: Per Keluarga (KK)</span> <span className="bsx-tag"><i className="fa-solid fa-map-location-dot"></i> Wilayah: Dusun → RW → RT</span>
            </div>
          </section>
          <div className="container bsx-wrap">
            <div className="row g-3 mb-4">
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#eff6ff", color: "#1d4ed8" }}><i className="fa-solid fa-users"></i></span>
                  <div><small>Penerima</small><b>0</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#ecfeff", color: "#0e7490" }}><i className="fa-solid fa-map-location-dot"></i></span>
                  <div><small>Dusun</small><b>0</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#f5f3ff", color: "#7c3aed" }}><i className="fa-solid fa-users-rectangle"></i></span>
                  <div><small>RW</small><b>0</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#fff7ed", color: "#ea580c" }}><i className="fa-solid fa-house-chimney-user"></i></span>
                  <div><small>RT</small><b>0</b></div>
                </div>
              </div>
            </div>
            <div className="bsx-card p-3 p-md-4">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3 bsx-aksi">
                <h2 className="bsx-judul mb-0"><i className="fa-solid fa-list-check"></i> Daftar Penerima</h2>
                <div className="d-flex gap-2"><Link to="/bantuan" className="btn btn-light border rounded-pill px-3 fw-bold btn-sm"><i className="fa-solid fa-arrow-left me-1"></i> Semua Program</Link> <button type="button" onClick={h("window.print()")} className="btn btn-outline-secondary rounded-pill px-3 fw-bold btn-sm"><i className="fa-solid fa-print me-1"></i> Cetak</button></div>
              </div>
              <div className="d-none d-print-block text-center mb-3">
                <h4 className="fw-bold text-uppercase mb-0">Daftar Penerima Bantuan Sosial</h4>
                <h5 className="fw-bold text-uppercase mb-1">BPNT</h5>
                <div>Pemerintah Desa Pekuncen · dicetak 05/12/2026</div>
                <hr />
              </div>
              <div className="table-responsive">
                <table className="bsx-tabel">
                  <thead>
                    <tr>
                      <th className="text-center" style={{ width: "56px" }}>No</th>
                      <th>Nama Kepala Keluarga</th>
                      <th>No. KK</th>
                      <th>No. Kartu Bantuan</th>
                      <th>Dusun</th>
                      <th className="text-center">RW</th>
                      <th className="text-center">RT</th>
                    </tr>
                  </thead>
                  <tbody id="tbPenerima"></tbody>
                </table>
              </div>
              <div className="bsx-kosong"><i className="fa-solid fa-user-clock"></i><b className="d-block text-dark mb-1">Belum ada penerima</b><span className="small">Belum ada warga yang ditetapkan sebagai penerima program ini.</span></div>
              <div className="bsx-privasi mt-3"><i className="fa-solid fa-shield-halved mt-1"></i><span>Demi melindungi data pribadi warga, nomor KK dan nomor kartu bantuan disensor sebagian. Ketidaksesuaian data dapat disampaikan melalui <Link to="/pengaduan" className="fw-bold" style={{ color: "#92400e" }}>layanan pengaduan</Link>.</span></div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
