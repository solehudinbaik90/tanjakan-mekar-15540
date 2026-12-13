import { useId } from 'react';

/** Input berlabel dengan pesan galat/petunjuk. */
export default function Input({ label, error, hint, required, className = '', id, ...rest }) {
  const auto = useId();
  const inputId = id || auto;
  return (
    <div className={`mb-3 ${className}`}>
      {label && <label htmlFor={inputId} className="form-label fw-semibold">{label}{required && <span className="text-danger"> *</span>}</label>}
      <input id={inputId} className={`form-control${error ? ' is-invalid' : ''}`} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${inputId}-err` : undefined} {...rest} />
      {error && <div id={`${inputId}-err`} className="invalid-feedback">{error}</div>}
      {hint && !error && <div className="form-text">{hint}</div>}
    </div>
  );
}
