import { useEffect } from 'react';

/**
 * Menu desktop dijaga tetap satu baris: bila nama desa/menu terlalu panjang untuk lebar layar, tampilan dirapatkan
 * bertahap (nav-rapat-1..3) sampai semuanya muat dalam satu baris.
 */
export function useNavFit(navRef, deps = []) {
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    const ul = nav.querySelector('.navbar-nav');
    const cont = nav.querySelector('.container');
    if (!ul || !cont) return undefined;

    const meluap = () => {
      const it = ul.querySelectorAll(':scope > .nav-item');
      if (!it.length) return false;
      const atas = it[0].offsetTop;
      for (let i = 1; i < it.length; i++) if (Math.abs(it[i].offsetTop - atas) > 4) return true;
      for (let j = 0; j < it.length; j++) if (it[j].offsetHeight > 48) return true;
      return cont.scrollWidth > cont.clientWidth + 1;
    };
    const atur = () => {
      nav.classList.remove('nav-rapat-1', 'nav-rapat-2', 'nav-rapat-3');
      if (window.innerWidth < 992) return;
      for (let t = 1; t <= 3 && meluap(); t++) nav.classList.add(`nav-rapat-${t}`);
    };
    let tunda;
    const onResize = () => {
      clearTimeout(tunda);
      tunda = setTimeout(atur, 120);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('load', atur);
    document.fonts?.ready?.then(atur);
    atur();
    return () => {
      clearTimeout(tunda);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', atur);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
