// Tampilan hasil konversi otomatis dari bundle: cek_surat/index.html
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <header className="cs-hero">
        <div className="container">
          <div className="cs-top"><a className="cs-brand" href="/index.php"> <img src="/assets/img/logo.png" alt="Logo Desa Tanjakan Mekar" onError={h("this.remove()")} /> <span style={{ minWidth: "0" }}><b>Pemerintah Desa Tanjakan Mekar</b><small>Kec. Rajeg, Kab. Tangerang</small></span> </a> <a className="cs-btn-back" href="/index.php"><i className="fa-solid fa-house"></i><span className="t">Kembali ke Website</span></a></div>
          <div className="cs-judul">
            <div className="ik"><i className="fa-solid fa-shield-halved"></i></div>
            <h1>Cek Keaslian Surat</h1>
            <p>Pastikan surat yang Anda terima benar-benar diterbitkan oleh Pemerintah Desa Tanjakan Mekar. Pindai QR Code pada surat atau ketik kode verifikasinya.</p>
          </div>
        </div>
      </header>
      <main className="container cs-wrap" style={{ maxWidth: "920px" }}>
        <section className="cs-card p-3 p-md-4 mb-4">
          <form className="cs-form" method="get" autoComplete="off"> <input name="kode" maxLength="16" placeholder="Contoh: 3F9A1C0B7E2D" defaultValue="" aria-label="Kode verifikasi surat" required /> <button type="submit"><i className="fa-solid fa-magnifying-glass me-1"></i>Cek Surat</button> </form>
          <div className="small text-secondary mt-2"><i className="fa-regular fa-lightbulb me-1"></i>Kode verifikasi tercetak di bawah QR Code pada bagian tanda tangan surat (12 karakter huruf &amp; angka).</div>
        </section>
        <section className="cs-card p-3 p-md-4 mb-4">
          <div className="cs-sec-h"><i className="fa-solid fa-fingerprint"></i>Mengapa surat elektronik tidak bisa dipalsukan?</div>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="cs-fitur">
                <i className="fa-solid fa-database"></i>
                <div><b>Kode asli tersimpan di database desa</b><span>Setiap surat yang terbit mendapat kode unik acak. Kode hanya dibuat oleh sistem saat surat disetujui, bukan oleh pemohon.</span></div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="cs-fitur">
                <i className="fa-solid fa-qrcode"></i>
                <div><b>QR Code menuju halaman resmi</b><span>QR pada surat membuka halaman ini di situs resmi desa. Pastikan alamat situs di browser benar.</span></div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="cs-fitur">
                <i className="fa-solid fa-user-shield"></i>
                <div><b>Data pribadi tetap aman</b><span>Hasil pemeriksaan hanya menampilkan data ringkas; nama disamarkan dan NIK/alamat tidak ditampilkan.</span></div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="cs-fitur">
                <i className="fa-solid fa-file-signature"></i>
                <div><b>Melalui persetujuan berjenjang</b><span>Surat baru bisa dicetak setelah diverifikasi petugas dan disetujui pejabat yang berwenang.</span></div>
              </div>
            </div>
          </div>
        </section>
        <section className="cs-card p-3 p-md-4 mb-4">
          <div className="cs-sec-h"><i className="fa-solid fa-route"></i>Cara mengajukan surat</div>
          <div id="csWarga">
            <div className="mb-3"><span className="cs-pill"><i className="fa-solid fa-house-laptop"></i>Online dari rumah, 24 jam</span></div>
            <ol className="cs-step">
              <li><b>Login Layanan Mandiri</b><span>Masuk dengan NIK dan PIN. Belum punya akun? Daftar di halaman login lalu tunggu persetujuan pemerintah desa.</span></li>
              <li><b>Pilih jenis surat</b><span>Buka menu Pengajuan Surat dan pilih surat yang dibutuhkan. Cek dulu persyaratannya di halaman Layanan.</span></li>
              <li><b>Isi keperluan &amp; unggah berkas</b><span>Tuliskan keperluan dengan jelas dan unggah foto dokumen persyaratan (KTP, KK, dll.).</span></li>
              <li><b>Pantau status persetujuan</b><span>Status tampil jelas, misalnya menunggu persetujuan RT/RW, verifikasi petugas, atau tanda tangan Kepala Desa.</span></li>
              <li><b>Cetak surat</b><span>Setelah berstatus <b className="d-inline text-success">Selesai</b>, surat dapat dicetak/diunduh lengkap dengan nomor, tanda tangan, dan QR verifikasi.</span></li>
            </ol>
          </div>
          <div className="cs-aksi d-flex flex-wrap gap-2 mt-4"><a className="btn btn-primary" href="/login.php"><i className="fa-solid fa-right-to-bracket me-1"></i>Login Layanan Mandiri</a> <a className="btn btn-outline-primary" href="/layanan.php"><i className="fa-solid fa-list-check me-1"></i>Persyaratan Layanan</a> <a className="btn btn-light border" href="/index.php"><i className="fa-solid fa-arrow-left me-1"></i>Kembali ke Website</a></div>
        </section>
        <section className="cs-card p-3 p-md-4">
          <div className="cs-sec-h"><i className="fa-solid fa-headset"></i>Butuh bantuan?</div>
          <div className="row g-2 small">
            <div className="col-md-5"><i className="fa-solid fa-location-dot text-secondary me-2"></i>Desa Tanjakan Mekar RT.12/RW.5</div>
            <div className="col-md-3"><i className="fa-solid fa-phone text-secondary me-2"></i>0887433130861</div>
            <div className="col-md-4 text-break"><i className="fa-solid fa-envelope text-secondary me-2"></i>solehudinz36920@gmail.com</div>
          </div>
        </section>
        <div className="cs-foot">© 2026 Pemerintah Desa Tanjakan Mekar ·  — Menuju Desa Digital</div>
      </main>
    </>
  );
}
