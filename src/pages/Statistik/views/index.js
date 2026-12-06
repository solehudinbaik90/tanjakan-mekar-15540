import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Statistik Penduduk - Desa Tanjakan Mekar",
    "description": "Statistik penduduk Desa Tanjakan Mekar, Kec. Rajeg, Kab. Tangerang, berdasarkan umur, jenis kelamin, pendidikan, pekerjaan, agama, dan wilayah.",
    "scripts": [
      "s02241adbf8"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
