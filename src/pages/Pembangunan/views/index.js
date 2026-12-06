import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Transparansi Pembangunan Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Data dan perkembangan kegiatan pembangunan Desa Tanjakan Mekar, Kec. Rajeg, Kab. Tangerang: lokasi, anggaran, sumber dana, dan progres pekerjaan.",
    "scripts": [
      "s7a25b57397"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tahun=2026": {
    "title": "Transparansi Pembangunan Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Transparansi Pembangunan Desa Tanjakan Mekar - informasi resmi Desa Tanjakan Mekar (Kec. Rajeg, Kab. Tangerang, Banten). Berita, layanan administrasi, transparansi...",
    "scripts": [
      "s7a25b57397"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "tahun=2026": lazy(() => import('./Tahun2026.jsx')),
};

export default views;
