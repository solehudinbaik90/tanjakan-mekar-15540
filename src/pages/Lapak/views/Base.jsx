// Tampilan hasil konversi otomatis dari bundle: lapak/index.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="lp">
          <section className="lp-hero">
            <div className="container">
              <nav className="lp-crumb" aria-label="breadcrumb"><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link> <span className="mx-1">/</span> Lapak Desa</nav>
              <h1>Lapak UMKM Desa Tanjakan Mekar</h1>
              <p>Belanja produk &amp; jasa milik warga sendiri. Klik produk untuk melihat detail, lalu tanya langsung ke penjual lewat WhatsApp.</p>
              <form action="lapak.php" method="GET" className="lp-cari" role="search"> <i className="fa-solid fa-magnifying-glass ic"></i> <input type="search" name="q" defaultValue="" placeholder="Cari produk, jasa, atau nama toko..." aria-label="Cari produk" /> <button type="submit"><i className="fa-solid fa-magnifying-glass d-sm-none"></i><span>Cari</span></button> </form>
              <div className="lp-stat">
                <div><i className="fa-solid fa-box"></i><b>5</b><span>produk tersedia</span></div>
                <div><i className="fa-solid fa-shop"></i><b>3</b><span>pelapak</span></div>
                <div><span className="lp-dot "></span><b>0</b><span>penjual online sekarang</span></div>
              </div>
            </div>
          </section>
          <div className="container">
            <nav className="lp-kat" aria-label="Kategori"> <Link to="/lapak" className="lp-kt on"> <span className="ik"><i className="fa-solid fa-border-all"></i></span> <b>Semua <span className="n">5</span></b> <small>Seluruh produk &amp; jasa dari pelapak desa.</small> </Link> <Link to="/lapak?kategori=makanan" className="lp-kt " title="Aneka makanan: masakan rumahan, kue, camilan, lauk, hingga hasil tani & olahan pangan."> <span className="ik"><i className="fa-solid fa-bowl-food"></i></span> <b>Makanan <span className="n">0</span></b> <small>Aneka makanan: masakan rumahan, kue, camilan, lauk, hingga hasil tani &amp; olahan pangan.</small> </Link> <Link to="/lapak?kategori=minuman" className="lp-kt " title="Aneka minuman: kopi, teh, jus, jamu, minuman kemasan, dan minuman segar lainnya."> <span className="ik"><i className="fa-solid fa-mug-hot"></i></span> <b>Minuman <span className="n">0</span></b> <small>Aneka minuman: kopi, teh, jus, jamu, minuman kemasan, dan minuman segar lainnya.</small> </Link> <Link to="/lapak?kategori=jasa" className="lp-kt " title="Jasa warga: pijat, sewa mobil, cukur rambut, tukang bangunan, servis, dan jasa lainnya."> <span className="ik"><i className="fa-solid fa-handshake"></i></span> <b>Jasa <span className="n">1</span></b> <small>Jasa warga: pijat, sewa mobil, cukur rambut, tukang bangunan, servis, dan jasa lainnya.</small> </Link> <Link to="/lapak?kategori=produk-fisik" className="lp-kt " title="Barang fisik: pakaian, sepatu, kerajinan, perabot, kebutuhan rumah, dan barang lainnya."> <span className="ik"><i className="fa-solid fa-box-open"></i></span> <b>Produk Fisik <span className="n">3</span></b> <small>Barang fisik: pakaian, sepatu, kerajinan, perabot, kebutuhan rumah, dan barang lainnya.</small> </Link> <Link to="/lapak?kategori=produk-digital" className="lp-kt " title="Produk non-fisik: software komputer, pulsa, paket data, voucher, token, dan produk digital lainnya."> <span className="ik"><i className="fa-solid fa-laptop-code"></i></span> <b>Produk Digital <span className="n">1</span></b> <small>Produk non-fisik: software komputer, pulsa, paket data, voucher, token, dan produk digital lainnya.</small> </Link> </nav>
            <div className="lp-bar">
              <div className="lp-info"><b>5</b> produk</div>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <Link to="/lapak?jenis=online" className="lp-onl " aria-pressed="false"><span className="lp-dot "></span>Penjual online</Link>
                <form method="GET" action="lapak.php" className="d-flex align-items-center gap-2">
                  <label htmlFor="lpUrut" className="visually-hidden">Urutkan</label>
                  <select id="lpUrut" name="urut" className="form-select form-select-sm" onChange={h("this.form.submit()")} defaultValue="terbaru">
                    <option value="terbaru">Terbaru</option>
                    <option value="populer">Paling dilihat</option>
                    <option value="termurah">Harga terendah</option>
                    <option value="termahal">Harga tertinggi</option>
                    <option value="nama">Nama A-Z</option>
                  </select>
                </form>
              </div>
            </div>
            <div className="lp-h">
              <h2><i className="fa-solid fa-shop"></i>Pelapak Desa</h2>
              <small>3 pelapak · 0 online</small>
            </div>
            <div className="lp-toko-list">
              <Link to="/lapak?pelapak=bumdes" className="lp-toko">
                <div className="lp-av">
                  <picture><img src="https://demo.bedesapro.web.id/assets/img/lapak/pelapak_1777308238.jpg" alt="" loading="lazy" /></picture>
                  <span className="lp-dot "></span>
                </div>
                <div style={{ minWidth: "0" }}><b>BUMDES</b><small><span className="lp-st ">Offline</span> · 2 produk</small></div>
              </Link>
              <Link to="/lapak?pelapak=usaha-baru" className="lp-toko">
                <div className="lp-av">
                  <picture>
                    <source type="image/webp" srcSet="assets/img/lapak/pelapak_1778252196.webp" />
                    <img src="https://demo.bedesapro.web.id/assets/img/lapak/pelapak_1778252196.JPG" alt="" loading="lazy" />
                  </picture>
                  <span className="lp-dot "></span>
                </div>
                <div style={{ minWidth: "0" }}><b>Usaha Baru</b><small><span className="lp-st ">Offline</span> · 2 produk</small></div>
              </Link>
              <Link to="/lapak?pelapak=alan-net" className="lp-toko">
                <div className="lp-av"><i className="fa-solid fa-store"></i><span className="lp-dot "></span></div>
                <div style={{ minWidth: "0" }}><b>ALAN.NET</b><small><span className="lp-st ">Offline</span> · 1 produk</small></div>
              </Link>
            </div>
            <div className="lp-h">
              <h2><i className="fa-solid fa-bag-shopping"></i>Produk Terbaru</h2>
            </div>
            <div className="lp-grid">
              <article className="lp-card">
                <Link to="/lapak/produk/rental-mobil-lepas-kunci" className="lp-link" aria-label="Lihat detail Rental Mobil Lepas Kunci"></Link>
                <div className="lp-img">
                  <picture><img src="https://demo.bedesapro.web.id/assets/img/lapak/produk_1795072500_254eede9.webp" alt="Rental Mobil Lepas Kunci" loading="lazy" decoding="async" /></picture>
                  <span className="lp-badge"><i className="fa-solid fa-handshake"></i>Jasa</span>
                </div>
                <div className="lp-body">
                  <h3 className="lp-nama">Rental Mobil Lepas Kunci</h3>
                  <div className="lp-harga">Rp 350.000</div>
                  <div className="lp-meta"><span><i className="fa-solid fa-handshake me-1"></i>Layanan jasa</span><span><i className="fa-regular fa-eye me-1"></i>15</span></div>
                  <div className="lp-penjual"><span className="lp-dot " title="Offline"></span><span className="nm">Usaha Baru</span></div>
                  <div className="lp-act"><span className="lp-btn detail"><i className="fa-regular fa-eye"></i><span>Detail</span></span> <a className="lp-btn wa" href="https://wa.me/62887433130861?text=Halo%20%2AUsaha%20Baru%2A%2C%0ASaya%20tertarik%20dengan%20jasa%20%2ARental%20Mobil%20Lepas%20Kunci%2A%20%28Rp%20350.000%29%20di%20Lapak%20DESA%20tanjakan%20mekar.%0AApakah%20masih%20tersedia%3F" target="_blank" rel="noopener" aria-label="Tanya Rental Mobil Lepas Kunci lewat WhatsApp" title="Tanya lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i></a></div>
                </div>
              </article>
              <article className="lp-card">
                <Link to="/lapak/produk/voceran" className="lp-link" aria-label="Lihat detail Voceran"></Link>
                <div className="lp-img">
                  <picture>
                    <source type="image/webp" srcSet="assets/img/lapak/produk_1784738835_d573e977.webp" />
                    <img src="https://demo.bedesapro.web.id/assets/img/lapak/produk_1784738835_d573e977.png" alt="Voceran" loading="lazy" decoding="async" />
                  </picture>
                  <span className="lp-badge"><i className="fa-solid fa-laptop-code"></i>Produk Digital</span> <span className="lp-sisa">Sisa 1</span>
                </div>
                <div className="lp-body">
                  <h3 className="lp-nama">Voceran</h3>
                  <div className="lp-harga">Rp 5.000</div>
                  <div className="lp-meta"><span><i className="fa-solid fa-cubes me-1"></i>Stok 1</span><span><i className="fa-regular fa-eye me-1"></i>16</span></div>
                  <div className="lp-penjual"><span className="lp-dot " title="Offline"></span><span className="nm">ALAN.NET</span></div>
                  <div className="lp-act"><span className="lp-btn detail"><i className="fa-regular fa-eye"></i><span>Detail</span></span> <a className="lp-btn wa" href="https://wa.me/62887433130861?text=Halo%20%2AALAN.NET%2A%2C%0ASaya%20tertarik%20dengan%20produk%20%2AVoceran%2A%20%28Rp%205.000%29%20di%20Lapak%20DESA%20tanjakan%20mekar.%0AApakah%20masih%20tersedia%3F" target="_blank" rel="noopener" aria-label="Tanya Voceran lewat WhatsApp" title="Tanya lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i></a></div>
                </div>
              </article>
              <article className="lp-card">
                <Link to="/lapak/produk/sabun-colek" className="lp-link" aria-label="Lihat detail Sabun Colek "></Link>
                <div className="lp-img">
                  <picture>
                    <source type="image/webp" srcSet="assets/img/lapak/produk_1784733739_07f2250f.webp" />
                    <img src="https://demo.bedesapro.web.id/assets/img/lapak/produk_1784733739_07f2250f.png" alt="Sabun Colek " loading="lazy" decoding="async" />
                  </picture>
                  <span className="lp-badge"><i className="fa-solid fa-box-open"></i>Produk Fisik</span>
                </div>
                <div className="lp-body">
                  <h3 className="lp-nama">Sabun Colek</h3>
                  <div className="lp-harga">Rp 25.000</div>
                  <div className="lp-meta"><span><i className="fa-solid fa-cubes me-1"></i>Stok 20</span><span><i className="fa-regular fa-eye me-1"></i>13</span></div>
                  <div className="lp-penjual"><span className="lp-dot " title="Offline"></span><span className="nm">BUMDES</span></div>
                  <div className="lp-act"><span className="lp-btn detail"><i className="fa-regular fa-eye"></i><span>Detail</span></span> <a className="lp-btn wa" href="https://wa.me/62887433130861?text=Halo%20%2ABUMDES%2A%2C%0ASaya%20tertarik%20dengan%20produk%20%2ASabun%20Colek%20%2A%20%28Rp%2025.000%29%20di%20Lapak%20DESA%20tanjakan%20mekar.%0AApakah%20masih%20tersedia%3F" target="_blank" rel="noopener" aria-label="Tanya Sabun Colek  lewat WhatsApp" title="Tanya lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i></a></div>
                </div>
              </article>
              <article className="lp-card">
                <Link to="/lapak/produk/sabun-cuci-piring" className="lp-link" aria-label="Lihat detail Sabun cuci piring"></Link>
                <div className="lp-img">
                  <picture>
                    <source type="image/webp" srcSet="assets/img/lapak/produk_1784734064_c1d84322.webp" />
                    <img src="https://demo.bedesapro.web.id/assets/img/lapak/produk_1784734064_c1d84322.png" alt="Sabun cuci piring" loading="lazy" decoding="async" />
                  </picture>
                  <span className="lp-badge"><i className="fa-solid fa-box-open"></i>Produk Fisik</span>
                </div>
                <div className="lp-body">
                  <h3 className="lp-nama">Sabun cuci piring</h3>
                  <div className="lp-harga">Rp 25.000</div>
                  <div className="lp-meta"><span><i className="fa-solid fa-cubes me-1"></i>Stok 50</span><span><i className="fa-regular fa-eye me-1"></i>14</span></div>
                  <div className="lp-penjual"><span className="lp-dot " title="Offline"></span><span className="nm">Usaha Baru</span></div>
                  <div className="lp-act"><span className="lp-btn detail"><i className="fa-regular fa-eye"></i><span>Detail</span></span> <a className="lp-btn wa" href="https://wa.me/62887433130861?text=Halo%20%2AUsaha%20Baru%2A%2C%0ASaya%20tertarik%20dengan%20produk%20%2ASabun%20cuci%20piring%2A%20%28Rp%2025.000%29%20di%20Lapak%20DESA%20tanjakan%20mekar.%0AApakah%20masih%20tersedia%3F" target="_blank" rel="noopener" aria-label="Tanya Sabun cuci piring lewat WhatsApp" title="Tanya lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i></a></div>
                </div>
              </article>
              <article className="lp-card">
                <Link to="/lapak/produk/kerajinan-tangan" className="lp-link" aria-label="Lihat detail Kerajinan tangan"></Link>
                <div className="lp-img">
                  <picture>
                    <source type="image/webp" srcSet="assets/img/lapak/produk_1784734449_eab9917d.webp" />
                    <img src="https://demo.bedesapro.web.id/assets/img/lapak/produk_1784734449_eab9917d.png" alt="Kerajinan tangan" loading="lazy" decoding="async" />
                  </picture>
                  <span className="lp-badge"><i className="fa-solid fa-box-open"></i>Produk Fisik</span>
                </div>
                <div className="lp-body">
                  <h3 className="lp-nama">Kerajinan tangan</h3>
                  <div className="lp-harga">Rp 40.000</div>
                  <div className="lp-meta"><span><i className="fa-solid fa-cubes me-1"></i>Stok 20</span><span><i className="fa-regular fa-eye me-1"></i>13</span></div>
                  <div className="lp-penjual"><span className="lp-dot " title="Offline"></span><span className="nm">BUMDES</span></div>
                  <div className="lp-act"><span className="lp-btn detail"><i className="fa-regular fa-eye"></i><span>Detail</span></span> <a className="lp-btn wa" href="https://wa.me/62887433130861?text=Halo%20%2ABUMDES%2A%2C%0ASaya%20tertarik%20dengan%20produk%20%2AKerajinan%20tangan%2A%20%28Rp%2040.000%29%20di%20Lapak%20DESA%20tanjakan%20mekar.%0AApakah%20masih%20tersedia%3F" target="_blank" rel="noopener" aria-label="Tanya Kerajinan tangan lewat WhatsApp" title="Tanya lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i></a></div>
                </div>
              </article>
            </div>
            <div className="lp-cta">
              <div>
                <h3><i className="fa-solid fa-hand-holding-dollar me-2"></i>Punya usaha di Desa Tanjakan Mekar?</h3>
                <p>Masuk dengan akun warga, lalu ajukan lapak lewat menu <b>Pengajuan Lapak</b>. Gratis. Saat Anda login, toko Anda tampil <b>Online</b>.</p>
              </div>
              <Link to="/login"><i className="fa-solid fa-right-to-bracket me-1"></i>Daftarkan Lapak</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
