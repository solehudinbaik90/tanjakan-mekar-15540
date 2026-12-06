// Bagian beranda: Apbdes (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function Apbdes() {
  return (
    <section className="section apb-sec" aria-labelledby="apbJudul">
      <div className="apb-wrap">
        <div className="apb-kepala">
          <div>
            <div className="apb-eyebrow">Transparansi Anggaran</div>
            <h2 id="apbJudul">APB Desa <span>Tahun 2026</span></h2>
            <p>Anggaran dan realisasi pendapatan, belanja, serta pembiayaan desa.</p>
          </div>
          <svg className="apb-ilus" viewBox="0 0 240 122" aria-hidden="true" focusable="false"> <ellipse cx="122" cy="113" rx="112" ry="6" fill="rgba(var(--primary-rgb), .08)"></ellipse>  <g className="il-apung"> <rect x="58" y="58" width="66" height="50" rx="3" fill="#fff" stroke="#dbe4ef"></rect> <polygon points="52,60 91,36 130,60" fill="var(--primary)" opacity=".9"></polygon> <rect x="64" y="58" width="54" height="5" fill="rgba(var(--primary-rgb), .15)"></rect> <rect x="68" y="72" width="10" height="12" rx="1.5" fill="rgba(var(--primary-rgb), .18)"></rect> <rect x="104" y="72" width="10" height="12" rx="1.5" fill="rgba(var(--primary-rgb), .18)"></rect> <rect x="84" y="82" width="14" height="26" rx="2" fill="rgba(var(--primary-rgb), .3)"></rect> <line x1="91" y1="36" x2="91" y2="16" stroke="#94a3b8" strokeWidth="1.6"></line> <g className="il-bendera"><rect x="91" y="16" width="14" height="5" fill="#ef4444"></rect><rect x="91" y="21" width="14" height="5" fill="#fff" stroke="#e2e8f0" strokeWidth=".6"></rect></g> </g>  <g> <ellipse cx="30" cy="106" rx="16" ry="5" fill="#d97706"></ellipse><rect x="14" y="99" width="32" height="7" fill="#f59e0b"></rect><ellipse cx="30" cy="99" rx="16" ry="5" fill="#fbbf24"></ellipse> <rect x="14" y="92" width="32" height="7" fill="#f59e0b"></rect><ellipse cx="30" cy="92" rx="16" ry="5" fill="#fcd34d"></ellipse> <rect x="14" y="85" width="32" height="7" fill="#f59e0b"></rect><ellipse cx="30" cy="85" rx="16" ry="5" fill="#fde68a"></ellipse> <text x="30" y="88" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#b45309" fontFamily="inherit">Rp</text> <g className="il-koin-jatuh"><ellipse cx="30" cy="74" rx="9" ry="9" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5"></ellipse><text x="30" y="77" textAnchor="middle" fontSize="7" fontWeight="800" fill="#b45309" fontFamily="inherit">Rp</text></g> </g>  <g> <rect x="146" y="34" width="84" height="74" rx="10" fill="#fff" stroke="#e2e8f0"></rect> <line x1="154" y1="98" x2="222" y2="98" stroke="#e2e8f0"></line> <rect className="il-bar" x="158" y="74" width="10" height="24" rx="2.5" fill="rgba(5,150,105,.75)"></rect> <rect className="il-bar" x="173" y="64" width="10" height="34" rx="2.5" fill="rgba(var(--primary-rgb), .75)"></rect> <rect className="il-bar" x="188" y="56" width="10" height="42" rx="2.5" fill="rgba(217,119,6,.75)"></rect> <rect className="il-bar" x="203" y="46" width="10" height="52" rx="2.5" fill="var(--primary)"></rect> <polyline className="il-tren" points="160,70 176,60 192,52 210,40" fill="none" stroke="#0f172a" strokeOpacity=".55" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></polyline> <circle cx="210" cy="40" r="2.6" fill="#0f172a" fillOpacity=".6"></circle> </g> <path className="il-kilau" d="M140 18 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#fbbf24"></path> <path className="il-kilau k2" d="M48 30 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5z" fill="rgba(var(--primary-rgb), .7)"></path> </svg>
        </div>
        <div className="apb-grid">
          <article className="apb-kartu k-pendapatan" aria-label="Pendapatan: realisasi 100% dari anggaran">
            <div className="apb-atas">
              <h3>Pendapatan</h3>
              <div className="apb-cincin" data-persen="100"><svg viewBox="0 0 84 84" aria-hidden="true"><circle className="jalur" cx="42" cy="42" r="38"></circle><circle className="isi" cx="42" cy="42" r="38"></circle></svg> <b>100%</b></div>
            </div>
            <div className="apb-nilai">
              <div className="apb-baris">
                <span className="apb-ikon" aria-hidden="true"><i className="fa-solid fa-hand-holding-dollar"></i></span>
                <div style={{ minWidth: "0" }}><small>Anggaran</small><strong title="Rp 1.296.977.700,00">Rp 1.296.977.700,00</strong></div>
              </div>
              <div className="apb-baris">
                <span className="apb-ikon" aria-hidden="true"><i className="fa-solid fa-wallet"></i></span>
                <div style={{ minWidth: "0" }}><small>Realisasi</small><strong title="Rp 1.296.977.700,00">Rp 1.296.977.700,00</strong></div>
              </div>
            </div>
            <div className="apb-sisa">Sisa dana setelah belanja: <b>Rp 865.301.700,00</b></div>
            <div className="apb-bar" aria-hidden="true"><span><i data-lebar="100"></i></span></div>
          </article>
          <article className="apb-kartu k-belanja" aria-label="Belanja: realisasi 100% dari anggaran">
            <div className="apb-atas">
              <h3>Belanja</h3>
              <div className="apb-cincin" data-persen="100"><svg viewBox="0 0 84 84" aria-hidden="true"><circle className="jalur" cx="42" cy="42" r="38"></circle><circle className="isi" cx="42" cy="42" r="38"></circle></svg> <b>100%</b></div>
            </div>
            <div className="apb-nilai">
              <div className="apb-baris">
                <span className="apb-ikon" aria-hidden="true"><i className="fa-solid fa-hand-holding-dollar"></i></span>
                <div style={{ minWidth: "0" }}><small>Anggaran</small><strong title="Rp 431.676.000,00">Rp 431.676.000,00</strong></div>
              </div>
              <div className="apb-baris">
                <span className="apb-ikon" aria-hidden="true"><i className="fa-solid fa-wallet"></i></span>
                <div style={{ minWidth: "0" }}><small>Realisasi</small><strong title="Rp 431.676.000,00">Rp 431.676.000,00</strong></div>
              </div>
            </div>
            <div className="apb-bar" aria-hidden="true"><span><i data-lebar="100"></i></span></div>
          </article>
          <article className="apb-kartu k-pembiayaan" aria-label="Pembiayaan: realisasi 0% dari anggaran">
            <div className="apb-atas">
              <h3>Pembiayaan</h3>
              <div className="apb-cincin" data-persen="0"><svg viewBox="0 0 84 84" aria-hidden="true"><circle className="jalur" cx="42" cy="42" r="38"></circle><circle className="isi" cx="42" cy="42" r="38"></circle></svg> <b>0%</b></div>
            </div>
            <div className="apb-nilai">
              <div className="apb-baris">
                <span className="apb-ikon" aria-hidden="true"><i className="fa-solid fa-hand-holding-dollar"></i></span>
                <div style={{ minWidth: "0" }}><small>Anggaran</small><strong title="Rp 0,00">Rp 0,00</strong></div>
              </div>
              <div className="apb-baris">
                <span className="apb-ikon" aria-hidden="true"><i className="fa-solid fa-wallet"></i></span>
                <div style={{ minWidth: "0" }}><small>Realisasi</small><strong title="Rp 0,00">Rp 0,00</strong></div>
              </div>
            </div>
            <div className="apb-bar" aria-hidden="true"><span><i data-lebar="0"></i></span></div>
          </article>
        </div>
        <div className="apb-kaki"><span className="apb-silpa" title="Sisa Lebih Perhitungan Anggaran"> <i className="fa-solid fa-scale-balanced"></i> SiLPA <b>Rp 865.301.700,00</b> </span> <Link to="/apbdes" className="apb-tombol">Lihat Detail APB Desa <i className="fa-solid fa-arrow-right-long"></i></Link></div>
      </div>
    </section>
  );
}
