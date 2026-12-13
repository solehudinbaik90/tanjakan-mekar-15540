import { useEffect, useRef, useState } from 'react';
import { useLiveClock } from '@/hooks';
import { useTheme } from '@/context';

export default function Topbar() {
  const { tanggal, jam } = useLiveClock();
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const btn = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="top-bar">
      <div className="container d-flex justify-content-center justify-content-md-end align-items-center gap-2">
        <div id="liveDateTime">
          <i className="fa-regular fa-calendar-days me-1 text-primary" style={{ opacity: 0.8 }}></i> {tanggal}{' '}
          <span className="mx-2" style={{ color: '#cbd5e1' }}>|</span>{' '}
          <i className="fa-regular fa-clock me-1 text-primary" style={{ opacity: 0.8 }}></i>{' '}
          <span className="text-dark">{jam} WIB</span>
        </div>
        <div className="tw-wrap" id="twWrap" ref={wrap}>
          <button type="button" className="tw-btn" id="twBtn" ref={btn} aria-haspopup="true" aria-expanded={open} aria-controls="twPanel" title="Pilih warna tema" onClick={(e) => { e.stopPropagation(); setOpen((v) => !v); }}>
            <span className="tw-swatch" aria-hidden="true"></span>
            <span className="tw-btn-t">Tema</span>
            <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
          </button>
          <div className="tw-panel" id="twPanel" role="dialog" aria-label="Pilih warna tema" hidden={!open}>
            <div className="tw-panel-h"><b><i className="fa-solid fa-palette"></i> Warna Tema</b><small>Tersimpan di perangkat ini</small></div>
            <div className="tw-grid">
              {themes.map((t) => (
                <button key={t.id} type="button" className={`tw-opsi${theme === t.id ? ' on' : ''}`} data-tema={t.id} title={t.nama} aria-label={`Tema ${t.nama}`} aria-pressed={theme === t.id} onClick={() => setTheme(t.id)}>
                  <span className="tw-dot" style={{ background: `linear-gradient(135deg,${t.a} 0 50%,${t.b} 50% 100%)` }}><i className="fa-solid fa-check"></i></span>
                  <span className="tw-nm">{t.nama}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
