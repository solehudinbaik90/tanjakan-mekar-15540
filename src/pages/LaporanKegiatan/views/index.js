import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Laporan Kegiatan - Desa Tanjakan Mekar",
    "description": "Laporan kegiatan warga, pemerintahan, dan lembaga Desa Tanjakan Mekar yang diunggah oleh pemerintah desa dan kepala dusun, pengurus RW, dan RT, serta lembaga desa.",
    "scripts": [
      "s97e4c7199c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "lembaga=tp-pkk": {
    "title": "Laporan Kegiatan - Desa Tanjakan Mekar",
    "description": "Laporan kegiatan warga, pemerintahan, dan lembaga Desa Tanjakan Mekar yang diunggah oleh pemerintah desa dan kepala dusun, pengurus RW, dan RT, serta lembaga desa.",
    "scripts": [
      "s97e4c7199c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tab=lembaga": {
    "title": "Laporan Kegiatan - Desa Tanjakan Mekar",
    "description": "Laporan kegiatan warga, pemerintahan, dan lembaga Desa Tanjakan Mekar yang diunggah oleh pemerintah desa dan kepala dusun, pengurus RW, dan RT, serta lembaga desa.",
    "scripts": [
      "s97e4c7199c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "wilayah=dusun-1": {
    "title": "Laporan Kegiatan - Desa Tanjakan Mekar",
    "description": "Laporan kegiatan warga, pemerintahan, dan lembaga Desa Tanjakan Mekar yang diunggah oleh pemerintah desa dan kepala dusun, pengurus RW, dan RT, serta lembaga desa.",
    "scripts": [
      "s97e4c7199c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "wilayah=dusun-3": {
    "title": "Laporan Kegiatan - Desa Tanjakan Mekar",
    "description": "Laporan kegiatan warga, pemerintahan, dan lembaga Desa Tanjakan Mekar yang diunggah oleh pemerintah desa dan kepala dusun, pengurus RW, dan RT, serta lembaga desa.",
    "scripts": [
      "s97e4c7199c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "wilayah=rt-001-rw-014": {
    "title": "Laporan Kegiatan - Desa Tanjakan Mekar",
    "description": "Laporan kegiatan warga, pemerintahan, dan lembaga Desa Tanjakan Mekar yang diunggah oleh pemerintah desa dan kepala dusun, pengurus RW, dan RT, serta lembaga desa.",
    "scripts": [
      "s97e4c7199c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "wilayah=rw-014": {
    "title": "Laporan Kegiatan - Desa Tanjakan Mekar",
    "description": "Laporan kegiatan warga, pemerintahan, dan lembaga Desa Tanjakan Mekar yang diunggah oleh pemerintah desa dan kepala dusun, pengurus RW, dan RT, serta lembaga desa.",
    "scripts": [
      "s97e4c7199c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "lembaga=tp-pkk": lazy(() => import('./LembagaTpPkk.jsx')),
  "tab=lembaga": lazy(() => import('./TabLembaga.jsx')),
  "wilayah=dusun-1": lazy(() => import('./WilayahDusun1.jsx')),
  "wilayah=dusun-3": lazy(() => import('./WilayahDusun3.jsx')),
  "wilayah=rt-001-rw-014": lazy(() => import('./WilayahRt001Rw014.jsx')),
  "wilayah=rw-014": lazy(() => import('./WilayahRw014.jsx')),
};

export default views;
