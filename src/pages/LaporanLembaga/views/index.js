import { lazy } from 'react';

export const meta = {
  "1068gkb": {
    "title": "koordinasi pengurus - TP-PKK - Desa Tanjakan Mekar",
    "description": "Selasa, 17 November 2026 - koordinasi pengurus",
    "scripts": [
      "s443777d33e"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "3jfl5b": {
    "title": "Rapat koordinasi - TP-PKK - Desa Tanjakan Mekar",
    "description": "Sabtu, 10 Oktober 2026 - balai desa tes kegiatan pkk desa,maju bersama membangun desa",
    "scripts": [
      "sa429429468"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "9pdh9p": {
    "title": "koordinasi pengurus - TP-PKK - Desa Tanjakan Mekar",
    "description": "Senin, 16 November 2026 - koorinasi pengurus PKK desa",
    "scripts": [
      "s9ccab17292"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "1068gkb": lazy(() => import('./1068Gkb.jsx')),
  "3jfl5b": lazy(() => import('./3Jfl5B.jsx')),
  "9pdh9p": lazy(() => import('./9Pdh9P.jsx')),
};

export default views;
