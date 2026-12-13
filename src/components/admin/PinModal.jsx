import { Alert, Button, Modal } from '@/components/common';
import { site } from '@/data/site';
import { waLink } from '@/utils/format';

/** Tampilkan PIN sekali saja kepada petugas, lengkap dengan tombol kirim WhatsApp. */
export default function PinModal({ data, onClose }) {
  if (!data) return null;
  const pesan = `Halo ${data.nama}, akun Layanan Mandiri ${site.nama} sudah aktif.\nPIN awal Anda: ${data.pin}\nMasuk di ${window.location.origin}/login dengan NIK + PIN, lalu segera ganti PIN. Jangan bagikan PIN kepada siapa pun.`;
  return (
    <Modal open title="PIN Layanan Mandiri" onClose={onClose} dismissable={false}
      footer={<Button onClick={onClose}>Selesai, PIN sudah saya catat</Button>}>
      <p className="mb-1">Akun: <b>{data.nama}</b></p>
      <div className="text-center bg-light rounded-3 py-3 my-3">
        <div className="small text-muted">PIN awal</div>
        <div className="display-5 fw-bold font-monospace" style={{ letterSpacing: '.2em' }}>{data.pin}</div>
      </div>
      <Alert type="warning">PIN <b>hanya ditampilkan sekali</b> dan tidak bisa dilihat lagi (disimpan sebagai hash). Warga wajib menggantinya saat login pertama. Bila lupa, buat ulang PIN.</Alert>
      {data.noHp && <a className="btn btn-success w-100" target="_blank" rel="noopener noreferrer" href={waLink(data.noHp, pesan)}><i className="fa-brands fa-whatsapp me-2"></i>Kirim lewat WhatsApp</a>}
    </Modal>
  );
}
