import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Layanan Keagamaan Digital - Desa Tanjakan Mekar",
    "description": "Layanan Keagamaan Digital Desa Tanjakan Mekar: baca kitab suci 6 agama (Al-Qur'an, Alkitab, Bhagavad Gita, Dhammapada, Lun Yu) dengan suara pembaca dan tilawah...",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
