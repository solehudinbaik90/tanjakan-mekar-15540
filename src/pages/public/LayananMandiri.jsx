import { useMemo, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Alert, Button, Input, Modal, PageHeader, Select, Spinner, StatusBadge, SupabaseBanner, Textarea } from '@/components/common';
import { useWarga } from '@/context';
import { useAsync, useDocumentMeta } from '@/hooks';
import { isSupabaseConfigured } from '@/lib/supabase';
import { wargaService } from '@/services';
import { tgl, tglJam } from '@/utils/format';

const maskNik = (n = '') => (n.length === 16 ? `${n.slice(0, 6)}••••••${n.slice(-4)}` : n);

function GantiPinModal({ open, wajib, onClose, onSelesai }) {
  const { denganSesi } = useWarga();
  const [f, setF] = useState({ lama: '', baru: '', ulang: '' });
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value.replace(/\D/g, '').slice(0, 6) }));

  const kirim = async (e) => {
    e.preventDefault(); setGalat('');
    if (f.lama.length !== 6 || f.baru.length !== 6) return setGalat('PIN harus 6 digit angka.');
    if (f.baru !== f.ulang) return setGalat('Konfirmasi PIN baru tidak sama.');
    setBusy(true);
    try { await denganSesi((t) => wargaService.gantiPin(t, f.lama, f.baru)); setF({ lama: '', baru: '', ulang: '' }); onSelesai(); }
    catch (err) { setGalat(err.message); } finally { setBusy(false); }
  };

  return (
    <Modal open={open} title={wajib ? 'Buat PIN baru Anda' : 'Ganti PIN'} onClose={onClose} dismissable={!wajib}
      footer={<>{!wajib && <Button variant="outline-secondary" onClick={onClose}>Batal</Button>}<Button type="submit" form="form-pin" loading={busy}>Simpan PIN</Button></>}>
      {wajib && <Alert type="warning">PIN awal dari petugas harus diganti sebelum Anda memakai layanan.</Alert>}
      <form id="form-pin" onSubmit={kirim}>
        <Input label={wajib ? 'PIN awal (dari petugas)' : 'PIN lama'} type="password" inputMode="numeric" autoComplete="current-password" value={f.lama} onChange={set('lama')} required />
        <Input label="PIN baru (6 digit)" type="password" inputMode="numeric" autoComplete="new-password" value={f.baru} onChange={set('baru')} required hint="Hindari angka berulang atau berurutan (111111, 123456)." />
        <Input label="Ulangi PIN baru" type="password" inputMode="numeric" autoComplete="new-password" value={f.ulang} onChange={set('ulang')} required className="mb-0" />
        {galat && <Alert type="danger" className="mt-3 mb-0">{galat}</Alert>}
      </form>
    </Modal>
  );
}

function FormPengajuan({ profil, onSukses }) {
  const { denganSesi } = useWarga();
  const { data: jenis, loading } = useAsync(() => wargaService.daftarJenisSurat(), []);
  const [f, setF] = useState({ jenisSuratId: '', keperluan: '', noHp: profil?.no_hp || '' });
  const [busy, setBusy] = useState(false);
  const [galat, setGalat] = useState('');
  const [ok, setOk] = useState(false);
  const terpilih = useMemo(() => (jenis || []).find((j) => String(j.id) === String(f.jenisSuratId)), [jenis, f.jenisSuratId]);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const kirim = async (e) => {
    e.preventDefault(); setGalat(''); setOk(false);
    if (!f.jenisSuratId) return setGalat('Pilih jenis surat.');
    setBusy(true);
    try {
      await denganSesi((t) => wargaService.ajukanSurat(t, { ...f, noHp: f.noHp.replace(/[\s-]/g, '') }));
      setF((s) => ({ ...s, jenisSuratId: '', keperluan: '' })); setOk(true); onSukses();
    } catch (err) { setGalat(err.message); } finally { setBusy(false); }
  };

  return (
    <form className="card border-0 shadow-sm rounded-4 mb-4" onSubmit={kirim}>
      <div className="card-body p-4">
        <h2 className="h6 fw-bold mb-3"><i className="fa-solid fa-file-circle-plus me-2 text-primary"></i>Ajukan surat</h2>
        {loading ? <Spinner /> : (<>
          <Select label="Jenis surat" required options={(jenis || []).map((j) => ({ value: j.id, label: j.nama }))} value={f.jenisSuratId} onChange={set('jenisSuratId')} />
          {terpilih?.persyaratan?.length > 0 && (
            <div className="bg-light rounded-3 p-3 mb-3 small">
              <b>Bawa saat mengambil surat di kantor desa:</b>
              <ul className="mb-0 mt-1 ps-3">{terpilih.persyaratan.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          )}
          <Textarea label="Keperluan" required rows={3} maxLength={300} placeholder="Contoh: untuk pengajuan kredit usaha di bank" value={f.keperluan} onChange={set('keperluan')} />
          <Input label="Nomor HP/WhatsApp (untuk kabar dari petugas)" inputMode="tel" value={f.noHp} onChange={set('noHp')} />
          {galat && <Alert type="danger">{galat}</Alert>}
          {ok && <Alert type="success">Pengajuan terkirim. Pantau statusnya di bawah.</Alert>}
          <Button type="submit" loading={busy} icon="fa-paper-plane">Kirim pengajuan</Button>
        </>)}
      </div>
    </form>
  );
}

/** Dashboard warga: profil, pengajuan surat, riwayat & status, ganti PIN. */
export default function LayananMandiri() {
  useDocumentMeta('Layanan Mandiri');
  const { masuk, profil, loading, logout, denganSesi, muatUlang } = useWarga();
  const location = useLocation();
  const [modalPin, setModalPin] = useState(false);
  const riwayat = useAsync(() => (masuk ? denganSesi((t) => wargaService.daftarSuratSaya(t)) : Promise.resolve([])), [masuk]);
  const [galat, setGalat] = useState('');

  if (!isSupabaseConfigured) return <main className="container py-5"><SupabaseBanner /></main>;
  if (!masuk && !loading) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (loading || !profil) return <Spinner className="py-5" label="Memuat data Anda…" />;

  const batalkan = async (id) => {
    setGalat('');
    try { await denganSesi((t) => wargaService.batalkanPengajuan(t, id)); riwayat.reload(); }
    catch (e) { setGalat(e.message); }
  };

  return (
    <main className="container py-4 py-lg-5" style={{ maxWidth: 820 }}>
      <PageHeader icon="fa-user-check" title="Layanan Mandiri" subtitle="Ajukan surat dan pantau prosesnya tanpa antre di kantor desa." />

      <section className="card border-0 shadow-sm rounded-4 mb-4"><div className="card-body p-4 d-flex flex-wrap justify-content-between align-items-start gap-3">
        <div>
          <h2 className="h5 fw-bold mb-1">{profil.nama}</h2>
          <div className="text-muted small">NIK {maskNik(profil.nik)} · lahir {tgl(profil.tgl_lahir)}</div>
          <div className="text-muted small">{[profil.alamat, profil.dusun && `Dusun ${profil.dusun}`, profil.rt && `RT ${profil.rt}`, profil.rw && `RW ${profil.rw}`].filter(Boolean).join(', ') || 'Alamat belum tercatat'}</div>
        </div>
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" size="sm" icon="fa-key" onClick={() => setModalPin(true)}>Ganti PIN</Button>
          <Button variant="outline-danger" size="sm" icon="fa-right-from-bracket" onClick={logout}>Keluar</Button>
        </div>
      </div></section>

      <FormPengajuan profil={profil} onSukses={riwayat.reload} />

      <section aria-labelledby="riwayat">
        <h2 id="riwayat" className="h6 fw-bold mb-3"><i className="fa-solid fa-clock-rotate-left me-2 text-primary"></i>Riwayat surat Anda</h2>
        {galat && <Alert type="danger">{galat}</Alert>}
        {riwayat.loading ? <Spinner /> : riwayat.error ? <Alert type="danger">{riwayat.error}</Alert> : (riwayat.data || []).length === 0 ? (
          <Alert type="info">Belum ada pengajuan surat.</Alert>
        ) : (riwayat.data || []).map((s) => (
          <article key={s.id} className="card border-0 shadow-sm rounded-4 mb-3"><div className="card-body">
            <div className="d-flex justify-content-between align-items-start gap-2">
              <div><b>{s.jenis}</b><div className="small text-muted">{s.keperluan}</div></div>
              <StatusBadge status={s.status} />
            </div>
            <div className="small text-muted mt-2">Diajukan {tglJam(s.dibuat)}{s.sumber === 'petugas' ? ' · dibuat petugas' : ''}</div>
            {s.status === 'disetujui' && (
              <div className="bg-success-subtle rounded-3 p-3 mt-3 small">
                <div><b>Surat sudah terbit</b> — nomor {s.nomor_surat}, tanggal {tgl(s.tanggal_terbit)}{s.berlaku_sampai ? `, berlaku s.d. ${tgl(s.berlaku_sampai)}` : ''}.</div>
                <div className="mt-1">Silakan ambil di kantor desa. Keaslian dapat dicek di <Link to={`/cek-surat?kode=${s.kode_verifikasi}`}>halaman Cek Surat</Link> (kode <span className="font-monospace">{s.kode_verifikasi}</span>).</div>
              </div>
            )}
            {['ditolak', 'dibatalkan'].includes(s.status) && s.catatan && <div className="bg-light rounded-3 p-3 mt-3 small"><b>Catatan:</b> {s.catatan}</div>}
            {s.status === 'diajukan' && <div className="mt-3"><Button size="sm" variant="outline-danger" onClick={() => batalkan(s.id)}>Batalkan pengajuan</Button></div>}
          </div></article>
        ))}
      </section>

      <GantiPinModal open={modalPin || profil.harus_ganti_pin} wajib={profil.harus_ganti_pin}
        onClose={() => setModalPin(false)} onSelesai={() => { setModalPin(false); muatUlang(); }} />
    </main>
  );
}
