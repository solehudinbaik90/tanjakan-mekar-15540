import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Data Statistik Sensus Penduduk",
    "description": "Transparansi data hasil sensus kesejahteraan, demografi, dan kepemilikan aset penduduk. Diperbarui secara berkala.",
    "scripts": [
      "s926484f735"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
