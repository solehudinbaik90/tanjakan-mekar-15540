import { useState } from 'react';
import { Alert, Button, DataTable, StatusBadge } from '@/components/common';
import { FilterBar, KeputusanModal } from '@/components/admin';
import { useAuth } from '@/context';
import { useTabel } from '@/hooks';
import { lapakService, storageService } from '@/services';
import { rupiah, tglJam, waLink } from '@/utils/format';

const STATUS = ['menunggu', 'disetujui', 'ditolak'];

export default function KelolaLapak() {
  const { user } = useAuth();
  const t = useTabel(lapakService.listLapak);
  const [row, setRow] = useState(null);

  const kolom = [
    { key: 'usaha', header: 'Usaha', render: (r) => <><b>{r.nama_usaha}</b><div className="small text-muted text-capitalize">{r.kategori.replace('-', ' ')}{r.harga_mulai != null ? ` · mulai ${rupiah(r.harga_mulai)}` : ''}</div></> },
    { key: 'pemilik', header: 'Pemilik', render: (r) => <>{r.nama_pemilik}<div className="small"><a href={waLink(r.no_wa)} target="_blank" rel="noopener noreferrer">{r.no_wa}</a></div></> },
    { key: 'deskripsi', header: 'Deskripsi', render: (r) => <span className="small">{r.deskripsi.length > 90 ? `${r.deskripsi.slice(0, 90)}…` : r.deskripsi}</span> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'at', header: 'Masuk', render: (r) => tglJam(r.created_at) },
    { key: 'aksi', header: '', className: 'text-end text-nowrap', render: (r) => (
      <Button size="sm" variant={r.status === 'menunggu' ? 'outline-primary' : 'outline-secondary'} onClick={() => setRow(r)}>{r.status === 'menunggu' ? 'Tinjau' : 'Ubah'}</Button>
    ) },
  ];

  const foto = row ? storageService.urlPublik('lapak', row.foto_path) : null;
  return (
    <>
      <FilterBar statusOptions={STATUS} status={t.status} onStatus={t.setStatus} onCari={t.setQ} placeholder="Cari nama usaha atau pemilik…" />
      {t.error && <Alert type="danger">{t.error}</Alert>}
      <DataTable columns={kolom} rows={t.rows} loading={t.loading} total={t.total} page={t.page} pageSize={t.pageSize} onPage={t.setPage} />
      <KeputusanModal open={Boolean(row)} judul={row ? `Tinjau lapak — ${row.nama_usaha}` : ''} aksi="peninjauan" onClose={() => setRow(null)}
        ringkasan={row && (<div className="mb-3">
          {foto && <img src={foto} alt="" className="img-fluid rounded mb-2" style={{ maxHeight: 200 }} />}
          <p className="mb-1">{row.deskripsi}</p>
          <small className="text-muted d-block">{row.alamat}{row.dusun ? ` · ${row.dusun}` : ''}</small>
          {row.link_sosial && <a className="small" href={row.link_sosial} target="_blank" rel="noopener noreferrer">{row.link_sosial}</a>}
          {row.email && <small className="text-muted d-block">Email: {row.email}</small>}
        </div>)}
        onSubmit={async (status, catatan) => { await lapakService.putuskanLapak(row.id, { status, catatan }, user.id); t.reload(); }} />
    </>
  );
}
