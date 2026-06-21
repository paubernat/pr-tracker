import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-switch-css')) {
  const s = document.createElement('style');
  s.id = 'prt-switch-css';
  s.textContent = `
.prt-switch{ display:inline-flex; align-items:center; gap:10px; cursor:pointer;
  font-size:var(--text-base); color:var(--text-body); user-select:none; }
.prt-switch--disabled{ opacity:.5; cursor:not-allowed; }
.prt-switch input{ position:absolute; opacity:0; width:0; height:0; }
.prt-switch__track{ flex:none; width:36px; height:20px; border-radius:var(--radius-pill);
  background:var(--surface-3); border:1px solid var(--border-strong); position:relative;
  transition:background var(--dur-base) var(--ease-standard), border-color var(--dur-base) var(--ease-standard); }
.prt-switch__thumb{ position:absolute; top:1px; left:1px; width:16px; height:16px; border-radius:50%;
  background:var(--text-muted); transition:transform var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-standard); }
.prt-switch input:checked + .prt-switch__track{ background:var(--accent); border-color:var(--accent); }
.prt-switch input:checked + .prt-switch__track .prt-switch__thumb{ transform:translateX(16px); background:#fff; }
.prt-switch input:focus-visible + .prt-switch__track{ box-shadow:var(--shadow-focus); }
.prt-switch--sm .prt-switch__track{ width:30px; height:17px; }
.prt-switch--sm .prt-switch__thumb{ width:13px; height:13px; }
.prt-switch--sm input:checked + .prt-switch__track .prt-switch__thumb{ transform:translateX(13px); }
`;
  document.head.appendChild(s);
}

export function Switch({ label, size = 'md', disabled = false, className = '', ...rest }) {
  return (
    <label className={['prt-switch', size !== 'md' ? `prt-switch--${size}` : '', disabled ? 'prt-switch--disabled' : '', className].filter(Boolean).join(' ')}>
      <input type="checkbox" role="switch" disabled={disabled} {...rest} />
      <span className="prt-switch__track"><span className="prt-switch__thumb" /></span>
      {label && <span>{label}</span>}
    </label>
  );
}
