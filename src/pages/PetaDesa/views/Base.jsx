// Tampilan hasil konversi otomatis dari bundle: peta_desa/index.html
export default function View() {
  return (
    <>
      <main>
        <div className="pt-page">
          <div className="container">
            <section className="pt-hero">
              <span className="pt-badge"><i className="fa-solid fa-satellite-dish"></i> Sistem Informasi Geografis Desa</span>
              <h1>Peta &amp; Lokasi Desa Tanjakan Mekar</h1>
              <p>Jelajahi wilayah Dusun/RW/RT, batas desa, serta lokasi fasilitas umum, UMKM, tempat ibadah, dan sekolah secara interaktif. Ketuk titik pada peta untuk melihat informasinya.</p>
              <div className="pt-stat">
                <div><b id="ptLuas">5,22</b><small>Luas (km²)</small></div>
                <div><b>3</b><small>Dusun</small></div>
                <div><b>0</b><small>RW terpetakan</small></div>
                <div><b>0</b><small>RT terpetakan</small></div>
                <div><b>0</b><small>Lokasi penting</small></div>
                <div><b>869</b><small>Penduduk</small></div>
              </div>
            </section>
            <div className="pt-card pt-peta">
              <div className="pt-filter" id="ptFilter" role="group" aria-label="Tampilkan lapisan peta"></div>
              <div className="pk-wadah">
                <div id="mapPetaWilayahPublik" className="pk-peta" role="region" aria-label="Peta interaktif Desa Tanjakan Mekar"></div>
              </div>
              <div className="pt-peta-kaki"><span><i className="fa-solid fa-hand-pointer me-1"></i>Klik peta untuk mengaktifkan zoom dengan roda tetikus · ganti tampilan peta di pojok kanan atas</span><span id="ptUkur"></span></div>
            </div>
            <div className="row g-4 mt-1">
              <div className="col-lg-4">
                <div className="pt-card h-100">
                  <div className="pt-h">
                    <i className="fa-solid fa-landmark-flag" style={{ background: "#fee2e2", color: "#dc2626" }}></i>
                    <h2>Kantor Desa Tanjakan Mekar</h2>
                  </div>
                  <div className="pt-b">
                    <div className="pt-alamat">Desa Tanjakan Mekar Rt.12/Rw.5<br />Kec. Rajeg, Kab. Tangerang<br />Prov. Banten</div>
                    <div className="pt-koor"><i className="fa-solid fa-location-dot text-danger"></i><span id="ptKoor">106.532593, -6.102504</span><button type="button" id="ptSalin">Salin</button></div>
                    <div className="pt-aksi"><a className="u" href="https://www.google.com/maps/dir/?api=1&destination=106.532593, -6.102504" target="_blank" rel="noopener"><i className="fa-solid fa-diamond-turn-right"></i>Petunjuk Arah</a> <a className="s" href="https://www.google.com/maps/search/?api=1&query=106.532593, -6.102504" target="_blank" rel="noopener"><i className="fa-brands fa-google"></i>Google Maps</a></div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="pt-card h-100">
                  <div className="pt-h">
                    <i className="fa-solid fa-people-roof" style={{ background: "#ede9fe", color: "#6d28d9" }}></i>
                    <h2>Sebaran Penduduk per Dusun</h2>
                  </div>
                  <div className="pt-b">
                    <div className="pt-dsn">
                      <span>Dusun 02</span><em>480 jiwa</em>
                      <div><i style={{ width: "100%" }}></i></div>
                      <small>134 KK · Laki-laki 240 · Perempuan 239</small>
                    </div>
                    <div className="pt-dsn">
                      <span>Dusun 01</span><em>388 jiwa</em>
                      <div><i style={{ width: "81%" }}></i></div>
                      <small>113 KK · Laki-laki 203 · Perempuan 182</small>
                    </div>
                    <div className="pt-dsn">
                      <span>DUSUN 3</span><em>0 jiwa</em>
                      <div><i style={{ width: "0%" }}></i></div>
                      <small>Belum ada data penduduk</small>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="pt-card h-100">
                  <div className="pt-h">
                    <i className="fa-solid fa-map-pin" style={{ background: "#e0f2fe", color: "#0369a1" }}></i>
                    <h2>Lokasi Penting</h2>
                  </div>
                  <div className="pt-b">
                    <div className="pt-kosong">Belum ada lokasi penting yang dipublikasikan.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
