import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-iconbtn-css')) {
  const s = document.createElement('style');
  s.id = 'prt-iconbtn-css';
  s.textContent = `
.prt-iconbtn{
  display:inline-flex; align-items:center; justify-content:center;
  cursor:pointer; border:1px solid transparent; background:transparent;
  color:var(--text-muted); border-radius:var(--radius-control);
  width:32px; height:32px; padding:0;
  transition:background var(--dur-fast) var(--ease-standard),
             color var(--dur-fast) var(--ease-standard),
             border-color var(--dur-fast) var(--ease-standard);
}
.prt-iconbtn:hover{ background:var(--surface-2); color:var(--text-strong); }
.prt-iconbtn:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.prt-iconbtn[disabled]{ opacity:.4; cursor:not-allowed; pointer-events:none; }
.prt-iconbtn svg{ width:16px; height:16px; }
.prt-iconbtn--sm{ width:26px; height:26px; }
.prt-iconbtn--sm svg{ width:14px; height:14px; }
.prt-iconbtn--lg{ width:40px; height:40px; }
.prt-iconbtn--lg svg{ width:20px; height:20px; }
.prt-iconbtn--outline{ border-color:var(--border-default); background:var(--surface-1); }
.prt-iconbtn--outline:hover{ border-color:var(--border-strong); }
.prt-iconbtn--solid{ background:var(--surface-2); color:var(--text-strong); }
.prt-iconbtn--active{ background:var(--accent-soft); color:var(--accent-text); }
`;
  document.head.appendChild(s);
}

export function IconButton({
  children,
  label,
  size = 'md',
  variant = 'ghost',
  active = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const cls = [
    'prt-iconbtn',
    size !== 'md' ? `prt-iconbtn--${size}` : '',
    variant !== 'ghost' ? `prt-iconbtn--${variant}` : '',
    active ? 'prt-iconbtn--active' : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} aria-label={label} title={label} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
