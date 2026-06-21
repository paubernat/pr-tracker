import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-select-css')) {
  const s = document.createElement('style');
  s.id = 'prt-select-css';
  s.textContent = `
.prt-select{ position:relative; display:flex; align-items:center;
  background:var(--surface-inset); border:1px solid var(--border-default);
  border-radius:var(--radius-control); height:36px;
  transition:border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard); }
.prt-select:hover{ border-color:var(--border-strong); }
.prt-select:focus-within{ border-color:var(--border-focus); box-shadow:var(--shadow-focus); }
.prt-select--sm{ height:30px; }
.prt-select select{
  appearance:none; -webkit-appearance:none; border:none; outline:none; background:transparent;
  font-family:var(--font-sans); font-size:var(--text-base); color:var(--text-strong);
  height:100%; width:100%; padding:0 34px 0 12px; cursor:pointer;
}
.prt-select select:disabled{ cursor:not-allowed; }
.prt-select__chev{ position:absolute; right:10px; pointer-events:none; color:var(--text-muted);
  display:inline-flex; }
.prt-select__chev svg{ width:16px; height:16px; }
.prt-select--disabled{ opacity:.5; }
`;
  document.head.appendChild(s);
}

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export function Select({
  label,
  hint,
  options = [],
  size = 'md',
  disabled = false,
  id,
  className = '',
  children,
  ...rest
}) {
  const fieldId = id || (label ? `prt-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const cls = [
    'prt-select',
    size !== 'md' ? `prt-select--${size}` : '',
    disabled ? 'prt-select--disabled' : '',
    className,
  ].filter(Boolean).join(' ');

  const control = (
    <div className={cls}>
      <select id={fieldId} disabled={disabled} {...rest}>
        {children || options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o;
          return <option key={opt.value} value={opt.value}>{opt.label}</option>;
        })}
      </select>
      <span className="prt-select__chev"><Chevron /></span>
    </div>
  );

  if (!label && !hint) return control;
  return (
    <div className="prt-field">
      {label && <label className="prt-field__label" htmlFor={fieldId}>{label}</label>}
      {control}
      {hint && <span className="prt-field__hint">{hint}</span>}
    </div>
  );
}
