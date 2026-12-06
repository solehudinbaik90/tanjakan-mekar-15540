import { lazy } from 'react';

export const meta = {
  "": {
    "title": "Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Belanja produk dan jasa UMKM DESA PEKUNCEN: makanan, minuman, jasa, produk fisik, dan produk digital. Hubungi penjual langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "jenis=online": {
    "title": "Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Belanja produk dan jasa UMKM DESA PEKUNCEN: makanan, minuman, jasa, produk fisik, dan produk digital. Hubungi penjual langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=jasa": {
    "title": "Jasa - Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Belanja produk dan jasa UMKM DESA PEKUNCEN: makanan, minuman, jasa, produk fisik, dan produk digital. Hubungi penjual langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=makanan": {
    "title": "Makanan - Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Belanja produk dan jasa UMKM DESA PEKUNCEN: makanan, minuman, jasa, produk fisik, dan produk digital. Hubungi penjual langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=minuman": {
    "title": "Minuman - Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Belanja produk dan jasa UMKM DESA PEKUNCEN: makanan, minuman, jasa, produk fisik, dan produk digital. Hubungi penjual langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=produk-digital": {
    "title": "Produk Digital - Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Belanja produk dan jasa UMKM DESA PEKUNCEN: makanan, minuman, jasa, produk fisik, dan produk digital. Hubungi penjual langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kategori=produk-fisik": {
    "title": "Produk Fisik - Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Belanja produk dan jasa UMKM DESA PEKUNCEN: makanan, minuman, jasa, produk fisik, dan produk digital. Hubungi penjual langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "pelapak=alan-net": {
    "title": "ALAN.NET - Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Produk dari ALAN.NET di Lapak DESA PEKUNCEN. Tanya dan pesan langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "pelapak=bumdes": {
    "title": "BUMDES - Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Produk dari BUMDES di Lapak DESA PEKUNCEN. Tanya dan pesan langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "pelapak=usaha-baru": {
    "title": "Usaha Baru - Lapak UMKM DESA PEKUNCEN - Desa Pekuncen",
    "description": "Produk dari Usaha Baru di Lapak DESA PEKUNCEN. Tanya dan pesan langsung lewat WhatsApp.",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "": lazy(() => import('./Base.jsx')),
  "jenis=online": lazy(() => import('./JenisOnline.jsx')),
  "kategori=jasa": lazy(() => import('./KategoriJasa.jsx')),
  "kategori=makanan": lazy(() => import('./KategoriMakanan.jsx')),
  "kategori=minuman": lazy(() => import('./KategoriMinuman.jsx')),
  "kategori=produk-digital": lazy(() => import('./KategoriProdukDigital.jsx')),
  "kategori=produk-fisik": lazy(() => import('./KategoriProdukFisik.jsx')),
  "pelapak=alan-net": lazy(() => import('./PelapakAlanNet.jsx')),
  "pelapak=bumdes": lazy(() => import('./PelapakBumdes.jsx')),
  "pelapak=usaha-baru": lazy(() => import('./PelapakUsahaBaru.jsx')),
};

export default views;
