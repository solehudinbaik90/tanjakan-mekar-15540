import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSite } from '@/context';
import { useNavFit } from '@/hooks';

export default function Navbar() {
  const { site, mainMenu } = useSite();
  const { pathname } = useLocation();
  const nav = useRef(null);
  useNavFit(nav);

  // tutup menu tablet setelah pindah halaman
  useEffect(() => {
    const el = document.getElementById('navPortal');
    if (el?.classList.contains('show') && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(el).hide();
  }, [pathname]);

  const profilAktif = (item) => item.children?.some((c) => pathname.startsWith(c.to));

  return (
    <nav className="navbar navbar-expand-lg navbar-public sticky-top" ref={nav}>
      <div className="container">
        <Link to="/" className="brand-link">
          <span className="logo-3d" style={{ '--logo-mask': `url("${site.logo}")` }}>
            <img src={site.logo} alt="Logo Desa" className="logo-img" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = site.logoFallback; }} />
            <span className="logo-kilau" aria-hidden="true"></span>
          </span>
          <div className="brand-text">
            <span className="village-name">{site.nama}</span>
            <span className="village-location">{site.kecamatan}, {site.kabupaten}<br />{site.provinsi}</span>
          </div>
        </Link>

        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navPortal" aria-label="Buka menu">
          <i className="fa-solid fa-bars-staggered fs-4 text-dark"></i>
        </button>

        <div className="collapse navbar-collapse" id="navPortal">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
            {mainMenu.map((item) =>
              item.children ? (
                <li className="nav-item dropdown" key={item.label}>
                  <a className={`nav-link dropdown-toggle${profilAktif(item) ? ' active' : ''}`} href="#profil" role="button" data-bs-toggle="dropdown" aria-expanded="false" onClick={(e) => e.preventDefault()}>{item.label}</a>
                  <ul className="dropdown-menu border-0 shadow-sm p-2" style={{ borderRadius: 12 }}>
                    {item.children.map((c) => (
                      <li key={c.to}><Link className="dropdown-item rounded-2" to={c.to}>{c.label}</Link></li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li className="nav-item" key={item.label}>
                  <NavLink className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`} to={item.to} end={item.end}>{item.label}</NavLink>
                </li>
              )
            )}
          </ul>
          <div className="d-flex">
            <Link to="/login" className="btn btn-portal" title="Login Portal" aria-label="Login Portal">
              <i className="fa-solid fa-right-to-bracket"></i><span className="teks-portal">LOGIN PORTAL</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
