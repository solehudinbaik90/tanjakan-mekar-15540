import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Layanan & Persyaratan - Desa Pekuncen",
    "description": "Informasi layanan administrasi dan persuratan Desa Pekuncen Kec. Kroya beserta persyaratannya. Ajukan surat secara daring melalui layanan mandiri.",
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
