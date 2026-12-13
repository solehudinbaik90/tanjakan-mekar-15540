/** Tombol Bootstrap dengan status loading. */
export default function Button({ variant = 'primary', size, loading = false, icon, children, className = '', disabled, type = 'button', ...rest }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}${size ? ` btn-${size}` : ''} ${className}`.trim()}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> : icon && <i className={`fa-solid ${icon} me-2`} aria-hidden="true"></i>}
      {children}
    </button>
  );
}
