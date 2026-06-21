import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-tooltip-css')) {
  const s = document.createElement('style');
  s.id = 'prt-tooltip-css';
  s.textContent = `
.prt-tt{ position:relative; display:inline-flex; }
.prt-tt__pop{ position:absolute; z-index:1100; pointer-events:none;
  background:var(--surface-overlay); color:var(--text-strong);
  border:1px solid var(--border-default); box-shadow:var(--shadow-pop);
  font-family:var(--font-sans); font-size:var(--text-xs); line-height:1.4; font-weight:var(--fw-medium);
  padding:6px 9px; border-radius:var(--radius-sm); white-space:nowrap; max-width:240px;
  opacity:0; transform:translateY(2px); transition:opacity var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out); }
.prt-tt__pop--shown{ opacity:1; transform:translateY(0); }
.prt-tt__pop--top{ bottom:calc(100% + 7px); left:50%; translate:-50% 0; }
.prt-tt__pop--bottom{ top:calc(100% + 7px); left:50%; translate:-50% 0; }
.prt-tt__pop--left{ right:calc(100% + 7px); top:50%; translate:0 -50%; }
.prt-tt__pop--right{ left:calc(100% + 7px); top:50%; translate:0 -50%; }
.prt-tt__kbd{ font-family:var(--font-mono); font-size:var(--mono-xs); color:var(--text-muted); margin-left:6px; }
`;
  document.head.appendChild(s);
}

export function Tooltip({ children, content, side = 'top', kbd, delay = 120 }) {
  const [shown, setShown] = React.useState(false);
  const timer = React.useRef(null);
  const show = () => { timer.current = setTimeout(() => setShown(true), delay); };
  const hide = () => { clearTimeout(timer.current); setShown(false); };

  return (
    <span className="prt-tt" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {children}
      {content != null && (
        <span className={`prt-tt__pop prt-tt__pop--${side}${shown ? ' prt-tt__pop--shown' : ''}`} role="tooltip">
          {content}
          {kbd && <span className="prt-tt__kbd">{kbd}</span>}
        </span>
      )}
    </span>
  );
}
