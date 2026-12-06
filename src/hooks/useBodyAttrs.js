import { useLayoutEffect } from 'react';

/** Kelas <body> dan atribut <html> khusus halaman (mis. body.hal-login, html[data-theme]). */
export function useBodyAttrs(bodyClass = '', htmlAttrs = {}) {
  const attrKey = JSON.stringify(htmlAttrs);
  useLayoutEffect(() => {
    const classes = bodyClass.split(/\s+/).filter(Boolean);
    document.body.classList.add(...classes);
    const attrs = JSON.parse(attrKey);
    const prev = {};
    Object.entries(attrs).forEach(([k, v]) => {
      prev[k] = document.documentElement.getAttribute(k);
      document.documentElement.setAttribute(k, v);
    });
    return () => {
      document.body.classList.remove(...classes);
      Object.entries(prev).forEach(([k, v]) => {
        if (v === null) document.documentElement.removeAttribute(k);
        else document.documentElement.setAttribute(k, v);
      });
    };
  }, [bodyClass, attrKey]);
}
