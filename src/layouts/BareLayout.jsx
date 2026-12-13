import { useLayoutEffect } from 'react';
import { Outlet } from 'react-router-dom';

/** Halaman mandiri (login, cek surat, AI desa, antikorupsi) — tanpa topbar/navbar/footer portal. */
export default function BareLayout() {
  // widget Difabel tidak ada di halaman mandiri pada situs asli -> sembunyikan (lihat App.css)
  useLayoutEffect(() => {
    document.body.classList.add('bare-page');
    return () => document.body.classList.remove('bare-page');
  }, []);
  return <Outlet />;
}
