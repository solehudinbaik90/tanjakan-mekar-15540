import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Agenda DESA PEKUNCEN - Desa Pekuncen",
    "description": "Menyambut tahun baru 2027 Kantor Desa. Rapat koordinasi Kantor Desa. Kunjungan Bapak Bupati Kantor Desa. Laporan keuangan bumdes Balai desa. Musyawarah...",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tab=lewat": {
    "title": "Agenda DESA PEKUNCEN - Desa Pekuncen",
    "description": "Agenda DESA PEKUNCEN - informasi resmi Desa Pekuncen (Kec. Kroya, Kab. Cilacap, Jawa Tengah). Berita, layanan administrasi, transparansi anggaran, dan...",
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
