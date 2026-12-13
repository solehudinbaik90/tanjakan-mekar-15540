import { useId } from 'react';

export default function Textarea({ label, error, hint, required, rows = 4, className = '', id, ...rest }) {
  const auto = useId();
  const areaId = id || auto;
  return (
    <div className={`mb-3 ${className}`}>
      {label && <label htmlFor={areaId} className="form-label fw-semibold">{label}{required && <span className="text-danger"> *</span>}</label>}
      <textarea id={areaId} rows={rows} className={`form-control${error ? ' is-invalid' : ''}`} required={required} {...rest} />
      {error && <div className="invalid-feedback">{error}</div>}
      {hint && !error && <div className="form-text">{hint}</div>}
    </div>
  );
}
