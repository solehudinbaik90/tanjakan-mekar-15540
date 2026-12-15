import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Berita Desa - Desa Tanjakan Mekar",
    "description": "Informasi dan berita terbaru seputar kegiatan, pembangunan, dan layanan pemerintah desa.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "arsip=2026-04": {
    "title": "Arsip Berita April 2026 - Desa Tanjakan Mekar",
    "description": "Kumpulan berita desa yang terbit pada April 2026. Ditemukan 1 artikel.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "arsip=2026-05": {
    "title": "Arsip Berita Mei 2026 - Desa Tanjakan Mekar",
    "description": "Kumpulan berita desa yang terbit pada Mei 2026. Ditemukan 6 artikel.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=berita-desa": {
    "title": "Berita Berita Desa - Desa Tanjakan Mekar",
    "description": "Kumpulan berita dan informasi terbaru seputar Berita Desa dari pemerintah desa.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=pengumuman": {
    "title": "Berita Pengumuman - Desa Tanjakan Mekar",
    "description": "Kumpulan berita dan informasi terbaru seputar Pengumuman dari pemerintah desa.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=teknologi": {
    "title": "Berita Teknologi - Desa Tanjakan Mekar",
    "description": "Kumpulan berita dan informasi terbaru seputar Teknologi dari pemerintah desa.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "urut=terpopuler": {
    "title": "Berita Desa - Desa Tanjakan Mekar",
    "description": "Informasi dan berita terbaru seputar kegiatan, pembangunan, dan layanan pemerintah desa.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "arsip=2026-04": lazy(() => import('./Arsip202604.jsx')),
  "arsip=2026-05": lazy(() => import('./Arsip202605.jsx')),
  "kategori=berita-desa": lazy(() => import('./KategoriBeritaDesa.jsx')),
  "kategori=pengumuman": lazy(() => import('./KategoriPengumuman.jsx')),
  "kategori=teknologi": lazy(() => import('./KategoriTeknologi.jsx')),
  "urut=terpopuler": lazy(() => import('./UrutTerpopuler.jsx')),
};

export default views;
