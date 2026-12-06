import { useEffect } from 'react';
import { loadScript } from '@/utils/loadAssets';

/**
 * Proteksi konten situs asli (blokir klik kanan, seret/simpan gambar, pintasan simpan/lihat-sumber/devtools).
 * Hanya aktif pada build produksi dan bila VITE_PROTEKSI_KONTEN !== 'false', agar tidak mengganggu saat pengembangan.
 */
export function useContentProtection() {
  useEffect(() => {
    if (!import.meta.env.PROD || import.meta.env.VITE_PROTEKSI_KONTEN === 'false') return;
    loadScript('/assets/js/proteksi_konten_cdio7b.js', {
      'data-opsi': JSON.stringify({
        aktif: 1, klik_kanan: 1, gambar: 1, pintasan: 1, seleksi: 0, printscreen: 1,
        pesan: 'Konten website ini dilindungi.',
      }),
    }).catch(() => {});
  }, []);
}
