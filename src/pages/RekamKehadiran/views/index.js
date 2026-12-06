import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Rekam Kehadiran Perangkat Desa - Desa Tanjakan Mekar",
    "description": "Transparansi kehadiran perangkat Desa Tanjakan Mekar di kantor desa, berdasarkan data presensi harian.",
    "scripts": [
      "s42189b750a"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
