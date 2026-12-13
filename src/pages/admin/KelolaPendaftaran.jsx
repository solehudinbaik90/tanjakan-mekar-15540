import { useState } from 'react';
import { Alert, Button, DataTable, StatusBadge } from '@/components/common';
import { FilterBar, KeputusanModal, PinModal } from '@/components/admin';
import { useAuth } from '@/context';
import { useTabel } from '@/hooks';
import { pendaftaranService } from '@/services';
import { tgl, tglJam, waLink } from '@/utils/format';

const STATUS = ['menunggu', 'disetujui', 'ditolak'];

export default function KelolaPendaftaran() {
  const { user } = useAuth();
  const t = useTabel(pendaftaranService.listPendaftaran);
  const [row, setRow] = useState(null);
  const [pin, setPin] = useState(null);

  const kolom = [
    { key: 'kode', header: 'Kode', render: (r) => <span className="font-monospace small">{r.kode_pendaftaran}</span> },
    { key: 'nama', header: 'Pemohon', render: (r) => <>{r.nama || <i className="text-muted">tidak dikenal</i>}<div className="small text-muted font-monospace">{r.nik}</div></> },
    { key: 'lahir', header: 'Tgl lahir', render: (r) => tgl(r.tgl_lahir) },
    { key: 'cocok', header: 'Verifikasi data', render: (r) => (r.cocok_data ? <span className="badge text-bg-success">Cocok dgn data penduduk</span> : <span className="badge text-bg-danger">Tidak cocok</span>) },
    { key: 'hp', header: 'Kontak', render: (r) => <a href={waLink(r.no_hp)} target="_blank" rel="noopener noreferrer">{r.no_hp}</a> },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'at', header: 'Masuk', render: (r) => tglJam(r.created_at) },
    { key: 'aksi', header: '', className: 'text-end', render: (r) => r.status === 'menunggu' && <Button size="sm" variant="outline-primary" onClick={() => setRow(r)}>Proses</Button> },
  ];

  return (
    <>
      <Alert type="light" className="border"><i className="fa-solid fa-circle-info me-2"></i>Setujui hanya bila NIK & tanggal lahir <b>cocok</b> dengan data penduduk. Saat disetujui, sistem membuat akun dan menampilkan PIN awal sekali — kirimkan ke nomor pemohon.</Alert>
      <FilterBar statusOptions={STATUS} status={t.status} onStatus={t.setStatus} onCari={t.setQ} placeholder="Cari NIK, nama, kode, atau HP…" />
      {t.error && <Alert type="danger">{t.error}</Alert>}
      <DataTable columns={kolom} rows={t.rows} loading={t.loading} total={t.total} page={t.page} pageSize={t.pageSize} onPage={t.setPage} />
      <KeputusanModal open={Boolean(row)} judul="Proses pendaftaran layanan mandiri" aksi="verifikasi" onClose={() => setRow(null)}
        ringkasan={row && <p><b>{row.nama || 'Tidak dikenal'}</b> · {row.nik}<br />Lahir {tgl(row.tgl_lahir)} — {row.cocok_data ? 'data cocok' : 'DATA TIDAK COCOK dengan data penduduk'}</p>}
        onSubmit={async (status, catatan) => {
          if (status === 'disetujui') {
            const kode = await pendaftaranService.setujuiPendaftaran(row.id, catatan);   // membuat akun + PIN awal
            setPin({ nama: row.nama, pin: kode, noHp: row.no_hp });
          } else {
            await pendaftaranService.putuskanPendaftaran(row.id, { status, catatan }, user.id);
          }
          t.reload();
        }} />
      <PinModal data={pin} onClose={() => setPin(null)} />
    </>
  );
}
