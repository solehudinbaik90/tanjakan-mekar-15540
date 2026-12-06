import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Transparansi Pembangunan Desa Pekuncen - Desa Pekuncen",
    "description": "Data dan perkembangan kegiatan pembangunan Desa Pekuncen, Kec. Kroya, Kab. Cilacap: lokasi, anggaran, sumber dana, dan progres pekerjaan.",
    "scripts": [
      "s7a25b57397"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tahun=2026": {
    "title": "Transparansi Pembangunan Desa Pekuncen - Desa Pekuncen",
    "description": "Transparansi Pembangunan Desa Pekuncen - informasi resmi Desa Pekuncen (Kec. Kroya, Kab. Cilacap, Jawa Tengah). Berita, layanan administrasi, transparansi...",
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
