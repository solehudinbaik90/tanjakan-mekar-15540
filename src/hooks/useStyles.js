import { useLayoutEffect } from 'react';
import { addStyle, ORDER } from '@/utils/styleManager';

/** Pasang CSS selama komponen tampil. `id` yang sama dipakai bersama (hitung referensi). */
export function useStyles(id, css, order = ORDER.page) {
  useLayoutEffect(() => {
    if (!css) return undefined;
    return addStyle(id, css, order);
  }, [id, css, order]);
}
