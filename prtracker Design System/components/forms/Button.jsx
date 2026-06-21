import React from 'react';

/* Inject component styles once. Driven entirely by design tokens. */
if (typeof document !== 'undefined' && !document.getElementById('prt-button-css')) {
  const s = document.createElement('style');
  s.id = 'prt-button-css';
  s.textContent = `
.prt-btn{
  --_bg:var(--surface-2); --_fg:var(--text-strong); --_bd:var(--border-default);
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  font-family:var(--font-sans); font-weight:var(--fw-medium); font-size:var(--text-base);
  line-height:1; white-space:nowrap; cursor:pointer; user-select:none;
  border:1px solid var(--_bd); background:var(--_bg); color:var(--_fg);
  border-radius:var(--radius-control); padding:0 var(--pad-control); height:36px;
  transition:background var(--dur-fast) var(--ease-standard),
             border-color var(--dur-fast) var(--ease-standard),
             color var(--dur-fast) var(--ease-standard),
             transform var(--dur-fast) var(--ease-standard),
             box-shadow var(--dur-fast) var(--ease-standard);
}
.prt-btn:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.prt-btn:active{ transform:translateY(0.5px); }
.prt-btn[disabled]{ opacity:.45; cursor:not-allowed; pointer-events:none; }
.prt-btn svg{ width:16px; height:16px; flex:none; }

.prt-btn--sm{ height:28px; font-size:var(--text-sm); border-radius:var(--radius-xs); padding:0 10px; gap:6px; }
.prt-btn--lg{ height:44px; font-size:var(--text-lg); padding:0 var(--space-7); }
.prt-btn--block{ width:100%; }

.prt-btn--primary{ --_bg:var(--accent); --_fg:var(--text-on-accent); --_bd:transparent; }
.prt-btn--primary:hover{ background:var(--accent-hover); }
.prt-btn--primary:active{ background:var(--accent-press); }

.prt-btn--secondary{ --_bg:var(--surface-2); --_fg:var(--text-strong); --_bd:var(--border-default); }
.prt-btn--secondary:hover{ background:var(--surface-3); border-color:var(--border-strong); }

.prt-btn--ghost{ --_bg:transparent; --_fg:var(--text-body); --_bd:transparent; }
.prt-btn--ghost:hover{ background:var(--surface-2); color:var(--text-strong); }

.prt-btn--subtle{ --_bg:var(--accent-soft); --_fg:var(--accent-text); --_bd:transparent; }
.prt-btn--subtle:hover{ background:var(--accent-soft); border-color:var(--accent); }

.prt-btn--danger{ --_bg:transparent; --_fg:var(--state-closed); --_bd:var(--border-default); }
.prt-btn--danger:hover{ background:var(--state-closed-soft); border-color:var(--state-closed); }

.prt-btn__spin{ width:14px;height:14px;border-radius:50%;
  border:2px solid currentColor; border-top-color:transparent;
  animation:prt-btn-spin .6s linear infinite; }
@keyframes prt-btn-spin{ to{ transform:rotate(360deg); } }
`;
  document.head.appendChild(s);
}

export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  block = false,
  loading = false,
  disabled = false,
  iconLeft = null,
  iconRight = null,
  type = 'button',
  className = '',
  ...rest
}) {
  const cls = [
    'prt-btn',
    `prt-btn--${variant}`,
    size !== 'md' ? `prt-btn--${size}` : '',
    block ? 'prt-btn--block' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button type={type} className={cls} disabled={disabled || loading} {...rest}>
      {loading && <span className="prt-btn__spin" aria-hidden="true" />}
      {!loading && iconLeft}
      {children != null && <span>{children}</span>}
      {!loading && iconRight}
    </button>
  );
}
