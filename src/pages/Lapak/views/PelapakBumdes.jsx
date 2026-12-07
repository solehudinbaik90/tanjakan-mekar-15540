// Tampilan hasil konversi otomatis dari bundle: lapak/index_3bvc7j.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="lp">
          <section className="lp-hero">
            <div className="container">
              <nav className="lp-crumb" aria-label="breadcrumb"><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link> <span className="mx-1">/</span> <Link to="/lapak">Lapak Desa</Link> <span className="mx-1">/</span> BUMDES</nav>
              <h1>BUMDES</h1>
              <p>Semua produk dari pelapak ini. Klik produk untuk melihat detail, lalu tanya langsung ke penjual lewat WhatsApp.</p>
              <form action="lapak.php" method="GET" className="lp-cari" role="search"> <input type="hidden" name="toko" defaultValue="1" /> <i className="fa-solid fa-magnifying-glass ic"></i> <input type="search" name="q" defaultValue="" placeholder="Cari produk, jasa, atau nama toko..." aria-label="Cari produk" /> <button type="submit"><i className="fa-solid fa-magnifying-glass d-sm-none"></i><span>Cari</span></button> </form>
              <div className="lp-stat">
                <div><i className="fa-solid fa-box"></i><b>5</b><span>produk tersedia</span></div>
                <div><i className="fa-solid fa-shop"></i><b>3</b><span>pelapak</span></div>
                <div><span className="lp-dot "></span><b>0</b><span>penjual online sekarang</span></div>
              </div>
            </div>
          </section>
          <div className="container">
            <nav className="lp-kat" aria-label="Kategori"> <Link to="/lapak?pelapak=bumdes" className="lp-kt on"> <span className="ik"><i className="fa-solid fa-border-all"></i></span> <b>Semua <span className="n">5</span></b> <small>Seluruh produk &amp; jasa dari pelapak desa.</small> </Link> <a href="/lapak?kategori=1&toko=1" className="lp-kt " title="Aneka makanan: masakan rumahan, kue, camilan, lauk, hingga hasil tani & olahan pangan."> <span className="ik"><i className="fa-solid fa-bowl-food"></i></span> <b>Makanan <span className="n">0</span></b> <small>Aneka makanan: masakan rumahan, kue, camilan, lauk, hingga hasil tani &amp; olahan pangan.</small> </a> <a href="/lapak?kategori=2&toko=1" className="lp-kt " title="Aneka minuman: kopi, teh, jus, jamu, minuman kemasan, dan minuman segar lainnya."> <span className="ik"><i className="fa-solid fa-mug-hot"></i></span> <b>Minuman <span className="n">0</span></b> <small>Aneka minuman: kopi, teh, jus, jamu, minuman kemasan, dan minuman segar lainnya.</small> </a> <a href="/lapak?kategori=6&toko=1" className="lp-kt " title="Jasa warga: pijat, sewa mobil, cukur rambut, tukang bangunan, servis, dan jasa lainnya."> <span className="ik"><i className="fa-solid fa-handshake"></i></span> <b>Jasa <span className="n">1</span></b> <small>Jasa warga: pijat, sewa mobil, cukur rambut, tukang bangunan, servis, dan jasa lainnya.</small> </a> <a href="/lapak?kategori=7&toko=1" className="lp-kt " title="Barang fisik: pakaian, sepatu, kerajinan, perabot, kebutuhan rumah, dan barang lainnya."> <span className="ik"><i className="fa-solid fa-box-open"></i></span> <b>Produk Fisik <span className="n">3</span></b> <small>Barang fisik: pakaian, sepatu, kerajinan, perabot, kebutuhan rumah, dan barang lainnya.</small> </a> <a href="/lapak?kategori=3&toko=1" className="lp-kt " title="Produk non-fisik: software komputer, pulsa, paket data, voucher, token, dan produk digital lainnya."> <span className="ik"><i className="fa-solid fa-laptop-code"></i></span> <b>Produk Digital <span className="n">1</span></b> <small>Produk non-fisik: software komputer, pulsa, paket data, voucher, token, dan produk digital lainnya.</small> </a> </nav>
            <div className="lp-bar">
              <div className="lp-info"><b>2</b> produk &nbsp;<Link to="/lapak" className="lp-tag"><i className="fa-solid fa-xmark"></i>Hapus filter</Link></div>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <a href="/lapak?toko=1&online=1" className="lp-onl " aria-pressed="false"><span className="lp-dot "></span>Penjual online</a>
                <form method="GET" action="lapak.php" className="d-flex align-items-center gap-2">
                  <input type="hidden" name="toko" defaultValue="1" /> <label htmlFor="lpUrut" className="visually-hidden">Urutkan</label>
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
            <div className="lp-shop">
              <div className="lp-av">
                <picture><img src="https://demo.bedesapro.web.id/assets/img/lapak/pelapak_1777308238.jpg" alt="" /></picture>
                <span className="lp-dot "></span>
              </div>
              <div className="flex-grow-1" style={{ minWidth: "200px" }}>
                <h3>BUMDES</h3>
                <div className="m"><span className="lp-st ">Offline</span> · <i className="fa-regular fa-user me-1"></i>BAHTERA SAMUDERA · <i className="fa-solid fa-location-dot me-1"></i>Desa Panimbawang, Kec.Bungku Selatan, Kab.Morowali</div>
                <div className="m mt-1"><i className="fa-solid fa-box me-1"></i>2 produk tersedia</div>
              </div>
              <div className="d-flex gap-2"><a className="lp-btn wa" style={{ padding: "9px 14px" }} target="_blank" rel="noopener" href="https://wa.me/62887433130861?text=Halo%20BUMDES%2C%20saya%20melihat%20lapak%20Anda%20di%20website%20DESA%20tanjakan%20mekar."><i className="fa-brands fa-whatsapp"></i>Chat Penjual</a> <Link to="/lapak" className="lp-btn" style={{ padding: "9px 14px", background: "#f1f5f9", color: "#334155" }}><i className="fa-solid fa-arrow-left"></i>Semua Lapak</Link></div>
            </div>
            <div className="lp-h">
              <h2><i className="fa-solid fa-bag-shopping"></i>Produk BUMDES</h2>
            </div>
            <div className="lp-grid">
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
                  <div className="lp-meta"><span><i className="fa-solid fa-cubes me-1"></i>Stok 20</span><span><i className="fa-regular fa-eye me-1"></i>14</span></div>
                  <div className="lp-penjual"><span className="lp-dot " title="Offline"></span><span className="nm">BUMDES</span></div>
                  <div className="lp-act"><span className="lp-btn detail"><i className="fa-regular fa-eye"></i><span>Detail</span></span> <a className="lp-btn wa" href="https://wa.me/62887433130861?text=Halo%20%2ABUMDES%2A%2C%0ASaya%20tertarik%20dengan%20produk%20%2ASabun%20Colek%20%2A%20%28Rp%2025.000%29%20di%20Lapak%20DESA%20tanjakan%20mekar.%0AApakah%20masih%20tersedia%3F" target="_blank" rel="noopener" aria-label="Tanya Sabun Colek  lewat WhatsApp" title="Tanya lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i></a></div>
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
