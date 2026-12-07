// Tampilan hasil konversi otomatis dari bundle: visi_misi_desa/index.html
import { Link } from 'react-router-dom';
import { h } from '@/utils/inlineHandlers';

export default function View() {
  return (
    <>
      <main>
        <div className="vm-page">
          <section className="vm-hero text-center">
            <div className="vm-orb o1"></div>
            <div className="vm-orb o2"></div>
            <div className="vm-orb o3"></div>
            <div className="vm-wrap" style={{ position: "relative", zIndex: "2" }}>
              <div className="vm-load" style={{ "--d": "0" }}>
                <div className="vm-crumb"><Link to="/"><i className="fa-solid fa-house me-1"></i>Beranda</Link><span className="sep">/</span><span>Visi &amp; Misi</span></div>
              </div>
              <div className="vm-load" style={{ "--d": "1" }}><span className="vm-eyebrow"><i className="fa-solid fa-compass me-2"></i>Profil Desa Tanjakan Mekar</span></div>
              <h1 className="vm-load" style={{ "--d": "2" }}>Arah &amp; <span>Cita-Cita Pembangunan</span></h1>
              <p className="vm-sub vm-load" style={{ "--d": "3" }}>Cita-cita bersama, komitmen pelayanan, dan strategi nyata jajaran pemerintah desa dalam mewujudkan kesejahteraan seluruh masyarakat.000</p>
              <div className="vm-chips vm-load" style={{ "--d": "4" }}>
                <div className="vm-chip">
                  <i className="fa-solid fa-user-tie"></i>
                  <div><b>7</b><small>Perangkat DESA</small></div>
                </div>
                <div className="vm-chip">
                  <i className="fa-solid fa-people-group"></i>
                  <div><b>6</b><small>Lembaga</small></div>
                </div>
                <div className="vm-chip">
                  <i className="fa-solid fa-handshake-angle"></i>
                  <div><b>8</b><small>Mitra Sinergi</small></div>
                </div>
              </div>
            </div>
            <div className="vm-wave"><svg viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path fill="#f8fafc" d="M0,40 C240,80 480,0 720,30 C960,60 1200,70 1440,20 L1440,70 L0,70 Z"></path></svg></div>
          </section>
          <div className="vm-wrap">
            <section className="vm-visi vm-reveal" id="visi">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="vm-visi-ic"><i className="fa-solid fa-eye"></i></div>
                <div>
                  <span className="vm-tag visi">Visi Utama</span>
                  <h2 className="vm-visi-judul mt-2">Visi DESA</h2>
                </div>
              </div>
              <div className="vm-rich">
                <p>Terwujudnya Desa yang Maju, Mandiri, Sejahtera, Transparan, dan Berdaya Saing Berlandaskan Semangat Gotong Royong.</p>
              </div>
              <div className="mt-4 pt-3 border-top small text-muted"><i className="fa-regular fa-clock me-1"></i>Diperbarui 5 Oktober 2026</div>
            </section>
          </div>
          <section className="vm-sec" id="misi">
            <div className="vm-wrap">
              <div className="vm-sec-head vm-reveal">
                <span className="vm-tag misi"><i className="fa-solid fa-list-check"></i>Misi Strategis</span>
                <h2>Langkah Nyata Mewujudkan Visi</h2>
                <p>Komitmen dan program kerja yang dijalankan jajaran pemerintah desa bersama masyarakat.</p>
              </div>
              <div className="vm-misi-grid">
                <div className="vm-misi-item vm-reveal" style={{ "--d": "0" }}>
                  <div className="vm-no">1</div>
                  <div className="vm-isi vm-rich"><strong>Meningkatkan kualitas pelayanan masyarakat</strong> yang cepat, mudah, transparan, akuntabel, dan berbasis teknologi informasi.</div>
                </div>
                <div className="vm-misi-item vm-reveal" style={{ "--d": "1" }}>
                  <div className="vm-no">2</div>
                  <div className="vm-isi vm-rich"><strong>Meningkatkan kualitas sumber daya manusia</strong> melalui pendidikan, kesehatan, pembinaan generasi muda, serta pemberdayaan masyarakat.</div>
                </div>
                <div className="vm-misi-item vm-reveal" style={{ "--d": "2" }}>
                  <div className="vm-no">3</div>
                  <div className="vm-isi vm-rich"><strong>Meningkatkan perekonomian desa</strong> dengan mengembangkan UMKM, BUM Desa, potensi lokal, pertanian, perdagangan, dan sektor ekonomi produktif lainnya.</div>
                </div>
                <div className="vm-misi-item vm-reveal" style={{ "--d": "3" }}>
                  <div className="vm-no">4</div>
                  <div className="vm-isi vm-rich"><strong>Meningkatkan pembangunan infrastruktur desa</strong> yang merata, berkualitas, berkelanjutan, dan sesuai dengan kebutuhan masyarakat.</div>
                </div>
                <div className="vm-misi-item vm-reveal" style={{ "--d": "0" }}>
                  <div className="vm-no">5</div>
                  <div className="vm-isi vm-rich"><strong>Mewujudkan tata kelola pemerintahan desa yang baik</strong> melalui transparansi, partisipasi masyarakat, profesionalisme aparatur, serta pengelolaan keuangan desa yang bertanggung jawab.</div>
                </div>
                <div className="vm-misi-item vm-reveal" style={{ "--d": "1" }}>
                  <div className="vm-no">6</div>
                  <div className="vm-isi vm-rich"><strong>Meningkatkan ketahanan sosial dan kepedulian masyarakat</strong> melalui penguatan kelembagaan desa, gotong royong, keamanan, ketertiban, serta kegiatan sosial kemasyarakatan.</div>
                </div>
                <div className="vm-misi-item vm-reveal" style={{ "--d": "2" }}>
                  <div className="vm-no">7</div>
                  <div className="vm-isi vm-rich"><strong>Mengembangkan potensi dan inovasi desa</strong> untuk menciptakan desa yang adaptif terhadap perkembangan teknologi dan perubahan zaman.</div>
                </div>
                <div className="vm-misi-item vm-reveal" style={{ "--d": "3" }}>
                  <div className="vm-no">8</div>
                  <div className="vm-isi vm-rich"><strong>Mewujudkan lingkungan desa yang bersih, sehat, aman, dan berkelanjutan</strong> dengan meningkatkan kesadaran masyarakat terhadap kebersihan dan kelestarian lingkungan.</div>
                </div>
              </div>
            </div>
          </section>
          <section className="vm-sec" id="struktur">
            <div className="vm-wrap">
              <div className="vm-sec-head vm-reveal">
                <span className="vm-tag struktur"><i className="fa-solid fa-sitemap"></i>Struktur Pemerintahan</span>
                <h2>Perangkat DESA</h2>
                <p>Jajaran yang siap melayani dan mewujudkan visi misi desa setiap hari.</p>
              </div>
            </div>
            <div className="vm-marquee">
              <div className="vm-track" style={{ "--dur": "74s" }}>
                <div className="vm-set">
                  <article className="vm-pcard vm-kades">
                    <div className="vm-pfoto">
                      <picture> <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1778331446.jpg" alt="DAHLAN AKIB" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=DAHLAN+AKIB&background=0ba360&color=fff&size=320&bold=true'")} /> </picture>
                      <span className="vm-pbadge"><i className="fa-solid fa-star me-1"></i>Pimpinan</span>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="DAHLAN AKIB">DAHLAN AKIB</h4>
                      <span title="Kepala Desa">Kepala Desa</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430888.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430888.png" alt="UMAR.T" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=UMAR.T&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="UMAR.T">UMAR.T</h4>
                      <span title="Sekretaris">Sekretaris</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430235.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430235.png" alt="BERTHI" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=BERTHI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="BERTHI">BERTHI</h4>
                      <span title="Kaur Keuangan">Kaur Keuangan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430473.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430473.png" alt="ONDENG" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=ONDENG&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="ONDENG">ONDENG</h4>
                      <span title="Kasi Pelayanan">Kasi Pelayanan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430629.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430629.png" alt="SANI" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=SANI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="SANI">SANI</h4>
                      <span title="Kasi Pemerintahan">Kasi Pemerintahan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777431014.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777431014.png" alt="RUDI" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=RUDI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="RUDI">RUDI</h4>
                      <span title="Kaur Perencanaan">Kaur Perencanaan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture> <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1778209991.jpeg" alt="OCI" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=OCI&background=0ba360&color=fff&size=320&bold=true'")} /> </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="OCI">OCI</h4>
                      <span title="Kepala Dusun 1">Kepala Dusun 1</span>
                    </div>
                  </article>
                  <article className="vm-pcard vm-kades">
                    <div className="vm-pfoto">
                      <picture> <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1778331446.jpg" alt="DAHLAN AKIB" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=DAHLAN+AKIB&background=0ba360&color=fff&size=320&bold=true'")} /> </picture>
                      <span className="vm-pbadge"><i className="fa-solid fa-star me-1"></i>Pimpinan</span>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="DAHLAN AKIB">DAHLAN AKIB</h4>
                      <span title="Kepala Desa">Kepala Desa</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430888.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430888.png" alt="UMAR.T" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=UMAR.T&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="UMAR.T">UMAR.T</h4>
                      <span title="Sekretaris">Sekretaris</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430235.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430235.png" alt="BERTHI" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=BERTHI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="BERTHI">BERTHI</h4>
                      <span title="Kaur Keuangan">Kaur Keuangan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430473.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430473.png" alt="ONDENG" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=ONDENG&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="ONDENG">ONDENG</h4>
                      <span title="Kasi Pelayanan">Kasi Pelayanan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430629.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430629.png" alt="SANI" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=SANI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="SANI">SANI</h4>
                      <span title="Kasi Pemerintahan">Kasi Pemerintahan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777431014.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777431014.png" alt="RUDI" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=RUDI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="RUDI">RUDI</h4>
                      <span title="Kaur Perencanaan">Kaur Perencanaan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture> <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1778209991.jpeg" alt="OCI" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=OCI&background=0ba360&color=fff&size=320&bold=true'")} /> </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="OCI">OCI</h4>
                      <span title="Kepala Dusun 1">Kepala Dusun 1</span>
                    </div>
                  </article>
                </div>
                <div className="vm-set" aria-hidden="true">
                  <article className="vm-pcard vm-kades">
                    <div className="vm-pfoto">
                      <picture> <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1778331446.jpg" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=DAHLAN+AKIB&background=0ba360&color=fff&size=320&bold=true'")} /> </picture>
                      <span className="vm-pbadge"><i className="fa-solid fa-star me-1"></i>Pimpinan</span>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="DAHLAN AKIB">DAHLAN AKIB</h4>
                      <span title="Kepala Desa">Kepala Desa</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430888.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430888.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=UMAR.T&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="UMAR.T">UMAR.T</h4>
                      <span title="Sekretaris">Sekretaris</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430235.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430235.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=BERTHI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="BERTHI">BERTHI</h4>
                      <span title="Kaur Keuangan">Kaur Keuangan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430473.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430473.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=ONDENG&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="ONDENG">ONDENG</h4>
                      <span title="Kasi Pelayanan">Kasi Pelayanan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430629.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430629.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=SANI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="SANI">SANI</h4>
                      <span title="Kasi Pemerintahan">Kasi Pemerintahan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777431014.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777431014.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=RUDI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="RUDI">RUDI</h4>
                      <span title="Kaur Perencanaan">Kaur Perencanaan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture> <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1778209991.jpeg" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=OCI&background=0ba360&color=fff&size=320&bold=true'")} /> </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="OCI">OCI</h4>
                      <span title="Kepala Dusun 1">Kepala Dusun 1</span>
                    </div>
                  </article>
                  <article className="vm-pcard vm-kades">
                    <div className="vm-pfoto">
                      <picture> <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1778331446.jpg" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=DAHLAN+AKIB&background=0ba360&color=fff&size=320&bold=true'")} /> </picture>
                      <span className="vm-pbadge"><i className="fa-solid fa-star me-1"></i>Pimpinan</span>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="DAHLAN AKIB">DAHLAN AKIB</h4>
                      <span title="Kepala Desa">Kepala Desa</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430888.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430888.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=UMAR.T&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="UMAR.T">UMAR.T</h4>
                      <span title="Sekretaris">Sekretaris</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430235.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430235.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=BERTHI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="BERTHI">BERTHI</h4>
                      <span title="Kaur Keuangan">Kaur Keuangan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430473.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430473.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=ONDENG&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="ONDENG">ONDENG</h4>
                      <span title="Kasi Pelayanan">Kasi Pelayanan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777430629.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777430629.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=SANI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="SANI">SANI</h4>
                      <span title="Kasi Pemerintahan">Kasi Pemerintahan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture>
                        <source type="image/webp" srcSet="assets/img/perangkat/perangkat_1777431014.webp" />
                        <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1777431014.png" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=RUDI&background=0ba360&color=fff&size=320&bold=true'")} />
                      </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="RUDI">RUDI</h4>
                      <span title="Kaur Perencanaan">Kaur Perencanaan</span>
                    </div>
                  </article>
                  <article className="vm-pcard">
                    <div className="vm-pfoto">
                      <picture> <img src="https://demo.bedesapro.web.id/assets/img/perangkat/perangkat_1778209991.jpeg" alt="" width="168" height="205" decoding="async" onError={h("this.onerror=null;this.src='https://ui-avatars.com/api/?name=OCI&background=0ba360&color=fff&size=320&bold=true'")} /> </picture>
                    </div>
                    <div className="vm-pinfo">
                      <h4 title="OCI">OCI</h4>
                      <span title="Kepala Dusun 1">Kepala Dusun 1</span>
                    </div>
                  </article>
                </div>
              </div>
            </div>
            <div className="text-center vm-reveal"><Link to="/struktur-desa" className="vm-btn"><i className="fa-solid fa-sitemap"></i>Lihat Struktur Lengkap</Link></div>
          </section>
          <section className="vm-sec" id="lembaga">
            <div className="vm-wrap">
              <div className="vm-sec-head vm-reveal">
                <span className="vm-tag lembaga"><i className="fa-solid fa-building-columns"></i>Kelembagaan</span>
                <h2>Lembaga DESA</h2>
                <p>Mitra pemerintah desa dalam pembangunan, pemberdayaan, dan pelayanan masyarakat.</p>
              </div>
              <div className="vm-lem-grid">
                <Link to="/lembaga-desa?lembaga=bpd" className="vm-lem vm-reveal" style={{ "--i": "0", "--d": "0" }} title="Badan Permusyawaratan Desa">
                  <div className="vm-lem-ic">
                    <picture><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983269_7ebdafc9.webp" alt="Logo Badan Permusyawaratan Desa" loading="lazy" /></picture>
                  </div>
                  <h5>Badan Permusyawaratan Desa</h5>
                  <span className="sing">BPD</span> <span className="pgr"><i className="fa-solid fa-users me-1"></i>5 pengurus</span>
                </Link>
                <Link to="/lembaga-desa?lembaga=bumdes" className="vm-lem vm-reveal" style={{ "--i": "1", "--d": "1" }} title="Badan Usaha Milik Desa">
                  <div className="vm-lem-ic">
                    <picture><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1786849191_781.png" alt="Logo Badan Usaha Milik Desa" loading="lazy" /></picture>
                  </div>
                  <h5>Badan Usaha Milik Desa</h5>
                  <span className="sing">BUMDes</span>
                </Link>
                <Link to="/lembaga-desa?lembaga=karang-taruna" className="vm-lem vm-reveal" style={{ "--i": "2", "--d": "2" }} title="KARANG TARUNA">
                  <div className="vm-lem-ic">
                    <picture><img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1786849232_236.png" alt="Logo KARANG TARUNA" loading="lazy" /></picture>
                  </div>
                  <h5>KARANG TARUNA</h5>
                  <span className="sing">KARANG TARUNA</span>
                </Link>
                <Link to="/lembaga-desa?lembaga=lpm" className="vm-lem vm-reveal" style={{ "--i": "3", "--d": "3" }} title="LEMBAGA PEMBERDAYAAN MASYARAKAT">
                  <div className="vm-lem-ic">
                    <picture>
                      <source type="image/webp" srcSet="assets/img/lembaga/lembaga_1794983236_266e7f8b.webp" />
                      <img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983236_266e7f8b.jpg" alt="Logo LEMBAGA PEMBERDAYAAN MASYARAKAT" loading="lazy" />
                    </picture>
                  </div>
                  <h5>LEMBAGA PEMBERDAYAAN MASYARAKAT</h5>
                  <span className="sing">LPM</span>
                </Link>
                <Link to="/lembaga-desa?lembaga=satlinmas" className="vm-lem vm-reveal" style={{ "--i": "4", "--d": "4" }} title="SATLINMAS">
                  <div className="vm-lem-ic">
                    <picture>
                      <source type="image/webp" srcSet="assets/img/lembaga/lembaga_1794983246_d08b9f6b.webp" />
                      <img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983246_d08b9f6b.png" alt="Logo SATLINMAS" loading="lazy" />
                    </picture>
                  </div>
                  <h5>SATLINMAS</h5>
                  <span className="sing">LINMAS</span> <span className="pgr"><i className="fa-solid fa-users me-1"></i>4 pengurus</span>
                </Link>
                <Link to="/lembaga-desa?lembaga=tp-pkk" className="vm-lem vm-reveal" style={{ "--i": "5", "--d": "5" }} title="TIM PENGGERAK PKK">
                  <div className="vm-lem-ic">
                    <picture>
                      <source type="image/webp" srcSet="assets/img/lembaga/lembaga_1794983259_b64c4f43.webp" />
                      <img src="https://demo.bedesapro.web.id/assets/img/lembaga/lembaga_1794983259_b64c4f43.png" alt="Logo TIM PENGGERAK PKK" loading="lazy" />
                    </picture>
                  </div>
                  <h5>TIM PENGGERAK PKK</h5>
                  <span className="sing">TP-PKK</span> <span className="pgr"><i className="fa-solid fa-users me-1"></i>8 pengurus</span>
                </Link>
              </div>
              <div className="text-center mt-4 vm-reveal"><Link to="/lembaga-desa" className="vm-btn alt"><i className="fa-solid fa-arrow-right"></i>Lihat Semua Lembaga</Link></div>
            </div>
          </section>
          <div className="vm-sinergi">
            <section className="sg-wrap" id="sgSinergi" aria-label="Sinergi Program">
              <div className="sg-head"><span className="sg-title"><i className="fa-solid fa-handshake-angle"></i>Sinergi Program</span></div>
              <div className="sg-viewport">
                <div className="sg-track" style={{ "--sg-dur": "55s" }}>
                  <div className="sg-set">
                    <div className="sg-item" style={{ "--i": "0" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="MBG" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                    <div className="sg-item" style={{ "--i": "1" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="Kemendes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "2" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="Simkopdes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "3" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="Bumdesa" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                    <div className="sg-item" style={{ "--i": "4" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="Lapor" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                    <div className="sg-item" style={{ "--i": "5" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="Desa Kami" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                    <div className="sg-item" style={{ "--i": "6" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="Komdigi" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                    <div className="sg-item" style={{ "--i": "7" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="Cortex" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                    <div className="sg-item" style={{ "--i": "8" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="MBG" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                    <div className="sg-item" style={{ "--i": "9" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="Kemendes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "10" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="Simkopdes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "11" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="Bumdesa" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                    <div className="sg-item" style={{ "--i": "12" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="Lapor" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                    <div className="sg-item" style={{ "--i": "13" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="Desa Kami" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                    <div className="sg-item" style={{ "--i": "14" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="Komdigi" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                    <div className="sg-item" style={{ "--i": "15" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="Cortex" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                    <div className="sg-item" style={{ "--i": "16" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="MBG" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                    <div className="sg-item" style={{ "--i": "17" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="Kemendes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "18" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="Simkopdes" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "19" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="Bumdesa" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                    <div className="sg-item" style={{ "--i": "20" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="Lapor" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                    <div className="sg-item" style={{ "--i": "21" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="Desa Kami" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                    <div className="sg-item" style={{ "--i": "22" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="Komdigi" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                    <div className="sg-item" style={{ "--i": "23" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="Cortex" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                  </div>
                  <div className="sg-set" aria-hidden="true">
                    <div className="sg-item" style={{ "--i": "0" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                    <div className="sg-item" style={{ "--i": "1" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "2" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "3" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                    <div className="sg-item" style={{ "--i": "4" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                    <div className="sg-item" style={{ "--i": "5" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                    <div className="sg-item" style={{ "--i": "6" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                    <div className="sg-item" style={{ "--i": "7" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                    <div className="sg-item" style={{ "--i": "8" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                    <div className="sg-item" style={{ "--i": "9" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "10" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "11" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                    <div className="sg-item" style={{ "--i": "12" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                    <div className="sg-item" style={{ "--i": "13" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                    <div className="sg-item" style={{ "--i": "14" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                    <div className="sg-item" style={{ "--i": "15" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                    <div className="sg-item" style={{ "--i": "16" }}><a href="https://bgn.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="MBG" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038704_6a09f9f052875_a7bcbb.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">MBG</span> </a></div>
                    <div className="sg-item" style={{ "--i": "17" }}><a href="https://kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Kemendes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779037902_6a09f6ced5a52_bd3f92.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Kemendes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "18" }}><a href="https://simkopdes.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Simkopdes" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779039129_6a09fb99c7a6e_bf135b.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Simkopdes</span> </a></div>
                    <div className="sg-item" style={{ "--i": "19" }}><a href="https://bumdes.kemendesa.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Bumdesa" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038322_6a09f8721f4b7_96f93d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Bumdesa</span> </a></div>
                    <div className="sg-item" style={{ "--i": "20" }}><a href="https://www.lapor.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Lapor" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038235_6a09f81bcda95_71b63d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Lapor</span> </a></div>
                    <div className="sg-item" style={{ "--i": "21" }}><a href="https://desakami.my.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Desa Kami" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1778237740_69fdc12c364e9_63d407.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Desa Kami</span> </a></div>
                    <div className="sg-item" style={{ "--i": "22" }}><a href="https://www.komdigi.go.id/" target="_blank" rel="noopener noreferrer" className="sg-link" title="Komdigi" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038085_6a09f785589f7_c1526d.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Komdigi</span> </a></div>
                    <div className="sg-item" style={{ "--i": "23" }}><a href="https://coretaxdjp.pajak.go.id/identityproviderportal/account/login" target="_blank" rel="noopener noreferrer" className="sg-link" title="Cortex" tabIndex="-1"> <span className="sg-card"> <span className="sg-face"></span> <span className="sg-logo"><img src="https://demo.bedesapro.web.id/assets/img/_kecil/w160/sinergi_sinergi_1779038911_6a09fabf3bd10_f0cb08.webp" alt="" width="48" height="48" loading="lazy" decoding="async" onError={h("this.onerror=null;this.src='https://placehold.co/100x100?text=Logo'")} /></span> </span> <span className="sg-nama">Cortex</span> </a></div>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <div className="vm-akhir"></div>
        </div>
      </main>
    </>
  );
}
