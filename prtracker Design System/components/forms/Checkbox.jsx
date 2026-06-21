import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-checkbox-css')) {
  const s = document.createElement('style');
  s.id = 'prt-checkbox-css';
  s.textContent = `
.prt-check{ display:inline-flex; align-items:flex-start; gap:10px; cursor:pointer;
  font-size:var(--text-base); color:var(--text-body); user-select:none; line-height:1.4; }
.prt-check--disabled{ opacity:.5; cursor:not-allowed; }
.prt-check input{ position:absolute; opacity:0; width:0; height:0; }
.prt-check__box{ flex:none; width:18px; height:18px; margin-top:1px; border-radius:5px;
  border:1.5px solid var(--border-strong); background:var(--surface-inset);
  display:inline-flex; align-items:center; justify-content:center; color:var(--text-on-accent);
  transition:background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard); }
.prt-check__box svg{ width:12px; height:12px; opacity:0; transform:scale(.6);
  transition:opacity var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out); }
.prt-check:hover .prt-check__box{ border-color:var(--accent); }
.prt-check input:checked + .prt-check__box,
.prt-check input:indeterminate + .prt-check__box{ background:var(--accent); border-color:var(--accent); }
.prt-check input:checked + .prt-check__box svg{ opacity:1; transform:scale(1); }
.prt-check input:focus-visible + .prt-check__box{ box-shadow:var(--shadow-focus); }
.prt-check__bar{ width:9px; height:2px; border-radius:1px; background:currentColor; opacity:0; }
.prt-check input:indeterminate + .prt-check__box .prt-check__bar{ opacity:1; }
.prt-check input:indeterminate + .prt-check__box svg{ display:none; }
.prt-check__txt{ display:flex; flex-direction:column; gap:2px; }
.prt-check__desc{ font-size:var(--text-xs); color:var(--text-muted); }
`;
  document.head.appendChild(s);
}

const CheckMark = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export function Checkbox({
  label,
  description,
  indeterminate = false,
  disabled = false,
  className = '',
  id,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => { if (ref.current) ref.current.indeterminate = indeterminate; }, [indeterminate]);

  return (
    <label className={['prt-check', disabled ? 'prt-check--disabled' : '', className].filter(Boolean).join(' ')}>
      <input ref={ref} type="checkbox" disabled={disabled} id={id} {...rest} />
      <span className="prt-check__box">
        <CheckMark />
        <span className="prt-check__bar" />
      </span>
      {(label || description) && (
        <span className="prt-check__txt">
          {label && <span>{label}</span>}
          {description && <span className="prt-check__desc">{description}</span>}
        </span>
      )}
    </label>
  );
}
