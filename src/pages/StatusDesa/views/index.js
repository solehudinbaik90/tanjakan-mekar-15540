import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Status Desa 2025 - Desa Pekuncen",
    "description": "Status Desa Pekuncen tahun 2025: Maju (Indeks Desa 74,33). Lihat perkembangan IDM, Indeks Desa, dan capaian SDGs Desa.",
    "scripts": [
      "sb7e6018c92"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tahun=2021": {
    "title": "Status Desa 2021 - Desa Pekuncen",
    "description": "Status Desa Pekuncen tahun 2021: Berkembang (IDM 0,6735). Lihat perkembangan IDM, Indeks Desa, dan capaian SDGs Desa.",
    "scripts": [
      "sb7e6018c92"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tahun=2022": {
    "title": "Status Desa 2022 - Desa Pekuncen",
    "description": "Status Desa Pekuncen tahun 2022: Berkembang (IDM 0,6735). Lihat perkembangan IDM, Indeks Desa, dan capaian SDGs Desa.",
    "scripts": [
      "sb7e6018c92"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tahun=2023": {
    "title": "Status Desa 2023 - Desa Pekuncen",
    "description": "Status Desa Pekuncen tahun 2023: Berkembang (IDM 0,6792). Lihat perkembangan IDM, Indeks Desa, dan capaian SDGs Desa.",
    "scripts": [
      "sb7e6018c92"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tahun=2024": {
    "title": "Status Desa 2024 - Desa Pekuncen",
    "description": "Status Desa Pekuncen tahun 2024: Maju (IDM 0,7165). Lihat perkembangan IDM, Indeks Desa, dan capaian SDGs Desa.",
    "scripts": [
      "sb7e6018c92"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tahun=2025": {
    "title": "Status Desa 2025 - Desa Pekuncen",
    "description": "Status Desa Pekuncen tahun 2025: Maju (Indeks Desa 74,33). Lihat perkembangan IDM, Indeks Desa, dan capaian SDGs Desa.",
    "scripts": [
      "sb7e6018c92"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "tahun=2026": {
    "title": "Status Desa 2026 - Desa Pekuncen",
    "description": "Status pembangunan Desa Pekuncen: Indeks Desa Membangun dan capaian SDGs Desa.",
    "scripts": [
      "sb7e6018c92"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "tahun=2021": lazy(() => import('./Tahun2021.jsx')),
  "tahun=2022": lazy(() => import('./Tahun2022.jsx')),
  "tahun=2023": lazy(() => import('./Tahun2023.jsx')),
  "tahun=2024": lazy(() => import('./Tahun2024.jsx')),
  "tahun=2025": lazy(() => import('./Tahun2025.jsx')),
  "tahun=2026": lazy(() => import('./Tahun2026.jsx')),
};

export default views;
