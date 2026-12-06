// Tampilan hasil konversi otomatis dari bundle: data-sensus-penduduk/index.html
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="sn">
          <section className="sn-hero">
            <span className="sn-orb a"></span><span className="sn-orb b"></span><span className="sn-orb c"></span>
            <div className="container">
              <span className="sn-eyebrow"><i className="fa-solid fa-chart-pie"></i>Transparansi Data Publik</span>
              <h1 className="sn-judul"><span className="kata">Statistik</span> <span className="kata kilau">Sensus</span> <span className="kata kilau">Penduduk</span><span className="sn-garis" aria-hidden="true"></span></h1>
              <p className="sn-sub">Rekapitulasi hasil pendataan kesejahteraan keluarga &amp; individu. Data ditampilkan dalam bentuk agregat, tanpa identitas perorangan.</p>
              <div className="sn-meta"><span><i className="fa-solid fa-location-dot me-1"></i>Seluruh wilayah desa</span> <span><i className="fa-regular fa-clock me-1"></i>Pembaruan terakhir 17 Mei 2026</span> <span><i className="fa-solid fa-layer-group me-1"></i>8 indikator</span></div>
            </div>
          </section>
          <div className="container">
            <div className="sn-kpi">
              <div className="sn-k">
                <div className="sn-k-top"><span className="sn-k-ic" style={{ background: "#eff6ff", color: "#1d4ed8" }}><i className="fa-solid fa-house-chimney"></i></span><span className="sn-k-l">Keluarga terdata</span></div>
                <div className="sn-k-n"><span data-hitung="1">0</span> <small>/ 246 KK</small></div>
                <div className="sn-k-bar"><span data-w="0.4" style={{ background: "linear-gradient(90deg,#3b82f6,#06b6d4)" }}></span></div>
                <div className="sn-k-x">Cakupan 0,4% keluarga</div>
              </div>
              <div className="sn-k">
                <div className="sn-k-top"><span className="sn-k-ic" style={{ background: "#ecfdf5", color: "#047857" }}><i className="fa-solid fa-users"></i></span><span className="sn-k-l">Individu terdata</span></div>
                <div className="sn-k-n"><span data-hitung="1">0</span> <small>/ 868 jiwa</small></div>
                <div className="sn-k-bar"><span data-w="0.1" style={{ background: "linear-gradient(90deg,#10b981,#84cc16)" }}></span></div>
                <div className="sn-k-x">Cakupan 0,1% penduduk</div>
              </div>
              <div className="sn-k">
                <div className="sn-k-top"><span className="sn-k-ic" style={{ background: "#f5f3ff", color: "#6d28d9" }}><i className="fa-solid fa-clipboard-list"></i></span><span className="sn-k-l">Indikator keluarga</span></div>
                <div className="sn-k-n"><span data-hitung="5">0</span> <small>pertanyaan</small></div>
                <div className="sn-k-x mt-2">Sumber Air Minum, Kondisi Bangunan Rumah, Pasangan Usia Subur, …</div>
              </div>
              <div className="sn-k">
                <div className="sn-k-top"><span className="sn-k-ic" style={{ background: "#fff7ed", color: "#c2410c" }}><i className="fa-solid fa-user-tag"></i></span><span className="sn-k-l">Indikator individu</span></div>
                <div className="sn-k-n"><span data-hitung="3">0</span> <small>pertanyaan</small></div>
                <div className="sn-k-x mt-2">Akseptor KB, Penghasilan Bulanan, Kepemilikan Kendaraan</div>
              </div>
            </div>
            <form method="GET" action="data-sensus-penduduk.php" id="formFilter" className="sn-filter">
              <div className="f">
                <label htmlFor="fDusun"><i className="fa-solid fa-map-location-dot me-1"></i>Dusun</label>
                <select id="fDusun" name="dusun" className="form-select" onChange={h("this.form.submit()")}>
                  <option value="">Semua dusun</option>
                  <option value="Dusun 1">Dusun 1</option>
                  <option value="Dusun 2">Dusun 2</option>
                  <option value="DUSUN 3">DUSUN 3</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="fRw">RW</label>
                <select id="fRw" name="rw" className="form-select" onChange={h("this.form.submit()")}>
                  <option value="">Semua RW</option>
                  <option value="01">RW 01</option>
                </select>
              </div>
              <div className="f">
                <label htmlFor="fRt">RT</label>
                <select id="fRt" name="rt" className="form-select" onChange={h("this.form.submit()")}>
                  <option value="">Semua RT</option>
                  <option value="02">RT 02</option>
                </select>
              </div>
              <span className="sn-wil semua"><i className="fa-solid fa-earth-asia"></i>Seluruh wilayah</span>
            </form>
            <ul className="nav sn-tabs" role="tablist">
              <li className="nav-item" role="presentation"><button className="nav-link active" data-tema="kk" data-bs-toggle="tab" data-bs-target="#tab-kk" type="button" role="tab" aria-controls="tab-kk" aria-selected="true"><i className="fa-solid fa-house-chimney"></i>Indikator Keluarga<span className="c">5</span></button></li>
              <li className="nav-item" role="presentation"><button className="nav-link" data-tema="ind" data-bs-toggle="tab" data-bs-target="#tab-ind" type="button" role="tab" aria-controls="tab-ind" aria-selected="false"><i className="fa-solid fa-users"></i>Indikator Individu<span className="c">3</span></button></li>
            </ul>
            <div className="tab-content">
              <div className="tab-pane fade show active" id="tab-kk" role="tabpanel">
                <div className="sn-grid">
                  <article className="sn-card sn-kk">
                    <header className="sn-card-h">
                      <span className="sn-card-ic"><i className="fa-solid fa-house-chimney"></i></span>
                      <div className="sn-card-t">
                        <h3 title="Sumber Air Minum">Sumber Air Minum</h3>
                        <div className="sn-card-m"><span><i className="fa-solid fa-user-check"></i>1 responden</span> <span><i className="fa-solid fa-circle-dot"></i>Pilihan tunggal</span></div>
                      </div>
                    </header>
                    <div className="sn-card-b">
                      <div className="sn-donut">
                        <canvas id="chart-4" aria-label="Grafik Sumber Air Minum" role="img"></canvas>
                        <div className="sn-donut-c"><b>1</b><small>responden</small></div>
                      </div>
                      <ul className="sn-list">
                        <li className="top">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#3b82f6" }}></span> <span className="sn-opsi" title="PAM / PDAM">PAM / PDAM</span> <span className="sn-num">1</span> <span className="sn-pct">100%</span></div>
                          <div className="sn-bar"><span data-w="100" style={{ background: "#3b82f6" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#10b981" }}></span> <span className="sn-opsi" title="Sumur Bor">Sumur Bor</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#10b981" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#f59e0b" }}></span> <span className="sn-opsi" title="Sumur Gali">Sumur Gali</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#f59e0b" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#8b5cf6" }}></span> <span className="sn-opsi" title="Mata Air / Air Bak">Mata Air / Air Bak</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#8b5cf6" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#ec4899" }}></span> <span className="sn-opsi" title="Air Sungai">Air Sungai</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#ec4899" }}></span></div>
                        </li>
                      </ul>
                    </div>
                    <footer className="sn-card-f"><span><i className="fa-solid fa-trophy"></i>Terbanyak: <b title="PAM / PDAM">PAM / PDAM</b></span></footer>
                  </article>
                  <article className="sn-card sn-kk">
                    <header className="sn-card-h">
                      <span className="sn-card-ic"><i className="fa-solid fa-house-chimney"></i></span>
                      <div className="sn-card-t">
                        <h3 title="Kondisi Bangunan Rumah">Kondisi Bangunan Rumah</h3>
                        <div className="sn-card-m"><span><i className="fa-solid fa-user-check"></i>1 responden</span> <span><i className="fa-solid fa-circle-dot"></i>Pilihan tunggal</span></div>
                      </div>
                    </header>
                    <div className="sn-card-b">
                      <div className="sn-donut">
                        <canvas id="chart-5" aria-label="Grafik Kondisi Bangunan Rumah" role="img"></canvas>
                        <div className="sn-donut-c"><b>1</b><small>responden</small></div>
                      </div>
                      <ul className="sn-list">
                        <li className="top">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#3b82f6" }}></span> <span className="sn-opsi" title="Permanen">Permanen</span> <span className="sn-num">1</span> <span className="sn-pct">100%</span></div>
                          <div className="sn-bar"><span data-w="100" style={{ background: "#3b82f6" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#10b981" }}></span> <span className="sn-opsi" title="Semi Permanen">Semi Permanen</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#10b981" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#f59e0b" }}></span> <span className="sn-opsi" title="Tidak Layak Huni">Tidak Layak Huni</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#f59e0b" }}></span></div>
                        </li>
                      </ul>
                    </div>
                    <footer className="sn-card-f"><span><i className="fa-solid fa-trophy"></i>Terbanyak: <b title="Permanen">Permanen</b></span></footer>
                  </article>
                  <article className="sn-card sn-kk">
                    <header className="sn-card-h">
                      <span className="sn-card-ic"><i className="fa-solid fa-house-chimney"></i></span>
                      <div className="sn-card-t">
                        <h3 title="Pasangan Usia Subur">Pasangan Usia Subur</h3>
                        <div className="sn-card-m"><span><i className="fa-solid fa-user-check"></i>1 responden</span> <span><i className="fa-solid fa-circle-dot"></i>Pilihan tunggal</span></div>
                      </div>
                    </header>
                    <div className="sn-card-b">
                      <div className="sn-donut">
                        <canvas id="chart-6" aria-label="Grafik Pasangan Usia Subur" role="img"></canvas>
                        <div className="sn-donut-c"><b>1</b><small>responden</small></div>
                      </div>
                      <ul className="sn-list">
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#3b82f6" }}></span> <span className="sn-opsi" title="Ya">Ya</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#3b82f6" }}></span></div>
                        </li>
                        <li className="top">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#10b981" }}></span> <span className="sn-opsi" title="Tidak">Tidak</span> <span className="sn-num">1</span> <span className="sn-pct">100%</span></div>
                          <div className="sn-bar"><span data-w="100" style={{ background: "#10b981" }}></span></div>
                        </li>
                      </ul>
                    </div>
                    <footer className="sn-card-f"><span><i className="fa-solid fa-trophy"></i>Terbanyak: <b title="Tidak">Tidak</b></span></footer>
                  </article>
                  <article className="sn-card sn-kk">
                    <header className="sn-card-h">
                      <span className="sn-card-ic"><i className="fa-solid fa-house-chimney"></i></span>
                      <div className="sn-card-t">
                        <h3 title="Sumber Listrik">Sumber Listrik</h3>
                        <div className="sn-card-m"><span><i className="fa-solid fa-user-check"></i>1 responden</span> <span><i className="fa-solid fa-circle-dot"></i>Pilihan tunggal</span></div>
                      </div>
                    </header>
                    <div className="sn-card-b">
                      <div className="sn-donut">
                        <canvas id="chart-7" aria-label="Grafik Sumber Listrik" role="img"></canvas>
                        <div className="sn-donut-c"><b>1</b><small>responden</small></div>
                      </div>
                      <ul className="sn-list">
                        <li className="top">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#3b82f6" }}></span> <span className="sn-opsi" title="PLN">PLN</span> <span className="sn-num">1</span> <span className="sn-pct">100%</span></div>
                          <div className="sn-bar"><span data-w="100" style={{ background: "#3b82f6" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#10b981" }}></span> <span className="sn-opsi" title="Non PLN">Non PLN</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#10b981" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#f59e0b" }}></span> <span className="sn-opsi" title="PLTS">PLTS</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#f59e0b" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#8b5cf6" }}></span> <span className="sn-opsi" title="Tidak Memiliki">Tidak Memiliki</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#8b5cf6" }}></span></div>
                        </li>
                      </ul>
                    </div>
                    <footer className="sn-card-f"><span><i className="fa-solid fa-trophy"></i>Terbanyak: <b title="PLN">PLN</b></span></footer>
                  </article>
                  <article className="sn-card sn-kk">
                    <header className="sn-card-h">
                      <span className="sn-card-ic"><i className="fa-solid fa-house-chimney"></i></span>
                      <div className="sn-card-t">
                        <h3 title="Tingkat Kehidupan">Tingkat Kehidupan</h3>
                        <div className="sn-card-m"><span><i className="fa-solid fa-user-check"></i>0 responden</span> <span><i className="fa-solid fa-circle-dot"></i>Pilihan tunggal</span></div>
                      </div>
                    </header>
                    <div className="sn-kosong-kecil"><i className="fa-regular fa-hourglass-half"></i>Belum ada jawaban untuk indikator ini.</div>
                  </article>
                </div>
              </div>
              <div className="tab-pane fade" id="tab-ind" role="tabpanel">
                <div className="sn-grid">
                  <article className="sn-card sn-ind">
                    <header className="sn-card-h">
                      <span className="sn-card-ic"><i className="fa-solid fa-user"></i></span>
                      <div className="sn-card-t">
                        <h3 title="Akseptor KB">Akseptor KB</h3>
                        <div className="sn-card-m"><span><i className="fa-solid fa-user-check"></i>1 responden</span> <span><i className="fa-solid fa-circle-dot"></i>Pilihan tunggal</span></div>
                      </div>
                    </header>
                    <div className="sn-card-b">
                      <div className="sn-donut">
                        <canvas id="chart-1" aria-label="Grafik Akseptor KB" role="img"></canvas>
                        <div className="sn-donut-c"><b>1</b><small>responden</small></div>
                      </div>
                      <ul className="sn-list">
                        <li className="top">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#3b82f6" }}></span> <span className="sn-opsi" title="Suntik KB">Suntik KB</span> <span className="sn-num">1</span> <span className="sn-pct">100%</span></div>
                          <div className="sn-bar"><span data-w="100" style={{ background: "#3b82f6" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#10b981" }}></span> <span className="sn-opsi" title="Pil KB">Pil KB</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#10b981" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#f59e0b" }}></span> <span className="sn-opsi" title="Implan (Susuk)">Implan (Susuk)</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#f59e0b" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#8b5cf6" }}></span> <span className="sn-opsi" title="Spiral (IUD)">Spiral (IUD)</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#8b5cf6" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#ec4899" }}></span> <span className="sn-opsi" title="Kondom">Kondom</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#ec4899" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#06b6d4" }}></span> <span className="sn-opsi" title="Tidak Pakai">Tidak Pakai</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#06b6d4" }}></span></div>
                        </li>
                      </ul>
                    </div>
                    <footer className="sn-card-f"><span><i className="fa-solid fa-trophy"></i>Terbanyak: <b title="Suntik KB">Suntik KB</b></span></footer>
                  </article>
                  <article className="sn-card sn-ind">
                    <header className="sn-card-h">
                      <span className="sn-card-ic"><i className="fa-solid fa-user"></i></span>
                      <div className="sn-card-t">
                        <h3 title="Penghasilan Bulanan">Penghasilan Bulanan</h3>
                        <div className="sn-card-m"><span><i className="fa-solid fa-user-check"></i>1 responden</span> <span><i className="fa-solid fa-circle-dot"></i>Pilihan tunggal</span></div>
                      </div>
                    </header>
                    <div className="sn-card-b">
                      <div className="sn-donut">
                        <canvas id="chart-2" aria-label="Grafik Penghasilan Bulanan" role="img"></canvas>
                        <div className="sn-donut-c"><b>1</b><small>responden</small></div>
                      </div>
                      <ul className="sn-list">
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#3b82f6" }}></span> <span className="sn-opsi" title="Diatas 5 Juta">Diatas 5 Juta</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#3b82f6" }}></span></div>
                        </li>
                        <li className="top">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#10b981" }}></span> <span className="sn-opsi" title="3 Juta sampai 5 Juta">3 Juta sampai 5 Juta</span> <span className="sn-num">1</span> <span className="sn-pct">100%</span></div>
                          <div className="sn-bar"><span data-w="100" style={{ background: "#10b981" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#f59e0b" }}></span> <span className="sn-opsi" title="2 Juta sampai 3 Juta">2 Juta sampai 3 Juta</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#f59e0b" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#8b5cf6" }}></span> <span className="sn-opsi" title="1 Juta sampai 2 Juta">1 Juta sampai 2 Juta</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#8b5cf6" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#ec4899" }}></span> <span className="sn-opsi" title="Dibawah 1 Juta">Dibawah 1 Juta</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#ec4899" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#06b6d4" }}></span> <span className="sn-opsi" title="Tidak Berpenghasilan">Tidak Berpenghasilan</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#06b6d4" }}></span></div>
                        </li>
                      </ul>
                    </div>
                    <footer className="sn-card-f"><span><i className="fa-solid fa-trophy"></i>Terbanyak: <b title="3 Juta sampai 5 Juta">3 Juta sampai 5 Juta</b></span></footer>
                  </article>
                  <article className="sn-card sn-ind">
                    <header className="sn-card-h">
                      <span className="sn-card-ic"><i className="fa-solid fa-user"></i></span>
                      <div className="sn-card-t">
                        <h3 title="Kepemilikan Kendaraan">Kepemilikan Kendaraan</h3>
                        <div className="sn-card-m"><span><i className="fa-solid fa-user-check"></i>1 responden</span> <span><i className="fa-solid fa-list-check"></i>Pilihan ganda</span></div>
                      </div>
                    </header>
                    <div className="sn-card-b">
                      <div className="sn-donut">
                        <canvas id="chart-3" aria-label="Grafik Kepemilikan Kendaraan" role="img"></canvas>
                        <div className="sn-donut-c"><b>1</b><small>responden</small></div>
                      </div>
                      <ul className="sn-list">
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#3b82f6" }}></span> <span className="sn-opsi" title="Mobil">Mobil</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#3b82f6" }}></span></div>
                        </li>
                        <li className="top">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#10b981" }}></span> <span className="sn-opsi" title="Sepeda Motor">Sepeda Motor</span> <span className="sn-num">1</span> <span className="sn-pct">100%</span></div>
                          <div className="sn-bar"><span data-w="100" style={{ background: "#10b981" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#f59e0b" }}></span> <span className="sn-opsi" title="Kapal Mesin">Kapal Mesin</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#f59e0b" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#8b5cf6" }}></span> <span className="sn-opsi" title="Perahu Kayu / Sampan">Perahu Kayu / Sampan</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#8b5cf6" }}></span></div>
                        </li>
                        <li className="">
                          <div className="sn-row"><span className="sn-dot" style={{ background: "#ec4899" }}></span> <span className="sn-opsi" title="Sepeda Ontel">Sepeda Ontel</span> <span className="sn-num">0</span> <span className="sn-pct">0%</span></div>
                          <div className="sn-bar"><span data-w="0" style={{ background: "#ec4899" }}></span></div>
                        </li>
                      </ul>
                    </div>
                    <footer className="sn-card-f"><span><i className="fa-solid fa-trophy"></i>Terbanyak: <b title="Sepeda Motor">Sepeda Motor</b></span> <span className="sn-cat" title="Satu responden dapat memilih lebih dari satu jawaban">% dari responden</span></footer>
                  </article>
                </div>
              </div>
            </div>
            <div className="sn-catatan">
              <i className="fa-solid fa-circle-info"></i>
              <div><b>Cara membaca:</b> persentase pada indikator <b>pilihan tunggal</b> dihitung dari total jawaban; pada indikator <b>pilihan ganda</b> dihitung dari jumlah responden, sehingga totalnya bisa lebih dari 100%. Sensus keluarga dihitung per kartu keluarga aktif; sensus individu per penduduk aktif. Data perorangan tidak ditampilkan.</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
