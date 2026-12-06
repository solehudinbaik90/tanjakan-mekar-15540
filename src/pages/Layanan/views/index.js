import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Layanan & Persyaratan - Desa Tanjakan Mekar",
    "description": "Informasi layanan administrasi dan persuratan Desa Tanjakan Mekar Kec. Rajeg beserta persyaratannya. Ajukan surat secara daring melalui layanan mandiri.",
    "scripts": [
      "se4f30ccbec"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
