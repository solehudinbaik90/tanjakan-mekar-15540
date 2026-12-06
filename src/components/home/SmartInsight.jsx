// Bagian beranda: SmartInsight (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { h } from '@/utils/inlineHandlers';

export default function SmartInsight() {
  return (
    <section className="section si-section">
      <div className="si-wrap">
        <h2 className="si-main-title">SMART INSIGHT</h2>
        <div className="si-tabs"><button type="button" className="si-tab-btn active" data-si-tab="ringkasan">Ringkasan</button> <button type="button" className="si-tab-btn" data-si-tab="grafik">Grafik</button> <button type="button" className="si-tab-btn" data-si-tab="surat">Surat</button> <button type="button" className="si-tab-btn" data-si-tab="artikel">Artikel</button></div>
        <div className="si-tab-pane active" id="si-pane-ringkasan">
          <div className="si-stat-row">
            <div className="si-stat-card">
              <div className="si-stat-head"><i className="fa-solid fa-users"></i> Total</div>
              <div className="si-stat-body">
                <div className="si-stat-num">868</div>
                <div className="si-stat-unit">Jiwa</div>
              </div>
              <div className="si-stat-foot">Data Per 05 Desember 2026</div>
            </div>
            <div className="si-stat-card">
              <div className="si-stat-head"><i className="fa-solid fa-user"></i> Produktif</div>
              <div className="si-stat-body">
                <div className="si-stat-num">71.0%</div>
                <div className="si-stat-unit">616 Jiwa</div>
              </div>
              <div className="si-stat-foot">Persentase dari total penduduk</div>
            </div>
            <div className="si-stat-card">
              <div className="si-stat-head"><i className="fa-solid fa-person-cane"></i> Lansia</div>
              <div className="si-stat-body">
                <div className="si-stat-num">3.5%</div>
                <div className="si-stat-unit">30 Jiwa</div>
              </div>
              <div className="si-stat-foot">Perlu perhatian khusus</div>
            </div>
            <div className="si-stat-card">
              <div className="si-stat-head"><i className="fa-solid fa-arrow-trend-up"></i> Tumbuh</div>
              <div className="si-stat-body">
                <div className="si-stat-num" style={{ color: "#e8fff5" }}>0</div>
                <div className="si-stat-unit">Jiwa (Bulan Ini)</div>
              </div>
              <div className="si-stat-foot">Pertambahan sebesar 0 jiwa</div>
            </div>
          </div>
          <div className="si-two-col">
            <div className="si-box">
              <h6 className="si-box-title">Perkembangan Penduduk (3 Bulan Terakhir)</h6>
              <div className="si-tgeser-hint"><i className="fa-solid fa-hand-pointer"></i> Geser tabel ke kanan/kiri</div>
              <div className="table-responsive si-tgeser">
                <table className="si-table si-table-3bln">
                  <thead>
                    <tr>
                      <th className="si-sticky">Kategori</th>
                      <th className="text-center">Bulan Ini<span className="si-th-bln">Des 2026</span><span className="si-th-rentang">01 Des – 31 Des</span></th>
                      <th className="text-center">Bulan Lalu<span className="si-th-bln">Nov 2026</span><span className="si-th-rentang">01 Nov – 30 Nov</span></th>
                      <th className="text-center">2 Bulan Lalu<span className="si-th-bln">Okt 2026</span><span className="si-th-rentang">01 Okt – 31 Okt</span></th>
                      <th className="text-center">Perubahan<span className="si-th-bln">vs bulan lalu</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="si-sticky">Kelahiran</td>
                      <td className="text-center">0</td>
                      <td className="text-center">0</td>
                      <td className="text-center">0</td>
                      <td className="text-center si-delta ">0</td>
                    </tr>
                    <tr>
                      <td className="si-sticky">Kematian</td>
                      <td className="text-center">0</td>
                      <td className="text-center">0</td>
                      <td className="text-center">0</td>
                      <td className="text-center si-delta ">0</td>
                    </tr>
                    <tr>
                      <td className="si-sticky">Masuk</td>
                      <td className="text-center">0</td>
                      <td className="text-center">0</td>
                      <td className="text-center">0</td>
                      <td className="text-center si-delta ">0</td>
                    </tr>
                    <tr>
                      <td className="si-sticky">Pindah</td>
                      <td className="text-center">0</td>
                      <td className="text-center">0</td>
                      <td className="text-center">0</td>
                      <td className="text-center si-delta ">0</td>
                    </tr>
                    <tr className="si-total-row">
                      <td className="si-sticky">Total Pertumbuhan</td>
                      <td className="text-center fw-bold">0</td>
                      <td className="text-center fw-bold">0</td>
                      <td className="text-center fw-bold">0</td>
                      <td className="text-center si-delta ">0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="si-box">
              <h6 className="si-box-title">Insight Cepat</h6>
              <div className="si-insight-list">
                <div className="si-insight-item"><i className="fa-solid fa-arrow-up text-success"></i> <span>Pertumbuhan penduduk bulan ini tercatat Pertambahan sebesar 0 jiwa, naik 0 jiwa dari bulan lalu.</span></div>
                <div className="si-insight-item"><i className="fa-solid fa-baby text-primary"></i> <span>Terdapat 0 kelahiran baru, menunjukkan regenerasi penduduk yang perlu diperhatikan.</span></div>
                <div className="si-insight-item"><i className="fa-solid fa-briefcase text-warning"></i> <span>Dominasi usia produktif sebesar 71.0% merupakan potensi besar bagi tenaga kerja lokal dan pengembangan ekonomi desa.</span></div>
                <div className="si-insight-item"><i className="fa-solid fa-heart text-danger"></i> <span>Populasi lansia mencapai 3.5% (30 jiwa), memerlukan perhatian lebih pada program jaminan kesehatan sosial.</span></div>
                <div className="si-insight-item"><i className="fa-solid fa-envelope text-info"></i> <span>Aktivitas administrasi mencatat 0 dokumen pelayanan surat pada bulan ini.</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="si-tab-pane" id="si-pane-grafik">
          <div className="si-two-col si-two-col-wide">
            <div className="si-box">
              <div className="d-flex flex-wrap justify-content-between align-items-center mb-2">
                <h6 className="si-box-title mb-0">Perkembangan Penduduk</h6>
                <div className="si-period-btns"><button type="button" className="si-period-btn" data-bulan="2">2 Bln</button> <button type="button" className="si-period-btn" data-bulan="3">3 Bln</button> <button type="button" className="si-period-btn active" data-bulan="6">6 Bln</button> <button type="button" className="si-period-btn" data-bulan="12">1 Thn</button> <button type="button" className="si-period-btn" data-bulan="99">Semua</button></div>
              </div>
              <button type="button" className="si-download-btn" onClick={h("siDownloadChart('siChartPenduduk','Grafik-Perkembangan-Penduduk')")}><i className="fa-solid fa-download me-1"></i> Download Grafik JPG</button>
              <div className="si-chart-wrap">
                <canvas id="siChartPenduduk" height="230"></canvas>
              </div>
            </div>
            <div className="si-box">
              <h6 className="si-box-title">Distribusi Usia</h6>
              <p className="text-center small text-muted mb-2">Distribusi Usia Penduduk</p>
              <div className="si-chart-wrap" style={{ maxHeight: "230px" }}>
                <canvas id="siChartUsia" height="220"></canvas>
              </div>
            </div>
          </div>
          <h6 className="si-box-title mt-4 mb-3"><i className="fa-solid fa-trophy text-warning me-1"></i> Top Inputer</h6>
          <div className="si-inputer-grid">
            <div className="si-box si-inputer-box">
              <h6 className="si-box-title small"><i className="fa-solid fa-user-plus text-danger me-1"></i> Inputer Penduduk Terbanyak</h6>
              <table className="si-table si-table-compact">
                <thead>
                  <tr>
                    <th width="10%">No</th>
                    <th>Nama Petugas</th>
                    <th className="text-end">Input</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Administrator Super</td>
                    <td className="text-end fw-bold">3</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="si-box si-inputer-box">
              <h6 className="si-box-title small"><i className="fa-solid fa-house text-danger me-1"></i> Inputer Keluarga Terbanyak</h6>
              <table className="si-table si-table-compact">
                <thead>
                  <tr>
                    <th width="10%">No</th>
                    <th>Nama Petugas</th>
                    <th className="text-end">Input</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan="3" className="text-center text-muted small py-3">Belum ada data</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="si-box si-inputer-box">
              <h6 className="si-box-title small"><i className="fa-solid fa-user-pen text-primary me-1"></i> Updater Penduduk Terbanyak</h6>
              <table className="si-table si-table-compact">
                <thead>
                  <tr>
                    <th width="10%">No</th>
                    <th>Nama Petugas</th>
                    <th className="text-end">Update</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Administrator Super</td>
                    <td className="text-end fw-bold">9</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="si-box si-inputer-box">
              <h6 className="si-box-title small"><i className="fa-solid fa-house-chimney-user text-primary me-1"></i> Updater Keluarga Terbanyak</h6>
              <table className="si-table si-table-compact">
                <thead>
                  <tr>
                    <th width="10%">No</th>
                    <th>Nama Petugas</th>
                    <th className="text-end">Update</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan="3" className="text-center text-muted small py-3">Belum ada data</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="si-tab-pane" id="si-pane-surat">
          <div className="si-two-col si-two-col-wide">
            <div>
              <h6 className="si-box-title">Perkembangan Layanan Surat</h6>
              <div className="si-surat-grid">
                <div className="si-stat-card sm">
                  <div className="si-stat-head">Hari Ini</div>
                  <div className="si-stat-body">
                    <div className="si-stat-num">0</div>
                    <div className="si-stat-unit">Surat</div>
                  </div>
                </div>
                <div className="si-stat-card sm">
                  <div className="si-stat-head">Minggu Ini</div>
                  <div className="si-stat-body">
                    <div className="si-stat-num">0</div>
                    <div className="si-stat-unit">Surat</div>
                  </div>
                </div>
                <div className="si-stat-card sm">
                  <div className="si-stat-head">Bulan Ini</div>
                  <div className="si-stat-body">
                    <div className="si-stat-num">0</div>
                    <div className="si-stat-unit">Surat</div>
                  </div>
                </div>
                <div className="si-stat-card sm">
                  <div className="si-stat-head">Tahun Ini</div>
                  <div className="si-stat-body">
                    <div className="si-stat-num">3</div>
                    <div className="si-stat-unit">Surat</div>
                  </div>
                </div>
                <div className="si-stat-card sm muted">
                  <div className="si-stat-head">Kemarin</div>
                  <div className="si-stat-body">
                    <div className="si-stat-num">0</div>
                    <div className="si-stat-unit">Surat</div>
                  </div>
                </div>
                <div className="si-stat-card sm muted">
                  <div className="si-stat-head">Minggu Lalu</div>
                  <div className="si-stat-body">
                    <div className="si-stat-num">0</div>
                    <div className="si-stat-unit">Surat</div>
                  </div>
                </div>
                <div className="si-stat-card sm muted">
                  <div className="si-stat-head">Bulan Lalu</div>
                  <div className="si-stat-body">
                    <div className="si-stat-num">0</div>
                    <div className="si-stat-unit">Surat</div>
                  </div>
                </div>
                <div className="si-stat-card sm muted">
                  <div className="si-stat-head">Tahun Lalu</div>
                  <div className="si-stat-body">
                    <div className="si-stat-num">0</div>
                    <div className="si-stat-unit">Surat</div>
                  </div>
                </div>
              </div>
              <div className="si-total-banner">
                <div className="small text-uppercase">Total Surat Tercetak</div>
                <div className="si-total-banner-num">3</div>
                <div className="small">Surat</div>
              </div>
              <h6 className="si-box-title mt-4">Tren Layanan Surat</h6>
              <div className="si-period-btns mb-2"><button type="button" className="si-period-btn" data-bulan-surat="2">2 Bln</button> <button type="button" className="si-period-btn" data-bulan-surat="3">3 Bln</button> <button type="button" className="si-period-btn active" data-bulan-surat="6">6 Bln</button> <button type="button" className="si-period-btn" data-bulan-surat="12">1 Thn</button> <button type="button" className="si-period-btn" data-bulan-surat="99">Semua</button></div>
              <button type="button" className="si-download-btn" onClick={h("siDownloadChart('siChartSurat','Grafik-Tren-Layanan-Surat')")}><i className="fa-solid fa-download me-1"></i> Download Grafik JPG</button>
              <div className="si-chart-wrap">
                <canvas id="siChartSurat" height="220"></canvas>
              </div>
            </div>
            <div>
              <h6 className="si-box-title">5 Surat Terbaru</h6>
              <div className="si-list-box">
                <div className="si-list-item">
                  <i className="fa-regular fa-file-lines text-primary"></i>
                  <div>
                    <div className="si-list-title">Surat Keterangan Domisili</div>
                    <div className="si-list-sub">23 Jul 2026, 10:54</div>
                  </div>
                </div>
                <div className="si-list-item">
                  <i className="fa-regular fa-file-lines text-primary"></i>
                  <div>
                    <div className="si-list-title">Surat Keterangan Domisili</div>
                    <div className="si-list-sub">23 Jul 2026, 10:42</div>
                  </div>
                </div>
                <div className="si-list-item">
                  <i className="fa-regular fa-file-lines text-primary"></i>
                  <div>
                    <div className="si-list-title">Surat Keterangan Domisili</div>
                    <div className="si-list-sub">23 Jul 2026, 10:28</div>
                  </div>
                </div>
              </div>
              <h6 className="si-box-title mt-4">5 Surat Terpopuler</h6>
              <div className="si-list-box">
                <div className="si-list-item">
                  <i className="fa-solid fa-star text-warning"></i>
                  <div className="flex-grow-1">
                    <div className="si-list-title">Surat Keterangan Domisili</div>
                  </div>
                  <span className="si-count-badge">3 Surat</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="si-tab-pane" id="si-pane-artikel">
          <h6 className="si-box-title">Statistik Artikel</h6>
          <div className="si-two-col si-two-col-wide mb-3">
            <div className="si-stat-card">
              <div className="si-stat-head">Total Artikel</div>
              <div className="si-stat-body">
                <div className="si-stat-num">7</div>
                <div className="si-stat-unit">Dibuat</div>
              </div>
            </div>
            <div className="si-stat-card">
              <div className="si-stat-head">Aktif</div>
              <div className="si-stat-body">
                <div className="si-stat-num">7</div>
                <div className="si-stat-unit">Status Aktif</div>
              </div>
            </div>
          </div>
          <div className="si-two-col si-two-col-wide">
            <div>
              <h6 className="si-box-title">Tren Artikel per Bulan</h6>
              <div className="si-chart-wrap">
                <canvas id="siChartArtikel" height="230"></canvas>
              </div>
            </div>
            <div>
              <div className="si-box mb-3">
                <h6 className="si-box-title small"><i className="fa-regular fa-calendar me-1"></i> Rentang Posting</h6>
                <div className="small">Awal : <b>28 Apr 2026</b></div>
                <div className="small">Terakhir : <b>31 Mei 2026</b></div>
              </div>
              <div className="si-box mb-3">
                <h6 className="si-box-title small"><i className="fa-solid fa-star text-warning me-1"></i> 5 Bulan Terakhir</h6>
                <ol className="si-ranked-list">
                  <li>Mei 2026 — <b>6 artikel</b></li>
                  <li>Apr 2026 — <b>1 artikel</b></li>
                </ol>
              </div>
              <div className="si-box">
                <h6 className="si-box-title small"><i className="fa-solid fa-fire text-danger me-1"></i> 5 Bulan Teraktif</h6>
                <ol className="si-ranked-list">
                  <li>Mei 2026 — <b>6 artikel</b></li>
                  <li>Apr 2026 — <b>1 artikel</b></li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
