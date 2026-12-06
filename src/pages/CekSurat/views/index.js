import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Cek Keaslian Surat — Pemerintah Desa Pekuncen",
    "description": "",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
