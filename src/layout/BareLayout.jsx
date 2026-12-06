import { Outlet } from 'react-router-dom';

/** Halaman mandiri (login, cek surat, AI desa, antikorupsi) — tanpa topbar/navbar/footer portal. */
export default function BareLayout() {
  return <Outlet />;
}
