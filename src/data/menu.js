// Menu utama (navbar desktop & lembar menu mobile).
export const mainMenu = [
  { label: 'Beranda', to: '/', icon: 'fa-house', end: true },
  {
    label: 'Profil Desa',
    to: '/sejarah-desa',
    children: [
      { label: 'Sejarah Desa', to: '/sejarah-desa', icon: 'fa-scroll' },
      { label: 'Visi & Misi', to: '/visi-misi', icon: 'fa-bullseye' },
      { label: 'Struktur Desa', to: '/struktur-desa', icon: 'fa-sitemap' },
      { label: 'Status Desa', to: '/status-desa', icon: 'fa-ranking-star' },
    ],
  },
  { label: 'Lembaga Desa', to: '/lembaga-desa', icon: 'fa-people-group' },
  { label: 'Berita', to: '/berita', icon: 'fa-newspaper' },
  { label: 'Lapak', to: '/lapak', icon: 'fa-store' },
  { label: 'Pustaka', to: '/pustaka', icon: 'fa-book-open' },
  { label: 'Sensus', to: '/sensus', icon: 'fa-clipboard-list' },
  { label: 'Religius', to: '/religius', icon: 'fa-hands-praying' },
];

// Navigasi bawah (smartphone): tombol "Menu" membuka lembar semua menu.
export const bottomNav = [
  { label: 'Beranda', to: '/', icon: 'fa-house', end: true },
  { label: 'Lapor', to: '/pengaduan', icon: 'fa-bullhorn' },
  { label: 'Login Mandiri', to: '/login', icon: 'fa-user-check', center: true, title: 'Login Layanan Mandiri' },
  { label: 'Lapak', to: '/lapak', icon: 'fa-store' },
];
