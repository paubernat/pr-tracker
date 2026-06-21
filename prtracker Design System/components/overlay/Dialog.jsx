import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-dialog-css')) {
  const s = document.createElement('style');
  s.id = 'prt-dialog-css';
  s.textContent = `
.prt-dialog__scrim{ position:fixed; inset:0; z-index:1000; display:flex; align-items:center; justify-content:center;
  padding:24px; background:rgba(6,9,14,0.62); backdrop-filter:blur(3px);
  animation:prt-dlg-fade var(--dur-base) var(--ease-out); }
.prt-dialog{ width:100%; max-width:440px; background:var(--surface-overlay);
  border:1px solid var(--border-default); border-radius:var(--radius-xl); box-shadow:var(--shadow-lg);
  display:flex; flex-direction:column; max-height:calc(100vh - 48px); overflow:hidden;
  animation:prt-dlg-pop var(--dur-base) var(--ease-out); }
.prt-dialog--lg{ max-width:640px; }
.prt-dialog--sm{ max-width:360px; }
.prt-dialog__head{ display:flex; align-items:flex-start; gap:12px; padding:var(--space-7) var(--space-7) var(--space-5); }
.prt-dialog__titles{ flex:1; display:flex; flex-direction:column; gap:4px; }
.prt-dialog__title{ font-size:var(--text-h3); font-weight:var(--fw-semibold); color:var(--text-strong);
  letter-spacing:var(--tracking-snug); }
.prt-dialog__desc{ font-size:var(--text-sm); color:var(--text-muted); line-height:var(--lh-normal); }
.prt-dialog__body{ padding:0 var(--space-7); overflow:auto; color:var(--text-body); font-size:var(--text-base); }
.prt-dialog__foot{ display:flex; align-items:center; justify-content:flex-end; gap:10px;
  padding:var(--space-7); margin-top:var(--space-6); }
.prt-dialog__x{ flex:none; display:inline-flex; align-items:center; justify-content:center;
  width:32px; height:32px; border-radius:var(--radius-control); border:1px solid transparent;
  background:transparent; color:var(--text-muted); cursor:pointer;
  transition:background var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard); }
.prt-dialog__x:hover{ background:var(--surface-2); color:var(--text-strong); }
.prt-dialog__x svg{ width:16px; height:16px; }
@keyframes prt-dlg-fade{ from{ opacity:0; } }
@keyframes prt-dlg-pop{ from{ opacity:0; transform:translateY(8px) scale(.98); } }
`;
  document.head.appendChild(s);
}

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export function Dialog({
  open, onClose, title, description, children, footer, size = 'md', className = '',
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') onClose && onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="prt-dialog__scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose && onClose(); }}>
      <div className={['prt-dialog', size !== 'md' ? `prt-dialog--${size}` : '', className].filter(Boolean).join(' ')} role="dialog" aria-modal="true">
        {(title || description) && (
          <div className="prt-dialog__head">
            <div className="prt-dialog__titles">
              {title && <span className="prt-dialog__title">{title}</span>}
              {description && <span className="prt-dialog__desc">{description}</span>}
            </div>
            <button className="prt-dialog__x" onClick={onClose} aria-label="Close"><XIcon /></button>
          </div>
        )}
        {children != null && <div className="prt-dialog__body">{children}</div>}
        {footer && <div className="prt-dialog__foot">{footer}</div>}
      </div>
    </div>
  );
}
