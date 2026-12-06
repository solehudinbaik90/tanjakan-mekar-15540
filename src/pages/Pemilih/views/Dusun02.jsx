// Tampilan hasil konversi otomatis dari bundle: pemilih/index_1a9m8bw.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="pm">
          <section className="pm-hero">
            <div className="container">
              <nav className="pm-crumb" aria-label="breadcrumb"><Link to="/">Beranda</Link> / <Link to="/statistik">Statistik</Link> / Calon Pemilih</nav>
              <span className="pm-eyebrow"><i className="fa-solid fa-check-to-slot"></i>Data Kependudukan</span>
              <h1>Rekapitulasi Calon Pemilih</h1>
              <p>Perkiraan penduduk yang mempunyai hak pilih per dusun, RW &amp; RT: WNI berusia 17 tahun ke atas atau sudah/pernah kawin, bukan anggota TNI/POLRI.</p>
              <div className="pm-meta"><span><i className="fa-solid fa-location-dot me-1"></i>Dusun 02</span> <span><i className="fa-solid fa-sitemap me-1"></i>Struktur wilayah: Dusun → RW → RT</span> <span><i className="fa-regular fa-calendar me-1"></i>Per 5 Desember 2026</span></div>
            </div>
          </section>
          <div className="container">
            <div className="pm-kpi">
              <div className="pm-k utama">
                <div className="pm-k-l"><i className="fa-solid fa-check-to-slot" style={{ background: "#fee2e2", color: "#b91c1c" }}></i>Total calon pemilih</div>
                <div className="pm-k-n" data-hitung="331">0</div>
                <div className="pm-k-x">69,4% dari 477 penduduk aktif (WNI)</div>
                <div className="pm-jk" aria-hidden="true"><span data-w="51.06" style={{ background: "var(--l)" }}></span><span data-w="48.94" style={{ background: "var(--p)" }}></span></div>
                <div className="pm-jk-lg"><span><i className="fa-solid fa-mars me-1 pm-l"></i>Laki-laki <b>169</b> (51,1%)</span><span>Perempuan <b>162</b> (48,9%)<i className="fa-solid fa-venus ms-1 pm-p"></i></span></div>
              </div>
              <div className="pm-k">
                <div className="pm-k-l"><i className="fa-solid fa-seedling" style={{ background: "#ecfdf5", color: "#047857" }}></i>Pemilih pemula</div>
                <div className="pm-k-n" data-hitung="59">0</div>
                <div className="pm-k-x">Usia 17–21 tahun · 17,8%</div>
              </div>
              <div className="pm-k">
                <div className="pm-k-l"><i className="fa-solid fa-person-cane" style={{ background: "#fff7ed", color: "#c2410c" }}></i>Pemilih lansia</div>
                <div className="pm-k-n" data-hitung="29">0</div>
                <div className="pm-k-x">Usia 60 tahun ke atas · 8,8%</div>
              </div>
              <div className="pm-k">
                <div className="pm-k-l"><i className="fa-solid fa-hourglass-half" style={{ background: "#eff6ff", color: "#1d4ed8" }}></i>Segera 17 tahun</div>
                <div className="pm-k-n" data-hitung="10">0</div>
                <div className="pm-k-x">Genap 17 tahun dalam 12 bulan ke depan</div>
              </div>
            </div>
            <form method="GET" action="pemilih.php" className="pm-filter">
              <div className="f">
                <label htmlFor="pmDusun"><i className="fa-solid fa-map-location-dot me-1"></i>Dusun</label>
                <select id="pmDusun" name="dusun" className="form-select" onChange={h("this.form.querySelectorAll('select:not(#pmDusun)').forEach(function(s){s.value=''});this.form.submit()")} defaultValue="Dusun 02">
                  <option value="">Semua dusun</option>
                  <option value="Dusun 01">Dusun 01</option>
                  <option value="Dusun 02">Dusun 02</option>
                  <option value="Dusun 1">Dusun 1</option>
                  <option value="Dusun 2">Dusun 2</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="pmRw">RW</label>
                <select id="pmRw" name="rw" className="form-select" onChange={h("var t=this.form.querySelector('#pmRt'); if(t) t.value=''; this.form.submit()")} disabled>
                  <option value="">Semua RW</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="pmRt">RT</label>
                <select id="pmRt" name="rt" className="form-select" onChange={h("this.form.submit()")}>
                  <option value="">Semua RT</option>
                  <option value="003">RT 003</option>
                  <option value="004">RT 004</option>
                  <option value="005">RT 005</option>
                </select>
              </div>
              <Link to="/pemilih" className="pm-chip reset"><i className="fa-solid fa-rotate-left"></i>Reset filter</Link>
            </form>
            <div className="pm-main">
              <div className="pm-panel">
                <div className="pm-panel-h">
                  <div>
                    <h2><i className="fa-solid fa-table-list"></i>Rekap per Dusun, RW &amp; RT</h2>
                    <small>3 baris wilayah · persentase terhadap total calon pemilih yang ditampilkan</small>
                  </div>
                </div>
                <div className="pm-tbl-wrap">
                  <table className="pm-tbl" id="pmTabel">
                    <thead>
                      <tr>
                        <th className="c" style={{ width: "44px" }}>No</th>
                        <th>Wilayah</th>
                        <th className="r">Calon Pemilih</th>
                        <th style={{ minWidth: "140px" }}>Persentase</th>
                        <th className="r">Laki-laki</th>
                        <th className="r">Perempuan</th>
                        <th className="r">Pemula</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr data-cari="dusun 02 rw  rt 003  3">
                        <td className="c no">1</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 003</span> <b>Dusun 02</b></td>
                        <td className="r jml" data-l="Pemilih">176</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="53.17"></i></span><em>53,2%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">94</td>
                        <td className="r pm-p" data-l="Perempuan">82</td>
                        <td className="r" data-l="Pemula">32</td>
                      </tr>
                      <tr data-cari="dusun 02 rw  rt 004  4">
                        <td className="c no">2</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 004</span> <b>Dusun 02</b></td>
                        <td className="r jml" data-l="Pemilih">117</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="35.35"></i></span><em>35,3%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">58</td>
                        <td className="r pm-p" data-l="Perempuan">59</td>
                        <td className="r" data-l="Pemula">18</td>
                      </tr>
                      <tr data-cari="dusun 02 rw  rt 005  5">
                        <td className="c no">3</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 005</span> <b>Dusun 02</b></td>
                        <td className="r jml" data-l="Pemilih">38</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="11.48"></i></span><em>11,5%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">17</td>
                        <td className="r pm-p" data-l="Perempuan">21</td>
                        <td className="r" data-l="Pemula">9</td>
                      </tr>
                      <tr className="sub" data-cari="dusun 02">
                        <td className="no"></td>
                        <td className="wil" data-l="Subtotal">Subtotal Dusun 02</td>
                        <td className="r jml" data-l="Pemilih">331</td>
                        <td className="persen" data-l="Persentase">100%</td>
                        <td className="r pm-l" data-l="Laki-laki">169</td>
                        <td className="r pm-p" data-l="Perempuan">162</td>
                        <td className="r" data-l="Pemula">59</td>
                      </tr>
                    </tbody>
                    <tfoot>
                      <tr>
                        <td className="no"></td>
                        <td className="wil" data-l="Total">TOTAL DUSUN 02</td>
                        <td className="r" data-l="Pemilih">331</td>
                        <td className="persen" data-l="Persentase">100%</td>
                        <td className="r" data-l="Laki-laki">169</td>
                        <td className="r" data-l="Perempuan">162</td>
                        <td className="r" data-l="Pemula">59</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                <div className="pm-kosong" id="pmTidakAda" hidden><i className="fa-solid fa-magnifying-glass"></i>Wilayah tidak ditemukan.</div>
              </div>
              <aside className="pm-side">
                <div className="pm-panel">
                  <div className="pm-panel-h">
                    <h2><i className="fa-solid fa-scale-balanced"></i>Kriteria Hak Pilih</h2>
                  </div>
                  <div className="pm-ket">
                    Mengacu pada UU No. 7 Tahun 2017 tentang Pemilu:
                    <ul>
                      <li>Warga negara Indonesia (WNI) dan penduduk aktif;</li>
                      <li>berusia <b>17 tahun</b> atau lebih, <b>atau</b> sudah/pernah kawin;</li>
                      <li>bukan anggota <b>TNI/POLRI</b> aktif.</li>
                    </ul>
                  </div>
                </div>
                <div className="pm-catat">
                  <i className="fa-solid fa-circle-info mt-1"></i>
                  <div>Angka ini <b>perkiraan</b> dari data kependudukan desa, <b>bukan</b> Daftar Pemilih Tetap (DPT) resmi KPU. Untuk mengecek status terdaftar, gunakan layanan cek DPT KPU.</div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
