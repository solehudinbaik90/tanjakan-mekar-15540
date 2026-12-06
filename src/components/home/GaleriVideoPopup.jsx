// Bagian beranda: GaleriVideoPopup (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function GaleriVideoPopup() {
  return (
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
          <div className="tombol"><button type="button" className="gvw-btn" id="gvwPrev" aria-label="Video sebelumnya"><i className="fa-solid fa-chevron-left"></i></button> <button type="button" className="gvw-btn" id="gvwNext" aria-label="Video berikutnya"><i className="fa-solid fa-chevron-right"></i></button> <Link to="/" className="gvw-btn yt" id="gvwYt" target="_blank" rel="noopener" aria-label="Tonton di YouTube" title="Tonton di YouTube"><i className="fa-brands fa-youtube"></i></Link></div>
        </div>
      </div>
    </div>
  );
}
