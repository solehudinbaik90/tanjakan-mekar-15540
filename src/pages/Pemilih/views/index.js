import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Rekapitulasi Calon Pemilih per Wilayah - Desa Tanjakan Mekar",
    "description": "Perkiraan jumlah penduduk yang mempunyai hak pilih per dusun, RW & RT berdasarkan data kependudukan desa.",
    "scripts": [
      "s4cfa55b94d"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "dusun=01": {
    "title": "Rekapitulasi Calon Pemilih per Wilayah - Desa Tanjakan Mekar",
    "description": "Perkiraan jumlah penduduk yang mempunyai hak pilih per dusun, RW & RT berdasarkan data kependudukan desa.",
    "scripts": [
      "s4cfa55b94d"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "dusun=02": {
    "title": "Rekapitulasi Calon Pemilih per Wilayah - Desa Tanjakan Mekar",
    "description": "Perkiraan jumlah penduduk yang mempunyai hak pilih per dusun, RW & RT berdasarkan data kependudukan desa.",
    "scripts": [
      "s4cfa55b94d"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "dusun=1": {
    "title": "Rekapitulasi Calon Pemilih per Wilayah - Desa Tanjakan Mekar",
    "description": "Perkiraan jumlah penduduk yang mempunyai hak pilih per dusun, RW & RT berdasarkan data kependudukan desa.",
    "scripts": [
      "s4cfa55b94d"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "dusun=2": {
    "title": "Rekapitulasi Calon Pemilih per Wilayah - Desa Tanjakan Mekar",
    "description": "Perkiraan jumlah penduduk yang mempunyai hak pilih per dusun, RW & RT berdasarkan data kependudukan desa.",
    "scripts": [
      "s4cfa55b94d"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "dusun=01": lazy(() => import('./Dusun01.jsx')),
  "dusun=02": lazy(() => import('./Dusun02.jsx')),
  "dusun=1": lazy(() => import('./Dusun1.jsx')),
  "dusun=2": lazy(() => import('./Dusun2.jsx')),
};

export default views;
