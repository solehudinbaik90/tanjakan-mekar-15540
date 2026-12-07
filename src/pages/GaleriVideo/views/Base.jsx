// Tampilan hasil konversi otomatis dari bundle: galeri_video/index.html
import { Link } from 'react-router-dom';

export default function View() {
  return (
    <>
      <main>
        <div className="gvh">
          <section className="gvh-hero">
            <div className="container">
              <nav className="gvh-crumb" aria-label="breadcrumb"><Link to="/">Beranda</Link> › <span>Galeri Video</span></nav>
              <h1><span className="ik"><i className="fa-solid fa-play"></i></span>Galeri Video</h1>
              <p>Dokumentasi kegiatan, pembangunan, dan informasi desa dalam bentuk video. Klik video untuk memutarnya langsung di halaman ini.</p>
              <form className="gvh-cari" method="get" action="galeri_video.php" role="search"> <input type="search" name="q" defaultValue="" placeholder="Cari judul video..." aria-label="Cari video" maxLength="100" /> <button type="submit"><i className="fa-solid fa-magnifying-glass me-1"></i>Cari</button> </form>
              <div className="gvh-aksi"><span className="gvh-pil"><i className="fa-solid fa-film"></i>3 video</span> <a className="gvh-pil yt" href="https://www.youtube.com/watch?v=87Wb47fmNWA" target="_blank" rel="noopener"><i className="fa-brands fa-youtube"></i>Kanal YouTube Desa</a></div>
            </div>
          </section>
          <div className="container">
            <div className="gvh-panel">
              <div>Menampilkan <b>3</b> video</div>
            </div>
            <div className="gvh-grid"><button type="button" className="gvh-card" data-i="0" style={{ "--d": "0" }} aria-label="Putar video: CARA SETTING INFO DESA - TANJAKAN MEKAR"> <span className="gvh-th"><img src="/assets/ext/i.ytimg.com/vi/oZyNoUDxL28/hqdefault_1uzb7ar.jpg" alt="" loading="eager" decoding="async" width="480" height="360" /> <span className="gvh-play"><svg viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7c-.8-2.9-3-5.2-5.9-6C55.4.3 34 .3 34 .3s-21.4 0-26.6 1.4c-2.9.8-5.1 3.1-5.9 6C0 13 0 24 0 24s0 11 1.5 16.3c.8 2.9 3 5.2 5.9 6C12.6 47.7 34 47.7 34 47.7s21.4 0 26.6-1.4c2.9-.8 5.1-3.1 5.9-6C68 35 68 24 68 24s0-11-1.5-16.3z" fill="#f00"></path><path d="M45 24 27 14v20" fill="#fff"></path></svg></span> </span> <span className="gvh-tx"> <span className="gvh-jd">CARA SETTING INFO DESA - TANJAKAN MEKAR</span> <span className="gvh-ds">Website Modern</span> <span className="gvh-meta"><span><i className="fa-regular fa-calendar"></i>20 Okt 2026</span><span><i className="fa-brands fa-youtube"></i>YouTube</span></span> </span> </button> <button type="button" className="gvh-card" data-i="1" style={{ "--d": "1" }} aria-label="Putar video: Tanjakan Mekar"> <span className="gvh-th"><img src="/assets/ext/i.ytimg.com/vi/U2dTfEbyWRw/hqdefault_1uzb7ar.jpg" alt="" loading="eager" decoding="async" width="480" height="360" /> <span className="gvh-play"><svg viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7c-.8-2.9-3-5.2-5.9-6C55.4.3 34 .3 34 .3s-21.4 0-26.6 1.4c-2.9.8-5.1 3.1-5.9 6C0 13 0 24 0 24s0 11 1.5 16.3c.8 2.9 3 5.2 5.9 6C12.6 47.7 34 47.7 34 47.7s21.4 0 26.6-1.4c2.9-.8 5.1-3.1 5.9-6C68 35 68 24 68 24s0-11-1.5-16.3z" fill="#f00"></path><path d="M45 24 27 14v20" fill="#fff"></path></svg></span> </span> <span className="gvh-tx"> <span className="gvh-jd">Tanjakan Mekar</span> <span className="gvh-ds">Website Modern</span> <span className="gvh-meta"><span><i className="fa-regular fa-calendar"></i>20 Okt 2026</span><span><i className="fa-brands fa-youtube"></i>YouTube</span></span> </span> </button> <button type="button" className="gvh-card" data-i="2" style={{ "--d": "2" }} aria-label="Putar video: Website desa Tanjakan Mekar"> <span className="gvh-th"><img src="/assets/ext/i.ytimg.com/vi/R5uHRS3XMDQ/hqdefault_1uzb7ar.jpg" alt="" loading="eager" decoding="async" width="480" height="360" /> <span className="gvh-play"><svg viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7c-.8-2.9-3-5.2-5.9-6C55.4.3 34 .3 34 .3s-21.4 0-26.6 1.4c-2.9.8-5.1 3.1-5.9 6C0 13 0 24 0 24s0 11 1.5 16.3c.8 2.9 3 5.2 5.9 6C12.6 47.7 34 47.7 34 47.7s21.4 0 26.6-1.4c2.9-.8 5.1-3.1 5.9-6C68 35 68 24 68 24s0-11-1.5-16.3z" fill="#f00"></path><path d="M45 24 27 14v20" fill="#fff"></path></svg></span> </span> <span className="gvh-tx"> <span className="gvh-jd">Website desa Tanjakan Mekar</span> <span className="gvh-ds">website modern</span> <span className="gvh-meta"><span><i className="fa-regular fa-calendar"></i>20 Okt 2026</span><span><i className="fa-brands fa-youtube"></i>YouTube</span></span> </span> </button></div>
          </div>
        </div>
        <div className="gvw-pop" id="gvwPop" role="dialog" aria-modal="true" aria-labelledby="gvwJudul" aria-hidden="true">
          <button type="button" className="gvw-btn gvw-tutup" id="gvwTutup" aria-label="Tutup video"><i className="fa-solid fa-xmark"></i></button>
          <div className="gvw-box">
            <div className="gvw-layar" id="gvwLayar"></div>
            <div className="gvw-info">
              <div className="teks">
                <h3 id="gvwJudul"></h3>
                <p id="gvwDesk"></p>
                <div className="gvw-urut" id="gvwUrut"></div>
              </div>
              <div className="tombol"><button type="button" className="gvw-btn" id="gvwPrev" aria-label="Video sebelumnya"><i className="fa-solid fa-chevron-left"></i></button> <button type="button" className="gvw-btn" id="gvwNext" aria-label="Video berikutnya"><i className="fa-solid fa-chevron-right"></i></button> <Link to="/galeri-video" className="gvw-btn yt" id="gvwYt" target="_blank" rel="noopener" aria-label="Tonton di YouTube" title="Tonton di YouTube"><i className="fa-brands fa-youtube"></i></Link></div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
