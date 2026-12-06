// Bilah info berjalan.

export default function InfoBar() {
  return (
    <div className="info-bar">
      <div className="info-bar-label"><i className="fa-solid fa-bolt"></i> INFO</div>
      <div className="info-bar-content">
        <marquee scrollamount="4"> <span style={{ marginRight: "40px" }}> <i className="fa-solid fa-circle-info" style={{ color: "var(--primary)", marginRight: "4px" }}></i> <a href="https://desa-tanjakan-mekar.vercel.app/">Desa Digital adalah solusi inovatif untuk pelayanan desa yang lebih cepat, transparan, dan modern. Dengan sistem berbasis online, warga kini bisa mengurus kebutuhan tanpa ribet�cukup dari rumah.</a> </span> <span style={{ marginRight: "40px" }}> <i className="fa-solid fa-circle-info" style={{ color: "var(--primary)", marginRight: "4px" }}></i> <a href="https://desa-tanjakan-mekar.vercel.app/">SELAMAT DATANG DI WEBSITE RESMI DESA TANJAKAN MEKAR</a> </span> </marquee>
      </div>
    </div>
  );
}
