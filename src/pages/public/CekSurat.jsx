import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Alert, Button, Input, PageHeader, SupabaseBanner } from '@/components/common';
import { useDocumentMeta } from '@/hooks';
import { suratService } from '@/services';
import { tgl } from '@/utils/format';

/** Cek keaslian surat lewat kode verifikasi (atau ?kode= dari QR). Nama disamarkan; NIK tidak ditampilkan. */
export default function CekSurat() {
  useDocumentMeta('Cek Keaslian Surat - Desa Tanjakan Mekar');
  const [params, setParams] = useSearchParams();
  const [kode, setKode] = useState(params.get('kode') || '');
  const [busy, setBusy] = useState(false);
  const [hasil, setHasil] = useState(null);
  const [galat, setGalat] = useState('');

  const periksa = useCallback(async (k) => {
    const v = k.trim().toUpperCase();
    if (!/^[A-Z0-9]{8,16}$/.test(v)) { setGalat('Kode verifikasi terdiri dari 12 karakter huruf & angka.'); setHasil(null); return; }
    setBusy(true); setGalat(''); setHasil(null);
    try { setHasil(await suratService.cekSurat(v)); }
    catch (e) { setGalat(e.message); }
    finally { setBusy(false); }
  }, []);

  useEffect(() => { const k = params.get('kode'); if (k) periksa(k); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const kirim = (e) => { e.preventDefault(); setParams(kode.trim() ? { kode: kode.trim().toUpperCase() } : {}); periksa(kode); };

  return (
    <main className="container py-4 py-lg-5" style={{ maxWidth: 640 }}>
      <PageHeader icon="fa-shield-halved" title="Cek Keaslian Surat" subtitle="Pastikan surat yang Anda terima benar-benar diterbitkan oleh pemerintah desa." />
      <SupabaseBanner />
      <form className="card border-0 shadow-sm rounded-4 mb-4" onSubmit={kirim}>
        <div className="card-body p-4">
          <Input label="Kode verifikasi" placeholder="Contoh: 3F9A1C0B7E2D" maxLength={16} value={kode} onChange={(e) => setKode(e.target.value.toUpperCase())} className="mb-2" style={{ letterSpacing: '.1em', fontWeight: 700 }} hint="Tercetak di bawah QR Code pada bagian tanda tangan surat." />
          <Button type="submit" loading={busy} icon="fa-magnifying-glass" className="w-100">Cek Surat</Button>
        </div>
      </form>

      {galat && <Alert type="danger">{galat}</Alert>}
      {hasil && !hasil.valid && (
        <Alert type={hasil.status === 'tidak_ditemukan' ? 'danger' : 'warning'}>
          <b>{hasil.status === 'tidak_ditemukan' ? 'Kode tidak ditemukan.' : `Surat ini berstatus “${hasil.status}” dan tidak berlaku.`}</b>
          <div className="small mt-1">Periksa kembali kode atau hubungi kantor desa bila surat dicurigai palsu.</div>
        </Alert>
      )}
      {hasil?.valid && (
        <div className="card border-success border-2 rounded-4 shadow-sm">
          <div className="card-body p-4">
            <h2 className="h5 text-success mb-3"><i className="fa-solid fa-circle-check me-2"></i>Surat asli & terdaftar</h2>
            <dl className="row mb-0">
              <dt className="col-sm-4">Nomor surat</dt><dd className="col-sm-8">{hasil.nomor_surat}</dd>
              <dt className="col-sm-4">Jenis surat</dt><dd className="col-sm-8">{hasil.jenis}</dd>
              <dt className="col-sm-4">Atas nama</dt><dd className="col-sm-8">{hasil.nama}</dd>
              <dt className="col-sm-4">Tanggal terbit</dt><dd className="col-sm-8">{tgl(hasil.tanggal_terbit)}</dd>
              {hasil.berlaku_sampai && (<><dt className="col-sm-4">Berlaku s.d.</dt><dd className="col-sm-8">{tgl(hasil.berlaku_sampai)}</dd></>)}
              {hasil.penandatangan && (<><dt className="col-sm-4">Penandatangan</dt><dd className="col-sm-8 mb-0">{hasil.penandatangan}</dd></>)}
            </dl>
          </div>
        </div>
      )}
    </main>
  );
}
