// Opsi formulir bersama (frontend) — nilainya harus sama dengan check constraint di supabase/migrations/0001_schema.sql.
export const kategoriAduan = [
  { value: 'infrastruktur', label: 'Infrastruktur (jalan, jembatan, saluran)' },
  { value: 'kebersihan', label: 'Kebersihan & lingkungan' },
  { value: 'keamanan', label: 'Keamanan & ketertiban' },
  { value: 'pelayanan', label: 'Pelayanan publik' },
  { value: 'sosial', label: 'Sosial & bantuan' },
  { value: 'lainnya', label: 'Lainnya' },
];
export const kategoriLapak = [
  { value: 'makanan', label: 'Makanan' },
  { value: 'minuman', label: 'Minuman' },
  { value: 'produk-fisik', label: 'Produk Fisik' },
  { value: 'produk-digital', label: 'Produk Digital' },
  { value: 'jasa', label: 'Jasa' },
];
export const layananSkm = [
  'Pelayanan Surat & Administrasi', 'Pelayanan Kependudukan', 'Pelayanan Perizinan & Rekomendasi',
  'Pelayanan Sosial & Bantuan', 'Pelayanan Lainnya',
];
export const jenisKelamin = ['Laki-laki', 'Perempuan'];
export const usiaSkm = ['< 20 tahun', '20 - 29 tahun', '30 - 39 tahun', '40 - 49 tahun', '50 - 59 tahun', '60 tahun ke atas'];
export const pendidikanSkm = ['Tidak Sekolah', 'SD / Sederajat', 'SMP / Sederajat', 'SMA / SMK', 'Diploma (D1-D3)', 'Sarjana (S1/D4)', 'Pascasarjana (S2/S3)'];
export const pekerjaanSkm = ['PNS / TNI / Polri', 'Pegawai Swasta', 'Wiraswasta / Pedagang', 'Petani / Nelayan', 'Buruh / Pekerja Harian', 'Pelajar / Mahasiswa', 'Ibu Rumah Tangga', 'Lainnya'];
export const unsurSkm = [
  { kode: 'U1', judul: 'Kesesuaian Persyaratan Pelayanan', tanya: 'Bagaimana pendapat Anda tentang kesesuaian persyaratan pelayanan dengan jenis pelayanannya?' },
  { kode: 'U2', judul: 'Kemudahan Prosedur Pelayanan', tanya: 'Bagaimana pendapat Anda tentang kemudahan prosedur pelayanan di desa ini?' },
  { kode: 'U3', judul: 'Kecepatan Waktu Pelayanan', tanya: 'Bagaimana pendapat Anda tentang kecepatan waktu dalam memberikan pelayanan?' },
  { kode: 'U4', judul: 'Kewajaran Biaya/Tarif', tanya: 'Bagaimana pendapat Anda tentang kewajaran biaya/tarif dalam pelayanan?' },
  { kode: 'U5', judul: 'Kesesuaian Hasil Pelayanan', tanya: 'Bagaimana pendapat Anda tentang kesesuaian hasil pelayanan yang diberikan dengan yang dijanjikan/ditetapkan?' },
  { kode: 'U6', judul: 'Kompetensi Petugas', tanya: 'Bagaimana pendapat Anda tentang kompetensi/kemampuan petugas dalam memberikan pelayanan?' },
  { kode: 'U7', judul: 'Perilaku Petugas', tanya: 'Bagaimana pendapat Anda tentang perilaku petugas dalam pelayanan (kesopanan dan keramahan)?' },
  { kode: 'U8', judul: 'Penanganan Pengaduan, Saran & Masukan', tanya: 'Bagaimana pendapat Anda tentang penanganan pengaduan, saran, dan masukan?' },
  { kode: 'U9', judul: 'Kualitas Sarana & Prasarana', tanya: 'Bagaimana pendapat Anda tentang kualitas sarana dan prasarana pelayanan?' },
];
export const skalaSkm = [
  { nilai: 1, label: 'Tidak Baik' },
  { nilai: 2, label: 'Kurang Baik' },
  { nilai: 3, label: 'Baik' },
  { nilai: 4, label: 'Sangat Baik' },
];
/** Mutu pelayanan berdasar IKM (skala 25-100, Permenpan RB 14/2017). */
export const mutuIkm = (ikm) => (ikm == null ? '—' : ikm >= 88.31 ? 'A (Sangat Baik)' : ikm >= 76.61 ? 'B (Baik)' : ikm >= 65 ? 'C (Kurang Baik)' : 'D (Tidak Baik)');
