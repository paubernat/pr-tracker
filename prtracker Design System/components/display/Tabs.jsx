import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-tabs-css')) {
  const s = document.createElement('style');
  s.id = 'prt-tabs-css';
  s.textContent = `
.prt-tabs{ display:flex; align-items:center; gap:2px; border-bottom:1px solid var(--border-default); }
.prt-tabs--pills{ border-bottom:none; gap:4px; background:var(--surface-inset); padding:3px;
  border-radius:var(--radius-md); }
.prt-tab{ position:relative; display:inline-flex; align-items:center; gap:7px;
  font-family:var(--font-sans); font-size:var(--text-sm); font-weight:var(--fw-medium);
  color:var(--text-muted); background:transparent; border:none; cursor:pointer;
  padding:9px 12px; border-radius:var(--radius-xs);
  transition:color var(--dur-fast) var(--ease-standard), background var(--dur-fast) var(--ease-standard); }
.prt-tab svg{ width:15px; height:15px; }
.prt-tab:hover{ color:var(--text-strong); }
.prt-tabs:not(.prt-tabs--pills) .prt-tab{ border-radius:0; margin-bottom:-1px; border-bottom:2px solid transparent; }
.prt-tabs:not(.prt-tabs--pills) .prt-tab[aria-selected="true"]{ color:var(--text-strong); border-bottom-color:var(--accent); }
.prt-tabs--pills .prt-tab[aria-selected="true"]{ color:var(--text-strong); background:var(--surface-1);
  box-shadow:var(--shadow-xs); }
.prt-tab__count{ font-family:var(--font-mono); font-size:var(--mono-xs); padding:1px 6px; border-radius:var(--radius-pill);
  background:var(--surface-3); color:var(--text-muted); font-variant-numeric:tabular-nums; }
.prt-tab[aria-selected="true"] .prt-tab__count{ background:var(--accent-soft); color:var(--accent-text); }
.prt-tab:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
`;
  document.head.appendChild(s);
}

export function Tabs({ tabs = [], value, onChange, variant = 'underline', className = '' }) {
  return (
    <div className={['prt-tabs', variant === 'pills' ? 'prt-tabs--pills' : '', className].filter(Boolean).join(' ')} role="tablist">
      {tabs.map((t) => {
        const tab = typeof t === 'string' ? { value: t, label: t } : t;
        const selected = value === tab.value;
        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={selected}
            className="prt-tab"
            onClick={() => onChange && onChange(tab.value)}
          >
            {tab.icon}
            {tab.label}
            {tab.count != null && <span className="prt-tab__count">{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
