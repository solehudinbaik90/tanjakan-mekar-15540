const WARNA = {
  menunggu: 'warning', diajukan: 'warning', baru: 'warning',
  diproses: 'info',
  disetujui: 'success', selesai: 'success',
  ditolak: 'danger', dibatalkan: 'secondary',
};
export default function StatusBadge({ status }) {
  const w = WARNA[status] || 'secondary';
  return <span className={`badge text-bg-${w} text-capitalize`}>{status}</span>;
}
