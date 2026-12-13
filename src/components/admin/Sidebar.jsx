import { NavLink, Link } from 'react-router-dom';
import { site } from '@/data/site';

export const menuAdmin = [
  { to: '/admin', label: 'Dashboard', icon: 'fa-gauge-high', end: true },
  { to: '/admin/surat', label: 'Kelola Surat', icon: 'fa-envelope-open-text', kunci: 'surat_diajukan' },
  { to: '/admin/aduan', label: 'Kelola Aduan', icon: 'fa-bullhorn', kunci: 'aduan_baru' },
  { to: '/admin/pendaftaran', label: 'Pendaftaran Mandiri', icon: 'fa-user-check', kunci: 'pendaftaran_menunggu' },
  { to: '/admin/penduduk', label: 'Data Penduduk', icon: 'fa-users' },
  { to: '/admin/survey', label: 'Survey Kepuasan', icon: 'fa-face-smile' },
  { to: '/admin/lapak', label: 'Pendaftaran Lapak', icon: 'fa-store', kunci: 'lapak_menunggu' },
];

/** Sidebar dashboard. `angka` = objek ringkasan untuk lencana jumlah yang menunggu. */
export default function Sidebar({ buka, onTutup, angka = {} }) {
  return (
    <aside className={`adm-sidebar${buka ? ' buka' : ''}`} aria-label="Menu admin">
      <Link to="/admin" className="adm-brand" onClick={onTutup}>
        <img src={site.logo} alt="" />
        <span><b>{site.nama}</b><small>Panel Petugas</small></span>
      </Link>
      <nav className="adm-nav">
        {menuAdmin.map((m) => (
          <NavLink key={m.to} to={m.to} end={m.end} className={({ isActive }) => (isActive ? 'active' : '')} onClick={onTutup}>
            <i className={`fa-solid ${m.icon}`} aria-hidden="true"></i>
            <span>{m.label}</span>
            {m.kunci && Number(angka[m.kunci]) > 0 && <span className="badge text-bg-warning rounded-pill">{angka[m.kunci]}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="adm-foot">
        <Link to="/" className="text-decoration-none text-reset"><i className="fa-solid fa-arrow-up-right-from-square me-2"></i>Lihat situs warga</Link>
      </div>
    </aside>
  );
}
