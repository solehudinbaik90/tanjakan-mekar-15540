import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Masuk - Desa Tanjakan Mekar",
    "description": "",
    "scripts": [
      "sd2328150d0"
    ],
    "bodyClass": "hal-login",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
