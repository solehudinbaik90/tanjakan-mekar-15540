import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Statistik Penduduk - Desa Pekuncen",
    "description": "Statistik penduduk Desa Pekuncen, Kec. Kroya, Kab. Cilacap berdasarkan umur, jenis kelamin, pendidikan, pekerjaan, agama, dan wilayah.",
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
