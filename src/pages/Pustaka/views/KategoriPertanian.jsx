// Tampilan hasil konversi otomatis dari bundle: pustaka/index_10ztwvt.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <section className="pk-wrap">
          <div className="container">
            <div className="pk-title">
              <h1>Pustaka Desa</h1>
              <p>Perpustakaan digital desa. Baca buku, panduan, dan dokumen desa secara gratis — cukup klik sampul buku.</p>
            </div>
            <div className="pk-bar">
              <nav className="pk-kat" aria-label="Kategori buku"> <Link to="/pustaka" className="">Semua</Link> <Link to="/pustaka?kategori=pertanian" className="on">Pertanian</Link> </nav>
              <form className="pk-cari" method="GET" role="search"> <input type="hidden" name="kategori" defaultValue="Pertanian" /> <input type="search" name="q" defaultValue="" placeholder="Ketik kata pencarian disini..." aria-label="Cari buku" /> <button type="submit"><i className="fa-solid fa-magnifying-glass me-1"></i>CARI</button> </form>
            </div>
            <div className="pk-grid"><button type="button" className="pk-item" data-buku={"{\"id\":2,\"judul\":\"SNI 8964_2021 Standar Mutu Kopi Sangrai dan Kopi Bubuk\",\"penulis\":null,\"penerbit\":null,\"tahun\":null,\"kategori\":\"Pertanian\",\"deskripsi\":\"SNI 8964_2021 Standar Mutu Kopi Sangrai dan Kopi Bubuk\",\"halaman\":7,\"ukuran\":\"2,2 MB\",\"sumber\":\"file\",\"pdf\":\"assets\\/dokumen\\/pustaka\\/buku_20261121_0044824ea6e2493f.pdf\",\"drive\":null}"} aria-label="Baca buku SNI 8964_2021 Standar Mutu Kopi Sangrai dan Kopi Bubuk"> <span className="pk-cv"> <img src="/assets/dokumen/pustaka/sampul_1795256303_2ca6cce9.webp" alt="Sampul SNI 8964_2021 Standar Mutu Kopi Sangrai dan Kopi Bubuk" loading="lazy" referrerPolicy="no-referrer" onError={h("this.style.display='none';this.nextElementSibling.style.display='flex'")} /> <span className="ph" style={{ display: "none" }}><i className="fa-solid fa-book fs-2 opacity-75"></i>SNI 8964_2021 Standar Mutu Kopi Sangrai dan Kopi Bubuk</span> <span className="baca"><i className="fa-solid fa-book-open-reader me-1"></i>Baca sekarang</span> </span> <span className="pk-nm">SNI 8964_2021 Standar Mutu Kopi Sangrai dan Kopi Bubuk</span> </button> <button type="button" className="pk-item" data-buku={"{\"id\":1,\"judul\":\"Produksi Benih Padi Inbrida Terstandar\",\"penulis\":\"-\",\"penerbit\":null,\"tahun\":null,\"kategori\":\"Pertanian\",\"deskripsi\":\"Produksi Benih Padi Inbrida Terstandar\",\"halaman\":24,\"ukuran\":\"4,9 MB\",\"sumber\":\"file\",\"pdf\":\"assets\\/dokumen\\/pustaka\\/buku_20261121_5bbb886a39774029.pdf\",\"drive\":null}"} aria-label="Baca buku Produksi Benih Padi Inbrida Terstandar"> <span className="pk-cv"> <img src="/assets/dokumen/pustaka/sampul_1795256362_567b230b.webp" alt="Sampul Produksi Benih Padi Inbrida Terstandar" loading="lazy" referrerPolicy="no-referrer" onError={h("this.style.display='none';this.nextElementSibling.style.display='flex'")} /> <span className="ph" style={{ display: "none" }}><i className="fa-solid fa-book fs-2 opacity-75"></i>Produksi Benih Padi Inbrida Terstandar</span> <span className="baca"><i className="fa-solid fa-book-open-reader me-1"></i>Baca sekarang</span> </span> <span className="pk-nm">Produksi Benih Padi Inbrida Terstandar</span> </button></div>
          </div>
        </section>
        <div className="modal fade" id="pkModal" tabIndex="-1" aria-labelledby="prJudul" aria-hidden="true">
          <div className="modal-dialog modal-dialog-centered modal-fullscreen-md-down">
            <div className="modal-content">
              <div className="pr-head">
                <div className="t">
                  <h2 id="prJudul">Buku</h2>
                  <small id="prMeta"></small>
                </div>
                <button type="button" className="pr-btn d-none" id="prMode" title="Mode gulir" aria-label="Ganti mode baca"><i className="fa-solid fa-scroll"></i></button> <button type="button" className="pr-btn" id="prInfoBtn" title="Tentang buku" aria-label="Tentang buku"><i className="fa-solid fa-circle-info"></i></button> <button type="button" className="pr-btn" id="prFull" title="Layar penuh" aria-label="Layar penuh"><i className="fa-solid fa-expand"></i></button> <button type="button" className="pr-btn" data-bs-dismiss="modal" title="Tutup" aria-label="Tutup"><i className="fa-solid fa-xmark"></i></button>
              </div>
              <div className="pr-info d-none" id="prInfo"></div>
              <div className="pr-body" id="prBody">
                <div className="pr-load" id="prLoad">
                  <div className="spinner-border text-info" role="status"></div>
                  <div id="prLoadTeks">Membuka buku…</div>
                  <div className="bar"><i id="prBar"></i></div>
                </div>
                <div className="pr-pages" id="prPages" tabIndex="0" aria-label="Halaman buku"></div>
                <div className="fb-stage d-none" id="fbStage" tabIndex="0" aria-label="Buku (flipbook)">
                  <div className="fb-zoom" id="fbZoom">
                    <div className="fb-host" id="fbHost"></div>
                  </div>
                </div>
                <div className="fb-pan" id="fbPan" hidden></div>
                <button type="button" className="fb-nav prev d-none" id="fbKiri" aria-label="Halaman sebelumnya"><i className="fa-solid fa-chevron-left"></i></button> <button type="button" className="fb-nav next d-none" id="fbKanan" aria-label="Halaman berikutnya"><i className="fa-solid fa-chevron-right"></i></button>
                <aside className="fb-thumbs" id="fbThumbs" aria-label="Daftar halaman">
                  <div className="hd"><span><i className="fa-solid fa-table-cells-large me-2"></i>Daftar Halaman</span><button type="button" className="pr-btn" id="fbThumbTutup" aria-label="Tutup daftar halaman"><i className="fa-solid fa-xmark"></i></button></div>
                  <div className="grid" id="fbThumbGrid"></div>
                </aside>
                <div className="pr-tool fb-tool d-none" id="fbTool"><button type="button" className="pr-btn opt2" id="fbAwal" title="Halaman pertama" aria-label="Halaman pertama"><i className="fa-solid fa-backward-step"></i></button> <button type="button" className="pr-btn" id="fbPrev" title="Sebelumnya" aria-label="Halaman sebelumnya"><i className="fa-solid fa-chevron-left"></i></button> <span className="no-hal" id="fbNo" title="Lompat ke halaman" role="button" tabIndex="0">1 / 1</span> <button type="button" className="pr-btn" id="fbNext" title="Berikutnya" aria-label="Halaman berikutnya"><i className="fa-solid fa-chevron-right"></i></button> <button type="button" className="pr-btn opt2" id="fbAkhir" title="Halaman terakhir" aria-label="Halaman terakhir"><i className="fa-solid fa-forward-step"></i></button> <span className="sep"></span> <button type="button" className="pr-btn" id="fbThumbBtn" title="Daftar halaman" aria-label="Daftar halaman"><i className="fa-solid fa-table-cells-large"></i></button> <button type="button" className="pr-btn" id="fbOut" title="Perkecil" aria-label="Perkecil"><i className="fa-solid fa-magnifying-glass-minus"></i></button> <button type="button" className="pr-btn" id="fbIn" title="Perbesar" aria-label="Perbesar"><i className="fa-solid fa-magnifying-glass-plus"></i></button> <button type="button" className="pr-btn" id="fbSuara" title="Suara balik halaman" aria-label="Suara balik halaman"><i className="fa-solid fa-volume-high"></i></button></div>
                <div className="pr-tool d-none" id="prTool"><button type="button" className="pr-btn" id="prPrev" aria-label="Halaman sebelumnya"><i className="fa-solid fa-chevron-up"></i></button> <input type="text" inputMode="numeric" id="prNo" defaultValue="1" aria-label="Nomor halaman" /><span>/ <b id="prTot">0</b></span> <button type="button" className="pr-btn" id="prNext" aria-label="Halaman berikutnya"><i className="fa-solid fa-chevron-down"></i></button> <span className="sep"></span> <button type="button" className="pr-btn" id="prOut" aria-label="Perkecil"><i className="fa-solid fa-magnifying-glass-minus"></i></button> <button type="button" className="pr-btn opt" id="prFit" aria-label="Sesuaikan lebar"><i className="fa-solid fa-arrows-left-right-to-line"></i></button> <button type="button" className="pr-btn" id="prIn" aria-label="Perbesar"><i className="fa-solid fa-magnifying-glass-plus"></i></button></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
