// Bagian beranda: LapakDesa (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function LapakDesa() {
  return (
    <section className="section lapak-sec">
      <div className="section-header">
        <h2 className="section-title">Lapak DESA</h2>
        <Link to="/lapak" className="section-link">Buka Pasar <i className="fa-solid fa-arrow-right"></i></Link>
      </div>
      <div className="lpk-grid">
        <article className="lpk-kartu">
          <Link to="/lapak/produk/rental-mobil-lepas-kunci" className="lpk-foto" aria-label="Lihat detail Rental Mobil Lepas Kunci"> <img src="/assets/img/_kecil/w480/lapak_produk_1795072500_254eede9_36b076.webp" alt="Rental Mobil Lepas Kunci" loading="lazy" decoding="async" /> <span className="lpk-status" title="Belum pernah online"><i></i>Offline</span> </Link>
          <div className="lpk-isi">
            <h3 className="lpk-nama"><Link to="/lapak/produk/rental-mobil-lepas-kunci">Rental Mobil Lepas Kunci</Link></h3>
            <div className="lpk-harga">Rp 350.000</div>
            <Link to="/lapak?pelapak=usaha-baru" className="lpk-toko" title="Lihat semua produk Usaha Baru"> <img className="lpk-av" src="/assets/img/lapak/pelapak_1778252196.webp" alt="" loading="lazy" decoding="async" /> <span className="lpk-toko-teks"> <b>Usaha Baru</b> <small><i className="fa-regular fa-user"></i> ILHAM</small> </span> </Link>
            <div className="lpk-online"><i className="fa-regular fa-clock"></i> Belum pernah online</div>
            <div className="lpk-aksi"><Link to="/lapak/produk/rental-mobil-lepas-kunci" className="lpk-btn lpk-btn-lihat" aria-label="Lihat detail Rental Mobil Lepas Kunci"><i className="fa-regular fa-eye"></i> Detail</Link> <a href="https://wa.me/62887433130861?text=Halo%2C+saya+tertarik+dengan+produk+Rental+Mobil+Lepas+Kunci." target="_blank" rel="noopener" className="lpk-btn lpk-btn-wa" aria-label="Pesan lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i> Pesan</a></div>
          </div>
        </article>
        <article className="lpk-kartu">
          <Link to="/lapak/produk/voceran" className="lpk-foto" aria-label="Lihat detail Voceran"> <img src="/assets/img/_kecil/w480/lapak_produk_1784738835_d573e977_27c12c.webp" alt="Voceran" loading="lazy" decoding="async" /> <span className="lpk-status" title="Belum pernah online"><i></i>Offline</span> </Link>
          <div className="lpk-isi">
            <h3 className="lpk-nama"><Link to="/lapak/produk/voceran">Voceran</Link></h3>
            <div className="lpk-harga">Rp 5.000</div>
            <Link to="/lapak?pelapak=alan-net" className="lpk-toko" title="Lihat semua produk ALAN.NET"> <span className="lpk-av lpk-av-teks" aria-hidden="true">A</span> <span className="lpk-toko-teks"> <b>ALAN.NET</b> <small><i className="fa-regular fa-user"></i> ALAN RAMADHANI</small> </span> </Link>
            <div className="lpk-online"><i className="fa-regular fa-clock"></i> Belum pernah online</div>
            <div className="lpk-aksi"><Link to="/lapak/produk/voceran" className="lpk-btn lpk-btn-lihat" aria-label="Lihat detail Voceran"><i className="fa-regular fa-eye"></i> Detail</Link> <a href="https://wa.me/62887433130861?text=Halo%2C+saya+tertarik+dengan+produk+Voceran." target="_blank" rel="noopener" className="lpk-btn lpk-btn-wa" aria-label="Pesan lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i> Pesan</a></div>
          </div>
        </article>
        <article className="lpk-kartu">
          <Link to="/lapak/produk/sabun-colek" className="lpk-foto" aria-label="Lihat detail Sabun Colek "> <img src="/assets/img/_kecil/w480/lapak_produk_1784733739_07f2250f_ea49ef.webp" alt="Sabun Colek " loading="lazy" decoding="async" /> <span className="lpk-status" title="Belum pernah online"><i></i>Offline</span> </Link>
          <div className="lpk-isi">
            <h3 className="lpk-nama"><Link to="/lapak/produk/sabun-colek">Sabun Colek </Link></h3>
            <div className="lpk-harga">Rp 25.000</div>
            <Link to="/lapak?pelapak=bumdes" className="lpk-toko" title="Lihat semua produk BUMDES"> <img className="lpk-av" src="/assets/img/lapak/pelapak_1777308238.jpg" alt="" loading="lazy" decoding="async" /> <span className="lpk-toko-teks"> <b>BUMDES</b> <small><i className="fa-regular fa-user"></i> BAHTERA SAMUDERA</small> </span> </Link>
            <div className="lpk-online"><i className="fa-regular fa-clock"></i> Belum pernah online</div>
            <div className="lpk-aksi"><Link to="/lapak/produk/sabun-colek" className="lpk-btn lpk-btn-lihat" aria-label="Lihat detail Sabun Colek "><i className="fa-regular fa-eye"></i> Detail</Link> <a href="https://wa.me/62887433130861?text=Halo%2C+saya+tertarik+dengan+produk+Sabun+Colek+." target="_blank" rel="noopener" className="lpk-btn lpk-btn-wa" aria-label="Pesan lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i> Pesan</a></div>
          </div>
        </article>
        <article className="lpk-kartu">
          <Link to="/lapak/produk/sabun-cuci-piring" className="lpk-foto" aria-label="Lihat detail Sabun cuci piring"> <img src="/assets/img/_kecil/w480/lapak_produk_1784734064_c1d84322_8ce6b0.webp" alt="Sabun cuci piring" loading="lazy" decoding="async" /> <span className="lpk-status" title="Belum pernah online"><i></i>Offline</span> </Link>
          <div className="lpk-isi">
            <h3 className="lpk-nama"><Link to="/lapak/produk/sabun-cuci-piring">Sabun cuci piring</Link></h3>
            <div className="lpk-harga">Rp 25.000</div>
            <Link to="/lapak?pelapak=usaha-baru" className="lpk-toko" title="Lihat semua produk Usaha Baru"> <img className="lpk-av" src="/assets/img/lapak/pelapak_1778252196.webp" alt="" loading="lazy" decoding="async" /> <span className="lpk-toko-teks"> <b>Usaha Baru</b> <small><i className="fa-regular fa-user"></i> ILHAM</small> </span> </Link>
            <div className="lpk-online"><i className="fa-regular fa-clock"></i> Belum pernah online</div>
            <div className="lpk-aksi"><Link to="/lapak/produk/sabun-cuci-piring" className="lpk-btn lpk-btn-lihat" aria-label="Lihat detail Sabun cuci piring"><i className="fa-regular fa-eye"></i> Detail</Link> <a href="https://wa.me/62887433130861?text=Halo%2C+saya+tertarik+dengan+produk+Sabun+cuci+piring." target="_blank" rel="noopener" className="lpk-btn lpk-btn-wa" aria-label="Pesan lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i> Pesan</a></div>
          </div>
        </article>
        <article className="lpk-kartu">
          <Link to="/lapak/produk/kerajinan-tangan" className="lpk-foto" aria-label="Lihat detail Kerajinan tangan"> <img src="/assets/img/_kecil/w480/lapak_produk_1784734449_eab9917d_58fa6e.webp" alt="Kerajinan tangan" loading="lazy" decoding="async" /> <span className="lpk-status" title="Belum pernah online"><i></i>Offline</span> </Link>
          <div className="lpk-isi">
            <h3 className="lpk-nama"><Link to="/lapak/produk/kerajinan-tangan">Kerajinan tangan</Link></h3>
            <div className="lpk-harga">Rp 40.000</div>
            <Link to="/lapak?pelapak=bumdes" className="lpk-toko" title="Lihat semua produk BUMDES"> <img className="lpk-av" src="/assets/img/lapak/pelapak_1777308238.jpg" alt="" loading="lazy" decoding="async" /> <span className="lpk-toko-teks"> <b>BUMDES</b> <small><i className="fa-regular fa-user"></i> BAHTERA SAMUDERA</small> </span> </Link>
            <div className="lpk-online"><i className="fa-regular fa-clock"></i> Belum pernah online</div>
            <div className="lpk-aksi"><Link to="/lapak/produk/kerajinan-tangan" className="lpk-btn lpk-btn-lihat" aria-label="Lihat detail Kerajinan tangan"><i className="fa-regular fa-eye"></i> Detail</Link> <a href="https://wa.me/62887433130861?text=Halo%2C+saya+tertarik+dengan+produk+Kerajinan+tangan." target="_blank" rel="noopener" className="lpk-btn lpk-btn-wa" aria-label="Pesan lewat WhatsApp"><i className="fa-brands fa-whatsapp"></i> Pesan</a></div>
          </div>
        </article>
      </div>
    </section>
  );
}
