// Tampilan hasil konversi otomatis dari bundle: layanan/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <section className="ly-hero d-print-none">
          <div className="container">
            <nav className="ly-crumb" aria-label="breadcrumb"><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link> <span className="mx-1">/</span> Layanan</nav>
            <h1>Layanan &amp; Persyaratan</h1>
            <p className="lead">Cek persyaratan setiap layanan administrasi DESA sebelum mengurus surat, agar berkas Anda lengkap dan pelayanan lebih cepat.</p>
            <div className="ly-cari"><i className="fa-solid fa-magnifying-glass"></i> <input type="search" id="lyCari" className="form-control" placeholder="Cari layanan atau persyaratan (mis. domisili, KK, usaha)..." aria-label="Cari layanan" autoComplete="off" /></div>
            <div className="ly-chips"><span className="ly-chip"><i className="fa-solid fa-file-signature"></i>2 surat bisa diajukan online</span> <span className="ly-chip"><i className="fa-solid fa-building-columns"></i>4 layanan di kantor</span> <span className="ly-chip"><i className="fa-solid fa-hand-holding-dollar"></i>Tanpa biaya</span> <span className="ly-chip"><span className="ly-dot "></span>Kantor: Tutup hari ini</span></div>
          </div>
        </section>
        <div className="container ly-main mb-5 pb-3">
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="ly-panel p-3 p-md-4 mb-4 ly-alur-wrap">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                  <div>
                    <h2 className="ly-panel-h"><i className="fa-solid fa-route"></i>Alur Pengajuan Surat Online</h2>
                    <div className="ly-sub">Urus surat dari rumah melalui Layanan Mandiri, tanpa antre.</div>
                  </div>
                </div>
                <ol className="ly-alur p-0 m-0">
                  <li>
                    <div className="n">1</div>
                    <b>Masuk</b><span>Login Layanan Mandiri memakai NIK &amp; PIN dari pemerintah DESA.</span>
                  </li>
                  <li>
                    <div className="n">2</div>
                    <b>Ajukan</b><span>Pilih jenis surat lalu unggah foto berkas persyaratan.</span>
                  </li>
                  <li>
                    <div className="n">3</div>
                    <b>Verifikasi</b><span>Petugas memeriksa berkas &amp; memproses permohonan.</span>
                  </li>
                  <li>
                    <div className="n">4</div>
                    <b>Selesai</b><span>Pantau status permohonan hingga surat selesai.</span>
                  </li>
                </ol>
              </div>
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div className="ly-tabs" role="tablist" aria-label="Filter jenis layanan"><button type="button" className="aktif" data-filter="semua" role="tab" aria-selected="true">Semua<span className="c">6</span></button> <button type="button" data-filter="online" role="tab" aria-selected="false"><i className="fa-solid fa-globe me-1"></i>Surat Online<span className="c">2</span></button> <button type="button" data-filter="kantor" role="tab" aria-selected="false"><i className="fa-solid fa-building-columns me-1"></i>Layanan Kantor<span className="c">4</span></button></div>
                <div className="ly-sub" id="lyHitung" aria-live="polite"></div>
              </div>
              <div className="ly-grid" id="lyGrid">
                <article className="ly-card" id="surat-4" data-tipe="online" data-cari="keterangan kurang mampu dapat diajukan secara online melalui layanan mandiri, lalu pantau statusnya dari rumah. ">
                  <div className="ly-card-top">
                    <div className="ly-ikon online"><i className="fa-solid fa-file-signature"></i></div>
                    <div style={{ minWidth: "0" }}>
                      <h3 className="ly-nama">Keterangan Kurang Mampu</h3>
                      <div className="d-flex flex-wrap gap-1"><span className="ly-badge online"><i className="fa-solid fa-globe"></i>Bisa online</span> <span className="ly-badge biaya"><i className="fa-solid fa-tag"></i>Gratis</span></div>
                    </div>
                  </div>
                  <div className="ly-desk">Dapat diajukan secara online melalui Layanan Mandiri, lalu pantau statusnya dari rumah.</div>
                  <ul className="ly-syarat-mini">
                    <li className="kosong">Persyaratan belum diisi, tanyakan ke petugas.</li>
                  </ul>
                  <div className="ly-card-f"><button type="button" className="btn btn-primary flex-fill ly-buka" data-kunci="surat-4"><i className="fa-solid fa-list-check me-1"></i>Lihat Persyaratan</button> <Link to="/login" className="btn btn-outline-primary" title="Ajukan online lewat Layanan Mandiri"><i className="fa-solid fa-paper-plane me-1"></i>Ajukan</Link></div>
                </article>
                <article className="ly-card" id="surat-3" data-tipe="online" data-cari="surat keterangan domisili dapat diajukan secara online melalui layanan mandiri, lalu pantau statusnya dari rumah. foto ktp asli fotokopi kartu keluarga">
                  <div className="ly-card-top">
                    <div className="ly-ikon online"><i className="fa-solid fa-file-signature"></i></div>
                    <div style={{ minWidth: "0" }}>
                      <h3 className="ly-nama">Surat Keterangan Domisili</h3>
                      <div className="d-flex flex-wrap gap-1"><span className="ly-badge online"><i className="fa-solid fa-globe"></i>Bisa online</span> <span className="ly-badge biaya"><i className="fa-solid fa-tag"></i>Gratis</span></div>
                    </div>
                  </div>
                  <div className="ly-desk">Dapat diajukan secara online melalui Layanan Mandiri, lalu pantau statusnya dari rumah.</div>
                  <ul className="ly-syarat-mini">
                    <li><i className="fa-solid fa-circle-check"></i><span>Foto KTP Asli</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>Fotokopi Kartu Keluarga</span></li>
                  </ul>
                  <div className="ly-card-f"><button type="button" className="btn btn-primary flex-fill ly-buka" data-kunci="surat-3"><i className="fa-solid fa-list-check me-1"></i>Lihat Persyaratan</button> <Link to="/login" className="btn btn-outline-primary" title="Ajukan online lewat Layanan Mandiri"><i className="fa-solid fa-paper-plane me-1"></i>Ajukan</Link></div>
                </article>
                <article className="ly-card" id="layanan-2" data-tipe="kantor" data-cari="kartu keluarga (kk) penerbitan kartu keluarga baru, perubahan data, atau karena hilang/rusak. pengantar rt/rw kk lama akta nikah/lahir">
                  <div className="ly-card-top">
                    <div className="ly-ikon kantor"><i className="fa-solid fa-users"></i></div>
                    <div style={{ minWidth: "0" }}>
                      <h3 className="ly-nama">Kartu Keluarga (KK)</h3>
                      <div className="d-flex flex-wrap gap-1"><span className="ly-badge kantor"><i className="fa-solid fa-building-columns"></i>Di kantor desa</span> <span className="ly-badge biaya"><i className="fa-solid fa-tag"></i>Gratis</span></div>
                    </div>
                  </div>
                  <div className="ly-desk">Penerbitan Kartu Keluarga baru, perubahan data, atau karena hilang/rusak.</div>
                  <ul className="ly-syarat-mini">
                    <li><i className="fa-solid fa-circle-check"></i><span>Pengantar RT/RW</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>KK Lama</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>Akta Nikah/Lahir</span></li>
                  </ul>
                  <div className="ly-card-f"><button type="button" className="btn btn-primary flex-fill ly-buka" data-kunci="layanan-2"><i className="fa-solid fa-list-check me-1"></i>Lihat Persyaratan</button></div>
                </article>
                <article className="ly-card" id="layanan-1" data-tipe="kantor" data-cari="pembuatan ktp layanan pengantar permohonan kartu tanda penduduk baru atau perpanjangan. fotokopi kk ktp lama (jika ada) foto 3x4">
                  <div className="ly-card-top">
                    <div className="ly-ikon kantor"><i className="fa-solid fa-id-card"></i></div>
                    <div style={{ minWidth: "0" }}>
                      <h3 className="ly-nama">Pembuatan KTP</h3>
                      <div className="d-flex flex-wrap gap-1"><span className="ly-badge kantor"><i className="fa-solid fa-building-columns"></i>Di kantor desa</span> <span className="ly-badge biaya"><i className="fa-solid fa-tag"></i>Gratis</span></div>
                    </div>
                  </div>
                  <div className="ly-desk">Layanan pengantar permohonan Kartu Tanda Penduduk baru atau perpanjangan.</div>
                  <ul className="ly-syarat-mini">
                    <li><i className="fa-solid fa-circle-check"></i><span>Fotokopi KK</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>KTP Lama (jika ada)</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>Foto 3x4</span></li>
                  </ul>
                  <div className="ly-card-f"><button type="button" className="btn btn-primary flex-fill ly-buka" data-kunci="layanan-1"><i className="fa-solid fa-list-check me-1"></i>Lihat Persyaratan</button></div>
                </article>
                <article className="ly-card" id="layanan-4" data-tipe="kantor" data-cari="surat keterangan tidak mampu surat keterangan untuk mendapatkan bantuan sosial atau keringanan biaya pendidikan. ktp kk surat pengantar rt/rw">
                  <div className="ly-card-top">
                    <div className="ly-ikon kantor"><i className="fa-solid fa-hand-holding-heart"></i></div>
                    <div style={{ minWidth: "0" }}>
                      <h3 className="ly-nama">Surat Keterangan Tidak Mampu</h3>
                      <div className="d-flex flex-wrap gap-1"><span className="ly-badge kantor"><i className="fa-solid fa-building-columns"></i>Di kantor desa</span> <span className="ly-badge biaya"><i className="fa-solid fa-tag"></i>Gratis</span></div>
                    </div>
                  </div>
                  <div className="ly-desk">Surat keterangan untuk mendapatkan bantuan sosial atau keringanan biaya pendidikan.</div>
                  <ul className="ly-syarat-mini">
                    <li><i className="fa-solid fa-circle-check"></i><span>KTP</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>KK</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>Surat Pengantar RT/RW</span></li>
                  </ul>
                  <div className="ly-card-f"><button type="button" className="btn btn-primary flex-fill ly-buka" data-kunci="layanan-4"><i className="fa-solid fa-list-check me-1"></i>Lihat Persyaratan</button></div>
                </article>
                <article className="ly-card" id="layanan-3" data-tipe="kantor" data-cari="surat keterangan usaha surat keterangan bagi warga yang memiliki usaha untuk keperluan perbankan/ijin. ktp kk surat pengantar rt/rw">
                  <div className="ly-card-top">
                    <div className="ly-ikon kantor"><i className="fa-solid fa-store"></i></div>
                    <div style={{ minWidth: "0" }}>
                      <h3 className="ly-nama">Surat Keterangan Usaha</h3>
                      <div className="d-flex flex-wrap gap-1"><span className="ly-badge kantor"><i className="fa-solid fa-building-columns"></i>Di kantor desa</span> <span className="ly-badge biaya"><i className="fa-solid fa-tag"></i>Gratis</span></div>
                    </div>
                  </div>
                  <div className="ly-desk">Surat keterangan bagi warga yang memiliki usaha untuk keperluan perbankan/ijin.</div>
                  <ul className="ly-syarat-mini">
                    <li><i className="fa-solid fa-circle-check"></i><span>KTP</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>KK</span></li>
                    <li><i className="fa-solid fa-circle-check"></i><span>Surat Pengantar RT/RW</span></li>
                  </ul>
                  <div className="ly-card-f"><button type="button" className="btn btn-primary flex-fill ly-buka" data-kunci="layanan-3"><i className="fa-solid fa-list-check me-1"></i>Lihat Persyaratan</button></div>
                </article>
              </div>
              <div className="ly-panel ly-kosong mt-2" id="lyTidakAda" hidden><i className="fa-solid fa-magnifying-glass"></i>Tidak ada layanan yang cocok. Coba kata kunci lain atau hubungi kantor DESA.</div>
              <div className="ly-note p-3 mt-4 d-flex gap-3 align-items-start">
                <i className="fa-solid fa-shield-halved fs-5 mt-1"></i>
                <div><b>Pelayanan bersih &amp; transparan.</b> Siapkan dokumen asli saat datang ke kantor. Jika ada pungutan di luar ketentuan, laporkan melalui <Link to="/pengaduan" className="fw-bold">Pengaduan Masyarakat</Link>.</div>
              </div>
            </div>
            <div className="col-lg-4">
              <aside className="ly-side">
                <div className="ly-panel p-3">
                  <h2 className="ly-panel-h mb-2"><i className="fa-regular fa-clock"></i>Jam Pelayanan</h2>
                  <div className="ly-status tutup mb-2"><span className="ly-dot "></span>Sedang tutup · <span className="fw-semibold">Tutup hari ini</span></div>
                  <table className="ly-jam">
                    <tbody>
                      <tr className="">
                        <td>Senin</td>
                        <td className="text-end">08:00 – 16:00</td>
                      </tr>
                      <tr className="">
                        <td>Selasa</td>
                        <td className="text-end">08:00 – 16:00</td>
                      </tr>
                      <tr className="">
                        <td>Rabu</td>
                        <td className="text-end">08:00 – 16:00</td>
                      </tr>
                      <tr className="">
                        <td>Kamis</td>
                        <td className="text-end">08:00 – 16:00</td>
                      </tr>
                      <tr className="">
                        <td>Jumat</td>
                        <td className="text-end">08:00 – 16:00</td>
                      </tr>
                      <tr className="ini">
                        <td>Sabtu</td>
                        <td className="text-end"><span className="libur">Libur</span></td>
                      </tr>
                      <tr className="">
                        <td>Minggu</td>
                        <td className="text-end"><span className="libur">Libur</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="ly-panel p-3 ly-kontak">
                  <h2 className="ly-panel-h mb-1"><i className="fa-solid fa-headset"></i>Butuh Bantuan?</h2>
                  <a href="https://wa.me/62887433130861?text=Halo%20admin%20DESA%2C%20saya%20ingin%20bertanya%20tentang%20layanan%20administrasi." target="_blank" rel="noopener"><i className="fa-brands fa-whatsapp"></i><span><b>WhatsApp</b><br />62887433130861</span></a> <a href="tel:62887433130861"><i className="fa-solid fa-phone"></i><span><b>Telepon</b><br />62887433130861</span></a> <a href="mailto:solehudinz3692@gmail.com"><i className="fa-regular fa-envelope"></i><span><b>Email</b><br />solehudinz3692@gmail.com</span></a> <a href="https://www.google.com/maps?q=-6.102504, 106.532593" target="_blank" rel="noopener"><i className="fa-solid fa-location-dot"></i><span><b>Kantor Desa</b><br />Tanjakan Mekar RT.12/RW.5<br /><small className="text-primary">Buka peta →</small></span></a>
                </div>
                <div className="ly-panel ly-cta p-3">
                  <h2 className="ly-panel-h text-white mb-1"><i className="fa-solid fa-mobile-screen-button text-white"></i>Layanan Mandiri</h2>
                  <p className="mb-3">Ajukan surat online dan pantau statusnya kapan saja. Belum punya PIN? Hubungi pemerintah DESA.</p>
                  <Link to="/login" className="btn btn-light w-100 text-success"><i className="fa-solid fa-right-to-bracket me-1"></i>Login Layanan Mandiri</Link>
                </div>
              </aside>
            </div>
          </div>
        </div>
        <div className="modal fade" id="lyModal" tabIndex="-1" aria-labelledby="lymJudul" aria-hidden="true">
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
            <div className="modal-content shadow-lg">
              <div className="modal-header">
                <div className="d-flex gap-3 align-items-start" style={{ minWidth: "0" }}>
                  <div className="ly-ikon" id="lymIkon"><i className="fa-solid fa-file"></i></div>
                  <div style={{ minWidth: "0" }}>
                    <h5 className="modal-title fw-bold mb-1" id="lymJudul" style={{ fontSize: "1.05rem" }}>Detail Layanan</h5>
                    <div className="d-flex flex-wrap gap-1" id="lymBadge"></div>
                  </div>
                </div>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
              </div>
              <div className="modal-body">
                <p className="ly-desk mb-0" id="lymDesk" style={{ WebkitLineclamp: "unset" }}></p>
                <div className="lym-label"><i className="fa-solid fa-folder-open"></i>Persyaratan &amp; dokumen</div>
                <ol className="lym-syarat" id="lymSyarat"></ol>
                <div className="lym-label"><i className="fa-solid fa-route"></i>Alur</div>
                <ol className="lym-alur" id="lymAlur"></ol>
                <div className="lym-info mt-2">
                  <div><small>Biaya</small><span id="lymBiaya">Gratis</span></div>
                  <div><small>Cara pengajuan</small><span id="lymCara">-</span></div>
                </div>
              </div>
              <div className="modal-footer"><button type="button" className="btn btn-light border" id="lymSalin"><i className="fa-regular fa-copy me-1"></i>Salin Persyaratan</button> <Link to="/layanan" target="_blank" rel="noopener" className="btn btn-success" id="lymWa"><i className="fa-brands fa-whatsapp me-1"></i>Tanya Petugas</Link> <Link to="/login" className="btn btn-primary" id="lymAjukan"><i className="fa-solid fa-paper-plane me-1"></i>Ajukan Online</Link></div>
            </div>
          </div>
        </div>
      </main>
      <script type="application/json" id="lyData" dangerouslySetInnerHTML={{ __html: "{\"surat-4\":{\"kunci\":\"surat-4\",\"tipe\":\"online\",\"nama\":\"Keterangan Kurang Mampu\",\"deskripsi\":\"Dapat diajukan secara online melalui Layanan Mandiri, lalu pantau statusnya dari rumah.\",\"syarat\":[],\"prosedur\":[],\"biaya\":\"Gratis\",\"icon\":\"fa-file-signature\"},\"surat-3\":{\"kunci\":\"surat-3\",\"tipe\":\"online\",\"nama\":\"Surat Keterangan Domisili\",\"deskripsi\":\"Dapat diajukan secara online melalui Layanan Mandiri, lalu pantau statusnya dari rumah.\",\"syarat\":[\"Foto KTP Asli\",\"Fotokopi Kartu Keluarga\"],\"prosedur\":[],\"biaya\":\"Gratis\",\"icon\":\"fa-file-signature\"},\"layanan-2\":{\"kunci\":\"layanan-2\",\"tipe\":\"kantor\",\"nama\":\"Kartu Keluarga (KK)\",\"deskripsi\":\"Penerbitan Kartu Keluarga baru, perubahan data, atau karena hilang\\/rusak.\",\"syarat\":[\"Pengantar RT\\/RW\",\"KK Lama\",\"Akta Nikah\\/Lahir\"],\"prosedur\":[],\"biaya\":\"Gratis\",\"icon\":\"fa-users\"},\"layanan-1\":{\"kunci\":\"layanan-1\",\"tipe\":\"kantor\",\"nama\":\"Pembuatan KTP\",\"deskripsi\":\"Layanan pengantar permohonan Kartu Tanda Penduduk baru atau perpanjangan.\",\"syarat\":[\"Fotokopi KK\",\"KTP Lama (jika ada)\",\"Foto 3x4\"],\"prosedur\":[],\"biaya\":\"Gratis\",\"icon\":\"fa-id-card\"},\"layanan-4\":{\"kunci\":\"layanan-4\",\"tipe\":\"kantor\",\"nama\":\"Surat Keterangan Tidak Mampu\",\"deskripsi\":\"Surat keterangan untuk mendapatkan bantuan sosial atau keringanan biaya pendidikan.\",\"syarat\":[\"KTP\",\"KK\",\"Surat Pengantar RT\\/RW\"],\"prosedur\":[],\"biaya\":\"Gratis\",\"icon\":\"fa-hand-holding-heart\"},\"layanan-3\":{\"kunci\":\"layanan-3\",\"tipe\":\"kantor\",\"nama\":\"Surat Keterangan Usaha\",\"deskripsi\":\"Surat keterangan bagi warga yang memiliki usaha untuk keperluan perbankan\\/ijin.\",\"syarat\":[\"KTP\",\"KK\",\"Surat Pengantar RT\\/RW\"],\"prosedur\":[],\"biaya\":\"Gratis\",\"icon\":\"fa-store\"}}" }} />
    </>
  );
}
