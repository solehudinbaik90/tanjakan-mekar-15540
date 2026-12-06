import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error('[ErrorBoundary]', error, info); }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="container py-5 text-center">
        <h1 className="h4">Terjadi kesalahan saat menampilkan halaman</h1>
        <p className="text-muted">Silakan muat ulang halaman.</p>
        <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Muat ulang</button>
      </div>
    );
  }
}
