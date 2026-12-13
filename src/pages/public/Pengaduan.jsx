import { useState } from 'react';
import { Alert, Button, Input, PageHeader, Select, StatusBadge, SupabaseBanner, Textarea } from '@/components/common';
import { kategoriAduan } from '@/data/opsi';
import { useDocumentMeta } from '@/hooks';
import { pengaduanService } from '@/services';
import { tglJam } from '@/utils/format';

const AWAL = { nama: '', noHp: '', email: '', anonim: false, kategori: '', judul: '', isi: '', lokasi: '' };

/** Laporan pengaduan warga + lacak status dengan kode tiket. */
export default function Pengaduan() {
  useDocumentMeta('Laporan Pengaduan - Desa Tanjakan Mekar');
  const [f, setF] = useState(AWAL);
  const [foto, setFoto] = useState(null);
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');
  const [tiket, setTiket] = useState('');

  const [kodeCari, setKodeCari] = useState('');
  const [cari, setCari] = useState({ busy: false, hasil: null, galat: '' });

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const validasi = () => {
    const e = {};
    if (!f.kategori) e.kategori = 'Pilih kategori.';
    if (f.judul.trim().length < 5) e.judul = 'Judul minimal 5 karakter.';
    if (f.isi.trim().length < 10) e.isi = 'Uraian minimal 10 karakter.';
    if (f.noHp && !/^\+?\d{9,15}$/.test(f.noHp.replace(/[\s-]/g, ''))) e.noHp = 'Nomor HP tidak valid.';
    if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = 'Format email tidak valid.';
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const kirim = async (ev) => {
    ev.preventDefault(); setGalat('');
    if (!validasi()) return;
    setBusy(true);
    try {
      setTiket(await pengaduanService.kirimPengaduan({ ...f, noHp: f.noHp.replace(/[\s-]/g, '') }, foto));
      setF(AWAL); setFoto(null);
    } catch (e) { setGalat(e.message); }
    finally { setBusy(false); }
  };

  const lacak = async (ev) => {
    ev.preventDefault();
    if (!kodeCari.trim()) return;
    setCari({ busy: true, hasil: null, galat: '' });
    try { setCari({ busy: false, hasil: await pengaduanService.cekPengaduan(kodeCari), galat: '' }); }
    catch (e) { setCari({ busy: false, hasil: null, galat: e.message }); }
  };

  return (
    <main className="container py-4 py-lg-5" style={{ maxWidth: 760 }}>
      <PageHeader icon="fa-bullhorn" title="Laporan Pengaduan" subtitle="Sampaikan keluhan, aspirasi, atau laporan Anda kepada pemerintah desa." />
      <SupabaseBanner />

      {tiket ? (
        <div className="card border-0 shadow-sm rounded-4 mb-4"><div className="card-body p-4 text-center">
          <i className="fa-solid fa-circle-check text-success display-4 mb-3" aria-hidden="true"></i>
          <h2 className="h5">Pengaduan terkirim</h2>
          <p className="text-muted mb-2">Simpan kode tiket ini untuk melacak tanggapan.</p>
          <div className="bg-light rounded-3 py-3 mb-3"><b className="fs-4 font-monospace">{tiket}</b></div>
          <Button variant="outline-primary" onClick={() => { setTiket(''); }}>Buat pengaduan lain</Button>
        </div></div>
      ) : (
        <form className="card border-0 shadow-sm rounded-4 mb-4" onSubmit={kirim} noValidate>
          <div className="card-body p-4">
            {galat && <Alert type="danger">{galat}</Alert>}
            <div className="form-check mb-3">
              <input className="form-check-input" type="checkbox" id="anonim" checked={f.anonim} onChange={(e) => setF((s) => ({ ...s, anonim: e.target.checked }))} />
              <label className="form-check-label" htmlFor="anonim">Kirim secara anonim (nama tidak disimpan)</label>
            </div>
            <div className="row g-3">
              {!f.anonim && <div className="col-md-6"><Input label="Nama" value={f.nama} onChange={set('nama')} maxLength={100} className="mb-0" /></div>}
              <div className={f.anonim ? 'col-md-6' : 'col-md-6'}><Input label="No. HP / WhatsApp (opsional)" inputMode="tel" value={f.noHp} onChange={set('noHp')} error={err.noHp} className="mb-0" /></div>
              <div className="col-md-6"><Input label="Email (opsional)" type="email" value={f.email} onChange={set('email')} error={err.email} className="mb-0" /></div>
              <div className="col-md-6"><Select label="Kategori" required options={kategoriAduan} value={f.kategori} onChange={set('kategori')} error={err.kategori} className="mb-0" /></div>
              <div className="col-12"><Input label="Judul laporan" required maxLength={150} value={f.judul} onChange={set('judul')} error={err.judul} className="mb-0" /></div>
              <div className="col-12"><Textarea label="Uraian" required rows={5} maxLength={2000} value={f.isi} onChange={set('isi')} error={err.isi} className="mb-0" /></div>
              <div className="col-md-7"><Input label="Lokasi kejadian (opsional)" maxLength={200} value={f.lokasi} onChange={set('lokasi')} className="mb-0" /></div>
              <div className="col-md-5"><Input label="Foto (opsional)" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFoto(e.target.files?.[0] || null)} hint="JPG/PNG/WebP, maks. 3 MB" className="mb-0" /></div>
            </div>
            <Button type="submit" loading={busy} icon="fa-paper-plane" className="w-100 mt-4">Kirim Pengaduan</Button>
          </div>
        </form>
      )}

      <section className="card border-0 shadow-sm rounded-4" aria-labelledby="lacak">
        <div className="card-body p-4">
          <h2 id="lacak" className="h6 fw-bold mb-3"><i className="fa-solid fa-magnifying-glass me-2 text-primary"></i>Lacak pengaduan</h2>
          <form className="d-flex gap-2" onSubmit={lacak}>
            <input className="form-control" placeholder="Contoh: ADU-2026-00001" aria-label="Kode tiket" value={kodeCari} onChange={(e) => setKodeCari(e.target.value.toUpperCase())} />
            <Button type="submit" loading={cari.busy}>Cek</Button>
          </form>
          {cari.galat && <Alert type="danger" className="mt-3 mb-0">{cari.galat}</Alert>}
          {cari.hasil && !cari.hasil.ditemukan && <Alert type="warning" className="mt-3 mb-0">Kode tiket tidak ditemukan.</Alert>}
          {cari.hasil?.ditemukan && (
            <div className="mt-3">
              <div className="d-flex justify-content-between align-items-start gap-2"><b>{cari.hasil.judul}</b><StatusBadge status={cari.hasil.status} /></div>
              <small className="text-muted">Dikirim {tglJam(cari.hasil.dibuat)}</small>
              <div className="bg-light rounded-3 p-3 mt-2">
                {cari.hasil.tanggapan ? <><small className="text-muted d-block mb-1">Tanggapan petugas · {tglJam(cari.hasil.ditanggapi)}</small>{cari.hasil.tanggapan}</> : <span className="text-muted">Belum ada tanggapan.</span>}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
