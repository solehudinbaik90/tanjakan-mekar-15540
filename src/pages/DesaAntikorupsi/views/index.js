import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Desa Antikorupsi | Desa Tanjakan Mekar - Portal Desa Antikorupsi",
    "description": "Portal Desa Antikorupsi Desa Tanjakan Mekar - pemerintahan desa yang bersih, transparan, akuntabel, dan partisipatif.",
    "scripts": [
      "sc5db83e562",
      "s63ef5a255e"
    ],
    "bodyClass": "",
    "htmlAttrs": {
      "data-theme": "light"
    }
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
