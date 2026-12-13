export default function Spinner({ label = 'Memuat…', className = '' }) {
  return (
    <div className={`d-flex align-items-center justify-content-center gap-2 py-5 text-muted ${className}`} role="status">
      <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
      <span>{label}</span>
    </div>
  );
}
