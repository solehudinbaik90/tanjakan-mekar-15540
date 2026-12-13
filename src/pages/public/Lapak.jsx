import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, PageLoader, Spinner } from '@/components/common';
import { kategoriLapak } from '@/data/opsi';
import { useAsync, useDocumentMeta } from '@/hooks';
import { isSupabaseConfigured } from '@/lib/supabase';
import { lapakService, storageService } from '@/services';
import { rupiah, waLink } from '@/utils/format';

// Tampilan lama (cuplikan statis) dipakai selama belum ada lapak berstatus "disetujui" di database.
const LapakContoh = lazy(() => import('@/pages/Lapak/Lapak'));

function CtaDaftar() {
  return (
    <div className="container pt-3 text-end">
      <Link to="/lapak/daftar" className="btn btn-outline-primary btn-sm"><i className="fa-solid fa-plus me-1"></i>Daftarkan lapak Anda</Link>
    </div>
  );
}

/** Katalog lapak UMKM dari Supabase (hanya yang disetujui petugas). */
export default function Lapak() {
  useDocumentMeta('Lapak Desa Tanjakan Mekar');
  const [kategori, setKategori] = useState('');
  const [q, setQ] = useState('');
  const [cari, setCari] = useState('');
  const { data, loading, error } = useAsync(() => (isSupabaseConfigured ? lapakService.listLapakPublik({ kategori, q: cari }) : Promise.resolve(null)), [kategori, cari]);

  const kosongTanpaFilter = !loading && !kategori && !cari && (!data || data.length === 0);
  if (!isSupabaseConfigured || error || kosongTanpaFilter) {
    return <><CtaDaftar /><Suspense fallback={<PageLoader />}><LapakContoh /></Suspense></>;
  }

  return (
    <main className="container py-4 py-lg-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 className="h3 fw-bold mb-1"><i className="fa-solid fa-store me-2 text-primary"></i>Lapak Desa</h1>
          <p className="text-muted mb-0">Produk dan jasa warga — hubungi penjual langsung lewat WhatsApp.</p>
        </div>
        <Link to="/lapak/daftar" className="btn btn-primary"><i className="fa-solid fa-plus me-2"></i>Daftarkan Lapak</Link>
      </div>

      <form className="row g-2 mb-4" onSubmit={(e) => { e.preventDefault(); setCari(q); }}>
        <div className="col-md"><input className="form-control" type="search" placeholder="Cari nama usaha atau produk…" aria-label="Cari lapak" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="col-auto"><Button type="submit" icon="fa-magnifying-glass">Cari</Button></div>
      </form>
      <div className="d-flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter kategori">
        {[{ value: '', label: 'Semua' }, ...kategoriLapak].map((k) => (
          <button key={k.value} type="button" className={`btn btn-sm rounded-pill ${kategori === k.value ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setKategori(k.value)}>{k.label}</button>
        ))}
      </div>

      {loading ? <Spinner /> : data.length === 0 ? <Alert type="info">Tidak ada lapak yang cocok.</Alert> : (
        <div className="row g-4">
          {data.map((l) => {
            const foto = storageService.urlPublik('lapak', l.foto_path);
            return (
              <div className="col-sm-6 col-lg-4" key={l.id}>
                <article className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                  {foto ? <img src={foto} alt={l.nama_usaha} className="card-img-top" style={{ height: 180, objectFit: 'cover' }} loading="lazy" />
                    : <div className="bg-light d-grid place-items-center text-muted" style={{ height: 180, display: 'grid', placeItems: 'center' }}><i className="fa-solid fa-image fs-1"></i></div>}
                  <div className="card-body d-flex flex-column">
                    <span className="badge text-bg-light align-self-start mb-2 text-capitalize">{l.kategori.replace('-', ' ')}</span>
                    <h2 className="h6 fw-bold">{l.nama_usaha}</h2>
                    <p className="text-muted small flex-grow-1" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{l.deskripsi}</p>
                    <div className="small text-muted mb-2">oleh {l.nama_pemilik}{l.dusun ? ` · ${l.dusun}` : ''}</div>
                    {l.harga_mulai != null && <div className="fw-bold text-primary mb-2">Mulai {rupiah(l.harga_mulai)}</div>}
                    <a className="btn btn-success btn-sm" href={waLink(l.no_wa, `Halo, saya melihat lapak ${l.nama_usaha} di website desa.`)} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-whatsapp me-2"></i>Hubungi Penjual</a>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
