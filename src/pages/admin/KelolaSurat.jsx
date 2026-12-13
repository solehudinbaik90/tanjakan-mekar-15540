import { useState } from 'react';
import { Alert, Button, DataTable, Input, Modal, Select, StatusBadge, Textarea } from '@/components/common';
import { FilterBar } from '@/components/admin';
import { useAuth } from '@/context';
import { useAsync, useTabel } from '@/hooks';
import { suratService } from '@/services';
import { tgl } from '@/utils/format';

const STATUS = ['diajukan', 'diproses', 'disetujui', 'ditolak', 'dibatalkan'];

export default function KelolaSurat() {
  const { user } = useAuth();
  const t = useTabel(suratService.listSurat);
  const { data: jenis } = useAsync(() => suratService.listJenisSurat(), []);
  const [baru, setBaru] = useState(null);       // modal tambah
  const [aksi, setAksi] = useState(null);       // { jenis:'terbit'|'tolak'|'batal', row }
  const [form, setForm] = useState({});
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');

  const tutup = () => { setBaru(null); setAksi(null); setGalat(''); setForm({}); };
  const set = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const jalankan = async (fn) => {
    setBusy(true); setGalat('');
    try { await fn(); tutup(); t.reload(); } catch (e) { setGalat(e.message); } finally { setBusy(false); }
  };

  const simpanBaru = (e) => {
    e.preventDefault();
    jalankan(() => suratService.buatSurat(form, user.id));
  };
  const proses = () => jalankan(() => {
    if (aksi.jenis === 'terbit') return suratService.terbitkanSurat(aksi.row.id, { penandatangan: form.penandatangan, berlakuSampai: form.berlakuSampai });
    return suratService.ubahStatusSurat(aksi.row.id, aksi.jenis === 'tolak' ? 'ditolak' : 'dibatalkan', form.catatan, user.id);
  });

  const kolom = [
    { key: 'nomor', header: 'Nomor / Kode', render: (r) => (r.nomor_surat ? <><b>{r.nomor_surat}</b><div className="small text-muted font-monospace">{r.kode_verifikasi}</div></> : <span className="text-muted">belum terbit</span>) },
    { key: 'jenis', header: 'Jenis', render: (r) => r.jenis_surat?.nama },
    { key: 'nama', header: 'Pemohon', render: (r) => <>{r.nama_pemohon}{r.nik && <div className="small text-muted">{r.nik}</div>}</> },
    { key: 'keperluan', header: 'Keperluan', render: (r) => r.keperluan || '—' },
    { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
    { key: 'tgl', header: 'Terbit', render: (r) => tgl(r.tanggal_terbit) },
    { key: 'aksi', header: '', className: 'text-end text-nowrap', render: (r) => (
      <>
        {['diajukan', 'diproses'].includes(r.status) && <>
          <Button size="sm" variant="success" className="me-1" onClick={() => { setForm({ penandatangan: r.ditandatangani_oleh || '' }); setAksi({ jenis: 'terbit', row: r }); }}>Terbitkan</Button>
          <Button size="sm" variant="outline-danger" onClick={() => { setForm({}); setAksi({ jenis: 'tolak', row: r }); }}>Tolak</Button>
        </>}
        {r.status === 'disetujui' && <Button size="sm" variant="outline-secondary" onClick={() => { setForm({}); setAksi({ jenis: 'batal', row: r }); }}>Batalkan</Button>}
      </>
    ) },
  ];

  return (
    <>
      <FilterBar statusOptions={STATUS} status={t.status} onStatus={t.setStatus} onCari={t.setQ} placeholder="Cari nama, NIK, nomor, atau kode…">
        <Button icon="fa-plus" onClick={() => { setForm({}); setBaru(true); }}>Tambah Surat</Button>
      </FilterBar>
      {t.error && <Alert type="danger">{t.error}</Alert>}
      <DataTable columns={kolom} rows={t.rows} loading={t.loading} total={t.total} page={t.page} pageSize={t.pageSize} onPage={t.setPage} />

      <Modal open={Boolean(baru)} title="Tambah permohonan surat" onClose={tutup}
        footer={<><Button variant="outline-secondary" onClick={tutup}>Batal</Button><Button type="submit" form="form-surat" loading={busy}>Simpan</Button></>}>
        <form id="form-surat" onSubmit={simpanBaru}>
          <Select label="Jenis surat" required options={(jenis || []).map((j) => ({ value: j.id, label: j.nama }))} value={form.jenisSuratId || ''} onChange={set('jenisSuratId')} />
          <Input label="Nama pemohon" required value={form.namaPemohon || ''} onChange={set('namaPemohon')} />
          <Input label="NIK (opsional)" inputMode="numeric" maxLength={16} pattern="\d{16}" title="16 digit angka" value={form.nik || ''} onChange={set('nik')} />
          <Textarea label="Keperluan" rows={2} value={form.keperluan || ''} onChange={set('keperluan')} />
          <Input label="Penandatangan (opsional)" value={form.ditandatanganiOleh || ''} onChange={set('ditandatanganiOleh')} className="mb-0" />
          {galat && <Alert type="danger" className="mt-3 mb-0">{galat}</Alert>}
        </form>
      </Modal>

      <Modal open={Boolean(aksi)} title={aksi?.jenis === 'terbit' ? 'Terbitkan surat' : aksi?.jenis === 'tolak' ? 'Tolak surat' : 'Batalkan surat'} onClose={tutup}
        footer={<><Button variant="outline-secondary" onClick={tutup}>Batal</Button>
          <Button variant={aksi?.jenis === 'terbit' ? 'success' : 'danger'} loading={busy} onClick={proses}>{aksi?.jenis === 'terbit' ? 'Terbitkan' : 'Ya, lanjutkan'}</Button></>}>
        <p className="mb-3"><b>{aksi?.row.jenis_surat?.nama}</b> — {aksi?.row.nama_pemohon}</p>
        {aksi?.jenis === 'terbit' ? (<>
          <Input label="Ditandatangani oleh" placeholder="Nama & jabatan penandatangan" value={form.penandatangan || ''} onChange={set('penandatangan')} />
          <Input label="Berlaku sampai (opsional)" type="date" value={form.berlakuSampai || ''} onChange={set('berlakuSampai')} className="mb-0" hint="Nomor surat dan kode verifikasi dibuat otomatis." />
        </>) : <Textarea label="Alasan / catatan" rows={3} value={form.catatan || ''} onChange={set('catatan')} className="mb-0" />}
        {galat && <Alert type="danger" className="mt-3 mb-0">{galat}</Alert>}
      </Modal>
    </>
  );
}
