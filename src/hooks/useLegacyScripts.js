import { useEffect } from 'react';
import { runLegacyScripts } from '@/utils/legacyRunner';
import { ensureLibs } from '@/utils/vendorLibs';

/** Jalankan skrip inline halaman setelah markup terpasang; bersihkan saat halaman ditinggalkan. */
export function useLegacyScripts(codes, libs = [], label = 'halaman') {
  const key = codes.join('\u0000') + libs.join(',');
  useEffect(() => {
    let batal = false;
    let bersihkan;
    ensureLibs(libs)
      .catch((e) => console.error('[pustaka]', e))
      .then(() => {
        if (!batal) bersihkan = runLegacyScripts(codes, label);
      });
    return () => {
      batal = true;
      bersihkan?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}
