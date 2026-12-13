import Spinner from './Spinner';

/** columns: [{ key, header, render?(row), className? }] — dengan paginasi sederhana. */
export default function DataTable({ columns, rows = [], loading, empty = 'Belum ada data.', page = 1, pageSize = 10, total = 0, onPage }) {
  const halaman = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="card border-0 shadow-sm">
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>{columns.map((c) => <th key={c.key} scope="col" className={c.className}>{c.header}</th>)}</tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={columns.length}><Spinner /></td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={columns.length} className="text-center text-muted py-5">{empty}</td></tr>
            ) : (
              rows.map((r, i) => (
                <tr key={r.id ?? i}>{columns.map((c) => <td key={c.key} className={c.className}>{c.render ? c.render(r) : r[c.key] ?? '—'}</td>)}</tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {onPage && total > 0 && (
        <div className="card-footer bg-white d-flex justify-content-between align-items-center flex-wrap gap-2">
          <small className="text-muted">{total} data · halaman {page} dari {halaman}</small>
          <div className="btn-group btn-group-sm">
            <button type="button" className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => onPage(page - 1)}>‹ Sebelumnya</button>
            <button type="button" className="btn btn-outline-secondary" disabled={page >= halaman} onClick={() => onPage(page + 1)}>Berikutnya ›</button>
          </div>
        </div>
      )}
    </div>
  );
}
