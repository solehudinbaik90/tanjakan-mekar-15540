// Bagian beranda: JamKerja (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { Link } from 'react-router-dom';

export default function JamKerja() {
  return (
    <section className="section pb-5">
      <div className="row g-3">
        <div className="col-lg-4 col-md-12">
          <div className="info-box">
            <div className="info-box-header">
              <div className="info-icon"><i className="fa-regular fa-clock"></i></div>
              <div className="info-title"><small>Jadwal Buka</small> Jam Kerja Pelayanan</div>
            </div>
            <div className="info-box-body jk-body">
              <div className="jk-status" id="jkStatus" data-now="1796439922" data-ofs="25200"><span className="jk-dot"></span><b>Memeriksa…</b><small></small></div>
              <ul className="jk-list">
                <li className="jk-hari" data-no="1" data-m="08:00" data-k="16:00" data-nama="Senin"><span className="jk-nama">Senin</span> <span className="jk-jam">08:00–16:00</span></li>
                <li className="jk-hari" data-no="2" data-m="08:00" data-k="16:00" data-nama="Selasa"><span className="jk-nama">Selasa</span> <span className="jk-jam">08:00–16:00</span></li>
                <li className="jk-hari" data-no="3" data-m="08:00" data-k="16:00" data-nama="Rabu"><span className="jk-nama">Rabu</span> <span className="jk-jam">08:00–16:00</span></li>
                <li className="jk-hari" data-no="4" data-m="08:00" data-k="16:00" data-nama="Kamis"><span className="jk-nama">Kamis</span> <span className="jk-jam">08:00–16:00</span></li>
                <li className="jk-hari" data-no="5" data-m="08:00" data-k="16:00" data-nama="Jumat"><span className="jk-nama">Jumat</span> <span className="jk-jam">08:00–16:00</span></li>
                <li className="jk-hari libur" data-no="6" data-m="" data-k="" data-nama="Sabtu"><span className="jk-nama">Sabtu</span> <span className="jk-jam">Libur</span></li>
                <li className="jk-hari libur" data-no="7" data-m="" data-k="" data-nama="Minggu"><span className="jk-nama">Minggu</span> <span className="jk-jam">Libur</span></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="info-box map-box">
            <div className="info-box-header">
              <div className="info-icon"><i className="fa-solid fa-location-dot"></i></div>
              <div className="info-title"><small>Lokasi</small> Kantor DESA</div>
            </div>
            <div className="info-box-body">
              <div className="map-container-modern pk-wadah">
                <div className="map-badge"><i className="fa-solid fa-building"></i> Kantor Desa</div>
                <div id="mapKantorDesa" className="map-frame pk-peta"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4 col-md-6">
          <div className="info-box map-box-alt">
            <div className="info-box-header">
              <div className="info-icon"><i className="fa-solid fa-map"></i></div>
              <div className="info-title"><small>Peta Wilayah</small> DESA</div>
            </div>
            <div className="info-box-body">
              <div className="map-container-modern pk-wadah">
                <Link to="/peta-desa" className="map-badge text-decoration-none" title="Buka peta lengkap & data wilayah"><i className="fa-solid fa-map-location-dot"></i> Peta lengkap <i className="fa-solid fa-arrow-right" style={{ fontSize: ".65em" }}></i></Link>
                <div id="mapWilayahDesa" className="map-frame pk-peta"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
