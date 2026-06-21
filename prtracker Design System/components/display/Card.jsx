import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-card-css')) {
  const s = document.createElement('style');
  s.id = 'prt-card-css';
  s.textContent = `
.prt-card{ background:var(--surface-1); border:1px solid var(--border-subtle);
  border-radius:var(--radius-card); overflow:clip;
  transition:border-color var(--dur-base) var(--ease-standard),
             box-shadow var(--dur-base) var(--ease-standard),
             transform var(--dur-base) var(--ease-standard); }
.prt-card--raised{ box-shadow:var(--shadow-sm); border-color:var(--border-default); }
.prt-card--inset{ background:var(--surface-inset); }
.prt-card--flush{ background:transparent; border-color:var(--border-default); }
.prt-card--interactive{ cursor:pointer; }
.prt-card--interactive:hover{ border-color:var(--border-strong); box-shadow:var(--shadow-md); }
.prt-card--interactive:active{ transform:translateY(0.5px); }
.prt-card--accent{ box-shadow:inset 3px 0 0 var(--accent); }
.prt-card__body{ padding:var(--pad-card); }
.prt-card__body--tight{ padding:var(--space-5); }
.prt-card__header{ display:flex; align-items:center; gap:12px; padding:var(--space-5) var(--pad-card);
  border-bottom:1px solid var(--border-subtle); }
.prt-card__header h1,.prt-card__header h2,.prt-card__header h3{ font-size:var(--text-h4); }
.prt-card__footer{ padding:var(--space-5) var(--pad-card); border-top:1px solid var(--border-subtle);
  display:flex; align-items:center; gap:10px; background:var(--surface-2); }
.prt-card__title{ font-size:var(--text-h4); font-weight:var(--fw-semibold); color:var(--text-strong);
  letter-spacing:var(--tracking-snug); }
.prt-card__spacer{ flex:1; }
`;
  document.head.appendChild(s);
}

export function Card({
  children, variant = 'default', interactive = false, accent = false,
  header, footer, title, actions, tight = false, className = '', bodyClassName = '', ...rest
}) {
  const cls = [
    'prt-card',
    variant !== 'default' ? `prt-card--${variant}` : '',
    interactive ? 'prt-card--interactive' : '',
    accent ? 'prt-card--accent' : '',
    className,
  ].filter(Boolean).join(' ');

  const head = header || title || actions ? (
    <div className="prt-card__header">
      {title && <span className="prt-card__title">{title}</span>}
      {header}
      {actions && <><span className="prt-card__spacer" />{actions}</>}
    </div>
  ) : null;

  return (
    <div className={cls} {...rest}>
      {head}
      <div className={['prt-card__body', tight ? 'prt-card__body--tight' : '', bodyClassName].filter(Boolean).join(' ')}>
        {children}
      </div>
      {footer && <div className="prt-card__footer">{footer}</div>}
    </div>
  );
}
