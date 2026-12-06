import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Rekam Kehadiran Perangkat Desa - Desa Pekuncen",
    "description": "Transparansi kehadiran perangkat desa pekuncen di kantor desa, berdasarkan data presensi harian.",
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
