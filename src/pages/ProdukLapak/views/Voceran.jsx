// Tampilan hasil konversi otomatis dari bundle: produk_lapak/index_oyhlnn.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="pd">
          <div className="container">
            <nav className="pd-crumb" aria-label="breadcrumb"> <Link to="/">Beranda</Link> / <Link to="/lapak">Lapak Desa</Link> / <Link to="/lapak?kategori=produk-digital">Produk Digital</Link> / <span className="text-dark">Voceran</span> </nav>
            <div className="row g-3 g-lg-4">
              <div className="col-lg-5">
                <div className="pd-box pd-galeri">
                  <button type="button" className="pd-foto" id="pdFoto" data-src="/assets/img/lapak/produk_1784738835_d573e977.webp" aria-label="Perbesar foto Voceran">
                    <picture>
                      <source type="image/webp" srcSet="/assets/img/lapak/produk_1784738835_d573e977.webp" />
                      <img src="/assets/img/lapak/produk_1784738835_d573e977.png" alt="Voceran" decoding="async" />
                    </picture>
                    <span className="zoom"><i className="fa-solid fa-magnifying-glass-plus me-1"></i>Perbesar</span>
                  </button>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="pd-box pd-info">
                  <Link to="/lapak?kategori=produk-digital" className="pd-kat"><i className="fa-solid fa-laptop-code"></i>Produk Digital</Link>
                  <h1>Voceran</h1>
                  <div className="pd-harga">Rp 5.000</div>
                  <div className="pd-chips"><span className="pd-chip warn"><i className="fa-solid fa-cubes"></i>Stok 1 (terbatas)</span> <span className="pd-chip"><i className="fa-regular fa-eye"></i>Dilihat 18×</span> <span className="pd-chip "><span className="lp-dot "></span>Penjual offline</span></div>
                  <div className="pd-aksi"><a className="pd-btn wa " href="https://wa.me/62887433130861?text=Halo%20%2AALAN.NET%2A%2C%0ASaya%20tertarik%20dengan%20produk%20%2AVoceran%2A%20%28Rp%205.000%29%20di%20Lapak%20DESA%20tanjakan%20mekar.%0AApakah%20masih%20tersedia%3F%0A%0Ahttps%3A%2F%2Fdemo.bedesapro.web.id%2Fproduk_lapak.php%3Fid%3D6%26n%3Dvoceran" target="_blank" rel="noopener"><i className="fa-brands fa-whatsapp fa-lg"></i>Tanya via WhatsApp</a> <a className="pd-btn sek" href="tel:0887433130861" title="Telepon penjual" aria-label="Telepon penjual"><i className="fa-solid fa-phone"></i></a> <button type="button" className="pd-btn sek" id="pdBagikan" title="Bagikan produk" aria-label="Bagikan produk"><i className="fa-solid fa-share-nodes"></i></button></div>
                  <div className="pd-catatan">Pesan WhatsApp sudah berisi nama produk, harga, dan tautan halaman ini.</div>
                  <div className="pd-seller">
                    <div className="lp-av"><i className="fa-solid fa-store"></i><span className="lp-dot "></span></div>
                    <div style={{ minWidth: "0" }}><b>ALAN.NET</b> <span className="pd-st ">Offline</span> <small><i className="fa-regular fa-user me-1"></i>ALAN RAMADHANI</small></div>
                    <Link to="/lapak?pelapak=alan-net" className="kunjung">Kunjungi toko <i className="fa-solid fa-arrow-right"></i></Link>
                  </div>
                  <table className="pd-tabel">
                    <tbody>
                      <tr>
                        <th>Kategori</th>
                        <td>Produk Digital</td>
                      </tr>
                      <tr>
                        <th>Ketersediaan</th>
                        <td>Tersedia · 1 item</td>
                      </tr>
                      <tr>
                        <th>Lokasi penjual</th>
                        <td>Desa Tanjakan Mekar, Kec.Rajeg, Kab.Tangerang</td>
                      </tr>
                      <tr>
                        <th>Cara pesan</th>
                        <td>Hubungi penjual via WhatsApp/telepon, sepakati harga, pengiriman, dan pembayaran.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="pd-box pd-sec">
                  <h2><i className="fa-solid fa-align-left"></i>Deskripsi Produk</h2>
                  <div className="pd-desk">Jual Voceran</div>
                </div>
                <div className="pd-box pd-sec">
                  <h2><i className="fa-solid fa-shield-halved"></i>Tips Belanja Aman</h2>
                  <ul className="pd-tips">
                    <li><i className="fa-solid fa-circle-check"></i>Tanyakan detail kondisi, ukuran/varian, dan ongkos kirim sebelum membayar.</li>
                    <li><i className="fa-solid fa-circle-check"></i>Utamakan bertemu langsung / bayar di tempat (COD) dengan sesama warga.</li>
                    <li><i className="fa-solid fa-circle-check"></i>Transaksi terjadi langsung antara pembeli dan penjual; pemerintah desa hanya menyediakan etalase.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pd-lb" id="pdLb" role="dialog" aria-modal="true" aria-label="Foto produk"><button type="button" aria-label="Tutup"><i className="fa-solid fa-xmark"></i></button><img alt="Voceran" /></div>
      </main>
    </>
  );
}