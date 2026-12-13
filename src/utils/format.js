const TZ = 'Asia/Jakarta';
export const tgl = (d) => (d ? new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric', timeZone: TZ }) : '—');
export const tglJam = (d) =>
  d ? new Date(d).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: TZ }) : '—';
export const rupiah = (n) => (n == null ? '—' : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n));
export const waLink = (no, teks = '') => {
  const n = String(no).replace(/[^0-9]/g, '').replace(/^0/, '62');
  return `https://wa.me/${n}${teks ? `?text=${encodeURIComponent(teks)}` : ''}`;
};
