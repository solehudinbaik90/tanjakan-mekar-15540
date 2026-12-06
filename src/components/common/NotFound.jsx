import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="container text-center py-5" style={{ minHeight: '55vh' }}>
      <div className="display-1 fw-bold text-primary">404</div>
      <h1 className="h4 mb-2">Halaman tidak ditemukan</h1>
      <p className="text-muted">Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.</p>
      <Link to="/" className="btn btn-primary rounded-pill px-4">
        <i className="fa-solid fa-house me-2"></i>Kembali ke Beranda
      </Link>
    </main>
  );
}
