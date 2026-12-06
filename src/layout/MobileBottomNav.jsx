import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSite } from '@/context';

/** Navigasi bawah smartphone + lembar "Semua Menu". */
export default function MobileBottomNav() {
  const { mainMenu, bottomNav } = useSite();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // elemen ada di DOM
  const [shown, setShown] = useState(false);      // kelas .buka (animasi)
  const hidden = useRef([]);
  const lastFocus = useRef(null);
  const sheet = useRef(null);

  const hideFloating = () => {
    hidden.current = [];
    document.querySelectorAll('body *').forEach((el) => {
      if (el.closest('.mobile-bottom-nav, #mbnSheet, #mbnLatar, #root > .mbn-skip')) return;
      if (getComputedStyle(el).position === 'fixed' && el.getBoundingClientRect().width > 0) {
        hidden.current.push([el, el.style.visibility]);
        el.style.visibility = 'hidden';
      }
    });
  };
  const showFloating = () => { hidden.current.forEach(([el, v]) => { el.style.visibility = v; }); hidden.current = []; };

  const buka = useCallback(() => {
    lastFocus.current = document.activeElement;
    hideFloating();
    setMounted(true); setOpen(true);
    requestAnimationFrame(() => setShown(true));
    document.documentElement.classList.add('mbn-kunci');
    setTimeout(() => sheet.current?.querySelector('.mbn-tile')?.focus({ preventScroll: true }), 200);
  }, []);
  const tutup = useCallback(() => {
    setShown(false); setOpen(false);
    document.documentElement.classList.remove('mbn-kunci');
    setTimeout(() => { setMounted(false); showFloating(); }, 220);
    lastFocus.current?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => { if (open) tutup(); /* tutup saat pindah halaman */ }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && open) tutup(); };
    const onResize = () => { if (window.innerWidth >= 768 && open) tutup(); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [open, tutup]);

  const utama = mainMenu.filter((m) => !m.children);
  const profil = mainMenu.find((m) => m.children);
  let i = 0;
  const tile = (m) => (
    <NavLink key={m.to} to={m.to} end={m.end} className={({ isActive }) => `mbn-tile${isActive ? ' aktif' : ''}`} style={{ '--i': i++ }}>
      <i className={`fa-solid ${m.icon}`} aria-hidden="true"></i><span>{m.label}</span>
    </NavLink>
  );

  return (
    <>
      <nav className="mobile-bottom-nav d-flex d-md-none" aria-label="Navigasi utama">
        {bottomNav.map((n) =>
          n.center ? (
            <Link key={n.to} to={n.to} className="nav-item-center" title={n.title}>
              <span className="bulat"><i className={`fa-solid ${n.icon}`}></i></span><span>{n.label}</span>
            </Link>
          ) : (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}>
              <i className={`fa-solid ${n.icon}`}></i><span>{n.label}</span>
            </NavLink>
          )
        )}
        <button type="button" className={`nav-item mbn-menu${open ? ' active' : ''}`} id="mbnMenuBtn" aria-controls="mbnSheet" aria-expanded={open} onClick={() => (open ? tutup() : buka())}>
          <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-grip'}`} aria-hidden="true"></i><span>{open ? 'Tutup' : 'Menu'}</span>
        </button>
      </nav>
      <div className={`mbn-latar d-md-none${shown ? ' buka' : ''}`} id="mbnLatar" hidden={!mounted} onClick={tutup}></div>
      <section className={`mbn-sheet d-md-none${shown ? ' buka' : ''}`} id="mbnSheet" ref={sheet} role="dialog" aria-modal="true" aria-labelledby="mbnSheetJudul" hidden={!mounted}>
        <header className="mbn-sheet-kepala">
          <h2 id="mbnSheetJudul"><span className="titik" aria-hidden="true"></span>Semua Menu Portal Desa</h2>
          <button type="button" className="mbn-tutup" id="mbnTutup" aria-label="Tutup menu" onClick={tutup}><i className="fa-solid fa-xmark"></i></button>
        </header>
        <div className="mbn-sheet-isi">
          <div className="mbn-grid">{utama.map(tile)}</div>
          <h3 className="mbn-grup">{profil.label}</h3>
          <div className="mbn-grid mbn-sub">{profil.children.map(tile)}</div>
          <Link to="/login" className="mbn-portal">
            <i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i>
            <span><b>Login Portal</b><small>Admin, perangkat desa &amp; warga</small></span>
            <i className="fa-solid fa-chevron-right mbn-panah" aria-hidden="true"></i>
          </Link>
        </div>
      </section>
    </>
  );
}
