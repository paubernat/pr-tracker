import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-input-css')) {
  const s = document.createElement('style');
  s.id = 'prt-input-css';
  s.textContent = `
.prt-field{ display:flex; flex-direction:column; gap:6px; }
.prt-field__label{ font-size:var(--text-sm); font-weight:var(--fw-medium); color:var(--text-body); }
.prt-field__req{ color:var(--state-closed); margin-left:2px; }
.prt-field__hint{ font-size:var(--text-xs); color:var(--text-muted); }
.prt-field__hint--error{ color:var(--state-closed); }

.prt-input{
  display:flex; align-items:center; gap:8px;
  background:var(--surface-inset); border:1px solid var(--border-default);
  border-radius:var(--radius-control); height:36px; padding:0 12px;
  transition:border-color var(--dur-fast) var(--ease-standard),
             box-shadow var(--dur-fast) var(--ease-standard),
             background var(--dur-fast) var(--ease-standard);
}
.prt-input:hover{ border-color:var(--border-strong); }
.prt-input:focus-within{ border-color:var(--border-focus); box-shadow:var(--shadow-focus); }
.prt-input--error{ border-color:var(--state-closed); }
.prt-input--error:focus-within{ box-shadow:0 0 0 3px var(--state-closed-soft); }
.prt-input--disabled{ opacity:.5; pointer-events:none; }
.prt-input--sm{ height:30px; }
.prt-input--lg{ height:44px; }

.prt-input input{
  flex:1; min-width:0; border:none; outline:none; background:transparent;
  font-family:var(--font-sans); font-size:var(--text-base); color:var(--text-strong);
}
.prt-input--mono input{ font-family:var(--font-mono); font-size:var(--mono-base); }
.prt-input input::placeholder{ color:var(--text-subtle); }
.prt-input__adorn{ display:inline-flex; color:var(--text-subtle); flex:none; }
.prt-input__adorn svg{ width:16px; height:16px; }
`;
  document.head.appendChild(s);
}

export function Input({
  label,
  hint,
  error,
  required = false,
  size = 'md',
  mono = false,
  iconLeft = null,
  iconRight = null,
  disabled = false,
  id,
  className = '',
  ...rest
}) {
  const fieldId = id || (label ? `prt-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const wrapCls = [
    'prt-input',
    size !== 'md' ? `prt-input--${size}` : '',
    mono ? 'prt-input--mono' : '',
    error ? 'prt-input--error' : '',
    disabled ? 'prt-input--disabled' : '',
    className,
  ].filter(Boolean).join(' ');

  const control = (
    <div className={wrapCls}>
      {iconLeft && <span className="prt-input__adorn">{iconLeft}</span>}
      <input id={fieldId} disabled={disabled} aria-invalid={!!error} {...rest} />
      {iconRight && <span className="prt-input__adorn">{iconRight}</span>}
    </div>
  );

  if (!label && !hint && !error) return control;

  return (
    <div className="prt-field">
      {label && (
        <label className="prt-field__label" htmlFor={fieldId}>
          {label}{required && <span className="prt-field__req">*</span>}
        </label>
      )}
      {control}
      {(error || hint) && (
        <span className={`prt-field__hint${error ? ' prt-field__hint--error' : ''}`}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
