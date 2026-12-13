import { useEffect, useState } from 'react';
import { site } from '@/data/site';

/** Layar muat awal: hilang setelah halaman selesai dimuat (maks. 7 detik). */
export default function Preloader() {
  const [state, setState] = useState('show'); // show -> fade -> gone

  useEffect(() => {
    let t1; let t2;
    const hide = () => {
      setState('fade');
      t1 = setTimeout(() => setState('gone'), 600);
    };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
    t2 = setTimeout(hide, 7000);
    return () => {
      window.removeEventListener('load', hide);
      clearTimeout(t1); clearTimeout(t2);
    };
  }, []);

  if (state === 'gone') return null;
  return (
    <div id="village-preloader" className={state === 'fade' ? 'fade-out' : ''} role="status" aria-live="polite" aria-label="Memuat halaman">
      <div className="vp-stage" aria-hidden="true">
        <div className="vp-lentera"></div>
        <div className="vp-glow"></div>
        <div className="vp-track"></div>
        <div className="vp-spinner"></div>
        <div className="vp-dots">
          {Array.from({ length: 12 }, (_, n) => <i key={n} style={{ '--n': n }}></i>)}
        </div>
        <div className="vp-logo">
          <img src={site.logo} alt="" decoding="async" onError={(e) => { e.currentTarget.src = site.logoFallback; }} />
        </div>
      </div>
      <div className="loading-text">Memuat<span>.</span><span>.</span><span>.</span></div>
    </div>
  );
}
