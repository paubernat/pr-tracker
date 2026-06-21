import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-toast-css')) {
  const s = document.createElement('style');
  s.id = 'prt-toast-css';
  s.textContent = `
.prt-toast{ display:flex; align-items:flex-start; gap:11px; width:340px; max-width:92vw;
  background:var(--surface-overlay); border:1px solid var(--border-default); border-radius:var(--radius-md);
  box-shadow:var(--shadow-pop); padding:13px 14px; --_accent:var(--accent);
  animation:prt-toast-in var(--dur-base) var(--ease-out); position:relative; overflow:hidden; }
.prt-toast::before{ content:""; position:absolute; left:0; top:0; bottom:0; width:3px; background:var(--_accent); }
.prt-toast--success{ --_accent:var(--state-open); }
.prt-toast--error{ --_accent:var(--state-closed); }
.prt-toast--warn{ --_accent:var(--state-warn); }
.prt-toast__icon{ flex:none; color:var(--_accent); display:inline-flex; margin-top:1px; }
.prt-toast__icon svg{ width:17px; height:17px; }
.prt-toast__body{ flex:1; display:flex; flex-direction:column; gap:2px; min-width:0; }
.prt-toast__title{ font-size:var(--text-sm); font-weight:var(--fw-semibold); color:var(--text-strong); }
.prt-toast__msg{ font-size:var(--text-xs); color:var(--text-muted); line-height:1.45; }
.prt-toast__action{ font-size:var(--text-xs); font-weight:var(--fw-medium); color:var(--accent-text);
  background:none; border:none; cursor:pointer; padding:2px 0; margin-top:3px; align-self:flex-start; }
.prt-toast__x{ flex:none; background:none; border:none; cursor:pointer; color:var(--text-subtle);
  padding:2px; border-radius:var(--radius-xs); display:inline-flex; }
.prt-toast__x:hover{ color:var(--text-strong); background:var(--surface-2); }
.prt-toast__x svg{ width:14px; height:14px; }

.prt-toast-vp{ position:fixed; z-index:1200; bottom:18px; right:18px; display:flex; flex-direction:column; gap:10px; }
.prt-toast-vp--bottom-left{ left:18px; right:auto; }
.prt-toast-vp--top-right{ top:18px; bottom:auto; }
@keyframes prt-toast-in{ from{ opacity:0; transform:translateX(12px); } }
`;
  document.head.appendChild(s);
}

const ICONS = {
  success: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="m22 4-10 10.01-3-3" /></svg>,
  error: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>,
  warn: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><path d="M12 9v4M12 17h.01" /></svg>,
  info: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>,
};
const XIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>;

export function Toast({ variant = 'info', title, message, action, onAction, onClose, icon, className = '' }) {
  return (
    <div className={['prt-toast', `prt-toast--${variant}`, className].filter(Boolean).join(' ')} role="status">
      <span className="prt-toast__icon">{icon || ICONS[variant]}</span>
      <div className="prt-toast__body">
        {title && <span className="prt-toast__title">{title}</span>}
        {message && <span className="prt-toast__msg">{message}</span>}
        {action && <button className="prt-toast__action" onClick={onAction}>{action}</button>}
      </div>
      {onClose && <button className="prt-toast__x" onClick={onClose} aria-label="Dismiss"><XIcon /></button>}
    </div>
  );
}

export function ToastViewport({ children, placement = 'bottom-right' }) {
  return <div className={`prt-toast-vp prt-toast-vp--${placement}`}>{children}</div>;
}
