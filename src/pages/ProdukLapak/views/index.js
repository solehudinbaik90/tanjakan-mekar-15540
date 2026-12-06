import { lazy } from 'react';

export const meta = {
  "kerajinan-tangan": {
    "title": "Kerajinan tangan - BUMDES | Lapak Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Rp 40.000 · Produk Fisik dari BUMDES. Kerajinan tangan",
    "scripts": [
      "s36f6c51bc7"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "rental-mobil-lepas-kunci": {
    "title": "Rental Mobil Lepas Kunci - Usaha Baru | Lapak Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Rp 350.000 · Jasa dari Usaha Baru. Rental Mobil Lepas Kunci per hari harga 350k",
    "scripts": [
      "s943b9f886f"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "sabun-colek": {
    "title": "Sabun Colek - BUMDES | Lapak Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Rp 25.000 · Produk Fisik dari BUMDES. Sabun Colek",
    "scripts": [
      "se7b38e8393"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "sabun-cuci-piring": {
    "title": "Sabun cuci piring - Usaha Baru | Lapak Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Rp 25.000 · Produk Fisik dari Usaha Baru. Sabun cuci piring",
    "scripts": [
      "s53c12be457"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "voceran": {
    "title": "Voceran - ALAN.NET | Lapak Desa Tanjakan Mekar - Desa Tanjakan Mekar",
    "description": "Rp 5.000 · Produk Digital dari ALAN.NET. Jual Voceran",
    "scripts": [
      "s2a0be8cc2c"
    ],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "kerajinan-tangan": lazy(() => import('./KerajinanTangan.jsx')),
  "rental-mobil-lepas-kunci": lazy(() => import('./RentalMobilLepasKunci.jsx')),
  "sabun-colek": lazy(() => import('./SabunColek.jsx')),
  "sabun-cuci-piring": lazy(() => import('./SabunCuciPiring.jsx')),
  "voceran": lazy(() => import('./Voceran.jsx')),
};

export default views;
