import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-textarea-css')) {
  const s = document.createElement('style');
  s.id = 'prt-textarea-css';
  s.textContent = `
.prt-textarea-wrap{
  background:var(--surface-inset); border:1px solid var(--border-default);
  border-radius:var(--radius-control); padding:10px 12px;
  transition:border-color var(--dur-fast) var(--ease-standard),
             box-shadow var(--dur-fast) var(--ease-standard);
}
.prt-textarea-wrap:hover{ border-color:var(--border-strong); }
.prt-textarea-wrap:focus-within{ border-color:var(--border-focus); box-shadow:var(--shadow-focus); }
.prt-textarea-wrap--error{ border-color:var(--state-closed); }
.prt-textarea-wrap textarea{
  display:block; width:100%; border:none; outline:none; background:transparent; resize:vertical;
  font-family:var(--font-sans); font-size:var(--text-base); line-height:var(--lh-normal);
  color:var(--text-strong); min-height:72px;
}
.prt-textarea-wrap--mono textarea{ font-family:var(--font-mono); font-size:var(--mono-base); line-height:var(--lh-code); }
.prt-textarea-wrap textarea::placeholder{ color:var(--text-subtle); }
.prt-textarea__foot{ display:flex; justify-content:flex-end; padding-top:6px;
  font-size:var(--text-2xs); color:var(--text-subtle); font-variant-numeric:tabular-nums; }
`;
  document.head.appendChild(s);
}

export function Textarea({
  label,
  hint,
  error,
  mono = false,
  maxLength,
  value,
  id,
  className = '',
  ...rest
}) {
  const fieldId = id || (label ? `prt-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const wrapCls = [
    'prt-textarea-wrap',
    mono ? 'prt-textarea-wrap--mono' : '',
    error ? 'prt-textarea-wrap--error' : '',
    className,
  ].filter(Boolean).join(' ');

  const control = (
    <div className={wrapCls}>
      <textarea id={fieldId} value={value} maxLength={maxLength} aria-invalid={!!error} {...rest} />
      {maxLength != null && value != null && (
        <div className="prt-textarea__foot">{String(value).length} / {maxLength}</div>
      )}
    </div>
  );

  if (!label && !hint && !error) return control;

  return (
    <div className="prt-field">
      {label && <label className="prt-field__label" htmlFor={fieldId}>{label}</label>}
      {control}
      {(error || hint) && (
        <span className={`prt-field__hint${error ? ' prt-field__hint--error' : ''}`}>{error || hint}</span>
      )}
    </div>
  );
}
