import { lazy } from 'react';

export const meta = {
  "aturan-desa": {
    "title": "Aturan Desa - Desa Tanjakan Mekar",
    "description": "Kecamatan Bungku Selatan, Kabupaten Morowali Aturan Desa Panimbawang merupakan pedoman bagi seluruh masyarakat dalam menjalani kehidupan bermasyarakat...",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "kebijakan-privasi": {
    "title": "Kebijakan Privasi - Desa Tanjakan Mekar",
    "description": "Terakhir diperbarui: [Tanggal/Bulan/Tahun] Selamat datang di website resmi Pemerintah Desa [NAMA DESA] yang dapat diakses melalui [ALAMAT WEBSITE].",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  },
  "ketentuan-hukum": {
    "title": "Ketentuan Hukum - Desa Tanjakan Mekar",
    "description": "Website Desa Panimbawang (desapanimbawang.id) Halaman ini berisi ketentuan hukum yang mengatur penggunaan website resmi Desa Panimbawang...",
    "scripts": [],
    "bodyClass": "",
    "htmlAttrs": {}
  }
};

const views = {
  "aturan-desa": lazy(() => import('./AturanDesa.jsx')),
  "kebijakan-privasi": lazy(() => import('./KebijakanPrivasi.jsx')),
  "ketentuan-hukum": lazy(() => import('./KetentuanHukum.jsx')),
};

export default views;
