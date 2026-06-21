import React from 'react';

if (typeof document !== 'undefined' && !document.getElementById('prt-avatar-css')) {
  const s = document.createElement('style');
  s.id = 'prt-avatar-css';
  s.textContent = `
.prt-avatar{ position:relative; display:inline-flex; align-items:center; justify-content:center;
  flex:none; border-radius:50%; overflow:hidden; background:var(--surface-3);
  color:var(--text-body); font-family:var(--font-sans); font-weight:var(--fw-semibold);
  font-size:var(--text-xs); line-height:1; user-select:none;
  width:28px; height:28px; box-shadow:0 0 0 1px var(--border-subtle) inset; }
.prt-avatar img{ width:100%; height:100%; object-fit:cover; display:block; }
.prt-avatar--bot{ border-radius:var(--radius-sm); }
.prt-avatar--xs{ width:20px; height:20px; font-size:var(--text-2xs); }
.prt-avatar--sm{ width:24px; height:24px; }
.prt-avatar--lg{ width:36px; height:36px; font-size:var(--text-base); }
.prt-avatar--xl{ width:48px; height:48px; font-size:var(--text-h4); }
.prt-avatar__status{ position:absolute; right:-1px; bottom:-1px; width:9px; height:9px; border-radius:50%;
  box-shadow:0 0 0 2px var(--surface-1); background:var(--text-subtle); }
.prt-avatar__status--online{ background:var(--state-open); }
.prt-avatar__status--away{ background:var(--state-warn); }

.prt-avatar-group{ display:inline-flex; }
.prt-avatar-group .prt-avatar{ box-shadow:0 0 0 2px var(--surface-1); margin-left:-8px; }
.prt-avatar-group .prt-avatar:first-child{ margin-left:0; }
.prt-avatar-group__more{ display:inline-flex; align-items:center; justify-content:center;
  width:28px; height:28px; margin-left:-8px; border-radius:50%; background:var(--surface-3);
  box-shadow:0 0 0 2px var(--surface-1); color:var(--text-muted); font-size:var(--text-2xs);
  font-weight:var(--fw-medium); }
`;
  document.head.appendChild(s);
}

const PALETTE = ['var(--blue-500)', 'var(--purple-500)', 'var(--green-500)', 'var(--amber-500)', 'var(--red-500)'];
function hueFor(str = '') {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}
function initials(name = '') {
  const parts = name.replace(/\[bot\]/, '').trim().split(/[\s\-_]+/).filter(Boolean);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || name.slice(0, 2).toUpperCase();
}

export function Avatar({ src, name = '', size = 'md', bot = false, status, className = '', ...rest }) {
  const cls = ['prt-avatar', size !== 'md' ? `prt-avatar--${size}` : '', bot ? 'prt-avatar--bot' : '', className].filter(Boolean).join(' ');
  const style = !src ? { background: bot ? 'var(--surface-3)' : hueFor(name), color: bot ? 'var(--text-body)' : '#fff' } : undefined;
  return (
    <span className={cls} style={style} title={name} {...rest}>
      {src ? <img src={src} alt={name} /> : initials(name)}
      {status && <span className={`prt-avatar__status prt-avatar__status--${status}`} />}
    </span>
  );
}

export function AvatarGroup({ users = [], size = 'md', max = 4 }) {
  const shown = users.slice(0, max);
  const extra = users.length - shown.length;
  return (
    <span className="prt-avatar-group">
      {shown.map((u, i) => <Avatar key={i} size={size} {...(typeof u === 'string' ? { name: u } : u)} />)}
      {extra > 0 && <span className="prt-avatar-group__more">+{extra}</span>}
    </span>
  );
}
