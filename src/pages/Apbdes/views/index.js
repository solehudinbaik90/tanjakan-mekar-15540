import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Transparansi APBDes - Desa Pekuncen",
    "description": "Transparansi APBDes Desa Pekuncen, Kec. Kroya, Kab. Cilacap: rincian pendapatan, belanja, dan pembiayaan desa yang dapat dipantau masyarakat.",
    "scripts": [
      "s7940553fa7"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
