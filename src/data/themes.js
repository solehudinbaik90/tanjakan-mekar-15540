// Pilihan warna tema. Variabel CSS-nya didefinisikan di styles/global.css lewat atribut html[data-tema].
export const themes = [
  { id: 'biru', nama: 'Biru Samudra', a: '#2563eb', b: '#f59e0b' },
  { id: 'hijau', nama: 'Hijau Desa', a: '#15803d', b: '#eab308' },
  { id: 'toska', nama: 'Toska Tropis', a: '#0f766e', b: '#f97316' },
  { id: 'navy', nama: 'Navy Emas', a: '#1e3a8a', b: '#ca8a04' },
  { id: 'marun', nama: 'Marun Elegan', a: '#9f1239', b: '#d97706' },
  { id: 'nila', nama: 'Nila Elegan', a: '#4338ca', b: '#f59e0b' },
  { id: 'jingga', nama: 'Jingga Senja', a: '#c2410c', b: '#0ea5e9' },
  { id: 'grafit', nama: 'Grafit Modern', a: '#334155', b: '#f59e0b' },
];
export const defaultTheme = 'biru';
export const THEME_STORAGE_KEY = 'bp_tema';
