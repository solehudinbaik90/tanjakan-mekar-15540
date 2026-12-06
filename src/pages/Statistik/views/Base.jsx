// Tampilan hasil konversi otomatis dari bundle: detail_statistik/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="ds-page">
          <section className="ds-hero">
            <div className="container position-relative" style={{ zIndex: "1" }}>
              <div className="ds-crumb"><Link to="/"><i className="fa-solid fa-house"></i> Beranda</Link><span className="sep">/</span><span>Demografi &amp; Statistik</span></div>
              <h1>Statistik Penduduk</h1>
              <p className="lead">Gambaran kependudukan desa yang dihitung langsung dari basis data kependudukan — disajikan secara agregat, tanpa data pribadi.</p>
              <div className="ds-meta"><span className="ds-chip"><span className="dot"></span> Data per 5 Desember 2026</span> <span className="ds-chip"><i className="fa-solid fa-circle-info"></i> Penduduk berstatus aktif</span></div>
            </div>
          </section>
          <div className="container">
            <div className="row g-3 ds-kpis">
              <div className="col-6 col-lg-3">
                <div className="ds-kpi ds-rv">
                  <span className="accent" style={{ background: "#1d4ed8" }}></span>
                  <div className="ic" style={{ background: "#eff6ff", color: "#1d4ed8" }}><i className="fa-solid fa-users"></i></div>
                  <div className="num" data-angka-tuju="868">868</div>
                  <div className="lbl">Total Penduduk</div>
                  <div className="sub">jiwa terdaftar aktif</div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="ds-kpi ds-rv">
                  <span className="accent" style={{ background: "#7c3aed" }}></span>
                  <div className="ic" style={{ background: "#f5f3ff", color: "#7c3aed" }}><i className="fa-solid fa-house-user"></i></div>
                  <div className="num" data-angka-tuju="243">243</div>
                  <div className="lbl">Kepala Keluarga</div>
                  <div className="sub">rata-rata 3,6 jiwa per KK</div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="ds-kpi ds-rv">
                  <span className="accent" style={{ background: "#2a78d6" }}></span>
                  <div className="ic" style={{ background: "#eff6ff", color: "#2a78d6" }}><i className="fa-solid fa-person"></i></div>
                  <div className="num" data-angka-tuju="443">443</div>
                  <div className="lbl">Laki-laki</div>
                  <div className="sub">51,0% dari total</div>
                </div>
              </div>
              <div className="col-6 col-lg-3">
                <div className="ds-kpi ds-rv">
                  <span className="accent" style={{ background: "#c2416f" }}></span>
                  <div className="ic" style={{ background: "#fdf2f8", color: "#c2416f" }}><i className="fa-solid fa-person-dress"></i></div>
                  <div className="num" data-angka-tuju="421">421</div>
                  <div className="lbl">Perempuan</div>
                  <div className="sub">48,5% dari total</div>
                </div>
              </div>
            </div>
            <nav className="ds-nav" aria-label="Navigasi bagian statistik">
              <div className="ds-nav-in"><Link to="/statistik" className="on">Ringkasan</Link> <Link to="/statistik">Hak Pilih</Link> <Link to="/statistik">Usia</Link> <Link to="/statistik">Kelahiran &amp; Mutasi</Link> <Link to="/statistik">Pendidikan &amp; Pekerjaan</Link> <Link to="/statistik">Agama &amp; Sosial</Link> <Link to="/statistik">Wilayah</Link> <Link to="/statistik">Kelengkapan Data</Link></div>
            </nav>
            <section className="ds-sec" id="ringkasan">
              <div className="ds-sec-h">
                <div>
                  <h2>Indikator Demografi</h2>
                  <p>Ukuran ringkas untuk membaca komposisi penduduk desa.</p>
                </div>
              </div>
              <div className="row g-3">
                <div className="col-lg-5">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <h3><span className="ic"><i className="fa-solid fa-venus-mars"></i></span>Komposisi Jenis Kelamin</h3>
                    </div>
                    <div className="ds-split" role="img" aria-label="Laki-laki 51,3 persen, perempuan 48,7 persen"><span style={{ "--w": "51.27%", background: "var(--ds-l)" }} title="Laki-laki: 443 jiwa"></span> <span style={{ "--w": "48.73%", background: "var(--ds-p)" }} title="Perempuan: 421 jiwa"></span></div>
                    <div className="ds-legend">
                      <div><i className="sw" style={{ background: "var(--ds-l)" }}></i><span><b>443</b><small>Laki-laki · 51,3%</small></span></div>
                      <div style={{ textAlign: "right" }}><span><b>421</b><small>Perempuan · 48,7%</small></span><i className="sw" style={{ background: "var(--ds-p)" }}></i></div>
                    </div>
                    <div className="ds-note"><i className="fa-solid fa-scale-balanced me-1"></i> Rasio jenis kelamin <b>105,2</b> — terdapat sekitar 105 laki-laki untuk setiap 100 perempuan.</div>
                  </div>
                </div>
                <div className="col-lg-7">
                  <div className="row g-3 h-100">
                    <div className="col-sm-6">
                      <div className="ds-card ds-rv">
                        <div className="ds-ind">
                          <div className="ic" style={{ width: "38px", height: "38px", borderRadius: "11px", display: "grid", placeItems: "center", background: "var(--ds-soft)", color: "#7c3aed", flex: "0 0 auto" }}><i className="fa-solid fa-people-roof"></i></div>
                          <div>
                            <div className="t">Rata-rata Jiwa per KK</div>
                            <div className="v">3,6<small>jiwa</small></div>
                            <div className="d">Jumlah penduduk aktif dibagi jumlah kepala keluarga.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="ds-card ds-rv">
                        <div className="ds-ind">
                          <div className="ic" style={{ width: "38px", height: "38px", borderRadius: "11px", display: "grid", placeItems: "center", background: "var(--ds-soft)", color: "#0f766e", flex: "0 0 auto" }}><i className="fa-solid fa-briefcase"></i></div>
                          <div>
                            <div className="t">Usia Produktif (15–64)</div>
                            <div className="v">71,0<small>%</small></div>
                            <div className="d">616 jiwa berada pada usia kerja.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="ds-card ds-rv">
                        <div className="ds-ind">
                          <div className="ic" style={{ width: "38px", height: "38px", borderRadius: "11px", display: "grid", placeItems: "center", background: "var(--ds-soft)", color: "#b45309", flex: "0 0 auto" }}><i className="fa-solid fa-hand-holding-heart"></i></div>
                          <div>
                            <div className="t">Rasio Ketergantungan</div>
                            <div className="v">40,6</div>
                            <div className="d">Penduduk usia 0–14 dan 65+ per 100 penduduk usia produktif.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="ds-card ds-rv">
                        <div className="ds-ind">
                          <div className="ic" style={{ width: "38px", height: "38px", borderRadius: "11px", display: "grid", placeItems: "center", background: "var(--ds-soft)", color: "#475569", flex: "0 0 auto" }}><i className="fa-solid fa-person-cane"></i></div>
                          <div>
                            <div className="t">Penduduk Lansia (60+)</div>
                            <div className="v">59<small>jiwa</small></div>
                            <div className="d">6,8% dari penduduk yang tanggal lahirnya tercatat.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="ds-sec" id="hakpilih">
              <div className="ds-sec-h">
                <div>
                  <h2>Penduduk yang Mempunyai Hak Pilih</h2>
                  <p>Perkiraan calon pemilih dari data kependudukan desa per 5 Desember 2026.</p>
                </div>
              </div>
              <div className="row g-3">
                <div className="col-lg-5">
                  <div className="ds-card ds-rv ds-vote">
                    <div className="ds-card-h">
                      <h3><span className="ic"><i className="fa-solid fa-check-to-slot"></i></span>Calon Pemilih</h3>
                    </div>
                    <div className="ds-vote-big">
                      <div className="num" data-angka-tuju="615">615</div>
                      <div className="cap">jiwa · 70,9% dari total penduduk</div>
                    </div>
                    <div className="ds-split" role="img" aria-label="Pemilih laki-laki 51,4 persen, perempuan 48,6 persen"><span style={{ "--w": "51.39%", background: "var(--ds-l)" }} title="Pemilih laki-laki: 315 jiwa"></span> <span style={{ "--w": "48.61%", background: "var(--ds-p)" }} title="Pemilih perempuan: 298 jiwa"></span></div>
                    <div className="ds-legend">
                      <div><i className="sw" style={{ background: "var(--ds-l)" }}></i><span><b>315</b><small>Laki-laki · 51,4%</small></span></div>
                      <div style={{ textAlign: "right" }}><span><b>298</b><small>Perempuan · 48,6%</small></span><i className="sw" style={{ background: "var(--ds-p)" }}></i></div>
                    </div>
                    <div className="ds-note"><i className="fa-solid fa-scale-balanced me-1"></i>Kriteria: WNI berumur 17 tahun ke atas <b>atau</b> sudah/pernah kawin, tidak termasuk anggota TNI/POLRI (UU No. 7 Tahun 2017 tentang Pemilu).</div>
                  </div>
                </div>
                <div className="col-lg-7">
                  <div className="row g-3">
                    <div className="col-6">
                      <div className="ds-card ds-rv">
                        <div className="ds-vital">
                          <div className="ic" style={{ background: "#f0f9ff", color: "#0369a1" }}><i className="fa-solid fa-user-plus"></i></div>
                          <div>
                            <div className="num" data-angka-tuju="96">96</div>
                            <div className="lbl">Pemilih Pemula</div>
                            <div className="src">Berumur 17–21 tahun, umumnya baru pertama kali memilih.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="ds-card ds-rv">
                        <div className="ds-vital">
                          <div className="ic" style={{ background: "#f1f5f9", color: "#475569" }}><i className="fa-solid fa-person-cane"></i></div>
                          <div>
                            <div className="num" data-angka-tuju="59">59</div>
                            <div className="lbl">Pemilih Lansia (60+)</div>
                            <div className="src">Perlu perhatian akses TPS &amp; pendampingan.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="ds-card ds-rv">
                        <div className="ds-vital">
                          <div className="ic" style={{ background: "#fffbeb", color: "#b45309" }}><i className="fa-solid fa-hourglass-half"></i></div>
                          <div>
                            <div className="num" data-angka-tuju="18">18</div>
                            <div className="lbl">Segera Berhak Memilih</div>
                            <div className="src">Genap 17 tahun dalam 12 bulan ke depan.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="ds-card ds-rv">
                        <div className="ds-vital">
                          <div className="ic" style={{ background: "#f5f3ff", color: "#7c3aed" }}><i className="fa-solid fa-child"></i></div>
                          <div>
                            <div className="num" data-angka-tuju="253">253</div>
                            <div className="lbl">Belum Berhak Memilih</div>
                            <div className="src">Belum 17 tahun dan belum kawin, atau WNA.</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="ds-card ds-rv">
                        <div className="ds-card-h">
                          <div>
                            <h3><span className="ic"><i className="fa-solid fa-map-location-dot"></i></span>Calon Pemilih per Dusun</h3>
                            <div className="hint">Persentase terhadap seluruh calon pemilih</div>
                          </div>
                        </div>
                        <ol className="ds-bars">
                          <li title="Dusun 01: 276 pemilih (44,9%)">
                            <div className="ds-bar-top"><span className="ds-bar-lbl">Dusun 01</span><span className="ds-bar-val"><b>276</b><small>44,9%</small></span></div>
                            <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "83.38%" }}></span></div>
                          </li>
                          <li title="Dusun 02: 331 pemilih (53,8%)">
                            <div className="ds-bar-top"><span className="ds-bar-lbl">Dusun 02</span><span className="ds-bar-val"><b>331</b><small>53,8%</small></span></div>
                            <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                          </li>
                          <li title="Dusun 1: 6 pemilih (1,0%)">
                            <div className="ds-bar-top"><span className="ds-bar-lbl">Dusun 1</span><span className="ds-bar-val"><b>6</b><small>1,0%</small></span></div>
                            <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.81%" }}></span></div>
                          </li>
                          <li title="Dusun 2: 2 pemilih (0,3%)">
                            <div className="ds-bar-top"><span className="ds-bar-lbl">Dusun 2</span><span className="ds-bar-val"><b>2</b><small>0,3%</small></span></div>
                            <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                          </li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ds-note"><i className="fa-solid fa-circle-info me-1"></i>Angka ini perkiraan dari data kependudukan desa, <b>bukan</b> Daftar Pemilih Tetap (DPT) resmi KPU. Untuk mengecek status terdaftar sebagai pemilih, gunakan layanan cek DPT KPU.</div>
            </section>
            <section className="ds-sec" id="usia">
              <div className="ds-sec-h">
                <div>
                  <h2>Struktur Usia</h2>
                  <p>Usia dihitung otomatis dari tanggal lahir terhadap hari ini.</p>
                </div>
                <span className="ds-cov" title="Persentase dihitung dari penduduk yang datanya sudah terisi"><i className="fa-solid fa-database"></i> 868 / 868 terisi</span>
              </div>
              <div className="row g-3">
                <div className="col-lg-7">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <div>
                        <h3><span className="ic"><i className="fa-solid fa-chart-simple"></i></span>Piramida Penduduk</h3>
                        <div className="hint">Kelompok umur 5 tahunan menurut jenis kelamin</div>
                      </div>
                    </div>
                    <div className="ds-pyr-h"><span className="l">Laki-laki</span><span></span><span className="p">Perempuan</span></div>
                    <div className="ds-pyr">
                      <div className="side l" title="75+ th · Laki-laki: 3 jiwa"><span className="bar" style={{ "--w": "4.55%" }}></span><span className="n">3</span></div>
                      <div className="age">75+</div>
                      <div className="side p" title="75+ th · Perempuan: 10 jiwa"><span className="bar" style={{ "--w": "15.17%" }}></span><span className="n">10</span></div>
                      <div className="side l" title="70–74 th · Laki-laki: 2 jiwa"><span className="bar" style={{ "--w": "3.03%" }}></span><span className="n">2</span></div>
                      <div className="age">70–74</div>
                      <div className="side p" title="70–74 th · Perempuan: 4 jiwa"><span className="bar" style={{ "--w": "6.07%" }}></span><span className="n">4</span></div>
                      <div className="side l" title="65–69 th · Laki-laki: 4 jiwa"><span className="bar" style={{ "--w": "6.07%" }}></span><span className="n">4</span></div>
                      <div className="age">65–69</div>
                      <div className="side p" title="65–69 th · Perempuan: 7 jiwa"><span className="bar" style={{ "--w": "10.62%" }}></span><span className="n">7</span></div>
                      <div className="side l" title="60–64 th · Laki-laki: 16 jiwa"><span className="bar" style={{ "--w": "24.28%" }}></span><span className="n">16</span></div>
                      <div className="age">60–64</div>
                      <div className="side p" title="60–64 th · Perempuan: 13 jiwa"><span className="bar" style={{ "--w": "19.72%" }}></span><span className="n">13</span></div>
                      <div className="side l" title="55–59 th · Laki-laki: 18 jiwa"><span className="bar" style={{ "--w": "27.31%" }}></span><span className="n">18</span></div>
                      <div className="age">55–59</div>
                      <div className="side p" title="55–59 th · Perempuan: 15 jiwa"><span className="bar" style={{ "--w": "22.76%" }}></span><span className="n">15</span></div>
                      <div className="side l" title="50–54 th · Laki-laki: 18 jiwa"><span className="bar" style={{ "--w": "27.31%" }}></span><span className="n">18</span></div>
                      <div className="age">50–54</div>
                      <div className="side p" title="50–54 th · Perempuan: 18 jiwa"><span className="bar" style={{ "--w": "27.31%" }}></span><span className="n">18</span></div>
                      <div className="side l" title="45–49 th · Laki-laki: 32 jiwa"><span className="bar" style={{ "--w": "48.55%" }}></span><span className="n">32</span></div>
                      <div className="age">45–49</div>
                      <div className="side p" title="45–49 th · Perempuan: 23 jiwa"><span className="bar" style={{ "--w": "34.9%" }}></span><span className="n">23</span></div>
                      <div className="side l" title="40–44 th · Laki-laki: 27 jiwa"><span className="bar" style={{ "--w": "40.97%" }}></span><span className="n">27</span></div>
                      <div className="age">40–44</div>
                      <div className="side p" title="40–44 th · Perempuan: 27 jiwa"><span className="bar" style={{ "--w": "40.97%" }}></span><span className="n">27</span></div>
                      <div className="side l" title="35–39 th · Laki-laki: 30 jiwa"><span className="bar" style={{ "--w": "45.52%" }}></span><span className="n">30</span></div>
                      <div className="age">35–39</div>
                      <div className="side p" title="35–39 th · Perempuan: 28 jiwa"><span className="bar" style={{ "--w": "42.48%" }}></span><span className="n">28</span></div>
                      <div className="side l" title="30–34 th · Laki-laki: 42 jiwa"><span className="bar" style={{ "--w": "63.72%" }}></span><span className="n">42</span></div>
                      <div className="age">30–34</div>
                      <div className="side p" title="30–34 th · Perempuan: 30 jiwa"><span className="bar" style={{ "--w": "45.52%" }}></span><span className="n">30</span></div>
                      <div className="side l" title="25–29 th · Laki-laki: 52 jiwa"><span className="bar" style={{ "--w": "78.9%" }}></span><span className="n">52</span></div>
                      <div className="age">25–29</div>
                      <div className="side p" title="25–29 th · Perempuan: 35 jiwa"><span className="bar" style={{ "--w": "53.1%" }}></span><span className="n">35</span></div>
                      <div className="side l" title="20–24 th · Laki-laki: 51 jiwa"><span className="bar" style={{ "--w": "77.38%" }}></span><span className="n">51</span></div>
                      <div className="age">20–24</div>
                      <div className="side p" title="20–24 th · Perempuan: 58 jiwa"><span className="bar" style={{ "--w": "88%" }}></span><span className="n">58</span></div>
                      <div className="side l" title="15–19 th · Laki-laki: 39 jiwa"><span className="bar" style={{ "--w": "59.17%" }}></span><span className="n">39</span></div>
                      <div className="age">15–19</div>
                      <div className="side p" title="15–19 th · Perempuan: 42 jiwa"><span className="bar" style={{ "--w": "63.72%" }}></span><span className="n">42</span></div>
                      <div className="side l" title="10–14 th · Laki-laki: 37 jiwa"><span className="bar" style={{ "--w": "56.14%" }}></span><span className="n">37</span></div>
                      <div className="age">10–14</div>
                      <div className="side p" title="10–14 th · Perempuan: 36 jiwa"><span className="bar" style={{ "--w": "54.62%" }}></span><span className="n">36</span></div>
                      <div className="side l" title="5–9 th · Laki-laki: 50 jiwa"><span className="bar" style={{ "--w": "75.86%" }}></span><span className="n">50</span></div>
                      <div className="age">5–9</div>
                      <div className="side p" title="5–9 th · Perempuan: 54 jiwa"><span className="bar" style={{ "--w": "81.93%" }}></span><span className="n">54</span></div>
                      <div className="side l" title="0–4 th · Laki-laki: 22 jiwa"><span className="bar" style={{ "--w": "33.38%" }}></span><span className="n">22</span></div>
                      <div className="age">0–4</div>
                      <div className="side p" title="0–4 th · Perempuan: 21 jiwa"><span className="bar" style={{ "--w": "31.86%" }}></span><span className="n">21</span></div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <div>
                        <h3><span className="ic"><i className="fa-solid fa-layer-group"></i></span>Kelompok Usia</h3>
                        <div className="hint">Persentase terhadap penduduk dengan tanggal lahir tercatat</div>
                      </div>
                    </div>
                    <ol className="ds-bars">
                      <li title="Balita (<5 th): 43 jiwa (5,0%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Balita (&lt;5 th)</span><span className="ds-bar-val"><b>43</b><small>5,0%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "11.41%" }}></span></div>
                      </li>
                      <li title="Anak-anak (5-11 th): 131 jiwa (15,1%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Anak-anak (5-11 th)</span><span className="ds-bar-val"><b>131</b><small>15,1%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "34.75%" }}></span></div>
                      </li>
                      <li title="Remaja (12-25 th): 256 jiwa (29,5%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Remaja (12-25 th)</span><span className="ds-bar-val"><b>256</b><small>29,5%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "67.9%" }}></span></div>
                      </li>
                      <li title="Dewasa (26-59 th): 377 jiwa (43,4%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Dewasa (26-59 th)</span><span className="ds-bar-val"><b>377</b><small>43,4%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                      </li>
                      <li title="Lansia (≥60 th): 59 jiwa (6,8%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Lansia (≥60 th)</span><span className="ds-bar-val"><b>59</b><small>6,8%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "15.65%" }}></span></div>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </section>
            <section className="ds-sec" id="mutasi">
              <div className="ds-sec-h">
                <div>
                  <h2>Kelahiran, Kematian &amp; Mutasi</h2>
                  <p>Jumlah kumulatif yang tercatat di sistem.</p>
                </div>
              </div>
              <div className="row g-3">
                <div className="col-6 col-lg-3">
                  <div className="ds-card ds-rv">
                    <div className="ds-vital">
                      <div className="ic" style={{ background: "#f1f5f9", color: "#475569" }}><i className="fa-solid fa-cross"></i></div>
                      <div>
                        <div className="num" data-angka-tuju="1">1</div>
                        <div className="lbl">Penduduk Meninggal</div>
                        <div className="src">Sesuai status Data Penduduk</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-lg-3">
                  <div className="ds-card ds-rv">
                    <div className="ds-vital">
                      <div className="ic" style={{ background: "#fff7ed", color: "#c2410c" }}><i className="fa-solid fa-truck-moving"></i></div>
                      <div>
                        <div className="num" data-angka-tuju="0">0</div>
                        <div className="lbl">Penduduk Pindah</div>
                        <div className="src">Sesuai status Data Penduduk</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-lg-3">
                  <div className="ds-card ds-rv">
                    <div className="ds-vital">
                      <div className="ic" style={{ background: "#ecfdf5", color: "#047857" }}><i className="fa-solid fa-baby"></i></div>
                      <div>
                        <div className="num" data-angka-tuju="0">0</div>
                        <div className="lbl">Kelahiran</div>
                        <div className="src">Tercatat di Buku Mutasi Penduduk</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-lg-3">
                  <div className="ds-card ds-rv">
                    <div className="ds-vital">
                      <div className="ic" style={{ background: "#f0f9ff", color: "#0369a1" }}><i className="fa-solid fa-right-to-bracket"></i></div>
                      <div>
                        <div className="num" data-angka-tuju="0">0</div>
                        <div className="lbl">Pendatang dari Desa Lain</div>
                        <div className="src">Tercatat di Buku Mutasi Penduduk</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="ds-sec" id="pendidikan">
              <div className="ds-sec-h">
                <div>
                  <h2>Pendidikan &amp; Pekerjaan</h2>
                  <p>Persentase dihitung dari penduduk yang datanya sudah terisi.</p>
                </div>
              </div>
              <div className="row g-3">
                <div className="col-lg-6">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <div>
                        <h3><span className="ic"><i className="fa-solid fa-user-graduate"></i></span>Pendidikan dalam KK</h3>
                        <div className="hint">Diurutkan menurut jenjang</div>
                      </div>
                      <span className="ds-cov rendah" title="Persentase dihitung dari penduduk yang datanya sudah terisi"><i className="fa-solid fa-database"></i> 8 / 868 terisi</span>
                    </div>
                    <ol className="ds-bars">
                      <li title="SD: 1 jiwa (12,5%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">SD</span><span className="ds-bar-val"><b>1</b><small>12,5%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "33.33%" }}></span></div>
                      </li>
                      <li title="SLTP/Sederajat: 1 jiwa (12,5%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">SLTP/Sederajat</span><span className="ds-bar-val"><b>1</b><small>12,5%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "33.33%" }}></span></div>
                      </li>
                      <li title="SMP: 1 jiwa (12,5%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">SMP</span><span className="ds-bar-val"><b>1</b><small>12,5%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "33.33%" }}></span></div>
                      </li>
                      <li title="SLTA/Sederajat: 1 jiwa (12,5%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">SLTA/Sederajat</span><span className="ds-bar-val"><b>1</b><small>12,5%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "33.33%" }}></span></div>
                      </li>
                      <li title="Diploma IV/Strata I: 3 jiwa (37,5%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Diploma IV/Strata I</span><span className="ds-bar-val"><b>3</b><small>37,5%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                      </li>
                      <li title="Strata III: 1 jiwa (12,5%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Strata III</span><span className="ds-bar-val"><b>1</b><small>12,5%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "33.33%" }}></span></div>
                      </li>
                    </ol>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <div>
                        <h3><span className="ic"><i className="fa-solid fa-briefcase"></i></span>10 Pekerjaan Terbanyak</h3>
                        <div className="hint">Tidak termasuk "Belum/Tidak Bekerja"</div>
                      </div>
                      <span className="ds-cov" title="Persentase dihitung dari penduduk yang datanya sudah terisi"><i className="fa-solid fa-database"></i> 868 / 868 terisi</span>
                    </div>
                    <ol className="ds-bars bernomor">
                      <li title="Wiraswasta: 863 jiwa (99,4%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Wiraswasta</span><span className="ds-bar-val"><b>863</b><small>99,4%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                      </li>
                      <li title="Perangkat Desa: 3 jiwa (0,3%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Perangkat Desa</span><span className="ds-bar-val"><b>3</b><small>0,3%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                      </li>
                      <li title="Ibu Rumah Tangga: 1 jiwa (0,1%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Ibu Rumah Tangga</span><span className="ds-bar-val"><b>1</b><small>0,1%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                      </li>
                    </ol>
                    <div className="ds-note"><i className="fa-solid fa-circle-info me-1"></i>Belum/Tidak Bekerja: <b>1</b> jiwa (0,1%, termasuk anak-anak &amp; pelajar).</div>
                  </div>
                </div>
              </div>
            </section>
            <section className="ds-sec" id="sosial">
              <div className="ds-sec-h">
                <div>
                  <h2>Agama &amp; Sosial</h2>
                  <p>Komposisi agama, status perkawinan, suku dan golongan darah.</p>
                </div>
              </div>
              <div className="row g-3">
                <div className="col-lg-6">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <h3><span className="ic"><i className="fa-solid fa-hands-praying"></i></span>Agama</h3>
                      <span className="ds-cov" title="Persentase dihitung dari penduduk yang datanya sudah terisi"><i className="fa-solid fa-database"></i> 868 / 868 terisi</span>
                    </div>
                    <ol className="ds-bars">
                      <li title="Islam: 868 jiwa (100,0%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Islam</span><span className="ds-bar-val"><b>868</b><small>100,0%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                      </li>
                    </ol>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <h3><span className="ic"><i className="fa-solid fa-ring"></i></span>Status Perkawinan</h3>
                      <span className="ds-cov rendah" title="Persentase dihitung dari penduduk yang datanya sudah terisi"><i className="fa-solid fa-database"></i> 9 / 868 terisi</span>
                    </div>
                    <ol className="ds-bars">
                      <li title="Belum Kawin: 5 jiwa (55,6%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Belum Kawin</span><span className="ds-bar-val"><b>5</b><small>55,6%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                      </li>
                      <li title="Kawin: 4 jiwa (44,4%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Kawin</span><span className="ds-bar-val"><b>4</b><small>44,4%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "80%" }}></span></div>
                      </li>
                    </ol>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <h3><span className="ic"><i className="fa-solid fa-earth-asia"></i></span>Suku / Etnis</h3>
                      <span className="ds-cov rendah" title="Persentase dihitung dari penduduk yang datanya sudah terisi"><i className="fa-solid fa-database"></i> 7 / 868 terisi</span>
                    </div>
                    <ol className="ds-bars">
                      <li title="Melayu: 2 jiwa (28,6%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Melayu</span><span className="ds-bar-val"><b>2</b><small>28,6%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                      </li>
                      <li title="Sunda: 1 jiwa (14,3%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Sunda</span><span className="ds-bar-val"><b>1</b><small>14,3%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "50%" }}></span></div>
                      </li>
                      <li title="Jawa: 1 jiwa (14,3%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Jawa</span><span className="ds-bar-val"><b>1</b><small>14,3%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "50%" }}></span></div>
                      </li>
                      <li title="Tolaki: 1 jiwa (14,3%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Tolaki</span><span className="ds-bar-val"><b>1</b><small>14,3%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "50%" }}></span></div>
                      </li>
                      <li title="Batak: 1 jiwa (14,3%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Batak</span><span className="ds-bar-val"><b>1</b><small>14,3%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "50%" }}></span></div>
                      </li>
                      <li title="Menui: 1 jiwa (14,3%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Menui</span><span className="ds-bar-val"><b>1</b><small>14,3%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "50%" }}></span></div>
                      </li>
                    </ol>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="ds-card ds-rv">
                    <div className="ds-card-h">
                      <h3><span className="ic"><i className="fa-solid fa-droplet"></i></span>Golongan Darah</h3>
                      <span className="ds-cov rendah" title="Persentase dihitung dari penduduk yang datanya sudah terisi"><i className="fa-solid fa-database"></i> 7 / 868 terisi</span>
                    </div>
                    <ol className="ds-bars">
                      <li title="A: 3 jiwa (42,9%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">A</span><span className="ds-bar-val"><b>3</b><small>42,9%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                      </li>
                      <li title="B: 2 jiwa (28,6%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">B</span><span className="ds-bar-val"><b>2</b><small>28,6%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "66.67%" }}></span></div>
                      </li>
                      <li title="Tidak Tahu: 1 jiwa (14,3%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">Tidak Tahu</span><span className="ds-bar-val"><b>1</b><small>14,3%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "33.33%" }}></span></div>
                      </li>
                      <li title="O: 1 jiwa (14,3%)">
                        <div className="ds-bar-top"><span className="ds-bar-lbl">O</span><span className="ds-bar-val"><b>1</b><small>14,3%</small></span></div>
                        <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "33.33%" }}></span></div>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </section>
            <section className="ds-sec" id="wilayah">
              <div className="ds-sec-h">
                <div>
                  <h2>Sebaran Wilayah</h2>
                  <p>Jumlah penduduk, kepala keluarga dan jenis kelamin per wilayah.</p>
                </div>
                <div className="ds-tabs" role="tablist"><button type="button" role="tab" data-wil="dusun" className="on" aria-selected="true">Per Dusun</button> <button type="button" role="tab" data-wil="rw" className="" aria-selected="false">Per RW</button> <button type="button" role="tab" data-wil="rt" className="" aria-selected="false">Per RT</button></div>
              </div>
              <div className="ds-card ds-rv">
                <div className="ds-wil" data-wil-panel="dusun">
                  <div className="ds-tbl-wrap">
                    <table className="ds-tbl">
                      <thead>
                        <tr>
                          <th>Dusun</th>
                          <th>KK</th>
                          <th className="hide-sm">L</th>
                          <th className="hide-sm">P</th>
                          <th>Jiwa</th>
                          <th className="share" style={{ textAlign: "left" }}>Porsi</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><span className="nm">Dusun 01</span></td>
                          <td>108</td>
                          <td className="hide-sm">200</td>
                          <td className="hide-sm">179</td>
                          <td><b>380</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "79.66%" }}></span></div>
                              <small>43,8%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">Dusun 02</span></td>
                          <td>132</td>
                          <td className="hide-sm">240</td>
                          <td className="hide-sm">237</td>
                          <td><b>477</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                              <small>55,0%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">Dusun 1</span></td>
                          <td>3</td>
                          <td className="hide-sm">3</td>
                          <td className="hide-sm">3</td>
                          <td><b>8</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.68%" }}></span></div>
                              <small>0,9%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">Dusun 2</span></td>
                          <td>0</td>
                          <td className="hide-sm">0</td>
                          <td className="hide-sm">2</td>
                          <td><b>3</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                              <small>0,3%</small>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <td>Jumlah</td>
                          <td>243</td>
                          <td className="hide-sm">443</td>
                          <td className="hide-sm">421</td>
                          <td>868</td>
                          <td className="share" style={{ textAlign: "left" }}>100,0%</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
                <div className="ds-wil" data-wil-panel="rw" hidden>
                  <div className="ds-tbl-wrap">
                    <table className="ds-tbl">
                      <thead>
                        <tr>
                          <th>RW</th>
                          <th>KK</th>
                          <th className="hide-sm">L</th>
                          <th className="hide-sm">P</th>
                          <th>Jiwa</th>
                          <th className="share" style={{ textAlign: "left" }}>Porsi</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><span className="nm">RW 001</span><span className="ind">Dusun 1</span></td>
                          <td>1</td>
                          <td className="hide-sm">1</td>
                          <td className="hide-sm">2</td>
                          <td><b>4</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                              <small>0,5%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RW 014</span><span className="ind">Dusun 1</span></td>
                          <td>2</td>
                          <td className="hide-sm">2</td>
                          <td className="hide-sm">1</td>
                          <td><b>4</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                              <small>0,5%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RW 001</span><span className="ind">Dusun 2</span></td>
                          <td>0</td>
                          <td className="hide-sm">0</td>
                          <td className="hide-sm">0</td>
                          <td><b>1</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "25%" }}></span></div>
                              <small>0,1%</small>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <td>Jumlah</td>
                          <td>3</td>
                          <td className="hide-sm">3</td>
                          <td className="hide-sm">3</td>
                          <td>9</td>
                          <td className="share" style={{ textAlign: "left" }}>1,0%</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <div className="ds-note"><i className="fa-solid fa-circle-info me-1"></i>859 jiwa belum memiliki data RW.</div>
                </div>
                <div className="ds-wil" data-wil-panel="rt" hidden>
                  <div className="ds-tbl-wrap">
                    <table className="ds-tbl">
                      <thead>
                        <tr>
                          <th>RT</th>
                          <th>KK</th>
                          <th className="hide-sm">L</th>
                          <th className="hide-sm">P</th>
                          <th>Jiwa</th>
                          <th className="share" style={{ textAlign: "left" }}>Porsi</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><span className="nm">RT 001</span><span className="ind">Dusun 01</span></td>
                          <td>51</td>
                          <td className="hide-sm">85</td>
                          <td className="hide-sm">80</td>
                          <td><b>166</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "63.36%" }}></span></div>
                              <small>19,1%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 002</span><span className="ind">Dusun 01</span></td>
                          <td>57</td>
                          <td className="hide-sm">115</td>
                          <td className="hide-sm">99</td>
                          <td><b>214</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "81.68%" }}></span></div>
                              <small>24,7%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 003</span><span className="ind">Dusun 02</span></td>
                          <td>64</td>
                          <td className="hide-sm">134</td>
                          <td className="hide-sm">128</td>
                          <td><b>262</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                              <small>30,2%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 004</span><span className="ind">Dusun 02</span></td>
                          <td>50</td>
                          <td className="hide-sm">81</td>
                          <td className="hide-sm">80</td>
                          <td><b>161</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "61.45%" }}></span></div>
                              <small>18,5%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 005</span><span className="ind">Dusun 02</span></td>
                          <td>18</td>
                          <td className="hide-sm">25</td>
                          <td className="hide-sm">29</td>
                          <td><b>54</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "20.61%" }}></span></div>
                              <small>6,2%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 001 / RW 001</span><span className="ind">Dusun 1</span></td>
                          <td>1</td>
                          <td className="hide-sm">1</td>
                          <td className="hide-sm">2</td>
                          <td><b>3</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                              <small>0,3%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 002 / RW 001</span><span className="ind">Dusun 1</span></td>
                          <td>0</td>
                          <td className="hide-sm">0</td>
                          <td className="hide-sm">0</td>
                          <td><b>1</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                              <small>0,1%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 001 / RW 014</span><span className="ind">Dusun 1</span></td>
                          <td>2</td>
                          <td className="hide-sm">2</td>
                          <td className="hide-sm">1</td>
                          <td><b>4</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.53%" }}></span></div>
                              <small>0,5%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 003</span><span className="ind">Dusun 2</span></td>
                          <td>0</td>
                          <td className="hide-sm">0</td>
                          <td className="hide-sm">1</td>
                          <td><b>1</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                              <small>0,1%</small>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td><span className="nm">RT 002 / RW 001</span><span className="ind">Dusun 2</span></td>
                          <td>0</td>
                          <td className="hide-sm">0</td>
                          <td className="hide-sm">0</td>
                          <td><b>1</b></td>
                          <td className="share">
                            <div className="mini">
                              <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                              <small>0,1%</small>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <td>Jumlah</td>
                          <td>243</td>
                          <td className="hide-sm">443</td>
                          <td className="hide-sm">420</td>
                          <td>867</td>
                          <td className="share" style={{ textAlign: "left" }}>99,9%</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <div className="ds-note"><i className="fa-solid fa-circle-info me-1"></i>1 jiwa belum memiliki data RT.</div>
                </div>
              </div>
            </section>
            <section className="ds-sec" id="kualitas">
              <div className="ds-sec-h">
                <div>
                  <h2>Kelengkapan Data</h2>
                  <p>Persentase penduduk aktif yang kolom datanya sudah terisi. Angka statistik di atas makin akurat bila kelengkapan mendekati 100%.</p>
                </div>
              </div>
              <div className="ds-card ds-rv">
                <div className="ds-qual">
                  <div className="it ok" title="Tanggal lahir: 868 dari 868 terisi">
                    <div className="ds-bar-top"><span className="ds-bar-lbl">Tanggal lahir</span><span className="ds-bar-val"><b>100,0%</b></span></div>
                    <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                  </div>
                  <div className="it ok" title="Jenis kelamin: 864 dari 868 terisi">
                    <div className="ds-bar-top"><span className="ds-bar-lbl">Jenis kelamin</span><span className="ds-bar-val"><b>99,5%</b></span></div>
                    <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "99.54%" }}></span></div>
                  </div>
                  <div className="it ok" title="Agama: 868 dari 868 terisi">
                    <div className="ds-bar-top"><span className="ds-bar-lbl">Agama</span><span className="ds-bar-val"><b>100,0%</b></span></div>
                    <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                  </div>
                  <div className="it" title="Pendidikan: 8 dari 868 terisi">
                    <div className="ds-bar-top"><span className="ds-bar-lbl">Pendidikan</span><span className="ds-bar-val"><b>0,9%</b></span></div>
                    <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                  </div>
                  <div className="it ok" title="Pekerjaan: 868 dari 868 terisi">
                    <div className="ds-bar-top"><span className="ds-bar-lbl">Pekerjaan</span><span className="ds-bar-val"><b>100,0%</b></span></div>
                    <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                  </div>
                  <div className="it" title="Status perkawinan: 9 dari 868 terisi">
                    <div className="ds-bar-top"><span className="ds-bar-lbl">Status perkawinan</span><span className="ds-bar-val"><b>1,0%</b></span></div>
                    <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                  </div>
                  <div className="it ok" title="Dusun: 868 dari 868 terisi">
                    <div className="ds-bar-top"><span className="ds-bar-lbl">Dusun</span><span className="ds-bar-val"><b>100,0%</b></span></div>
                    <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "100%" }}></span></div>
                  </div>
                  <div className="it" title="Golongan darah: 7 dari 868 terisi">
                    <div className="ds-bar-top"><span className="ds-bar-lbl">Golongan darah</span><span className="ds-bar-val"><b>0,8%</b></span></div>
                    <div className="ds-bar-track"><span className="ds-bar-fill" style={{ "--w": "1.5%" }}></span></div>
                  </div>
                </div>
                <div className="ds-note"><i className="fa-solid fa-shield-halved me-1"></i>Halaman ini hanya menampilkan angka agregat. Data perorangan penduduk tidak dipublikasikan. Pembaruan data dilakukan oleh perangkat desa melalui modul kependudukan.</div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
