import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Agenda Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Menyambut tahun baru 2027 Kantor Desa. Rapat koordinasi Kantor Desa. Kunjungan Bapak Bupati Kantor Desa. Laporan keuangan bumdes Balai desa. Musyawarah...",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tab=lewat": {
    "title": "Agenda Desa Tanjakan Mekar - Desa Pekuncen",
    "description": "Agenda Desa Tanjakan Mekar - informasi resmi Desa Tanjakan Mekar (Kec. Rajeg, Kab. Tangerang, Banten). Berita, layanan administrasi, transparansi anggaran, dan...",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "tab=lewat": lazy(() => import('./TabLewat.jsx')),
};

export default views;
