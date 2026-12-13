import { useId } from 'react';

/** options: array string atau {value,label}. */
export default function Select({ label, options = [], placeholder = '-- Pilih --', error, required, className = '', id, ...rest }) {
  const auto = useId();
  const selectId = id || auto;
  return (
    <div className={`mb-3 ${className}`}>
      {label && <label htmlFor={selectId} className="form-label fw-semibold">{label}{required && <span className="text-danger"> *</span>}</label>}
      <select id={selectId} className={`form-select${error ? ' is-invalid' : ''}`} required={required} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => {
          const v = typeof o === 'string' ? o : o.value;
          const l = typeof o === 'string' ? o : o.label;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}
