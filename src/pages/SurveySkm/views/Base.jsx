// Tampilan hasil konversi otomatis dari bundle: survey_skm/index.html
export default function View() {
  return (
    <>
      <main>
        <div className="skm-pub">
          <div className="container" style={{ maxWidth: "760px" }}>
            <div className="hero">
              <div className="ic"><i className="fa-solid fa-face-smile-beam"></i></div>
              <h1>Survey Kepuasan Masyarakat</h1>
              <p>Bantu kami meningkatkan kualitas pelayanan desa. Survei ini anonim, hanya butuh 2-3 menit, dan hasilnya dipakai untuk perbaikan layanan.</p>
              <p className="mt-2" style={{ fontSize: ".78rem", opacity: ".85" }}><i className="fa-regular fa-calendar me-1"></i>Semester 3 2026</p>
            </div>
            <form method="POST" id="formSkm" noValidate>
              <input type="hidden" name="csrf_token" defaultValue="b7d351d40a8465efe6f46a47f188d7b58904e29d123494027f1c42973669b909" />
              <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true"><input type="text" name="website" tabIndex="-1" autoComplete="off" /></div>
              <div className="kartu">
                <h2><span className="no">1</span>Data Responden</h2>
                <div className="row g-3">
                  <div className="col-12" data-wajib="1">
                    <label className="lbl">Pelayanan yang Dinilai <span className="text-danger">*</span></label>
                    <select name="layanan_id" className="form-select" required>
                      <option value="">-- Pilih jenis pelayanan --</option>
                      <option value="2">Pelayanan Kependudukan</option>
                      <option value="5">Pelayanan Lainnya</option>
                      <option value="3">Pelayanan Perizinan &amp; Rekomendasi</option>
                      <option value="4">Pelayanan Sosial &amp; Bantuan</option>
                      <option value="1">Pelayanan Surat &amp; Administrasi</option>
                    </select>
                  </div>
                  <div className="col-12"><label className="lbl">Nama <span className="text-muted fw-normal">(boleh dikosongkan / anonim)</span></label> <input type="text" name="nama" className="form-control" maxLength="100" defaultValue="" placeholder="Nama Anda" /></div>
                  <div className="col-sm-6" data-wajib="1">
                    <label className="lbl">Jenis Kelamin <span className="text-danger">*</span></label>
                    <select name="jenis_kelamin" className="form-select" required>
                      <option value="">-- Pilih --</option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>
                  <div className="col-sm-6" data-wajib="1">
                    <label className="lbl">Usia <span className="text-danger">*</span></label>
                    <select name="usia" className="form-select" required>
                      <option value="">-- Pilih --</option>
                      <option value="< 20 tahun">&lt; 20 tahun</option>
                      <option value="20 - 29 tahun">20 - 29 tahun</option>
                      <option value="30 - 39 tahun">30 - 39 tahun</option>
                      <option value="40 - 49 tahun">40 - 49 tahun</option>
                      <option value="50 - 59 tahun">50 - 59 tahun</option>
                      <option value="60 tahun ke atas">60 tahun ke atas</option>
                    </select>
                  </div>
                  <div className="col-sm-6" data-wajib="1">
                    <label className="lbl">Pendidikan Terakhir <span className="text-danger">*</span></label>
                    <select name="pendidikan" className="form-select" required>
                      <option value="">-- Pilih --</option>
                      <option value="Tidak Sekolah">Tidak Sekolah</option>
                      <option value="SD / Sederajat">SD / Sederajat</option>
                      <option value="SMP / Sederajat">SMP / Sederajat</option>
                      <option value="SMA / SMK">SMA / SMK</option>
                      <option value="Diploma (D1-D3)">Diploma (D1-D3)</option>
                      <option value="Sarjana (S1/D4)">Sarjana (S1/D4)</option>
                      <option value="Pascasarjana (S2/S3)">Pascasarjana (S2/S3)</option>
                    </select>
                  </div>
                  <div className="col-sm-6" data-wajib="1">
                    <label className="lbl">Pekerjaan <span className="text-danger">*</span></label>
                    <select name="pekerjaan" className="form-select" required>
                      <option value="">-- Pilih --</option>
                      <option value="PNS / TNI / Polri">PNS / TNI / Polri</option>
                      <option value="Pegawai Swasta">Pegawai Swasta</option>
                      <option value="Wiraswasta / Pedagang">Wiraswasta / Pedagang</option>
                      <option value="Petani / Nelayan">Petani / Nelayan</option>
                      <option value="Buruh / Pekerja Harian">Buruh / Pekerja Harian</option>
                      <option value="Pelajar / Mahasiswa">Pelajar / Mahasiswa</option>
                      <option value="Ibu Rumah Tangga">Ibu Rumah Tangga</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="prog">
                <div className="d-flex justify-content-between small fw-bold text-muted mb-1"><span><i className="fa-solid fa-list-check me-1"></i>Penilaian terjawab</span><span id="progTeks">0 / 9</span></div>
                <div className="bar">
                  <div id="progBar"></div>
                </div>
              </div>
              <div className="kartu">
                <h2><span className="no">2</span>Penilaian Pelayanan</h2>
                <div className="tanya" data-unsur="1">
                  <div className="u">U1 · Kesesuaian Persyaratan Pelayanan</div>
                  <div className="q">Bagaimana pendapat Anda tentang kesesuaian persyaratan pelayanan dengan jenis pelayanannya?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[1]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[1]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[1]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[1]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
                <div className="tanya" data-unsur="2">
                  <div className="u">U2 · Kemudahan Prosedur Pelayanan</div>
                  <div className="q">Bagaimana pendapat Anda tentang kemudahan prosedur pelayanan di desa ini?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[2]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[2]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[2]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[2]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
                <div className="tanya" data-unsur="3">
                  <div className="u">U3 · Kecepatan Waktu Pelayanan</div>
                  <div className="q">Bagaimana pendapat Anda tentang kecepatan waktu dalam memberikan pelayanan?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[3]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[3]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[3]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[3]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
                <div className="tanya" data-unsur="4">
                  <div className="u">U4 · Kewajaran Biaya/Tarif</div>
                  <div className="q">Bagaimana pendapat Anda tentang kewajaran biaya/tarif dalam pelayanan?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[4]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[4]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[4]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[4]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
                <div className="tanya" data-unsur="5">
                  <div className="u">U5 · Kesesuaian Hasil Pelayanan</div>
                  <div className="q">Bagaimana pendapat Anda tentang kesesuaian hasil pelayanan yang diberikan dengan yang dijanjikan/ditetapkan?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[5]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[5]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[5]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[5]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
                <div className="tanya" data-unsur="6">
                  <div className="u">U6 · Kompetensi Petugas</div>
                  <div className="q">Bagaimana pendapat Anda tentang kompetensi/kemampuan petugas dalam memberikan pelayanan?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[6]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[6]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[6]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[6]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
                <div className="tanya" data-unsur="7">
                  <div className="u">U7 · Perilaku Petugas</div>
                  <div className="q">Bagaimana pendapat Anda tentang perilaku petugas dalam pelayanan terkait kesopanan dan keramahan?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[7]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[7]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[7]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[7]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
                <div className="tanya" data-unsur="8">
                  <div className="u">U8 · Kualitas Sarana dan Prasarana</div>
                  <div className="q">Bagaimana pendapat Anda tentang kualitas sarana dan prasarana pelayanan (ruang tunggu, kebersihan, fasilitas)?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[8]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[8]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[8]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[8]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
                <div className="tanya" data-unsur="9">
                  <div className="u">U9 · Penanganan Pengaduan</div>
                  <div className="q">Bagaimana pendapat Anda tentang penanganan pengaduan pengguna layanan, saran dan masukan?</div>
                  <div className="rates"><label className="rate" style={{ "--c": "#dc2626" }}> <input type="radio" name="jawab[9]" defaultValue="1" /> <span className="face"><i className="fa-regular fa-face-frown"></i></span> <span className="txt">Tidak Baik</span> </label> <label className="rate" style={{ "--c": "#d97706" }}> <input type="radio" name="jawab[9]" defaultValue="2" /> <span className="face"><i className="fa-regular fa-face-meh"></i></span> <span className="txt">Kurang Baik</span> </label> <label className="rate" style={{ "--c": "#2563eb" }}> <input type="radio" name="jawab[9]" defaultValue="3" /> <span className="face"><i className="fa-regular fa-face-smile"></i></span> <span className="txt">Baik</span> </label> <label className="rate" style={{ "--c": "#16a34a" }}> <input type="radio" name="jawab[9]" defaultValue="4" /> <span className="face"><i className="fa-regular fa-face-grin-stars"></i></span> <span className="txt">Sangat Baik</span> </label></div>
                </div>
              </div>
              <div className="kartu">
                <h2><span className="no">3</span>Kritik &amp; Saran <span className="text-muted fw-normal" style={{ fontSize: ".78rem" }}>(opsional)</span></h2>
                <textarea name="kritik_saran" id="kritik" className="form-control" rows="4" maxLength="1000" placeholder="Tuliskan kritik, saran, atau harapan Anda untuk pelayanan desa..." />
                <div className="text-end small text-muted mt-1"><span id="hitung">0</span>/1000</div>
              </div>
              <button type="submit" className="btn-kirim" id="btnKirim"><i className="fa-solid fa-paper-plane me-2"></i>Kirim Penilaian</button>
              <p className="text-center small text-muted mt-3 mb-0"><i className="fa-solid fa-shield-halved me-1"></i>Jawaban Anda dijaga kerahasiaannya dan hanya dipakai untuk meningkatkan kualitas pelayanan.</p>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
