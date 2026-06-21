import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-dropdown-css')) {
  const s = document.createElement('style');
  s.id = 'prt-dropdown-css';
  s.textContent = `
.prt-dd{ position:relative; display:inline-flex; }
.prt-dd__menu{ position:absolute; z-index:1100; min-width:200px; top:calc(100% + 6px); left:0;
  background:var(--surface-overlay); border:1px solid var(--border-default); border-radius:var(--radius-md);
  box-shadow:var(--shadow-pop); padding:5px; display:flex; flex-direction:column; gap:1px;
  animation:prt-dd-in var(--dur-fast) var(--ease-out); }
.prt-dd__menu--right{ left:auto; right:0; }
.prt-dd__item{ display:flex; align-items:center; gap:10px; width:100%; text-align:left;
  font-family:var(--font-sans); font-size:var(--text-sm); color:var(--text-body);
  background:transparent; border:none; cursor:pointer; padding:8px 10px; border-radius:var(--radius-xs);
  transition:background var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard); }
.prt-dd__item svg{ width:15px; height:15px; color:var(--text-muted); flex:none; }
.prt-dd__item:hover{ background:var(--surface-2); color:var(--text-strong); }
.prt-dd__item:hover svg{ color:var(--text-body); }
.prt-dd__item--danger{ color:var(--state-closed); }
.prt-dd__item--danger:hover{ background:var(--state-closed-soft); color:var(--state-closed); }
.prt-dd__item--danger svg{ color:var(--state-closed); }
.prt-dd__item[aria-disabled="true"]{ opacity:.45; pointer-events:none; }
.prt-dd__shortcut{ margin-left:auto; font-family:var(--font-mono); font-size:var(--mono-xs); color:var(--text-subtle); }
.prt-dd__label{ padding:6px 10px 4px; font-size:var(--text-2xs); font-weight:var(--fw-semibold);
  letter-spacing:var(--tracking-caps); text-transform:uppercase; color:var(--text-subtle); }
.prt-dd__sep{ height:1px; background:var(--border-subtle); margin:5px 0; }
.prt-dd__check{ margin-left:auto; color:var(--accent); display:inline-flex; }
.prt-dd__check svg{ width:14px; height:14px; color:var(--accent); }
@keyframes prt-dd-in{ from{ opacity:0; transform:translateY(-4px); } }
`;
  document.head.appendChild(s);
}

const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);

export function Dropdown({ trigger, items = [], align = 'left', className = '' }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <span className={['prt-dd', className].filter(Boolean).join(' ')} ref={ref}>
      <span onClick={() => setOpen((o) => !o)}>{trigger}</span>
      {open && (
        <div className={`prt-dd__menu${align === 'right' ? ' prt-dd__menu--right' : ''}`} role="menu">
          {items.map((it, i) => {
            if (it.type === 'separator') return <div key={i} className="prt-dd__sep" />;
            if (it.type === 'label') return <div key={i} className="prt-dd__label">{it.label}</div>;
            return (
              <button
                key={i}
                role="menuitem"
                aria-disabled={it.disabled || undefined}
                className={`prt-dd__item${it.danger ? ' prt-dd__item--danger' : ''}`}
                onClick={() => { if (it.disabled) return; it.onSelect && it.onSelect(); setOpen(false); }}
              >
                {it.icon}
                <span>{it.label}</span>
                {it.checked && <span className="prt-dd__check"><Tick /></span>}
                {it.shortcut && <span className="prt-dd__shortcut">{it.shortcut}</span>}
              </button>
            );
          })}
        </div>
      )}
    </span>
  );
}
