import { useRef, useState } from 'react';
import { Alert, Button, DataTable, Input, Modal, Select, Textarea } from '@/components/common';
import { FilterBar, PinModal } from '@/components/admin';
import { useAuth } from '@/context';
import { useTabel } from '@/hooks';
import { pendudukService } from '@/services';
import { tgl, tglJam } from '@/utils/format';

const KOSONG = { nik: '', no_kk: '', nama: '', tgl_lahir: '', jenis_kelamin: '', alamat: '', dusun: '', rt: '', rw: '' };
const CONTOH = 'nik,no_kk,nama,tgl_lahir,jenis_kelamin,alamat,dusun,rt,rw\n3301010101010001,3301010101010009,Budi Santoso,1985-04-17,L,Jl. Mawar No. 1,Dusun 1,001,002\n';

function StatusAkun({ akun }) {
  if (!akun) return <span className="badge text-bg-light">Belum ada</span>;
  if (!akun.aktif) return <span className="badge text-bg-secondary">Nonaktif</span>;
  if (akun.terkunci_sampai && new Date(akun.terkunci_sampai) > new Date()) return <span className="badge text-bg-danger">Terkunci</span>;
  return <span className="badge text-bg-success">Aktif</span>;
}

export default function KelolaPenduduk() {
  const { isAdmin } = useAuth();
  const t = useTabel(pendudukService.listPenduduk);
  const [form, setForm] = useState(null);       // { id?, ...field }
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');
  const [pin, setPin] = useState(null);
  const [info, setInfo] = useState('');
  const [imp, setImp] = useState(null);         // { nama, rows, galat, progres }
  const berkas = useRef(null);

  const set = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));
  const jalankan = async (fn) => { setGalat(''); setInfo(''); try { await fn(); } catch (e) { setGalat(e.message); } };

  const simpan = async (e) => {
    e.preventDefault(); setBusy(true); setGalat('');
    try {
      if (!/^\d{16}$/.test(form.nik)) throw new Error('NIK harus 16 digit angka.');
      if (form.no_kk && !/^\d{16}$/.test(form.no_kk)) throw new Error('No. KK harus 16 digit angka.');
      await pendudukService.simpanPenduduk(form, form.id);
      setForm(null); t.reload();
    } catch (err) { setGalat(err.message.includes('duplicate') ? 'NIK sudah terdaftar.' : err.message); } finally { setBusy(false); }
  };

  const terbitkanPin = (r) => {
    const akun = pendudukService.akunDari(r);
    if (akun && !window.confirm(`Buat ulang PIN untuk ${r.nama}? PIN lama tidak berlaku dan sesi login warga diputus.`)) return;
    jalankan(async () => { setPin({ nama: r.nama, pin: await pendudukService.terbitkanPin(r.id), noHp: null }); t.reload(); });
  };
  const toggleAkun = (r) => { const a = pendudukService.akunDari(r); jalankan(async () => { await pendudukService.aturAkun(a.id, !a.aktif); t.reload(); }); };
  const hapus = (r) => { if (window.confirm(`Hapus data ${r.nama}? Akun layanan mandiri milik warga ini ikut terhapus.`)) jalankan(async () => { await pendudukService.hapusPenduduk(r.id); t.reload(); }); };

  const pilihBerkas = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const hasil = pendudukService.bacaCsvPenduduk(await f.text());
    setImp({ nama: f.name, ...hasil, progres: null });
    e.target.value = '';
  };
  const mulaiImpor = async () => {
    setBusy(true); setGalat('');
    try {
      await pendudukService.imporPenduduk(imp.rows, (n, total) => setImp((s) => ({ ...s, progres: `${n} / ${total}` })));
      setInfo(`${imp.rows.length} data penduduk berhasil diimpor/diperbarui.`); setImp(null); t.reload();
    } catch (err) { setGalat(err.message); } finally { setBusy(false); }
  };

  const kolom = [
    { key: 'nama', header: 'Nama / NIK', render: (r) => <><b>{r.nama}</b><div className="small text-muted font-monospace">{r.nik}</div></> },
    { key: 'kk', header: 'No. KK', render: (r) => <span className="font-monospace small">{r.no_kk || '—'}</span> },
    { key: 'lahir', header: 'Lahir', render: (r) => <>{tgl(r.tgl_lahir)}<div className="small text-muted">{r.jenis_kelamin === 'L' ? 'Laki-laki' : r.jenis_kelamin === 'P' ? 'Perempuan' : ''}</div></> },
    { key: 'alamat', header: 'Alamat', render: (r) => <span className="small">{[r.alamat, r.dusun, r.rt && `RT ${r.rt}`, r.rw && `RW ${r.rw}`].filter(Boolean).join(', ') || '—'}</span> },
    { key: 'akun', header: 'Layanan mandiri', render: (r) => { const a = pendudukService.akunDari(r); return <><StatusAkun akun={a} />{a?.terakhir_login && <div className="small text-muted">masuk {tglJam(a.terakhir_login)}</div>}</>; } },
    { key: 'aksi', header: '', className: 'text-end text-nowrap', render: (r) => {
      const a = pendudukService.akunDari(r);
      return (<>
        <Button size="sm" variant="outline-secondary" className="me-1" title="Ubah" onClick={() => { setGalat(''); setForm({ ...r }); }}><i className="fa-solid fa-pen"></i></Button>
        <Button size="sm" variant="outline-primary" className="me-1" title={a ? 'Buat ulang PIN' : 'Buat akun & PIN'} onClick={() => terbitkanPin(r)}><i className="fa-solid fa-key"></i></Button>
        {a && <Button size="sm" variant="outline-warning" className="me-1" title={a.aktif ? 'Nonaktifkan akun' : 'Aktifkan akun'} onClick={() => toggleAkun(r)}><i className={`fa-solid ${a.aktif ? 'fa-user-slash' : 'fa-user-check'}`}></i></Button>}
        {isAdmin && <Button size="sm" variant="outline-danger" title="Hapus" onClick={() => hapus(r)}><i className="fa-solid fa-trash"></i></Button>}
      </>);
    } },
  ];

  return (
    <>
      <FilterBar onCari={t.setQ} placeholder="Cari nama, NIK, No. KK, atau dusun…">
        <Button variant="outline-secondary" icon="fa-file-csv" onClick={() => berkas.current?.click()}>Impor CSV</Button>{' '}
        <Button icon="fa-plus" onClick={() => { setGalat(''); setForm({ ...KOSONG }); }}>Tambah</Button>
      </FilterBar>
      <input ref={berkas} type="file" accept=".csv,text/csv" className="d-none" onChange={pilihBerkas} />
      {info && <Alert type="success" onClose={() => setInfo('')}>{info}</Alert>}
      {(t.error || (galat && !form && !imp)) && <Alert type="danger">{t.error || galat}</Alert>}
      <DataTable columns={kolom} rows={t.rows} loading={t.loading} total={t.total} page={t.page} pageSize={t.pageSize} onPage={t.setPage} empty="Belum ada data penduduk. Tambahkan atau impor dari CSV." />

      <Modal open={Boolean(form)} title={form?.id ? 'Ubah data penduduk' : 'Tambah penduduk'} onClose={() => setForm(null)} size="lg"
        footer={<><Button variant="outline-secondary" onClick={() => setForm(null)}>Batal</Button><Button type="submit" form="form-penduduk" loading={busy}>Simpan</Button></>}>
        {form && (
          <form id="form-penduduk" onSubmit={simpan}>
            <div className="row g-3">
              <div className="col-md-6"><Input label="NIK" required inputMode="numeric" maxLength={16} value={form.nik} onChange={set('nik')} className="mb-0" /></div>
              <div className="col-md-6"><Input label="No. KK" inputMode="numeric" maxLength={16} value={form.no_kk || ''} onChange={set('no_kk')} className="mb-0" /></div>
              <div className="col-12"><Input label="Nama lengkap" required value={form.nama} onChange={set('nama')} className="mb-0" /></div>
              <div className="col-md-6"><Input label="Tanggal lahir" type="date" required value={form.tgl_lahir} onChange={set('tgl_lahir')} className="mb-0" /></div>
              <div className="col-md-6"><Select label="Jenis kelamin" options={[{ value: 'L', label: 'Laki-laki' }, { value: 'P', label: 'Perempuan' }]} value={form.jenis_kelamin || ''} onChange={set('jenis_kelamin')} className="mb-0" /></div>
              <div className="col-12"><Textarea label="Alamat" rows={2} value={form.alamat || ''} onChange={set('alamat')} className="mb-0" /></div>
              <div className="col-md-4"><Input label="Dusun" value={form.dusun || ''} onChange={set('dusun')} className="mb-0" /></div>
              <div className="col-6 col-md-4"><Input label="RT" value={form.rt || ''} onChange={set('rt')} className="mb-0" /></div>
              <div className="col-6 col-md-4"><Input label="RW" value={form.rw || ''} onChange={set('rw')} className="mb-0" /></div>
            </div>
            {galat && <Alert type="danger" className="mt-3 mb-0">{galat}</Alert>}
          </form>
        )}
      </Modal>

      <Modal open={Boolean(imp)} title="Impor data penduduk (CSV)" onClose={() => !busy && setImp(null)} size="lg"
        footer={<><Button variant="outline-secondary" disabled={busy} onClick={() => setImp(null)}>Batal</Button>
          <Button loading={busy} disabled={!imp?.rows.length} onClick={mulaiImpor}>{imp?.progres ? `Mengimpor ${imp.progres}…` : `Impor ${imp?.rows.length || 0} data`}</Button></>}>
        {imp && (<>
          <p className="mb-2"><b>{imp.nama}</b> — <span className="text-success">{imp.rows.length} baris valid</span>, <span className={imp.galat.length ? 'text-danger' : ''}>{imp.galat.length} baris bermasalah</span> (dilewati).</p>
          {imp.galat.length > 0 && <Alert type="warning"><ul className="mb-0 ps-3 small">{imp.galat.slice(0, 8).map((g) => <li key={g}>{g}</li>)}{imp.galat.length > 8 && <li>…dan {imp.galat.length - 8} lainnya</li>}</ul></Alert>}
          <p className="small text-muted mb-1">Data dengan NIK yang sudah ada akan <b>diperbarui</b>. Format kolom (baris pertama = judul):</p>
          <pre className="bg-light rounded p-2 small mb-1" style={{ whiteSpace: 'pre-wrap' }}>{CONTOH}</pre>
          <a className="small" download="contoh-penduduk.csv" href={`data:text/csv;charset=utf-8,${encodeURIComponent(CONTOH)}`}>Unduh contoh CSV</a>
          {galat && <Alert type="danger" className="mt-3 mb-0">{galat}</Alert>}
        </>)}
      </Modal>

      <PinModal data={pin} onClose={() => setPin(null)} />
    </>
  );
}
