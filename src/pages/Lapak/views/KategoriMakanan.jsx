// Tampilan hasil konversi otomatis dari bundle: lapak/index_1w6cy4o.html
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
              <form action="lapak.php" method="GET" className="lp-cari" role="search"> <input type="hidden" name="kategori" defaultValue="1" /> <i className="fa-solid fa-magnifying-glass ic"></i> <input type="search" name="q" defaultValue="" placeholder="Cari produk, jasa, atau nama toko..." aria-label="Cari produk" /> <button type="submit"><i className="fa-solid fa-magnifying-glass d-sm-none"></i><span>Cari</span></button> </form>
              <div className="lp-stat">
                <div><i className="fa-solid fa-box"></i><b>5</b><span>produk tersedia</span></div>
                <div><i className="fa-solid fa-shop"></i><b>3</b><span>pelapak</span></div>
                <div><span className="lp-dot "></span><b>0</b><span>penjual online sekarang</span></div>
              </div>
            </div>
          </section>
          <div className="container">
            <nav className="lp-kat" aria-label="Kategori"> <Link to="/lapak" className="lp-kt "> <span className="ik"><i className="fa-solid fa-border-all"></i></span> <b>Semua <span className="n">5</span></b> <small>Seluruh produk &amp; jasa dari pelapak desa.</small> </Link> <Link to="/lapak?kategori=makanan" className="lp-kt on" title="Aneka makanan: masakan rumahan, kue, camilan, lauk, hingga hasil tani & olahan pangan."> <span className="ik"><i className="fa-solid fa-bowl-food"></i></span> <b>Makanan <span className="n">0</span></b> <small>Aneka makanan: masakan rumahan, kue, camilan, lauk, hingga hasil tani &amp; olahan pangan.</small> </Link> <Link to="/lapak?kategori=minuman" className="lp-kt " title="Aneka minuman: kopi, teh, jus, jamu, minuman kemasan, dan minuman segar lainnya."> <span className="ik"><i className="fa-solid fa-mug-hot"></i></span> <b>Minuman <span className="n">0</span></b> <small>Aneka minuman: kopi, teh, jus, jamu, minuman kemasan, dan minuman segar lainnya.</small> </Link> <Link to="/lapak?kategori=jasa" className="lp-kt " title="Jasa warga: pijat, sewa mobil, cukur rambut, tukang bangunan, servis, dan jasa lainnya."> <span className="ik"><i className="fa-solid fa-handshake"></i></span> <b>Jasa <span className="n">1</span></b> <small>Jasa warga: pijat, sewa mobil, cukur rambut, tukang bangunan, servis, dan jasa lainnya.</small> </Link> <Link to="/lapak?kategori=produk-fisik" className="lp-kt " title="Barang fisik: pakaian, sepatu, kerajinan, perabot, kebutuhan rumah, dan barang lainnya."> <span className="ik"><i className="fa-solid fa-box-open"></i></span> <b>Produk Fisik <span className="n">3</span></b> <small>Barang fisik: pakaian, sepatu, kerajinan, perabot, kebutuhan rumah, dan barang lainnya.</small> </Link> <Link to="/lapak?kategori=produk-digital" className="lp-kt " title="Produk non-fisik: software komputer, pulsa, paket data, voucher, token, dan produk digital lainnya."> <span className="ik"><i className="fa-solid fa-laptop-code"></i></span> <b>Produk Digital <span className="n">1</span></b> <small>Produk non-fisik: software komputer, pulsa, paket data, voucher, token, dan produk digital lainnya.</small> </Link> </nav>
            <div className="lp-bar">
              <div className="lp-info"><b>0</b> produk di <b>Makanan</b> &nbsp;<Link to="/lapak" className="lp-tag"><i className="fa-solid fa-xmark"></i>Hapus filter</Link></div>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <a href="/lapak?kategori=1&online=1" className="lp-onl " aria-pressed="false"><span className="lp-dot "></span>Penjual online</a>
                <form method="GET" action="lapak.php" className="d-flex align-items-center gap-2">
                  <input type="hidden" name="kategori" defaultValue="1" /> <label htmlFor="lpUrut" className="visually-hidden">Urutkan</label>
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
              <h2><i className="fa-solid fa-bowl-food"></i>Makanan</h2>
            </div>
            <div className="lp-kosong">
              <i className="fa-solid fa-basket-shopping"></i><b className="d-block text-dark mb-1">Produk tidak ditemukan</b>Coba kata kunci lain atau pilih kategori yang berbeda.
              <div className="mt-3"><Link to="/lapak" className="lp-tag" style={{ padding: "8px 16px" }}><i className="fa-solid fa-rotate-left"></i>Lihat semua produk</Link></div>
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
