import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Pustaka Desa - Desa Tanjakan Mekar",
    "description": "Perpustakaan digital desa: baca buku, panduan, dan dokumen desa secara gratis langsung dari HP atau komputer.",
    "scripts": [
      "s010e6fe085"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=pertanian": {
    "title": "Pustaka Desa - Desa Tanjakan Mekar",
    "description": "Perpustakaan digital desa: baca buku, panduan, dan dokumen desa secara gratis langsung dari HP atau komputer.",
    "scripts": [
      "s010e6fe085"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "kategori=pertanian": lazy(() => import('./KategoriPertanian.jsx')),
};

export default views;
