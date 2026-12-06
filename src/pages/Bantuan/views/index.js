import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Transparansi Bantuan Sosial - Desa Tanjakan Mekar",
    "description": "Program bantuan sosial aktif dan jumlah penerima manfaat yang ditetapkan di Desa Tanjakan Mekar.",
    "scripts": [
      "sefb36f742c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "program=blt-dana-desa": {
    "title": "Penerima BLT Dana Desa TA.2026 - Desa Tanjakan Mekar",
    "description": "Daftar penerima BLT Dana Desa TA.2026 yang ditetapkan di Desa Tanjakan Mekar.",
    "scripts": [
      "sefb36f742c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "program=bpnt": {
    "title": "Penerima BPNT - Desa Tanjakan Mekar",
    "description": "Daftar penerima BPNT yang ditetapkan di Desa Tanjakan Mekar.",
    "scripts": [
      "sefb36f742c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "program=pkh": {
    "title": "Penerima PKH - Desa Tanjakan Mekar",
    "description": "Daftar penerima PKH yang ditetapkan di Desa Tanjakan Mekar.",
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
