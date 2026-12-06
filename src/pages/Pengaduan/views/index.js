import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Layanan Pengaduan Masyarakat - Desa Tanjakan Mekar",
    "description": "Sampaikan pengaduan, aspirasi, dan saran kepada Pemerintah Desa Tanjakan Mekar, Kec. Rajeg, Kab. Tangerang secara daring dan pantau tindak lanjutnya.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
