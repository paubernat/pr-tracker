import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-badge-css')) {
  const s = document.createElement('style');
  s.id = 'prt-badge-css';
  s.textContent = `
.prt-badge{ display:inline-flex; align-items:center; gap:5px; font-family:var(--font-sans);
  font-size:var(--text-2xs); font-weight:var(--fw-medium); line-height:1; white-space:nowrap;
  padding:4px 8px; border-radius:var(--radius-pill); border:1px solid transparent;
  --_c:var(--text-muted); --_bg:var(--surface-3); color:var(--_c); background:var(--_bg); }
.prt-badge svg{ width:12px; height:12px; }
.prt-badge--md{ font-size:var(--text-xs); padding:5px 10px; }
.prt-badge--square{ border-radius:var(--radius-xs); }
.prt-badge--outline{ background:transparent; border-color:currentColor; }
.prt-badge__dot{ width:6px; height:6px; border-radius:50%; background:currentColor; flex:none; }

.prt-badge--neutral{ --_c:var(--text-muted); --_bg:var(--surface-3); }
.prt-badge--open{ --_c:var(--state-open); --_bg:var(--state-open-soft); }
.prt-badge--merged{ --_c:var(--state-merged); --_bg:var(--state-merged-soft); }
.prt-badge--closed{ --_c:var(--state-closed); --_bg:var(--state-closed-soft); }
.prt-badge--draft{ --_c:var(--state-draft); --_bg:var(--state-draft-soft); }
.prt-badge--warn{ --_c:var(--state-warn); --_bg:var(--state-warn-soft); }
.prt-badge--info{ --_c:var(--accent-text); --_bg:var(--accent-soft); }
`;
  document.head.appendChild(s);
}

export function Badge({
  children, variant = 'neutral', size = 'sm', dot = false, outline = false,
  square = false, icon = null, className = '', ...rest
}) {
  const cls = [
    'prt-badge', `prt-badge--${variant}`, size !== 'sm' ? `prt-badge--${size}` : '',
    outline ? 'prt-badge--outline' : '', square ? 'prt-badge--square' : '', className,
  ].filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      {dot && <span className="prt-badge__dot" />}
      {icon}
      {children}
    </span>
  );
}
