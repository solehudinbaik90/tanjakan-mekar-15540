import { lazy } from 'react';

export const meta = {
  "3inyn3": {
    "title": "kegiatan werga dalam penanggulangan banjir - Desa Tanjakan Mekar",
    "description": "kegiatan werga dalam penanggulangan banjir",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "3inyn5": {
    "title": "Kegiatan bersama warga - Desa Tanjakan Mekar",
    "description": "Kegiatan bersama warga",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "3inyn6": {
    "title": "gageaha - Desa Tanjakan Mekar",
    "description": "gbdsfgh",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "3inyn8": {
    "title": "rrrr - Desa Tanjakan Mekar",
    "description": "rrrr",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "3inyn9": {
    "title": "Desa Tanjakan Mekar",
    "description": "Laporan kegiatan kepala dusun",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "3inyn3": lazy(() => import('./3Inyn3.jsx')),
  "3inyn5": lazy(() => import('./3Inyn5.jsx')),
  "3inyn6": lazy(() => import('./3Inyn6.jsx')),
  "3inyn8": lazy(() => import('./3Inyn8.jsx')),
  "3inyn9": lazy(() => import('./3Inyn9.jsx')),
};

export default views;
