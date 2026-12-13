import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Input, PageHeader, Select, SupabaseBanner, Textarea } from '@/components/common';
import { jenisKelamin, layananSkm, pekerjaanSkm, pendidikanSkm, skalaSkm, unsurSkm, usiaSkm } from '@/data/opsi';
import { useDocumentMeta } from '@/hooks';
import { surveyService } from '@/services';

const AWAL = { layanan: '', nama: '', jenisKelamin: '', usia: '', pendidikan: '', pekerjaan: '', kritikSaran: '' };

/** Survey Kepuasan Masyarakat (SKM): 5 data responden + 9 unsur skala 1–4 + kritik/saran. */
export default function SurveyKepuasan() {
  useDocumentMeta('Survey Kepuasan Masyarakat - Desa Tanjakan Mekar');
  const [f, setF] = useState(AWAL);
  const [jawab, setJawab] = useState({});
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');
  const [selesai, setSelesai] = useState(false);

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const terjawab = useMemo(() => Object.keys(jawab).length, [jawab]);

  const kirim = async (ev) => {
    ev.preventDefault(); setGalat('');
    if (!f.layanan || !f.jenisKelamin || !f.usia || !f.pendidikan || !f.pekerjaan) { setGalat('Lengkapi data responden yang bertanda *.'); return; }
    if (terjawab < unsurSkm.length) { setGalat(`Masih ada ${unsurSkm.length - terjawab} penilaian yang belum dijawab.`); return; }
    setBusy(true);
    try {
      await surveyService.kirimSurvey({ ...f, jawaban: unsurSkm.map((_, i) => jawab[i + 1]) });
      setSelesai(true);
    } catch (e) { setGalat(e.message); }
    finally { setBusy(false); }
  };

  if (selesai) {
    return (
      <main className="container py-5 text-center" style={{ maxWidth: 560 }}>
        <i className="fa-solid fa-circle-check text-success display-3 mb-3" aria-hidden="true"></i>
        <h1 className="h4">Terima kasih!</h1>
        <p className="text-muted">Penilaian Anda sudah kami terima dan dipakai untuk meningkatkan kualitas pelayanan desa.</p>
        <Link to="/" className="btn btn-primary">Kembali ke Beranda</Link>
      </main>
    );
  }

  return (
    <main className="container py-4 py-lg-5" style={{ maxWidth: 760 }}>
      <PageHeader icon="fa-face-smile" title="Survey Kepuasan Masyarakat" subtitle="Anonim, hanya 2–3 menit. Hasilnya dipakai untuk memperbaiki layanan desa." />
      <SupabaseBanner />
      <form onSubmit={kirim} noValidate>
        <section className="card border-0 shadow-sm rounded-4 mb-4"><div className="card-body p-4">
          <h2 className="h6 fw-bold mb-3">1. Data responden</h2>
          <Select label="Pelayanan yang dinilai" required options={layananSkm} value={f.layanan} onChange={set('layanan')} />
          <Input label="Nama (boleh dikosongkan)" maxLength={100} value={f.nama} onChange={set('nama')} />
          <div className="row g-3">
            <div className="col-md-6"><Select label="Jenis kelamin" required options={jenisKelamin} value={f.jenisKelamin} onChange={set('jenisKelamin')} /></div>
            <div className="col-md-6"><Select label="Usia" required options={usiaSkm} value={f.usia} onChange={set('usia')} /></div>
            <div className="col-md-6"><Select label="Pendidikan terakhir" required options={pendidikanSkm} value={f.pendidikan} onChange={set('pendidikan')} /></div>
            <div className="col-md-6"><Select label="Pekerjaan" required options={pekerjaanSkm} value={f.pekerjaan} onChange={set('pekerjaan')} /></div>
          </div>
        </div></section>

        <section className="card border-0 shadow-sm rounded-4 mb-4"><div className="card-body p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h6 fw-bold mb-0">2. Penilaian pelayanan</h2>
            <span className="badge text-bg-light">{terjawab} / {unsurSkm.length} terjawab</span>
          </div>
          {unsurSkm.map((u, i) => (
            <fieldset key={u.kode} className="mb-4">
              <legend className="fs-6 fw-semibold mb-1">{u.kode} · {u.judul}</legend>
              <p className="text-muted small mb-2">{u.tanya}</p>
              <div className="d-flex flex-wrap gap-2">
                {skalaSkm.map((s) => {
                  const id = `u${i + 1}-${s.nilai}`;
                  return (
                    <div key={s.nilai}>
                      <input type="radio" className="btn-check" name={`jawab-${i + 1}`} id={id} checked={jawab[i + 1] === s.nilai} onChange={() => setJawab((j) => ({ ...j, [i + 1]: s.nilai }))} />
                      <label className="btn btn-outline-primary btn-sm" htmlFor={id}>{s.label}</label>
                    </div>
                  );
                })}
              </div>
            </fieldset>
          ))}
          <Textarea label="Kritik & saran (opsional)" rows={3} maxLength={1000} value={f.kritikSaran} onChange={set('kritikSaran')} className="mb-0" />
        </div></section>

        {galat && <Alert type="danger">{galat}</Alert>}
        <Button type="submit" loading={busy} icon="fa-paper-plane" className="w-100">Kirim Penilaian</Button>
      </form>
    </main>
  );
}
