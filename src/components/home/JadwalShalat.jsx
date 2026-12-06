// Bagian beranda: JadwalShalat (markup dari bundle; perilakunya dijalankan oleh skrip halaman).
import { h } from '@/utils/inlineHandlers';

export default function JadwalShalat() {
  return (
    <section className="section sec-jadwal">
      <div id="jw_b4076dec" aria-label="Jadwal Shalat">
        <div className="jw-kartu">
          <div className="jw-kepala">
            <div className="jw-ikon" aria-hidden="true"><i className="fa-solid fa-mosque"></i></div>
            <div className="jw-info">
              <h3 className="jw-title">Jadwal Shalat</h3>
              <div className="jw-sub"><span><i className="fa-solid fa-location-dot me-1"></i><b>Tangerang</b> · Sabtu, 05/12/2026</span> <span className="jw-tambahan">Imsak <b>03:55</b> · Terbit <b>05:29</b></span></div>
            </div>
            <div className="jw-hitung">
              <div><small className="jw-berikut">Waktu berikutnya</small><strong className="jw-sisa">--:--:--</strong></div>
              <button type="button" className="jw-btn-kalender" onClick={h("jwBukaKalender_jw_b4076dec()")}><i className="fa-regular fa-calendar-days"></i> Jadwal Bulanan</button>
            </div>
          </div>
          <div className="jw-waktu">
            <div className="jw-box" data-jw="subuh" data-nama="Subuh" data-jam="04:05" style={{ animationDelay: "0.00s" }}><i className="fa-solid fa-cloud-moon" aria-hidden="true"></i><span className="jw-lbl">Subuh</span><span className="jw-jam">04:05</span></div>
            <div className="jw-box" data-jw="dhuha" data-nama="Dhuha" data-jam="05:44" style={{ animationDelay: "0.08s" }}><i className="fa-solid fa-cloud-sun" aria-hidden="true"></i><span className="jw-lbl">Dhuha</span><span className="jw-jam">05:44</span></div>
            <div className="jw-box" data-jw="dzuhur" data-nama="Dzuhur" data-jam="11:43" style={{ animationDelay: "0.16s" }}><i className="fa-solid fa-sun" aria-hidden="true"></i><span className="jw-lbl">Dzuhur</span><span className="jw-jam">11:43</span></div>
            <div className="jw-box" data-jw="ashar" data-nama="Ashar" data-jam="15:10" style={{ animationDelay: "0.24s" }}><i className="fa-solid fa-cloud-sun" aria-hidden="true"></i><span className="jw-lbl">Ashar</span><span className="jw-jam">15:10</span></div>
            <div className="jw-box" data-jw="maghrib" data-nama="Maghrib" data-jam="17:57" style={{ animationDelay: "0.32s" }}><i className="fa-solid fa-sun-plant-wilt" aria-hidden="true"></i><span className="jw-lbl">Maghrib</span><span className="jw-jam">17:57</span></div>
            <div className="jw-box" data-jw="isya" data-nama="Isya" data-jam="19:13" style={{ animationDelay: "0.40s" }}><i className="fa-solid fa-moon" aria-hidden="true"></i><span className="jw-lbl">Isya</span><span className="jw-jam">19:13</span></div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="jw_b4076dec_modal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
          <div className="modal-content rounded-4 border-0">
            <div className="modal-header" style={{ background: "linear-gradient(135deg,var(--primary,#2563eb),var(--primary-dark,#1d4ed8))", color: "#fff", borderRadius: "16px 16px 0 0" }}>
              <h6 className="modal-title fw-bold mb-0"><i className="fa-regular fa-calendar-days me-2"></i>Jadwal Shalat Bulanan — Tangerang</h6>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body p-0">
              <div id="jw_b4076dec_modal_body" className="p-4 text-center text-muted"><i className="fa-solid fa-spinner fa-spin me-1"></i> Memuat jadwal bulan ini...</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
