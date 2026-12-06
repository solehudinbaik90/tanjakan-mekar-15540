// Tampilan hasil konversi otomatis dari bundle: pemilih/index.html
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
              <div className="pm-meta"><span><i className="fa-solid fa-location-dot me-1"></i>Seluruh wilayah</span> <span><i className="fa-solid fa-sitemap me-1"></i>Struktur wilayah: Dusun → RW → RT</span> <span><i className="fa-regular fa-calendar me-1"></i>Per 5 Desember 2026</span></div>
            </div>
          </section>
          <div className="container">
            <div className="pm-kpi">
              <div className="pm-k utama">
                <div className="pm-k-l"><i className="fa-solid fa-check-to-slot" style={{ background: "#fee2e2", color: "#b91c1c" }}></i>Total calon pemilih</div>
                <div className="pm-k-n" data-hitung="615">0</div>
                <div className="pm-k-x">70,9% dari 868 penduduk aktif (WNI)</div>
                <div className="pm-jk" aria-hidden="true"><span data-w="51.22" style={{ background: "var(--l)" }}></span><span data-w="48.46" style={{ background: "var(--p)" }}></span></div>
                <div className="pm-jk-lg"><span><i className="fa-solid fa-mars me-1 pm-l"></i>Laki-laki <b>315</b> (51,2%)</span><span>Perempuan <b>298</b> (48,5%)<i className="fa-solid fa-venus ms-1 pm-p"></i></span></div>
              </div>
              <div className="pm-k">
                <div className="pm-k-l"><i className="fa-solid fa-seedling" style={{ background: "#ecfdf5", color: "#047857" }}></i>Pemilih pemula</div>
                <div className="pm-k-n" data-hitung="96">0</div>
                <div className="pm-k-x">Usia 17–21 tahun · 15,6%</div>
              </div>
              <div className="pm-k">
                <div className="pm-k-l"><i className="fa-solid fa-person-cane" style={{ background: "#fff7ed", color: "#c2410c" }}></i>Pemilih lansia</div>
                <div className="pm-k-n" data-hitung="59">0</div>
                <div className="pm-k-x">Usia 60 tahun ke atas · 9,6%</div>
              </div>
              <div className="pm-k">
                <div className="pm-k-l"><i className="fa-solid fa-hourglass-half" style={{ background: "#eff6ff", color: "#1d4ed8" }}></i>Segera 17 tahun</div>
                <div className="pm-k-n" data-hitung="18">0</div>
                <div className="pm-k-x">Genap 17 tahun dalam 12 bulan ke depan</div>
              </div>
            </div>
            <form method="GET" action="pemilih.php" className="pm-filter">
              <div className="f">
                <label htmlFor="pmDusun"><i className="fa-solid fa-map-location-dot me-1"></i>Dusun</label>
                <select id="pmDusun" name="dusun" className="form-select" onChange={h("this.form.querySelectorAll('select:not(#pmDusun)').forEach(function(s){s.value=''});this.form.submit()")}>
                  <option value="">Semua dusun</option>
                  <option value="Dusun 01">Dusun 01</option>
                  <option value="Dusun 02">Dusun 02</option>
                  <option value="Dusun 1">Dusun 1</option>
                  <option value="Dusun 2">Dusun 2</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="pmRw">RW</label>
                <select id="pmRw" name="rw" className="form-select" onChange={h("var t=this.form.querySelector('#pmRt'); if(t) t.value=''; this.form.submit()")}>
                  <option value="">Semua RW</option>
                  <option value="001">RW 001</option>
                  <option value="014">RW 014</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="pmRt">RT</label>
                <select id="pmRt" name="rt" className="form-select" onChange={h("this.form.submit()")}>
                  <option value="">Semua RT</option>
                  <option value="001">RT 001</option>
                  <option value="002">RT 002</option>
                  <option value="003">RT 003</option>
                  <option value="004">RT 004</option>
                  <option value="005">RT 005</option>
                </select>
              </div>
              <span className="pm-chip info"><i className="fa-solid fa-earth-asia"></i>Seluruh wilayah</span>
            </form>
            <div className="pm-main">
              <div className="pm-panel">
                <div className="pm-panel-h">
                  <div>
                    <h2><i className="fa-solid fa-table-list"></i>Rekap per Dusun, RW &amp; RT</h2>
                    <small>9 baris wilayah · persentase terhadap total calon pemilih yang ditampilkan</small>
                  </div>
                  <div className="pm-cari"><i className="fa-solid fa-magnifying-glass"></i><input type="search" id="pmCari" placeholder="Cari dusun / nomor..." aria-label="Cari wilayah" /></div>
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
                      <tr data-cari="dusun 01 rw  rt 001  1">
                        <td className="c no">1</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 001</span> <b>Dusun 01</b></td>
                        <td className="r jml" data-l="Pemilih">129</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="20.98"></i></span><em>21%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">65</td>
                        <td className="r pm-p" data-l="Perempuan">63</td>
                        <td className="r" data-l="Pemula">21</td>
                      </tr>
                      <tr data-cari="dusun 01 rw  rt 002  2">
                        <td className="c no">2</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 002</span> <b>Dusun 01</b></td>
                        <td className="r jml" data-l="Pemilih">147</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="23.9"></i></span><em>23,9%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">79</td>
                        <td className="r pm-p" data-l="Perempuan">68</td>
                        <td className="r" data-l="Pemula">15</td>
                      </tr>
                      <tr className="sub" data-cari="dusun 01">
                        <td className="no"></td>
                        <td className="wil" data-l="Subtotal">Subtotal Dusun 01</td>
                        <td className="r jml" data-l="Pemilih">276</td>
                        <td className="persen" data-l="Persentase">44,9%</td>
                        <td className="r pm-l" data-l="Laki-laki">144</td>
                        <td className="r pm-p" data-l="Perempuan">131</td>
                        <td className="r" data-l="Pemula">36</td>
                      </tr>
                      <tr data-cari="dusun 02 rw  rt 003  3">
                        <td className="c no">3</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 003</span> <b>Dusun 02</b></td>
                        <td className="r jml" data-l="Pemilih">176</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="28.62"></i></span><em>28,6%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">94</td>
                        <td className="r pm-p" data-l="Perempuan">82</td>
                        <td className="r" data-l="Pemula">32</td>
                      </tr>
                      <tr data-cari="dusun 02 rw  rt 004  4">
                        <td className="c no">4</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 004</span> <b>Dusun 02</b></td>
                        <td className="r jml" data-l="Pemilih">117</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="19.02"></i></span><em>19%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">58</td>
                        <td className="r pm-p" data-l="Perempuan">59</td>
                        <td className="r" data-l="Pemula">18</td>
                      </tr>
                      <tr data-cari="dusun 02 rw  rt 005  5">
                        <td className="c no">5</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 005</span> <b>Dusun 02</b></td>
                        <td className="r jml" data-l="Pemilih">38</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="6.18"></i></span><em>6,2%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">17</td>
                        <td className="r pm-p" data-l="Perempuan">21</td>
                        <td className="r" data-l="Pemula">9</td>
                      </tr>
                      <tr className="sub" data-cari="dusun 02">
                        <td className="no"></td>
                        <td className="wil" data-l="Subtotal">Subtotal Dusun 02</td>
                        <td className="r jml" data-l="Pemilih">331</td>
                        <td className="persen" data-l="Persentase">53,8%</td>
                        <td className="r pm-l" data-l="Laki-laki">169</td>
                        <td className="r pm-p" data-l="Perempuan">162</td>
                        <td className="r" data-l="Pemula">59</td>
                      </tr>
                      <tr data-cari="dusun 1 rw 001 rt 001 1 1">
                        <td className="c no">6</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW 001</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 001</span> <b>Dusun 1</b></td>
                        <td className="r jml" data-l="Pemilih">3</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="0.49"></i></span><em>0,5%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">1</td>
                        <td className="r pm-p" data-l="Perempuan">2</td>
                        <td className="r" data-l="Pemula">0</td>
                      </tr>
                      <tr data-cari="dusun 1 rw 014 rt 001 14 1">
                        <td className="c no">7</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW 014</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 001</span> <b>Dusun 1</b></td>
                        <td className="r jml" data-l="Pemilih">3</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="0.49"></i></span><em>0,5%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">1</td>
                        <td className="r pm-p" data-l="Perempuan">1</td>
                        <td className="r" data-l="Pemula">1</td>
                      </tr>
                      <tr className="sub" data-cari="dusun 1">
                        <td className="no"></td>
                        <td className="wil" data-l="Subtotal">Subtotal Dusun 1</td>
                        <td className="r jml" data-l="Pemilih">6</td>
                        <td className="persen" data-l="Persentase">1%</td>
                        <td className="r pm-l" data-l="Laki-laki">2</td>
                        <td className="r pm-p" data-l="Perempuan">3</td>
                        <td className="r" data-l="Pemula">1</td>
                      </tr>
                      <tr data-cari="dusun 2 rw  rt 003  3">
                        <td className="c no">8</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT 003</span> <b>Dusun 2</b></td>
                        <td className="r jml" data-l="Pemilih">1</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="0.16"></i></span><em>0,2%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">0</td>
                        <td className="r pm-p" data-l="Perempuan">1</td>
                        <td className="r" data-l="Pemula">0</td>
                      </tr>
                      <tr data-cari="dusun 2 rw  rt   ">
                        <td className="c no">9</td>
                        <td className="wil" data-l="Wilayah"><span className="kode">RW –</span> <span className="kode" style={{ color: "#7c3aed", background: "#f5f3ff" }}>RT –</span> <b>Dusun 2</b></td>
                        <td className="r jml" data-l="Pemilih">1</td>
                        <td className="persen" data-l="Persentase">
                          <div className="pm-bar"><span className="b"><i data-w="0.16"></i></span><em>0,2%</em></div>
                        </td>
                        <td className="r pm-l" data-l="Laki-laki">0</td>
                        <td className="r pm-p" data-l="Perempuan">1</td>
                        <td className="r" data-l="Pemula">0</td>
                      </tr>
                      <tr className="sub" data-cari="dusun 2">
                        <td className="no"></td>
                        <td className="wil" data-l="Subtotal">Subtotal Dusun 2</td>
                        <td className="r jml" data-l="Pemilih">2</td>
                        <td className="persen" data-l="Persentase">0,3%</td>
                        <td className="r pm-l" data-l="Laki-laki">0</td>
                        <td className="r pm-p" data-l="Perempuan">2</td>
                        <td className="r" data-l="Pemula">0</td>
                      </tr>
                    </tbody>
                    <tfoot>
                      <tr>
                        <td className="no"></td>
                        <td className="wil" data-l="Total">TOTAL SELURUH WILAYAH</td>
                        <td className="r" data-l="Pemilih">615</td>
                        <td className="persen" data-l="Persentase">100%</td>
                        <td className="r" data-l="Laki-laki">315</td>
                        <td className="r" data-l="Perempuan">298</td>
                        <td className="r" data-l="Pemula">96</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                <div className="pm-kosong" id="pmTidakAda" hidden><i className="fa-solid fa-magnifying-glass"></i>Wilayah tidak ditemukan.</div>
              </div>
              <aside className="pm-side">
                <div className="pm-panel">
                  <div className="pm-panel-h">
                    <h2><i className="fa-solid fa-chart-simple"></i>Sebaran per Dusun</h2>
                  </div>
                  <div className="pm-dusun">
                    <Link to="/pemilih?dusun=01" title="Lihat rincian Dusun 01">
                      <div className="t"><b>Dusun 01</b><span>276 · 44,9%</span></div>
                      <div className="b"><i data-w="43.5" style={{ background: "var(--l)" }}></i><i data-w="39.58" style={{ background: "var(--p)" }}></i></div>
                    </Link>
                    <Link to="/pemilih?dusun=02" title="Lihat rincian Dusun 02">
                      <div className="t"><b>Dusun 02</b><span>331 · 53,8%</span></div>
                      <div className="b"><i data-w="51.06" style={{ background: "var(--l)" }}></i><i data-w="48.94" style={{ background: "var(--p)" }}></i></div>
                    </Link>
                    <Link to="/pemilih?dusun=1" title="Lihat rincian Dusun 1">
                      <div className="t"><b>Dusun 1</b><span>6 · 1%</span></div>
                      <div className="b"><i data-w="0.6" style={{ background: "var(--l)" }}></i><i data-w="0.91" style={{ background: "var(--p)" }}></i></div>
                    </Link>
                    <Link to="/pemilih?dusun=2" title="Lihat rincian Dusun 2">
                      <div className="t"><b>Dusun 2</b><span>2 · 0,3%</span></div>
                      <div className="b"><i data-w="0" style={{ background: "var(--l)" }}></i><i data-w="0.6" style={{ background: "var(--p)" }}></i></div>
                    </Link>
                    <div className="pm-jk-lg" style={{ marginTop: "0" }}><span><i className="fa-solid fa-square me-1 pm-l"></i>Laki-laki</span><span><i className="fa-solid fa-square me-1 pm-p"></i>Perempuan</span></div>
                  </div>
                </div>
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
                  <div>
                    Angka ini <b>perkiraan</b> dari data kependudukan desa, <b>bukan</b> Daftar Pemilih Tetap (DPT) resmi KPU. Untuk mengecek status terdaftar, gunakan layanan cek DPT KPU.
                    <div className="mt-1">Catatan: 2 calon pemilih belum diisi jenis kelaminnya.</div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
