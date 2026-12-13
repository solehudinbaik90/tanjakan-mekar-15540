import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Input, PageHeader, SupabaseBanner } from '@/components/common';
import { useDocumentMeta } from '@/hooks';
import { pendaftaranService } from '@/services';

const bersih = (s) => s.replace(/[\s-]/g, '');

/** Pendaftaran Layanan Mandiri: warga mengajukan; petugas memverifikasi NIK + tanggal lahir lalu memberi PIN. */
export default function Pendaftaran() {
  useDocumentMeta('Pendaftaran Layanan Mandiri - Desa Tanjakan Mekar');
  const [f, setF] = useState({ nik: '', tglLahir: '', noHp: '', email: '' });
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');
  const [kode, setKode] = useState('');

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const validasi = () => {
    const e = {};
    if (!/^\d{16}$/.test(f.nik)) e.nik = 'NIK harus 16 digit angka.';
    if (!f.tglLahir) e.tglLahir = 'Tanggal lahir wajib diisi.';
    else if (new Date(f.tglLahir) > new Date()) e.tglLahir = 'Tanggal lahir tidak valid.';
    if (!/^\+?\d{9,15}$/.test(bersih(f.noHp))) e.noHp = 'Nomor HP 9–15 digit.';
    if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) e.email = 'Format email tidak valid.';
    setErr(e);
    return Object.keys(e).length === 0;
  };

  const kirim = async (ev) => {
    ev.preventDefault();
    setGalat('');
    if (!validasi()) return;
    setBusy(true);
    try {
      setKode(await pendaftaranService.daftarLayananMandiri({ nik: f.nik, tglLahir: f.tglLahir, noHp: bersih(f.noHp), email: f.email.trim() }));
    } catch (e) { setGalat(e.message); }
    finally { setBusy(false); }
  };

  return (
    <main className="container py-4 py-lg-5" style={{ maxWidth: 620 }}>
      <PageHeader icon="fa-user-check" title="Pendaftaran Layanan Mandiri" subtitle="Daftar untuk mengakses surat & data warga secara daring. Data Anda diverifikasi petugas desa." />
      <SupabaseBanner />
      {kode ? (
        <div className="card border-0 shadow-sm rounded-4"><div className="card-body p-4 text-center">
          <i className="fa-solid fa-circle-check text-success display-4 mb-3" aria-hidden="true"></i>
          <h2 className="h5">Pendaftaran diterima</h2>
          <p className="text-muted">Petugas akan memverifikasi data Anda. Jika disetujui, PIN layanan dikirim lewat nomor HP yang didaftarkan.</p>
          <div className="bg-light rounded-3 py-3 mb-3"><small className="text-muted d-block">Kode pendaftaran</small><b className="fs-4 font-monospace">{kode}</b></div>
          <Link to="/" className="btn btn-outline-primary">Kembali ke Beranda</Link>
        </div></div>
      ) : (
        <form className="card border-0 shadow-sm rounded-4" onSubmit={kirim} noValidate>
          <div className="card-body p-4">
            {galat && <Alert type="danger">{galat}</Alert>}
            <Input label="NIK (sesuai KTP)" required inputMode="numeric" maxLength={16} placeholder="16 digit" autoComplete="off" value={f.nik} onChange={set('nik')} error={err.nik} />
            <Input label="Tanggal Lahir" type="date" required value={f.tglLahir} onChange={set('tglLahir')} error={err.tglLahir} max={new Date().toISOString().slice(0, 10)} />
            <Input label="Nomor HP / WhatsApp" required inputMode="tel" placeholder="08xxxxxxxxxx" value={f.noHp} onChange={set('noHp')} error={err.noHp} hint="PIN layanan akan dikirim ke nomor ini." />
            <Input label="Email (opsional)" type="email" value={f.email} onChange={set('email')} error={err.email} />
            <Button type="submit" loading={busy} icon="fa-paper-plane" className="w-100">Daftar</Button>
            <p className="text-muted small mt-3 mb-0"><i className="fa-solid fa-lock me-1"></i>Data pribadi hanya dipakai untuk verifikasi layanan desa dan tidak ditampilkan ke publik.</p>
          </div>
        </form>
      )}
    </main>
  );
}
