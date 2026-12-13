import { useState } from 'react';
import { Alert, Button, Modal, Textarea } from '@/components/common';

/** Modal setujui/tolak dengan catatan. onSubmit(status, catatan) -> Promise. */
export default function KeputusanModal({ open, judul, ringkasan, aksi = 'keputusan', onClose, onSubmit }) {
  const [catatan, setCatatan] = useState('');
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');

  const kirim = async (status) => {
    setBusy(status); setErr('');
    try { await onSubmit(status, catatan); setCatatan(''); onClose(); }
    catch (e) { setErr(e.message); }
    finally { setBusy(''); }
  };

  return (
    <Modal open={open} title={judul} onClose={onClose}
      footer={<>
        <Button variant="outline-secondary" onClick={onClose}>Batal</Button>
        <Button variant="danger" loading={busy === 'ditolak'} disabled={Boolean(busy)} onClick={() => kirim('ditolak')}>Tolak</Button>
        <Button variant="success" loading={busy === 'disetujui'} disabled={Boolean(busy)} onClick={() => kirim('disetujui')}>Setujui</Button>
      </>}>
      {ringkasan}
      <Textarea label={`Catatan ${aksi} (opsional)`} rows={3} value={catatan} onChange={(e) => setCatatan(e.target.value)} />
      {err && <Alert type="danger">{err}</Alert>}
    </Modal>
  );
}
