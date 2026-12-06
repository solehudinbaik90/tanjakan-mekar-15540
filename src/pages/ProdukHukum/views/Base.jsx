// Tampilan hasil konversi otomatis dari bundle: produk-hukum/index.html
export default function View() {
  return (
    <>
      <main>
        <div className="hukum-page">
          <div className="container">
            <div className="page-header text-center text-md-start d-md-flex justify-content-between align-items-center">
              <div>
                <h1 className="h2 page-title"><i className="fa-solid fa-scale-balanced text-primary me-2"></i> JDIH &amp; Produk Hukum</h1>
                <p className="page-desc mb-0 mt-2">Jaringan Dokumentasi dan Informasi Hukum. Wadah transparansi regulasi, peraturan, dan keputusan resmi pemerintahan desa.</p>
              </div>
              <div className="mt-3 mt-md-0 text-md-end"><span className="badge bg-white text-dark border shadow-sm px-3 py-2 fs-6 rounded-pill"> Total: <b className="text-primary">1</b> Dokumen </span></div>
            </div>
            <div className="filter-section">
              <form action="" method="GET" className="row g-3 align-items-end">
                <div className="col-md-4">
                  <label className="filter-label">Cari Judul / Nomor</label>
                  <div className="input-group"><span className="input-group-text bg-light border-end-0 text-muted"><i className="fa-solid fa-magnifying-glass"></i></span> <input type="text" name="q" className="form-control border-start-0 ps-0" placeholder="Ketik kata kunci..." defaultValue="" /></div>
                </div>
                <div className="col-md-3">
                  <label className="filter-label">Kategori Aturan</label>
                  <select name="kategori" className="form-select bg-light">
                    <option value="">-- Semua Kategori --</option>
                    <option value="Peraturan Desa (Perdes)">Peraturan Desa (Perdes)</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="filter-label">Tahun</label>
                  <select name="tahun" className="form-select bg-light">
                    <option value="">-- Semua --</option>
                    <option value="2026">2026</option>
                  </select>
                </div>
                <div className="col-md-3 d-flex gap-2"><button type="submit" className="btn btn-primary fw-bold w-100"><i className="fa-solid fa-filter me-1"></i> Filter</button></div>
              </form>
            </div>
            <div className="row g-4">
              <div className="col-md-6 col-lg-4">
                <div className="hukum-card">
                  <div className="hk-header"><span className="hk-kategori bg-success text-success bg-opacity-10 border">Peraturan Desa (Perdes)</span> <span className="hk-status bg-success text-success bg-opacity-10 border"><i className="fa-solid fa-circle me-1" style={{ fontSize: "8px" }}></i> Berlaku</span></div>
                  <h3 className="hk-title">Peraturan desa tentang pungutan Desa</h3>
                  <div><span className="hk-nomor"> <i className="fa-solid fa-hashtag me-1"></i> 0008866 / Tahun 2026 </span></div>
                  <p className="hk-desc">Peraturan desa tentang pungutan Desa</p>
                  <div className="hk-footer"><span className="hk-date"><i className="fa-regular fa-clock me-1"></i> Diunggah 09 May 2026</span> <a href="/assets/dokumen/hukum/hukum_1778315038_69feef1e71727.pdf" target="_blank" className="btn-download"> <i className="fa-solid fa-file-pdf me-1"></i> Lihat Dokumen </a></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
