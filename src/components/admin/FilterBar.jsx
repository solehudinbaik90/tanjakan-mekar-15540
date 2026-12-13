import { useState } from 'react';

/** Filter status + kotak cari untuk tabel admin. */
export default function FilterBar({ statusOptions = [], status, onStatus, onCari, placeholder = 'Cari…', children }) {
  const [teks, setTeks] = useState('');
  return (
    <form className="row g-2 mb-3 align-items-center" onSubmit={(e) => { e.preventDefault(); onCari(teks); }}>
      {statusOptions.length > 0 && (
        <div className="col-auto">
          <select className="form-select" aria-label="Filter status" value={status} onChange={(e) => onStatus(e.target.value)}>
            <option value="">Semua status</option>
            {statusOptions.map((s) => <option key={s} value={s} className="text-capitalize">{s}</option>)}
          </select>
        </div>
      )}
      <div className="col-sm col-12">
        <div className="input-group">
          <input className="form-control" type="search" placeholder={placeholder} aria-label="Cari" value={teks} onChange={(e) => setTeks(e.target.value)} />
          <button className="btn btn-outline-secondary" type="submit" aria-label="Cari"><i className="fa-solid fa-magnifying-glass"></i></button>
        </div>
      </div>
      {children && <div className="col-auto">{children}</div>}
    </form>
  );
}
