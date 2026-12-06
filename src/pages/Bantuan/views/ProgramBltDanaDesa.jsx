// Tampilan hasil konversi otomatis dari bundle: bantuan/index_3inyn3.html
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
                  <li aria-current="page">BLT Dana Desa TA.2026</li>
                </ol>
              </nav>
              <h1>BLT Dana Desa TA.2026</h1>
              <p>Bantuan Langsung Tunai Dana Desa</p>
              <span className="bsx-tag"><i className="fa-solid fa-people-roof"></i> Sasaran: Per Keluarga (KK)</span> <span className="bsx-tag"><i className="fa-solid fa-map-location-dot"></i> Wilayah: Dusun → RW → RT</span>
            </div>
          </section>
          <div className="container bsx-wrap">
            <div className="row g-3 mb-4">
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#eff6ff", color: "#1d4ed8" }}><i className="fa-solid fa-users"></i></span>
                  <div><small>Penerima</small><b>1</b></div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="bsx-card bsx-stat">
                  <span className="ik" style={{ background: "#ecfeff", color: "#0e7490" }}><i className="fa-solid fa-map-location-dot"></i></span>
                  <div><small>Dusun</small><b>1</b></div>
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
                  <div><small>RT</small><b>1</b></div>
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
                <h5 className="fw-bold text-uppercase mb-1">BLT Dana Desa TA.2026</h5>
                <div>Pemerintah Desa Pekuncen · dicetak 05/12/2026</div>
                <hr />
              </div>
              <div className="bsx-filter mb-3">
                <div className="bsx-cari"><i className="fa-solid fa-magnifying-glass"></i><input type="search" id="cariPenerima" className="form-control" placeholder="Cari nama penerima..." aria-label="Cari nama penerima" /></div>
                <span className="small text-muted ms-auto" id="infoJumlah" aria-live="polite"></span>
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
                  <tbody id="tbPenerima">
                    <tr data-nama="muni" data-dusun="Dusun 01" data-rw="" data-rt="001">
                      <td className="text-center text-muted fw-bold no" data-label="No">1</td>
                      <td className="bsx-nama" data-label="Nama">MUNI</td>
                      <td className="bsx-mono" data-label="No. KK">7206********2526</td>
                      <td className="bsx-mono" data-label="No. Kartu">-</td>
                      <td data-label="Dusun"><span className="bsx-wil"><span className="d">Dusun 01</span></span></td>
                      <td className="text-center" data-label="RW">-</td>
                      <td className="text-center" data-label="RT">001</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bsx-kosong d-none" id="penerimaKosong"><i className="fa-solid fa-magnifying-glass"></i>Tidak ada penerima yang cocok dengan pencarian.</div>
              <div className="bsx-privasi mt-3"><i className="fa-solid fa-shield-halved mt-1"></i><span>Demi melindungi data pribadi warga, nomor KK dan nomor kartu bantuan disensor sebagian. Ketidaksesuaian data dapat disampaikan melalui <Link to="/pengaduan" className="fw-bold" style={{ color: "#92400e" }}>layanan pengaduan</Link>.</span></div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
