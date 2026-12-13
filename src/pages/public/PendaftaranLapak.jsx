import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Input, PageHeader, Select, SupabaseBanner, Textarea } from '@/components/common';
import { kategoriLapak } from '@/data/opsi';
import { useDocumentMeta } from '@/hooks';
import { lapakService } from '@/services';

const AWAL = { namaUsaha: '', namaPemilik: '', noWa: '', email: '', kategori: '', deskripsi: '', hargaMulai: '', alamat: '', dusun: '', linkSosial: '' };

/** Pendaftaran lapak UMKM warga; tampil di katalog setelah disetujui petugas. */
export default function PendaftaranLapak() {
  useDocumentMeta('Daftarkan Lapak UMKM - Desa Tanjakan Mekar');
  const [f, setF] = useState(AWAL);
  const [foto, setFoto] = useState(null);
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');
  const [ok, setOk] = useState(false);

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const validasi = () => {
    const e = {};
    if (f.namaUsaha.trim().length < 3) e.namaUsaha = 'Nama usaha minimal 3 karakter.';
    if (f.namaPemilik.trim().length < 3) e.namaPemilik = 'Nama pemilik minimal 3 karakter.';
    if (!/^\+?\d{9,15}$/.test(f.noWa.replace(/[\s-]/g, ''))) e.noWa = 'Nomor WhatsApp 9–15 digit.';
    if (!f.kategori) e.kategori = 'Pilih kategori.';
    if (f.deskripsi.trim().length < 10) e.deskripsi = 'Deskripsi minimal 10 karakter.';
    if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = 'Format email tidak valid.';
    if (f.linkSosial && !/^https?:\/\//i.test(f.linkSosial)) e.linkSosial = 'Tautan harus diawali http:// atau https://';
    if (f.hargaMulai && Number(f.hargaMulai) < 0) e.hargaMulai = 'Harga tidak boleh negatif.';
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const kirim = async (ev) => {
    ev.preventDefault(); setGalat('');
    if (!validasi()) return;
    setBusy(true);
    try { await lapakService.daftarLapak({ ...f, noWa: f.noWa.replace(/[\s-]/g, '') }, foto); setOk(true); }
    catch (e) { setGalat(e.message); }
    finally { setBusy(false); }
  };

  if (ok) {
    return (
      <main className="container py-5 text-center" style={{ maxWidth: 560 }}>
        <i className="fa-solid fa-circle-check text-success display-3 mb-3" aria-hidden="true"></i>
        <h1 className="h4">Pendaftaran lapak diterima</h1>
        <p className="text-muted">Petugas desa akan meninjau data Anda. Lapak tampil di katalog setelah disetujui.</p>
        <Link to="/lapak" className="btn btn-primary">Lihat Lapak</Link>
      </main>
    );
  }

  return (
    <main className="container py-4 py-lg-5" style={{ maxWidth: 760 }}>
      <PageHeader icon="fa-store" title="Daftarkan Lapak UMKM" subtitle="Promosikan usaha warga di katalog lapak desa — gratis." />
      <SupabaseBanner />
      <form className="card border-0 shadow-sm rounded-4" onSubmit={kirim} noValidate>
        <div className="card-body p-4">
          {galat && <Alert type="danger">{galat}</Alert>}
          <div className="row g-3">
            <div className="col-md-6"><Input label="Nama usaha" required maxLength={100} value={f.namaUsaha} onChange={set('namaUsaha')} error={err.namaUsaha} className="mb-0" /></div>
            <div className="col-md-6"><Input label="Nama pemilik" required maxLength={100} value={f.namaPemilik} onChange={set('namaPemilik')} error={err.namaPemilik} className="mb-0" /></div>
            <div className="col-md-6"><Input label="Nomor WhatsApp" required inputMode="tel" placeholder="08xxxxxxxxxx" value={f.noWa} onChange={set('noWa')} error={err.noWa} className="mb-0" /></div>
            <div className="col-md-6"><Input label="Email (opsional)" type="email" value={f.email} onChange={set('email')} error={err.email} className="mb-0" /></div>
            <div className="col-md-6"><Select label="Kategori" required options={kategoriLapak} value={f.kategori} onChange={set('kategori')} error={err.kategori} className="mb-0" /></div>
            <div className="col-md-6"><Input label="Harga mulai dari (Rp, opsional)" type="number" min="0" inputMode="numeric" value={f.hargaMulai} onChange={set('hargaMulai')} error={err.hargaMulai} className="mb-0" /></div>
            <div className="col-12"><Textarea label="Deskripsi usaha/produk" required rows={4} maxLength={1500} value={f.deskripsi} onChange={set('deskripsi')} error={err.deskripsi} className="mb-0" /></div>
            <div className="col-md-8"><Input label="Alamat (opsional)" value={f.alamat} onChange={set('alamat')} className="mb-0" /></div>
            <div className="col-md-4"><Input label="Dusun (opsional)" value={f.dusun} onChange={set('dusun')} className="mb-0" /></div>
            <div className="col-md-7"><Input label="Tautan sosial/marketplace (opsional)" type="url" placeholder="https://" value={f.linkSosial} onChange={set('linkSosial')} error={err.linkSosial} className="mb-0" /></div>
            <div className="col-md-5"><Input label="Foto produk (opsional)" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFoto(e.target.files?.[0] || null)} hint="JPG/PNG/WebP, maks. 2 MB" className="mb-0" /></div>
          </div>
          <Button type="submit" loading={busy} icon="fa-paper-plane" className="w-100 mt-4">Kirim Pendaftaran</Button>
        </div>
      </form>
    </main>
  );
}
