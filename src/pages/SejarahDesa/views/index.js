import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Sejarah Desa Desa Pekuncen - Desa Pekuncen",
    "description": "Sejarah dan asal-usul Desa Pekuncen, Kec. Kroya, Kab. Cilacap, perjalanan pemerintahan, serta tokoh-tokoh yang membangun desa.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
};

export default views;
