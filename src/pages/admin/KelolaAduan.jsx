import { useEffect, useState } from 'react';
import { Alert, Button, DataTable, Modal, Select, StatusBadge, Textarea } from '@/components/common';
import { FilterBar } from '@/components/admin';
import { useAuth } from '@/context';
import { useTabel } from '@/hooks';
import { pengaduanService, storageService } from '@/services';
import { tglJam } from '@/utils/format';

const STATUS = ['baru', 'diproses', 'selesai', 'ditolak'];

export default function KelolaAduan() {
  const { user } = useAuth();
  const t = useTabel(pengaduanService.listPengaduan);
  const [row, setRow] = useState(null);
  const [form, setForm] = useState({ status: 'diproses', tanggapan: '' });
  const [foto, setFoto] = useState(null);
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');

  useEffect(() => {
    setFoto(null);
    if (row?.foto_path) storageService.urlSementara('pengaduan', row.foto_path).then(setFoto);
  }, [row]);

  const buka = (r) => { setRow(r); setForm({ status: r.status === 'baru' ? 'diproses' : r.status, tanggapan: r.tanggapan || '' }); setGalat(''); };
  const simpan = async () => {
    setBusy(true); setGalat('');
    try { await pengaduanService.tanggapiPengaduan(row.id, form, user.id); setRow(null); t.reload(); }
    catch (e) { setGalat(e.message); } finally { setBusy(false); }
  };

  const kolom = [
    { key: 'kode_tiket', header: 'Tiket', render: (r) => <span className="font-monospace small">{r.kode_tiket}</span> },
    { key: 'judul', header: 'Laporan', render: (r) => <><b>{r.judul}</b><div className="small text-muted text-capitalize">{r.kategori}{r.lokasi ? ` · ${r.lokasi}` : ''}</div></> },
    { key: 'pelapor', header: 'Pelapor', render: (r) => (r.anonim ? <i className="text-muted">Anonim</i> : <>{r.nama || '—'}<div className="small text-muted">{r.no_hp}</div></>) },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'created_at', header: 'Masuk', render: (r) => tglJam(r.created_at) },
    { key: 'aksi', header: '', className: 'text-end', render: (r) => <Button size="sm" variant="outline-primary" onClick={() => buka(r)}>Tanggapi</Button> },
  ];

  return (
    <>
      <FilterBar statusOptions={STATUS} status={t.status} onStatus={t.setStatus} onCari={t.setQ} placeholder="Cari judul, tiket, atau nama…" />
      {t.error && <Alert type="danger">{t.error}</Alert>}
      <DataTable columns={kolom} rows={t.rows} loading={t.loading} total={t.total} page={t.page} pageSize={t.pageSize} onPage={t.setPage} />

      <Modal open={Boolean(row)} title={row ? `${row.kode_tiket} — ${row.judul}` : ''} onClose={() => setRow(null)} size="lg"
        footer={<><Button variant="outline-secondary" onClick={() => setRow(null)}>Tutup</Button><Button loading={busy} onClick={simpan}>Simpan tanggapan</Button></>}>
        {row && (<>
          <p style={{ whiteSpace: 'pre-wrap' }}>{row.isi}</p>
          {row.email && <p className="small text-muted">Email: {row.email}</p>}
          {foto && <a href={foto} target="_blank" rel="noopener noreferrer"><img src={foto} alt="Foto laporan" className="img-fluid rounded mb-3" style={{ maxHeight: 260 }} /></a>}
          <Select label="Status" options={STATUS} placeholder="" value={form.status} onChange={(e) => setForm((s) => ({ ...s, status: e.target.value }))} />
          <Textarea label="Tanggapan untuk pelapor" rows={4} value={form.tanggapan} onChange={(e) => setForm((s) => ({ ...s, tanggapan: e.target.value }))} hint="Tanggapan ini tampil di halaman Lacak Pengaduan warga." className="mb-0" />
          {galat && <Alert type="danger" className="mt-3 mb-0">{galat}</Alert>}
        </>)}
      </Modal>
    </>
  );
}
