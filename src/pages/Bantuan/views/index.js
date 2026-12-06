import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Transparansi Bantuan Sosial - Desa Pekuncen",
    "description": "Program bantuan sosial aktif dan jumlah penerima manfaat yang ditetapkan di Desa Pekuncen.",
    "scripts": [
      "sefb36f742c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "program=blt-dana-desa": {
    "title": "Penerima BLT Dana Desa TA.2026 - Desa Pekuncen",
    "description": "Daftar penerima BLT Dana Desa TA.2026 yang ditetapkan di Desa Pekuncen.",
    "scripts": [
      "sefb36f742c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "program=bpnt": {
    "title": "Penerima BPNT - Desa Pekuncen",
    "description": "Daftar penerima BPNT yang ditetapkan di Desa Pekuncen.",
    "scripts": [
      "sefb36f742c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "program=pkh": {
    "title": "Penerima PKH - Desa Pekuncen",
    "description": "Daftar penerima PKH yang ditetapkan di Desa Pekuncen.",
    "scripts": [
      "sefb36f742c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "program=blt-dana-desa": lazy(() => import('./ProgramBltDanaDesa.jsx')),
  "program=bpnt": lazy(() => import('./ProgramBpnt.jsx')),
  "program=pkh": lazy(() => import('./ProgramPkh.jsx')),
};

export default views;
