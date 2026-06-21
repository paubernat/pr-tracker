import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-radio-css')) {
  const s = document.createElement('style');
  s.id = 'prt-radio-css';
  s.textContent = `
.prt-radio{ display:inline-flex; align-items:flex-start; gap:10px; cursor:pointer;
  font-size:var(--text-base); color:var(--text-body); user-select:none; line-height:1.4; }
.prt-radio--disabled{ opacity:.5; cursor:not-allowed; }
.prt-radio input{ position:absolute; opacity:0; width:0; height:0; }
.prt-radio__dot{ flex:none; width:18px; height:18px; margin-top:1px; border-radius:50%;
  border:1.5px solid var(--border-strong); background:var(--surface-inset);
  display:inline-flex; align-items:center; justify-content:center;
  transition:border-color var(--dur-fast) var(--ease-standard); }
.prt-radio__dot::after{ content:""; width:9px; height:9px; border-radius:50%; background:var(--accent);
  transform:scale(0); transition:transform var(--dur-fast) var(--ease-out); }
.prt-radio:hover .prt-radio__dot{ border-color:var(--accent); }
.prt-radio input:checked + .prt-radio__dot{ border-color:var(--accent); }
.prt-radio input:checked + .prt-radio__dot::after{ transform:scale(1); }
.prt-radio input:focus-visible + .prt-radio__dot{ box-shadow:var(--shadow-focus); }
.prt-radio__txt{ display:flex; flex-direction:column; gap:2px; }
.prt-radio__desc{ font-size:var(--text-xs); color:var(--text-muted); }

.prt-radio-group{ display:flex; flex-direction:column; gap:10px; }
.prt-radio-group--row{ flex-direction:row; gap:18px; }
`;
  document.head.appendChild(s);
}

export function Radio({ label, description, disabled = false, className = '', ...rest }) {
  return (
    <label className={['prt-radio', disabled ? 'prt-radio--disabled' : '', className].filter(Boolean).join(' ')}>
      <input type="radio" disabled={disabled} {...rest} />
      <span className="prt-radio__dot" />
      {(label || description) && (
        <span className="prt-radio__txt">
          {label && <span>{label}</span>}
          {description && <span className="prt-radio__desc">{description}</span>}
        </span>
      )}
    </label>
  );
}

export function RadioGroup({ name, value, onChange, options = [], row = false, className = '' }) {
  return (
    <div className={['prt-radio-group', row ? 'prt-radio-group--row' : '', className].filter(Boolean).join(' ')} role="radiogroup">
      {options.map((o) => {
        const opt = typeof o === 'string' ? { value: o, label: o } : o;
        return (
          <Radio
            key={opt.value}
            name={name}
            value={opt.value}
            label={opt.label}
            description={opt.description}
            checked={value === opt.value}
            onChange={() => onChange && onChange(opt.value)}
          />
        );
      })}
    </div>
  );
}
