export default function Alert({ type = 'info', children, onClose, className = '' }) {
  return (
    <div className={`alert alert-${type} d-flex align-items-start gap-2 ${className}`} role={type === 'danger' ? 'alert' : 'status'}>
      <div className="flex-grow-1">{children}</div>
      {onClose && <button type="button" className="btn-close" aria-label="Tutup" onClick={onClose}></button>}
    </div>
  );
}
