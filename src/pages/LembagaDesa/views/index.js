import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Lembaga Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Daftar lembaga kemasyarakatan DESA beserta struktur organisasi dan laporan kegiatannya.",
    "scripts": [
      "s5f393a2895"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "lembaga=bpd": {
    "title": "Badan Permusyawaratan Desa - Lembaga DESA - Desa Tanjakan Mekar",
    "description": "Profil, struktur organisasi, dan 0 laporan kegiatan Badan Permusyawaratan Desa.",
    "scripts": [
      "s5f393a2895"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "lembaga=bumdes": {
    "title": "Badan Usaha Milik Desa - Lembaga DESA - Desa Tanjakan Mekar",
    "description": "Profil, struktur organisasi, dan 0 laporan kegiatan Badan Usaha Milik Desa.",
    "scripts": [
      "s5f393a2895"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "lembaga=karang-taruna": {
    "title": "KARANG TARUNA - Lembaga DESA - Desa Tanjakan Mekar",
    "description": "Profil, struktur organisasi, dan 0 laporan kegiatan KARANG TARUNA.",
    "scripts": [
      "s5f393a2895"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "lembaga=lpm": {
    "title": "LEMBAGA PEMBERDAYAAN MASYARAKAT - Lembaga DESA - Desa Tanjakan Mekar",
    "description": "Profil, struktur organisasi, dan 0 laporan kegiatan LEMBAGA PEMBERDAYAAN MASYARAKAT.",
    "scripts": [
      "s5f393a2895"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "lembaga=satlinmas": {
    "title": "SATLINMAS - Lembaga DESA - Desa Tanjakan Mekar",
    "description": "Profil, struktur organisasi, dan 0 laporan kegiatan SATLINMAS.",
    "scripts": [
      "s5f393a2895"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "lembaga=tp-pkk": {
    "title": "TIM PENGGERAK PKK - Lembaga DESA - Desa Tanjakan Mekar",
    "description": "Profil, struktur organisasi, dan 3 laporan kegiatan TIM PENGGERAK PKK.",
    "scripts": [
      "s5f393a2895"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "lembaga=bpd": lazy(() => import('./LembagaBpd.jsx')),
  "lembaga=bumdes": lazy(() => import('./LembagaBumdes.jsx')),
  "lembaga=karang-taruna": lazy(() => import('./LembagaKarangTaruna.jsx')),
  "lembaga=lpm": lazy(() => import('./LembagaLpm.jsx')),
  "lembaga=satlinmas": lazy(() => import('./LembagaSatlinmas.jsx')),
  "lembaga=tp-pkk": lazy(() => import('./LembagaTpPkk.jsx')),
};

export default views;
