import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Layanan Pengaduan Masyarakat - Desa Pekuncen",
    "description": "Sampaikan pengaduan, aspirasi, dan saran kepada Pemerintah Desa Pekuncen, Kec. Kroya, Kab. Cilacap secara daring dan pantau tindak lanjutnya.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
