import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Gulir ke atas saat pindah halaman; bila ada #hash, gulir ke elemen tersebut. */
export function useScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}
