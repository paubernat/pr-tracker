/* @ds-bundle: {"format":3,"namespace":"PrtrackerDesignSystem_2268ce","components":[{"name":"Avatar","sourcePath":"components/display/Avatar.jsx"},{"name":"AvatarGroup","sourcePath":"components/display/Avatar.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Tabs","sourcePath":"components/display/Tabs.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"IconButton","sourcePath":"components/forms/IconButton.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"RadioGroup","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"Dialog","sourcePath":"components/overlay/Dialog.jsx"},{"name":"Dropdown","sourcePath":"components/overlay/Dropdown.jsx"},{"name":"Toast","sourcePath":"components/overlay/Toast.jsx"},{"name":"ToastViewport","sourcePath":"components/overlay/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/overlay/Tooltip.jsx"}],"sourceHashes":{"components/display/Avatar.jsx":"9737ad57eecd","components/display/Badge.jsx":"4bb86d150f8d","components/display/Card.jsx":"11593738a7c9","components/display/Tabs.jsx":"1e3ddd0c96b2","components/forms/Button.jsx":"b340925a4aea","components/forms/Checkbox.jsx":"8ce20ebd2e98","components/forms/IconButton.jsx":"dbf0bb36d8e7","components/forms/Input.jsx":"efb946c6499f","components/forms/Radio.jsx":"d025ddf34383","components/forms/Select.jsx":"294266079027","components/forms/Switch.jsx":"8007df7b33cb","components/forms/Textarea.jsx":"20311888b79d","components/overlay/Dialog.jsx":"0dcff4d69c9d","components/overlay/Dropdown.jsx":"38c65c067a8c","components/overlay/Toast.jsx":"f9e37d372fec","components/overlay/Tooltip.jsx":"ac043eeffef0","ui_kits/prtracker/AppShell.jsx":"6c0328ad0d4c","ui_kits/prtracker/DiffCenter.jsx":"f374f69c2c1e","ui_kits/prtracker/PRRail.jsx":"2094c0b77074","ui_kits/prtracker/Stages.jsx":"3447e40d53ec","ui_kits/prtracker/data.js":"decd18906614","ui_kits/prtracker/tweaks-panel.jsx":"6591467622ed","ui_kits/prtracker/ui.jsx":"2e55b99a0e59"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PrtrackerDesignSystem_2268ce = window.PrtrackerDesignSystem_2268ce || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/display/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
  for (let i = 0; i < str.length; i++) h = h * 31 + str.charCodeAt(i) >>> 0;
  return PALETTE[h % PALETTE.length];
}
function initials(name = '') {
  const parts = name.replace(/\[bot\]/, '').trim().split(/[\s\-_]+/).filter(Boolean);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || name.slice(0, 2).toUpperCase();
}
function Avatar({
  src,
  name = '',
  size = 'md',
  bot = false,
  status,
  className = '',
  ...rest
}) {
  const cls = ['prt-avatar', size !== 'md' ? `prt-avatar--${size}` : '', bot ? 'prt-avatar--bot' : '', className].filter(Boolean).join(' ');
  const style = !src ? {
    background: bot ? 'var(--surface-3)' : hueFor(name),
    color: bot ? 'var(--text-body)' : '#fff'
  } : undefined;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls,
    style: style,
    title: name
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name
  }) : initials(name), status && /*#__PURE__*/React.createElement("span", {
    className: `prt-avatar__status prt-avatar__status--${status}`
  }));
}
function AvatarGroup({
  users = [],
  size = 'md',
  max = 4
}) {
  const shown = users.slice(0, max);
  const extra = users.length - shown.length;
  return /*#__PURE__*/React.createElement("span", {
    className: "prt-avatar-group"
  }, shown.map((u, i) => /*#__PURE__*/React.createElement(Avatar, _extends({
    key: i,
    size: size
  }, typeof u === 'string' ? {
    name: u
  } : u))), extra > 0 && /*#__PURE__*/React.createElement("span", {
    className: "prt-avatar-group__more"
  }, "+", extra));
}
Object.assign(__ds_scope, { Avatar, AvatarGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
if (typeof document !== 'undefined' && !document.getElementById('prt-badge-css')) {
  const s = document.createElement('style');
  s.id = 'prt-badge-css';
  s.textContent = `
.prt-badge{ display:inline-flex; align-items:center; gap:5px; font-family:var(--font-sans);
  font-size:var(--text-2xs); font-weight:var(--fw-medium); line-height:1; white-space:nowrap;
  padding:4px 8px; border-radius:var(--radius-pill); border:1px solid transparent;
  --_c:var(--text-muted); --_bg:var(--surface-3); color:var(--_c); background:var(--_bg); }
.prt-badge svg{ width:12px; height:12px; }
.prt-badge--md{ font-size:var(--text-xs); padding:5px 10px; }
.prt-badge--square{ border-radius:var(--radius-xs); }
.prt-badge--outline{ background:transparent; border-color:currentColor; }
.prt-badge__dot{ width:6px; height:6px; border-radius:50%; background:currentColor; flex:none; }

.prt-badge--neutral{ --_c:var(--text-muted); --_bg:var(--surface-3); }
.prt-badge--open{ --_c:var(--state-open); --_bg:var(--state-open-soft); }
.prt-badge--merged{ --_c:var(--state-merged); --_bg:var(--state-merged-soft); }
.prt-badge--closed{ --_c:var(--state-closed); --_bg:var(--state-closed-soft); }
.prt-badge--draft{ --_c:var(--state-draft); --_bg:var(--state-draft-soft); }
.prt-badge--warn{ --_c:var(--state-warn); --_bg:var(--state-warn-soft); }
.prt-badge--info{ --_c:var(--accent-text); --_bg:var(--accent-soft); }
`;
  document.head.appendChild(s);
}
function Badge({
  children,
  variant = 'neutral',
  size = 'sm',
  dot = false,
  outline = false,
  square = false,
  icon = null,
  className = '',
  ...rest
}) {
  const cls = ['prt-badge', `prt-badge--${variant}`, size !== 'sm' ? `prt-badge--${size}` : '', outline ? 'prt-badge--outline' : '', square ? 'prt-badge--square' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "prt-badge__dot"
  }), icon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Card({
  children,
  variant = 'default',
  interactive = false,
  accent = false,
  header,
  footer,
  title,
  actions,
  tight = false,
  className = '',
  bodyClassName = '',
  ...rest
}) {
  const cls = ['prt-card', variant !== 'default' ? `prt-card--${variant}` : '', interactive ? 'prt-card--interactive' : '', accent ? 'prt-card--accent' : '', className].filter(Boolean).join(' ');
  const head = header || title || actions ? /*#__PURE__*/React.createElement("div", {
    className: "prt-card__header"
  }, title && /*#__PURE__*/React.createElement("span", {
    className: "prt-card__title"
  }, title), header, actions && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "prt-card__spacer"
  }), actions)) : null;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), head, /*#__PURE__*/React.createElement("div", {
    className: ['prt-card__body', tight ? 'prt-card__body--tight' : '', bodyClassName].filter(Boolean).join(' ')
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "prt-card__footer"
  }, footer));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/Tabs.jsx
try { (() => {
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
function Tabs({
  tabs = [],
  value,
  onChange,
  variant = 'underline',
  className = ''
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: ['prt-tabs', variant === 'pills' ? 'prt-tabs--pills' : '', className].filter(Boolean).join(' '),
    role: "tablist"
  }, tabs.map(t => {
    const tab = typeof t === 'string' ? {
      value: t,
      label: t
    } : t;
    const selected = value === tab.value;
    return /*#__PURE__*/React.createElement("button", {
      key: tab.value,
      role: "tab",
      "aria-selected": selected,
      className: "prt-tab",
      onClick: () => onChange && onChange(tab.value)
    }, tab.icon, tab.label, tab.count != null && /*#__PURE__*/React.createElement("span", {
      className: "prt-tab__count"
    }, tab.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Button({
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
  const cls = ['prt-btn', `prt-btn--${variant}`, size !== 'md' ? `prt-btn--${size}` : '', block ? 'prt-btn--block' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: cls,
    disabled: disabled || loading
  }, rest), loading && /*#__PURE__*/React.createElement("span", {
    className: "prt-btn__spin",
    "aria-hidden": "true"
  }), !loading && iconLeft, children != null && /*#__PURE__*/React.createElement("span", null, children), !loading && iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
if (typeof document !== 'undefined' && !document.getElementById('prt-checkbox-css')) {
  const s = document.createElement('style');
  s.id = 'prt-checkbox-css';
  s.textContent = `
.prt-check{ display:inline-flex; align-items:flex-start; gap:10px; cursor:pointer;
  font-size:var(--text-base); color:var(--text-body); user-select:none; line-height:1.4; }
.prt-check--disabled{ opacity:.5; cursor:not-allowed; }
.prt-check input{ position:absolute; opacity:0; width:0; height:0; }
.prt-check__box{ flex:none; width:18px; height:18px; margin-top:1px; border-radius:5px;
  border:1.5px solid var(--border-strong); background:var(--surface-inset);
  display:inline-flex; align-items:center; justify-content:center; color:var(--text-on-accent);
  transition:background var(--dur-fast) var(--ease-standard), border-color var(--dur-fast) var(--ease-standard); }
.prt-check__box svg{ width:12px; height:12px; opacity:0; transform:scale(.6);
  transition:opacity var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out); }
.prt-check:hover .prt-check__box{ border-color:var(--accent); }
.prt-check input:checked + .prt-check__box,
.prt-check input:indeterminate + .prt-check__box{ background:var(--accent); border-color:var(--accent); }
.prt-check input:checked + .prt-check__box svg{ opacity:1; transform:scale(1); }
.prt-check input:focus-visible + .prt-check__box{ box-shadow:var(--shadow-focus); }
.prt-check__bar{ width:9px; height:2px; border-radius:1px; background:currentColor; opacity:0; }
.prt-check input:indeterminate + .prt-check__box .prt-check__bar{ opacity:1; }
.prt-check input:indeterminate + .prt-check__box svg{ display:none; }
.prt-check__txt{ display:flex; flex-direction:column; gap:2px; }
.prt-check__desc{ font-size:var(--text-xs); color:var(--text-muted); }
`;
  document.head.appendChild(s);
}
const CheckMark = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "3.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M20 6 9 17l-5-5"
}));
function Checkbox({
  label,
  description,
  indeterminate = false,
  disabled = false,
  className = '',
  id,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);
  return /*#__PURE__*/React.createElement("label", {
    className: ['prt-check', disabled ? 'prt-check--disabled' : '', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    ref: ref,
    type: "checkbox",
    disabled: disabled,
    id: id
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "prt-check__box"
  }, /*#__PURE__*/React.createElement(CheckMark, null), /*#__PURE__*/React.createElement("span", {
    className: "prt-check__bar"
  })), (label || description) && /*#__PURE__*/React.createElement("span", {
    className: "prt-check__txt"
  }, label && /*#__PURE__*/React.createElement("span", null, label), description && /*#__PURE__*/React.createElement("span", {
    className: "prt-check__desc"
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
if (typeof document !== 'undefined' && !document.getElementById('prt-iconbtn-css')) {
  const s = document.createElement('style');
  s.id = 'prt-iconbtn-css';
  s.textContent = `
.prt-iconbtn{
  display:inline-flex; align-items:center; justify-content:center;
  cursor:pointer; border:1px solid transparent; background:transparent;
  color:var(--text-muted); border-radius:var(--radius-control);
  width:32px; height:32px; padding:0;
  transition:background var(--dur-fast) var(--ease-standard),
             color var(--dur-fast) var(--ease-standard),
             border-color var(--dur-fast) var(--ease-standard);
}
.prt-iconbtn:hover{ background:var(--surface-2); color:var(--text-strong); }
.prt-iconbtn:focus-visible{ outline:none; box-shadow:var(--shadow-focus); }
.prt-iconbtn[disabled]{ opacity:.4; cursor:not-allowed; pointer-events:none; }
.prt-iconbtn svg{ width:16px; height:16px; }
.prt-iconbtn--sm{ width:26px; height:26px; }
.prt-iconbtn--sm svg{ width:14px; height:14px; }
.prt-iconbtn--lg{ width:40px; height:40px; }
.prt-iconbtn--lg svg{ width:20px; height:20px; }
.prt-iconbtn--outline{ border-color:var(--border-default); background:var(--surface-1); }
.prt-iconbtn--outline:hover{ border-color:var(--border-strong); }
.prt-iconbtn--solid{ background:var(--surface-2); color:var(--text-strong); }
.prt-iconbtn--active{ background:var(--accent-soft); color:var(--accent-text); }
`;
  document.head.appendChild(s);
}
function IconButton({
  children,
  label,
  size = 'md',
  variant = 'ghost',
  active = false,
  disabled = false,
  className = '',
  ...rest
}) {
  const cls = ['prt-iconbtn', size !== 'md' ? `prt-iconbtn--${size}` : '', variant !== 'ghost' ? `prt-iconbtn--${variant}` : '', active ? 'prt-iconbtn--active' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    "aria-label": label,
    title: label,
    disabled: disabled
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
if (typeof document !== 'undefined' && !document.getElementById('prt-input-css')) {
  const s = document.createElement('style');
  s.id = 'prt-input-css';
  s.textContent = `
.prt-field{ display:flex; flex-direction:column; gap:6px; }
.prt-field__label{ font-size:var(--text-sm); font-weight:var(--fw-medium); color:var(--text-body); }
.prt-field__req{ color:var(--state-closed); margin-left:2px; }
.prt-field__hint{ font-size:var(--text-xs); color:var(--text-muted); }
.prt-field__hint--error{ color:var(--state-closed); }

.prt-input{
  display:flex; align-items:center; gap:8px;
  background:var(--surface-inset); border:1px solid var(--border-default);
  border-radius:var(--radius-control); height:36px; padding:0 12px;
  transition:border-color var(--dur-fast) var(--ease-standard),
             box-shadow var(--dur-fast) var(--ease-standard),
             background var(--dur-fast) var(--ease-standard);
}
.prt-input:hover{ border-color:var(--border-strong); }
.prt-input:focus-within{ border-color:var(--border-focus); box-shadow:var(--shadow-focus); }
.prt-input--error{ border-color:var(--state-closed); }
.prt-input--error:focus-within{ box-shadow:0 0 0 3px var(--state-closed-soft); }
.prt-input--disabled{ opacity:.5; pointer-events:none; }
.prt-input--sm{ height:30px; }
.prt-input--lg{ height:44px; }

.prt-input input{
  flex:1; min-width:0; border:none; outline:none; background:transparent;
  font-family:var(--font-sans); font-size:var(--text-base); color:var(--text-strong);
}
.prt-input--mono input{ font-family:var(--font-mono); font-size:var(--mono-base); }
.prt-input input::placeholder{ color:var(--text-subtle); }
.prt-input__adorn{ display:inline-flex; color:var(--text-subtle); flex:none; }
.prt-input__adorn svg{ width:16px; height:16px; }
`;
  document.head.appendChild(s);
}
function Input({
  label,
  hint,
  error,
  required = false,
  size = 'md',
  mono = false,
  iconLeft = null,
  iconRight = null,
  disabled = false,
  id,
  className = '',
  ...rest
}) {
  const fieldId = id || (label ? `prt-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const wrapCls = ['prt-input', size !== 'md' ? `prt-input--${size}` : '', mono ? 'prt-input--mono' : '', error ? 'prt-input--error' : '', disabled ? 'prt-input--disabled' : '', className].filter(Boolean).join(' ');
  const control = /*#__PURE__*/React.createElement("div", {
    className: wrapCls
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    className: "prt-input__adorn"
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    disabled: disabled,
    "aria-invalid": !!error
  }, rest)), iconRight && /*#__PURE__*/React.createElement("span", {
    className: "prt-input__adorn"
  }, iconRight));
  if (!label && !hint && !error) return control;
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "prt-field__label",
    htmlFor: fieldId
  }, label, required && /*#__PURE__*/React.createElement("span", {
    className: "prt-field__req"
  }, "*")), control, (error || hint) && /*#__PURE__*/React.createElement("span", {
    className: `prt-field__hint${error ? ' prt-field__hint--error' : ''}`
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Radio({
  label,
  description,
  disabled = false,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['prt-radio', disabled ? 'prt-radio--disabled' : '', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "prt-radio__dot"
  }), (label || description) && /*#__PURE__*/React.createElement("span", {
    className: "prt-radio__txt"
  }, label && /*#__PURE__*/React.createElement("span", null, label), description && /*#__PURE__*/React.createElement("span", {
    className: "prt-radio__desc"
  }, description)));
}
function RadioGroup({
  name,
  value,
  onChange,
  options = [],
  row = false,
  className = ''
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: ['prt-radio-group', row ? 'prt-radio-group--row' : '', className].filter(Boolean).join(' '),
    role: "radiogroup"
  }, options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement(Radio, {
      key: opt.value,
      name: name,
      value: opt.value,
      label: opt.label,
      description: opt.description,
      checked: value === opt.value,
      onChange: () => onChange && onChange(opt.value)
    });
  }));
}
Object.assign(__ds_scope, { Radio, RadioGroup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
if (typeof document !== 'undefined' && !document.getElementById('prt-select-css')) {
  const s = document.createElement('style');
  s.id = 'prt-select-css';
  s.textContent = `
.prt-select{ position:relative; display:flex; align-items:center;
  background:var(--surface-inset); border:1px solid var(--border-default);
  border-radius:var(--radius-control); height:36px;
  transition:border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard); }
.prt-select:hover{ border-color:var(--border-strong); }
.prt-select:focus-within{ border-color:var(--border-focus); box-shadow:var(--shadow-focus); }
.prt-select--sm{ height:30px; }
.prt-select select{
  appearance:none; -webkit-appearance:none; border:none; outline:none; background:transparent;
  font-family:var(--font-sans); font-size:var(--text-base); color:var(--text-strong);
  height:100%; width:100%; padding:0 34px 0 12px; cursor:pointer;
}
.prt-select select:disabled{ cursor:not-allowed; }
.prt-select__chev{ position:absolute; right:10px; pointer-events:none; color:var(--text-muted);
  display:inline-flex; }
.prt-select__chev svg{ width:16px; height:16px; }
.prt-select--disabled{ opacity:.5; }
`;
  document.head.appendChild(s);
}
const Chevron = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "m6 9 6 6 6-6"
}));
function Select({
  label,
  hint,
  options = [],
  size = 'md',
  disabled = false,
  id,
  className = '',
  children,
  ...rest
}) {
  const fieldId = id || (label ? `prt-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const cls = ['prt-select', size !== 'md' ? `prt-select--${size}` : '', disabled ? 'prt-select--disabled' : '', className].filter(Boolean).join(' ');
  const control = /*#__PURE__*/React.createElement("div", {
    className: cls
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fieldId,
    disabled: disabled
  }, rest), children || options.map(o => {
    const opt = typeof o === 'string' ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement("span", {
    className: "prt-select__chev"
  }, /*#__PURE__*/React.createElement(Chevron, null)));
  if (!label && !hint) return control;
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "prt-field__label",
    htmlFor: fieldId
  }, label), control, hint && /*#__PURE__*/React.createElement("span", {
    className: "prt-field__hint"
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
function Switch({
  label,
  size = 'md',
  disabled = false,
  className = '',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ['prt-switch', size !== 'md' ? `prt-switch--${size}` : '', disabled ? 'prt-switch--disabled' : '', className].filter(Boolean).join(' ')
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    disabled: disabled
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "prt-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-switch__thumb"
  })), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
if (typeof document !== 'undefined' && !document.getElementById('prt-textarea-css')) {
  const s = document.createElement('style');
  s.id = 'prt-textarea-css';
  s.textContent = `
.prt-textarea-wrap{
  background:var(--surface-inset); border:1px solid var(--border-default);
  border-radius:var(--radius-control); padding:10px 12px;
  transition:border-color var(--dur-fast) var(--ease-standard),
             box-shadow var(--dur-fast) var(--ease-standard);
}
.prt-textarea-wrap:hover{ border-color:var(--border-strong); }
.prt-textarea-wrap:focus-within{ border-color:var(--border-focus); box-shadow:var(--shadow-focus); }
.prt-textarea-wrap--error{ border-color:var(--state-closed); }
.prt-textarea-wrap textarea{
  display:block; width:100%; border:none; outline:none; background:transparent; resize:vertical;
  font-family:var(--font-sans); font-size:var(--text-base); line-height:var(--lh-normal);
  color:var(--text-strong); min-height:72px;
}
.prt-textarea-wrap--mono textarea{ font-family:var(--font-mono); font-size:var(--mono-base); line-height:var(--lh-code); }
.prt-textarea-wrap textarea::placeholder{ color:var(--text-subtle); }
.prt-textarea__foot{ display:flex; justify-content:flex-end; padding-top:6px;
  font-size:var(--text-2xs); color:var(--text-subtle); font-variant-numeric:tabular-nums; }
`;
  document.head.appendChild(s);
}
function Textarea({
  label,
  hint,
  error,
  mono = false,
  maxLength,
  value,
  id,
  className = '',
  ...rest
}) {
  const fieldId = id || (label ? `prt-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const wrapCls = ['prt-textarea-wrap', mono ? 'prt-textarea-wrap--mono' : '', error ? 'prt-textarea-wrap--error' : '', className].filter(Boolean).join(' ');
  const control = /*#__PURE__*/React.createElement("div", {
    className: wrapCls
  }, /*#__PURE__*/React.createElement("textarea", _extends({
    id: fieldId,
    value: value,
    maxLength: maxLength,
    "aria-invalid": !!error
  }, rest)), maxLength != null && value != null && /*#__PURE__*/React.createElement("div", {
    className: "prt-textarea__foot"
  }, String(value).length, " / ", maxLength));
  if (!label && !hint && !error) return control;
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "prt-field__label",
    htmlFor: fieldId
  }, label), control, (error || hint) && /*#__PURE__*/React.createElement("span", {
    className: `prt-field__hint${error ? ' prt-field__hint--error' : ''}`
  }, error || hint));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Dialog.jsx
try { (() => {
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
const XIcon = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18M6 6l12 12"
}));
function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  className = ''
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = e => {
      if (e.key === 'Escape') onClose && onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-dialog__scrim",
    onMouseDown: e => {
      if (e.target === e.currentTarget) onClose && onClose();
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: ['prt-dialog', size !== 'md' ? `prt-dialog--${size}` : '', className].filter(Boolean).join(' '),
    role: "dialog",
    "aria-modal": "true"
  }, (title || description) && /*#__PURE__*/React.createElement("div", {
    className: "prt-dialog__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-dialog__titles"
  }, title && /*#__PURE__*/React.createElement("span", {
    className: "prt-dialog__title"
  }, title), description && /*#__PURE__*/React.createElement("span", {
    className: "prt-dialog__desc"
  }, description)), /*#__PURE__*/React.createElement("button", {
    className: "prt-dialog__x",
    onClick: onClose,
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(XIcon, null))), children != null && /*#__PURE__*/React.createElement("div", {
    className: "prt-dialog__body"
  }, children), footer && /*#__PURE__*/React.createElement("div", {
    className: "prt-dialog__foot"
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Dropdown.jsx
try { (() => {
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
const Tick = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2.5",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M20 6 9 17l-5-5"
}));
function Dropdown({
  trigger,
  items = [],
  align = 'left',
  className = ''
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const onDoc = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = e => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return /*#__PURE__*/React.createElement("span", {
    className: ['prt-dd', className].filter(Boolean).join(' '),
    ref: ref
  }, /*#__PURE__*/React.createElement("span", {
    onClick: () => setOpen(o => !o)
  }, trigger), open && /*#__PURE__*/React.createElement("div", {
    className: `prt-dd__menu${align === 'right' ? ' prt-dd__menu--right' : ''}`,
    role: "menu"
  }, items.map((it, i) => {
    if (it.type === 'separator') return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "prt-dd__sep"
    });
    if (it.type === 'label') return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "prt-dd__label"
    }, it.label);
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      role: "menuitem",
      "aria-disabled": it.disabled || undefined,
      className: `prt-dd__item${it.danger ? ' prt-dd__item--danger' : ''}`,
      onClick: () => {
        if (it.disabled) return;
        it.onSelect && it.onSelect();
        setOpen(false);
      }
    }, it.icon, /*#__PURE__*/React.createElement("span", null, it.label), it.checked && /*#__PURE__*/React.createElement("span", {
      className: "prt-dd__check"
    }, /*#__PURE__*/React.createElement(Tick, null)), it.shortcut && /*#__PURE__*/React.createElement("span", {
      className: "prt-dd__shortcut"
    }, it.shortcut));
  })));
}
Object.assign(__ds_scope, { Dropdown });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Dropdown.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Toast.jsx
try { (() => {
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
  success: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 11.08V12a10 10 0 1 1-5.93-9.14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m22 4-10 10.01-3-3"
  })),
  error: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v4M12 16h.01"
  })),
  warn: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 9v4M12 17h.01"
  })),
  info: /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 16v-4M12 8h.01"
  }))
};
const XIcon = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round"
}, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18M6 6l12 12"
}));
function Toast({
  variant = 'info',
  title,
  message,
  action,
  onAction,
  onClose,
  icon,
  className = ''
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: ['prt-toast', `prt-toast--${variant}`, className].filter(Boolean).join(' '),
    role: "status"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-toast__icon"
  }, icon || ICONS[variant]), /*#__PURE__*/React.createElement("div", {
    className: "prt-toast__body"
  }, title && /*#__PURE__*/React.createElement("span", {
    className: "prt-toast__title"
  }, title), message && /*#__PURE__*/React.createElement("span", {
    className: "prt-toast__msg"
  }, message), action && /*#__PURE__*/React.createElement("button", {
    className: "prt-toast__action",
    onClick: onAction
  }, action)), onClose && /*#__PURE__*/React.createElement("button", {
    className: "prt-toast__x",
    onClick: onClose,
    "aria-label": "Dismiss"
  }, /*#__PURE__*/React.createElement(XIcon, null)));
}
function ToastViewport({
  children,
  placement = 'bottom-right'
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `prt-toast-vp prt-toast-vp--${placement}`
  }, children);
}
Object.assign(__ds_scope, { Toast, ToastViewport });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Toast.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Tooltip.jsx
try { (() => {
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
function Tooltip({
  children,
  content,
  side = 'top',
  kbd,
  delay = 120
}) {
  const [shown, setShown] = React.useState(false);
  const timer = React.useRef(null);
  const show = () => {
    timer.current = setTimeout(() => setShown(true), delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setShown(false);
  };
  return /*#__PURE__*/React.createElement("span", {
    className: "prt-tt",
    onMouseEnter: show,
    onMouseLeave: hide,
    onFocus: show,
    onBlur: hide
  }, children, content != null && /*#__PURE__*/React.createElement("span", {
    className: `prt-tt__pop prt-tt__pop--${side}${shown ? ' prt-tt__pop--shown' : ''}`,
    role: "tooltip"
  }, content, kbd && /*#__PURE__*/React.createElement("span", {
    className: "prt-tt__kbd"
  }, kbd)));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Tooltip.jsx", error: String((e && e.message) || e) }); }

// ui_kits/prtracker/AppShell.jsx
try { (() => {
/* prtracker UI kit — slim top bar. */

function TopBar({
  data,
  theme,
  onToggleTheme,
  onRefresh,
  railOpen,
  onToggleRail
}) {
  const {
    Input,
    IconButton,
    Avatar
  } = window.PrtrackerDesignSystem_2268ce;
  return /*#__PURE__*/React.createElement("header", {
    className: "prt-topbar"
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: railOpen ? 'Hide pull requests' : 'Show pull requests',
    variant: "ghost",
    active: !railOpen,
    onClick: onToggleRail
  }, /*#__PURE__*/React.createElement(Icon, {
    name: railOpen ? 'panel-left-close' : 'panel-left-open',
    size: 17
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-topbar__brand"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 32 32",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 9.5 V22.5",
    stroke: "var(--text-strong)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 12.5 C9 18, 14 18.5, 18.5 18.5 L23 18.5",
    stroke: "var(--accent)",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "7.5",
    r: "3",
    fill: "none",
    stroke: "var(--text-strong)",
    strokeWidth: "2.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "24.5",
    r: "3",
    fill: "none",
    stroke: "var(--text-strong)",
    strokeWidth: "2.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "25",
    cy: "18.5",
    r: "3",
    fill: "var(--accent)"
  })), /*#__PURE__*/React.createElement("span", {
    className: "prt-topbar__name"
  }, "prtracker"), /*#__PURE__*/React.createElement("span", {
    className: "prt-topbar__org"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 13
  }), data.org)), /*#__PURE__*/React.createElement("div", {
    className: "prt-topbar__search"
  }, /*#__PURE__*/React.createElement(Input, {
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 15
    }),
    placeholder: "Search PRs, repos, authors\u2026"
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-topbar__actions"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-run",
    title: `Last run ${data.run.at}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  }), data.run.calls, " summaries \xB7 ", data.run.cost), /*#__PURE__*/React.createElement(IconButton, {
    label: "Re-run all summaries",
    variant: "ghost",
    onClick: onRefresh
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "refresh-cw",
    size: 16
  })), /*#__PURE__*/React.createElement(IconButton, {
    label: "Toggle theme",
    variant: "ghost",
    onClick: onToggleTheme
  }, /*#__PURE__*/React.createElement(Icon, {
    name: theme === 'dark' ? 'sun' : 'moon',
    size: 16
  })), /*#__PURE__*/React.createElement(Avatar, {
    name: "Pau Soler",
    size: "sm",
    status: "online"
  })));
}
Object.assign(window, {
  TopBar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/prtracker/AppShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/prtracker/DiffCenter.jsx
try { (() => {
/* prtracker UI kit — center pane (stage 2).
 * One clip selector (⌘⇧4-style drag) feeds every AI action; a single
 * Code Actions menu runs Discuss / Summarize / Explain / Analyze at
 * chunk · file · files scope; inline GitHub-style comments with AI refine. */

const LEVELS = [['low', 'Low'], ['mid', 'Mid'], ['high', 'High']];
function pickLevel(v, level) {
  if (!v) return null;
  return typeof v === 'string' ? v : v[level] || v.mid;
}
function knownIn(lines, level) {
  return lines.map(l => window.PRT_INSIGHTS[l.c.trim()]).filter(Boolean).map(k => pickLevel(k.answer, level));
}
function explainSelection(lines, level) {
  const known = knownIn(lines, level);
  const frame = {
    low: 'In plain terms — ',
    mid: '',
    high: ''
  }[level];
  if (known.length) return frame + known.slice(0, 3).join(' ');
  const adds = lines.filter(l => l.t === 'add').length,
    dels = lines.filter(l => l.t === 'del').length;
  const real = lines.filter(l => l.c.trim()).map(l => l.c.trim());
  const lead = real[0] ? `\`${real[0]}\`${real.length > 1 ? ' …' : ''}` : 'this region';
  return `${frame}You clipped ${lines.length} line${lines.length === 1 ? '' : 's'} (${adds} added, ${dels} removed), starting at ${lead}. Nothing here looks behavior-changing on its own — it's declaration/config rather than logic.`;
}
function aiText(verb, scope, ctx, level) {
  const {
    file,
    files,
    lines
  } = ctx;
  if (scope === 'chunk') {
    const k = knownIn(lines, level);
    if (verb === 'explain') return explainSelection(lines, level);
    return k.length ? k.slice(0, 3).join(' ') : explainSelection(lines, level);
  }
  if (scope === 'file') {
    const base = pickLevel(file.summary, level);
    if (verb === 'explain') {
      const k = knownIn(file.hunks.flatMap(h => h.lines), level);
      return base + (k.length ? '\n\nLine by line: ' + k.join(' ') : '');
    }
    return base;
  }
  return files.map(f => `${f.path} — ${pickLevel(f.summary, level)}`).join('\n\n');
}
function refineComment(text, style) {
  const t = (text || '').trim() || 'This change looks reasonable to me.';
  switch (style) {
    case 'clearer':
      return 'To be clear: ' + t.charAt(0).toLowerCase() + t.slice(1);
    case 'specific':
      return t.replace(/[.!?]?$/, '') + ' — specifically around the lines changed in this hunk.';
    case 'friendly':
      return 'Nice work on this! ' + t;
    case 'shorter':
      return t.split(/[.!?]/)[0].trim() + '.';
    default:
      return t;
  }
}
function discussReply(q, pr, level) {
  const t = (q || '').toLowerCase();
  const head = pr.summary.split('.')[0];
  if (/best|better|alternativ|instead|option|should we|worth|recommend/.test(t)) {
    return {
      low: `This approach is reasonable. The main alternative would be to wait and group it with other dependency updates so they get tested together. For a single security-related change like this, doing it on its own is fine — just make sure there's an upper version limit so it can't drift later.`,
      mid: `It's a defensible choice. Realistic alternatives: (1) hold and batch it with the next dependency sweep so CI runs once, or (2) split the Python 3.10 floor bump into its own PR so a failure localizes cleanly. Given this is security-adjacent, I'd land it alone with a capped ceiling and a lock --check gate. Want me to draft that as a review note?`,
      high: `Defensible. Alternatives: batch with the next dep sweep (amortizes CI), or isolate the requires-python bump to bound blast radius. For a security-adjacent bump I'd land solo, cap the ceiling, gate on lock --check.`
    }[level];
  }
  if (/safe|risk|break|danger|fail|concern/.test(t)) {
    return {
      low: `The riskiest part is the Python version requirement going up to 3.10 — if anything that runs this still uses an older Python, it could stop working. Worth a quick check of your servers before merging.`,
      mid: `The two things I'd watch: the Python floor moving to 3.10 (breaks any 3.8/3.9 consumer), and the unbounded cryptography range. Neither is a blocker, but both are worth a line in your review. The pending deploy-image check should confirm the native wheel installs.`,
      high: `Risk surface: requires-python 3.10 transitive break + unbounded cryptography upper bound. Gate on the deploy-image build (native wheel) and a runtime matrix incl. your floor.`
    }[level];
  }
  return {
    low: `Big picture: ${head}. Nothing here looks dangerous — the main thing is to confirm everything that runs this is on a recent enough Python.`,
    mid: `Big picture: ${head}. The things I'd verify are the runtime/Python constraint and that the lockfile matches pyproject. Happy to dig into any specific file or line — just point me at it.`,
    high: `${head}. Watch the requires-python delta and lock/manifest coherence; the rest is mechanical.`
  }[level];
}

/* ---------- Code Actions menu ---------- */
function CodeActionsMenu({
  onRun
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const h = e => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open]);
  const verbs = [{
    key: 'discuss',
    label: 'Discuss',
    icon: 'messages-square'
  }, {
    key: 'summarize',
    label: 'Summarize changes',
    icon: 'sparkles'
  }, {
    key: 'explain',
    label: 'Explain',
    icon: 'text-search'
  }, {
    key: 'analyze',
    label: 'Analyze & suggest',
    icon: 'scan-search'
  }];
  const scopes = [['chunk', 'Chunk'], ['file', 'File'], ['files', 'Files']];
  return /*#__PURE__*/React.createElement("span", {
    className: "prt-ca-wrap",
    ref: ref
  }, /*#__PURE__*/React.createElement("button", {
    className: 'prt-aibtn prt-aibtn--dark' + (open ? ' is-open' : ''),
    onClick: () => setOpen(o => !o)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14
  }), "Code actions", /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 14
  })), open && /*#__PURE__*/React.createElement("div", {
    className: "prt-ca",
    role: "menu"
  }, verbs.map(v => /*#__PURE__*/React.createElement("div", {
    className: "prt-ca__row",
    key: v.key
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-ca__verb"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: v.icon,
    size: 15
  }), v.label), /*#__PURE__*/React.createElement("span", {
    className: "prt-ca__scopes"
  }, scopes.map(([s, lbl]) => /*#__PURE__*/React.createElement("button", {
    key: s,
    className: "prt-ca__scope",
    onClick: () => {
      setOpen(false);
      onRun(v.key, s);
    }
  }, lbl))))), /*#__PURE__*/React.createElement("button", {
    className: "prt-ca__deep",
    onClick: () => {
      setOpen(false);
      onRun('deep', 'files');
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "radar",
    size: 16
  }), /*#__PURE__*/React.createElement("span", {
    className: "prt-ca__deep-text"
  }, /*#__PURE__*/React.createElement("b", null, "Deep analysis"), /*#__PURE__*/React.createElement("span", null, "All files, in depth \u2014 tests, CI, rollout & cross-service impact")), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-ca__hint"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "crop",
    size: 12
  }), "\u201CChunk\u201D clips lines like \u2318\u21E74 \u2014 or right-click + drag the diff any time.")));
}

/* ---------- AI result banner (summarize / explain) ---------- */
function scopeLabel(scope, lines, file, files) {
  if (scope === 'chunk') return `${lines.length} clipped line${lines.length === 1 ? '' : 's'}`;
  if (scope === 'file') return file.path;
  return `${files.length} files`;
}
function AiResultBanner({
  result,
  file,
  files,
  level,
  setLevel,
  onAdd,
  onClose
}) {
  const lines = result.lines || [];
  const fileList = result.files || files;
  const text = aiText(result.verb, result.scope, {
    file,
    files: fileList,
    lines
  }, level);
  const title = (result.verb === 'summarize' ? 'Summary' : 'Explanation') + ' · ' + scopeLabel(result.scope, lines, file, fileList);
  const [added, setAdded] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-banner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-banner__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-banner__kicker"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: result.verb === 'summarize' ? 'sparkles' : 'text-search',
    size: 13
  }), title), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement("span", {
    className: "prt-banner__lvl-label"
  }, "Detail:"), /*#__PURE__*/React.createElement("div", {
    className: "prt-seg prt-seg--sm prt-seg--ai"
  }, LEVELS.map(([k, lbl]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'prt-seg__opt' + (level === k ? ' is-active' : ''),
    onClick: () => setLevel(k)
  }, lbl))), /*#__PURE__*/React.createElement("button", {
    className: "prt-banner__x",
    onClick: onClose,
    title: "Dismiss"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  }))), /*#__PURE__*/React.createElement("p", {
    className: "prt-banner__text prt-banner__text--multiline"
  }, text), /*#__PURE__*/React.createElement("div", {
    className: "prt-banner__foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "prt-msg__add",
    disabled: added,
    onClick: () => {
      setAdded(true);
      onAdd({
        file: result.scope === 'files' ? 'all files' : file.path,
        line: result.verb,
        lineCode: title,
        text
      });
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: added ? 'check' : 'plus',
    size: 12
  }), added ? 'Added to review' : 'Add to review')));
}

/* ---------- line-level Ask Claude ---------- */
function LineAsk({
  line,
  file,
  level,
  onAdd,
  onClose
}) {
  const {
    Button,
    Textarea
  } = window.PrtrackerDesignSystem_2268ce;
  const insight = window.PRT_INSIGHTS[line.c.trim()];
  const [q, setQ] = React.useState('');
  const [stage, setStage] = React.useState('ask');
  const [refined, setRefined] = React.useState(false);
  const [added, setAdded] = React.useState(false);
  const answer = refined ? pickLevel(insight && insight.refine, level) || pickLevel(insight && insight.answer, level) : pickLevel(insight && insight.answer, level) || `At a ${level} level: this line changes \`${line.c.trim()}\`. Check nothing downstream depends on the old behavior and that tests cover it.`;
  const suggestion = insight && insight.suggestion;
  const send = () => {
    setStage('thinking');
    setTimeout(() => setStage('answered'), 600);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-ask"
  }, stage === 'ask' && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__kicker"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  }), "Ask Claude about line ", line.n2 || line.n1), /*#__PURE__*/React.createElement(Textarea, {
    value: q,
    onChange: e => setQ(e.target.value),
    rows: 2,
    placeholder: "e.g. Is this safe to merge? What could break?"
  }), /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__actions"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__chips"
  }, ['What does this change?', 'What could break?', 'Suggest a safer version'].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    className: "prt-ask__chip",
    onClick: () => setQ(s)
  }, s))), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "prt-aibtn prt-aibtn--sm",
    onClick: send
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  }), "Ask"))), stage === 'thinking' && /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__thinking"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-ask__pulse"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14
  })), "Claude is reading the change\u2026"), stage === 'answered' && /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__msg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-ask__claude"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__body"
  }, /*#__PURE__*/React.createElement("p", {
    className: "prt-ask__text"
  }, answer), suggestion && /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__suggestion"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__suggestion-h"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "git-pull-request-arrow",
    size: 12
  }), "Suggested change"), /*#__PURE__*/React.createElement("code", null, suggestion)), /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__answer-actions"
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: added ? 'subtle' : 'primary',
    disabled: added,
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: added ? 'check' : 'plus',
      size: 13
    }),
    onClick: () => {
      setAdded(true);
      onAdd({
        file,
        line: line.n2 || line.n1,
        lineCode: line.c.trim(),
        text: answer,
        suggestion
      });
    }
  }, added ? 'Added to review' : 'Add to review'), !refined && /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "ghost",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "refresh-cw",
      size: 13
    }),
    onClick: () => setRefined(true)
  }, "Iterate"), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "ghost",
    onClick: onClose
  }, "Close")))));
}

/* ---------- inline comment composer (GitHub-style + AI refine) ---------- */
function InlineComment({
  line,
  file,
  onPost,
  onClose
}) {
  const {
    Button,
    Textarea,
    Dropdown
  } = window.PrtrackerDesignSystem_2268ce;
  const [val, setVal] = React.useState('');
  const [refining, setRefining] = React.useState(false);
  const refine = style => {
    setRefining(true);
    setTimeout(() => {
      setVal(v => refineComment(v, style));
      setRefining(false);
    }, 420);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-icmt"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-icmt__head"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-square-plus",
    size: 13
  }), "Comment on line ", line.n2 || line.n1), /*#__PURE__*/React.createElement(Textarea, {
    value: val,
    onChange: e => setVal(e.target.value),
    rows: 3,
    placeholder: "Leave a comment for the author\u2026"
  }), /*#__PURE__*/React.createElement("div", {
    className: "prt-icmt__actions"
  }, /*#__PURE__*/React.createElement(Dropdown, {
    trigger: /*#__PURE__*/React.createElement("button", {
      className: "prt-aibtn prt-aibtn--outline prt-aibtn--sm"
    }, refining ? /*#__PURE__*/React.createElement("span", {
      className: "prt-ask__pulse"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "sparkles",
      size: 13
    })) : /*#__PURE__*/React.createElement(Icon, {
      name: "sparkles",
      size: 13
    }), "Refine with AI", /*#__PURE__*/React.createElement(Icon, {
      name: "chevron-down",
      size: 13
    })),
    items: [{
      label: 'Make it clearer',
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "sparkles",
        size: 14
      }),
      onSelect: () => refine('clearer')
    }, {
      label: 'More specific',
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "sparkles",
        size: 14
      }),
      onSelect: () => refine('specific')
    }, {
      label: 'Friendlier tone',
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "sparkles",
        size: 14
      }),
      onSelect: () => refine('friendly')
    }, {
      label: 'Shorter',
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "sparkles",
        size: 14
      }),
      onSelect: () => refine('shorter')
    }]
  }), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "primary",
    disabled: !val.trim(),
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 13
    }),
    onClick: () => {
      onPost({
        author: 'Pau Soler',
        text: val
      });
    }
  }, "Add comment")));
}
function InlineThread({
  comments
}) {
  const {
    Avatar,
    Badge
  } = window.PrtrackerDesignSystem_2268ce;
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-ithread"
  }, comments.map((c, i) => /*#__PURE__*/React.createElement("div", {
    className: "prt-ithread__msg",
    key: i
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: c.author,
    size: "xs"
  }), /*#__PURE__*/React.createElement("div", {
    className: "prt-ithread__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ithread__head"
  }, /*#__PURE__*/React.createElement("b", null, c.author), /*#__PURE__*/React.createElement(Badge, {
    variant: "warn",
    size: "sm"
  }, "Pending")), /*#__PURE__*/React.createElement("p", null, c.text)))));
}

/* ---------- analyze inline note ---------- */
function AnalyzeNote({
  note
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-ask prt-ask--analyze"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__msg"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-ask__claude"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "scan-search",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-analyze-tag"
  }, "Analysis"), /*#__PURE__*/React.createElement("p", {
    className: "prt-ask__text"
  }, note.text), note.suggestion && /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__suggestion"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__suggestion-h"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "git-pull-request-arrow",
    size: 12
  }), "Suggested change"), /*#__PURE__*/React.createElement("code", null, note.suggestion)), /*#__PURE__*/React.createElement("div", {
    className: "prt-analyze-foot"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12
  }), "Added to review"))));
}

/* ---------- discussion panel ---------- */
function DiscussPanel({
  pr,
  level,
  scope,
  onAdd,
  onClose
}) {
  const {
    Textarea
  } = window.PrtrackerDesignSystem_2268ce;
  const selLines = scope && scope.type === 'selection' ? scope.lines.filter(l => l.c.trim()) : null;
  const intro = selLines ? `Looking at the ${scope.lines.length} line${scope.lines.length === 1 ? '' : 's'} you clipped. Ask me whether this is the right call, what you'd do instead, or anything risky.` : scope && scope.type === 'files' ? `I've read all ${window.PRT_DIFF.files.length} changed files in ${pr.repo}#${pr.id}. Ask me anything about the change as a whole.` : `I've read ${pr.repo}#${pr.id}. Ask me anything — whether this is the right approach, what you'd pick instead, or what's worth flagging.`;
  const [msgs, setMsgs] = React.useState([{
    role: 'claude',
    text: intro
  }]);
  const [val, setVal] = React.useState('');
  const [thinking, setThinking] = React.useState(false);
  const threadRef = React.useRef(null);
  React.useEffect(() => {
    if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight;
  }, [msgs, thinking]);
  const send = text => {
    const q = (text != null ? text : val).trim();
    if (!q) return;
    setMsgs(m => [...m, {
      role: 'user',
      text: q
    }]);
    setVal('');
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      setMsgs(m => [...m, {
        role: 'claude',
        text: discussReply(q, pr, level),
        canAdd: true
      }]);
    }, 700);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-discuss"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-discuss__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-banner__kicker"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "messages-square",
    size: 13
  }), "Discuss with Claude"), /*#__PURE__*/React.createElement("span", {
    className: "prt-discuss__lvl"
  }, selLines ? `${scope.lines.length} lines` : scope && scope.type === 'files' ? 'all files' : 'this file', " \xB7 ", level, " detail"), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement("button", {
    className: "prt-banner__x",
    onClick: onClose,
    title: "Close"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  }))), selLines && selLines.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "prt-discuss__context"
  }, selLines.slice(0, 4).map((l, i) => /*#__PURE__*/React.createElement("code", {
    key: i
  }, l.c.trim())), selLines.length > 4 && /*#__PURE__*/React.createElement("span", {
    className: "prt-discuss__more"
  }, "+", selLines.length - 4, " more")), /*#__PURE__*/React.createElement("div", {
    className: "prt-discuss__thread",
    ref: threadRef
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: 'prt-msg prt-msg--' + m.role
  }, m.role === 'claude' && /*#__PURE__*/React.createElement("span", {
    className: "prt-msg__av"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-msg__bubble"
  }, /*#__PURE__*/React.createElement("p", null, m.text), m.canAdd && /*#__PURE__*/React.createElement("button", {
    className: "prt-msg__add",
    onClick: () => onAdd({
      file: '—',
      line: 'discussion',
      lineCode: 'Discussion',
      text: m.text
    })
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 12
  }), "Add to review")))), thinking && /*#__PURE__*/React.createElement("div", {
    className: "prt-msg prt-msg--claude"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-msg__av"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-msg__bubble prt-msg__bubble--think"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-ask__pulse"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  })), "Thinking\u2026"))), /*#__PURE__*/React.createElement("div", {
    className: "prt-discuss__compose"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ask__chips"
  }, ['Is this the best option?', 'What would you do instead?', 'Anything risky here?'].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    className: "prt-ask__chip",
    onClick: () => send(s)
  }, s))), /*#__PURE__*/React.createElement("div", {
    className: "prt-discuss__inputrow"
  }, /*#__PURE__*/React.createElement(Textarea, {
    value: val,
    onChange: e => setVal(e.target.value),
    rows: 2,
    placeholder: "Ask Claude about this change\u2026"
  }), /*#__PURE__*/React.createElement("button", {
    className: "prt-aibtn",
    onClick: () => send()
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up",
    size: 15
  })))));
}

/* ---------- deep analysis result ---------- */
const DEEP_META = {
  error: {
    icon: 'octagon-alert',
    cls: 'error'
  },
  warn: {
    icon: 'triangle-alert',
    cls: 'warn'
  },
  info: {
    icon: 'info',
    cls: 'info'
  }
};
function DeepBanner({
  findings,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-banner prt-banner--deep"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-banner__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-banner__kicker"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "radar",
    size: 14
  }), "Deep analysis \xB7 ", findings.length, " findings \xB7 all files"), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement("span", {
    className: "prt-deep__added"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12
  }), "Added to review"), /*#__PURE__*/React.createElement("button", {
    className: "prt-banner__x",
    onClick: onClose,
    title: "Dismiss"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    className: "prt-deep__list"
  }, findings.map((f, i) => {
    const m = DEEP_META[f.severity] || DEEP_META.info;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: 'prt-deep__item prt-deep__item--' + m.cls
    }, /*#__PURE__*/React.createElement(Icon, {
      name: m.icon,
      size: 15
    }), /*#__PURE__*/React.createElement("div", {
      className: "prt-deep__body"
    }, /*#__PURE__*/React.createElement("span", {
      className: "prt-deep__file"
    }, f.file === '—' ? 'Cross-file' : f.file), /*#__PURE__*/React.createElement("p", null, f.text), f.suggestion && /*#__PURE__*/React.createElement("code", null, f.suggestion)));
  })));
}

/* ---------- chunk action menu (after a right-drag clip) ---------- */
function ChunkActionMenu({
  x,
  y,
  count,
  onPick,
  onClose
}) {
  React.useEffect(() => {
    const h = () => onClose();
    window.addEventListener('mousedown', h);
    return () => window.removeEventListener('mousedown', h);
  }, []);
  const items = [['analyze', 'scan-search', 'Analyze & suggest'], ['explain', 'text-search', 'Explain'], ['summarize', 'sparkles', 'Summarize'], ['discuss', 'messages-square', 'Discuss']];
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-chunkmenu",
    style: {
      left: x,
      top: y
    },
    onMouseDown: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-chunkmenu__h"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "crop",
    size: 12
  }), count, " line", count === 1 ? '' : 's', " clipped"), items.map(([k, ic, lbl]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "prt-chunkmenu__item",
    onClick: () => onPick(k)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 14
  }), lbl)));
}

/* ---------- diff line ---------- */
function DiffLine({
  line,
  idx,
  snipping,
  snipped,
  onAsk,
  onComment
}) {
  const cls = 'prt-dl prt-dl--' + line.t + (line.flagged ? ' is-flagged' : '') + (snipped ? ' is-snipped' : '');
  const sign = line.t === 'add' ? '+' : line.t === 'del' ? '−' : '';
  return /*#__PURE__*/React.createElement("div", {
    className: cls,
    "data-idx": idx
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-dl__g"
  }, line.n2 ?? line.n1 ?? ''), /*#__PURE__*/React.createElement("span", {
    className: "prt-dl__sign"
  }, sign), /*#__PURE__*/React.createElement("span", {
    className: "prt-dl__code"
  }, line.c || '\u00a0'), !snipping && /*#__PURE__*/React.createElement("span", {
    className: "prt-dl__tools"
  }, /*#__PURE__*/React.createElement("button", {
    className: "prt-dl__tool",
    title: "Comment on this line",
    onClick: e => {
      e.stopPropagation();
      onComment();
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-square-plus",
    size: 12
  })), /*#__PURE__*/React.createElement("button", {
    className: "prt-dl__tool",
    title: "Ask Claude about this line",
    onClick: e => {
      e.stopPropagation();
      onAsk();
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 12
  }))));
}
function DiffCenter({
  pr,
  level,
  setLevel,
  onAdd,
  hideHead
}) {
  const diff = window.PRT_DIFF;
  const [activePath, setActivePath] = React.useState(diff.files[0].path);
  const [display, setDisplay] = React.useState('minimal');
  const [openLine, setOpenLine] = React.useState(null);
  const [commentLine, setCommentLine] = React.useState(null);
  const [threads, setThreads] = React.useState({}); // key -> [comments]
  const [result, setResult] = React.useState(null); // summarize/explain banner
  const [deep, setDeep] = React.useState(null); // deep analysis findings
  const [discuss, setDiscuss] = React.useState(null);
  const [analyzedByFile, setAnalyzedByFile] = React.useState({});
  const [snipMode, setSnipMode] = React.useState(false);
  const [pendingVerb, setPendingVerb] = React.useState(null);
  const [marquee, setMarquee] = React.useState(null); // client coords {x0,y0,x1,y1}
  const [snippedIdx, setSnippedIdx] = React.useState([]);
  const [chunkMenu, setChunkMenu] = React.useState(null); // {x,y,lines} after a right-drag clip
  const [fileSelect, setFileSelect] = React.useState(null); // verb being run on picked files
  const [pickedFiles, setPickedFiles] = React.useState([]);
  const dragging = React.useRef(false);
  const startRef = React.useRef(null);
  const flatRef = React.useRef([]);
  const rdrag = React.useRef(false);
  const scrollRef = React.useRef(null);
  const fileRefs = React.useRef([]);
  const addedRef = React.useRef({});
  const codeRef = React.useRef(null);
  const file = diff.files.find(f => f.path === activePath) || diff.files[0];
  const resetAi = () => {
    setResult(null);
    setDeep(null);
    setDiscuss(null);
    setOpenLine(null);
    setCommentLine(null);
    setSnipMode(false);
    setMarquee(null);
    setSnippedIdx([]);
    setPendingVerb(null);
    setFileSelect(null);
  };
  React.useEffect(() => {
    resetAi();
  }, [activePath, pr]);

  // flat list of rendered lines (for clip selection)
  const groups = display === 'full' ? [{
    header: null,
    lines: file.full
  }] : file.hunks;
  const flat = [];
  groups.forEach(g => g.lines.forEach(line => flat.push(line)));
  flatRef.current = flat;
  const bandIdx = (yA, yB) => {
    const min = Math.min(yA, yB),
      max = Math.max(yA, yB),
      out = [];
    if (codeRef.current) codeRef.current.querySelectorAll('[data-idx]').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom >= min && r.top <= max) out.push(Number(el.getAttribute('data-idx')));
    });
    return out;
  };

  // Always-on RIGHT-click marquee (⌘⇧4 style): drag a box anywhere on the diff,
  // every line under it is marked, and on release a small action menu appears.
  React.useEffect(() => {
    const el = codeRef.current;
    if (!el) return;
    const onDown = e => {
      if (e.button !== 2) return; // right button only
      rdrag.current = true;
      startRef.current = {
        x: e.clientX,
        y: e.clientY
      };
      setChunkMenu(null);
      setMarquee({
        x0: e.clientX,
        y0: e.clientY,
        x1: e.clientX,
        y1: e.clientY
      });
      setSnippedIdx(bandIdx(e.clientY, e.clientY));
      e.preventDefault();
    };
    const onMove = e => {
      if (!rdrag.current) return;
      setMarquee({
        x0: startRef.current.x,
        y0: startRef.current.y,
        x1: e.clientX,
        y1: e.clientY
      });
      setSnippedIdx(bandIdx(startRef.current.y, e.clientY));
    };
    const onUp = e => {
      if (!rdrag.current) return;
      rdrag.current = false;
      const idxs = bandIdx(startRef.current.y, e.clientY);
      setMarquee(null);
      if (idxs.length) {
        setSnippedIdx(idxs);
        setChunkMenu({
          x: Math.min(e.clientX, window.innerWidth - 220),
          y: e.clientY,
          lines: idxs.map(i => flatRef.current[i]).filter(Boolean),
          anchor: Math.max.apply(null, idxs)
        });
      } else setSnippedIdx([]);
    };
    const onCtx = e => {
      e.preventDefault();
    };
    el.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    el.addEventListener('contextmenu', onCtx);
    return () => {
      el.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      el.removeEventListener('contextmenu', onCtx);
    };
  }, [activePath, display]);

  // ⌘⇧4-style marquee for the menu-driven (left-button) Chunk flow.
  const idxsInBand = (yA, yB) => bandIdx(yA, yB);
  const onPointerDown = e => {
    if (!snipMode) return;
    dragging.current = true;
    startRef.current = {
      x: e.clientX,
      y: e.clientY
    };
    setMarquee({
      x0: e.clientX,
      y0: e.clientY,
      x1: e.clientX,
      y1: e.clientY
    });
    setSnippedIdx(idxsInBand(e.clientY, e.clientY));
    try {
      codeRef.current.setPointerCapture(e.pointerId);
    } catch (x) {}
    e.preventDefault();
  };
  const onPointerMove = e => {
    if (!snipMode || !dragging.current) return;
    setMarquee({
      x0: startRef.current.x,
      y0: startRef.current.y,
      x1: e.clientX,
      y1: e.clientY
    });
    setSnippedIdx(idxsInBand(startRef.current.y, e.clientY));
  };
  const onPointerUp = e => {
    if (!snipMode || !dragging.current) return;
    dragging.current = false;
    const idxs = idxsInBand(startRef.current ? startRef.current.y : e.clientY, e.clientY);
    const lines = idxs.map(i => flat[i]).filter(Boolean);
    const verb = pendingVerb;
    setSnipMode(false);
    setMarquee(null);
    setPendingVerb(null);
    if (lines.length) applyVerb(verb, 'chunk', lines, Math.max.apply(null, idxs));else setSnippedIdx([]);
  };
  const applyVerb = (verb, scope, lines, anchor) => {
    if (verb === 'deep') {
      runDeep();
      return;
    }
    if (verb === 'discuss') {
      setDiscuss({
        type: scope === 'chunk' ? 'selection' : scope,
        lines,
        anchor
      });
      return;
    }
    if (verb === 'summarize' || verb === 'explain') {
      setResult({
        verb,
        scope,
        lines,
        anchor
      });
      return;
    }
    if (verb === 'analyze') runAnalyze(scope);
  };
  const runDeep = () => {
    const findings = window.PRT_DEEP || [];
    const nextAnalyzed = {};
    diff.files.forEach(f => {
      nextAnalyzed[f.path] = true;
    });
    setAnalyzedByFile(a => ({
      ...a,
      ...nextAnalyzed
    }));
    const seen = addedRef.current['deep' + pr.repo + pr.id] || (addedRef.current['deep' + pr.repo + pr.id] = new Set());
    let n = 0;
    findings.forEach((f, i) => {
      if (seen.has(i)) return;
      seen.add(i);
      n++;
      onAdd({
        file: f.file,
        line: 'deep',
        lineCode: 'Deep analysis',
        text: f.text,
        suggestion: f.suggestion,
        fromAnalyze: true
      });
    });
    setDeep(findings);
    if (window.PRT_TOAST) window.PRT_TOAST({
      variant: 'success',
      title: 'Deep analysis complete',
      message: `${n || findings.length} findings across all files added to the review.`
    });
  };
  const runAnalyze = (scope, filesArr) => {
    const targets = filesArr || (scope === 'files' ? diff.files : [file]);
    const nextAnalyzed = {
      ...analyzedByFile
    };
    let n = 0;
    targets.forEach(f => {
      nextAnalyzed[f.path] = true;
      const seen = addedRef.current[pr.repo + pr.id + f.path] || (addedRef.current[pr.repo + pr.id + f.path] = new Set());
      (f.analysis || []).forEach(a => {
        if (seen.has(a.key)) return;
        seen.add(a.key);
        n++;
        onAdd({
          file: f.path,
          line: a.line || '·',
          lineCode: a.key,
          text: a.text,
          suggestion: a.suggestion,
          fromAnalyze: true
        });
      });
    });
    setAnalyzedByFile(nextAnalyzed);
    if (window.PRT_TOAST) window.PRT_TOAST({
      variant: 'success',
      title: 'Analysis complete',
      message: `${n || 'No new'} note${n === 1 ? '' : 's'} added to the review${scope === 'files' ? ' across all files' : ''}.`
    });
  };
  const onRun = (verb, scope) => {
    resetAi();
    if (verb === 'deep') {
      runDeep();
      return;
    }
    if (scope === 'chunk') {
      setPendingVerb(verb);
      setSnipMode(true);
      return;
    }
    if (scope === 'files') {
      setFileSelect(verb);
      setPickedFiles(diff.files.map(f => f.path));
      return;
    }
    applyVerb(verb, 'file', file.hunks.flatMap(h => h.lines));
  };
  const togglePick = path => setPickedFiles(p => p.includes(path) ? p.filter(x => x !== path) : [...p, path]);
  const runFileSelect = () => {
    const verb = fileSelect;
    const picked = diff.files.filter(f => pickedFiles.includes(f.path));
    setFileSelect(null);
    if (!picked.length) return;
    if (verb === 'discuss') setDiscuss({
      type: 'files',
      lines: []
    });else if (verb === 'summarize' || verb === 'explain') setResult({
      verb,
      scope: 'files',
      lines: [],
      files: picked
    });else if (verb === 'analyze') runAnalyze('files', picked);
  };
  const VERB_LABEL = {
    discuss: 'Discuss',
    summarize: 'Summarize',
    explain: 'Explain',
    analyze: 'Analyze'
  };
  const postComment = (key, comment) => {
    setThreads(t => ({
      ...t,
      [key]: [...(t[key] || []), comment]
    }));
    setCommentLine(null);
    onAdd({
      file: file.path,
      line: comment.line,
      lineCode: 'Inline comment',
      text: comment.text
    });
  };
  const onFileKey = e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const cur = diff.files.findIndex(f => f.path === activePath);
    let next = e.key === 'ArrowDown' ? cur + 1 : cur - 1;
    next = Math.max(0, Math.min(diff.files.length - 1, next));
    const f = diff.files[next];
    if (fileSelect) togglePick(f.path);else setActivePath(f.path);
    requestAnimationFrame(() => {
      const el = fileRefs.current[next];
      if (el) el.focus();
    });
  };
  const analysisMap = analyzedByFile[activePath] ? Object.fromEntries((file.analysis || []).map(a => [a.key, a])) : {};
  let runningIdx = -1;

  // Bring a chunk result into view, inline below the clipped lines.
  React.useEffect(() => {
    const isChunk = result && result.scope === 'chunk' || discuss && discuss.type === 'selection';
    if (!isChunk) return;
    const sc = scrollRef.current;
    if (!sc) return;
    requestAnimationFrame(() => {
      const p = sc.querySelector('.prt-inline-ai');
      if (!p) return;
      const pr = p.getBoundingClientRect(),
        sr = sc.getBoundingClientRect();
      sc.scrollTop += pr.top - sr.top - 90;
    });
  }, [result, discuss]);
  return /*#__PURE__*/React.createElement("section", {
    className: "prt-center"
  }, (snipMode || fileSelect) && /*#__PURE__*/React.createElement("div", {
    className: "prt-scrim",
    onClick: () => {
      setSnipMode(false);
      setMarquee(null);
      setSnippedIdx([]);
      setPendingVerb(null);
      setFileSelect(null);
    }
  }), marquee && /*#__PURE__*/React.createElement("div", {
    className: "prt-marquee",
    style: {
      left: Math.min(marquee.x0, marquee.x1),
      top: Math.min(marquee.y0, marquee.y1),
      width: Math.abs(marquee.x1 - marquee.x0),
      height: Math.abs(marquee.y1 - marquee.y0)
    }
  }), chunkMenu && /*#__PURE__*/React.createElement(ChunkActionMenu, {
    x: chunkMenu.x,
    y: chunkMenu.y,
    count: chunkMenu.lines.length,
    onPick: verb => {
      const {
        lines,
        anchor
      } = chunkMenu;
      setChunkMenu(null);
      applyVerb(verb, 'chunk', lines, anchor);
    },
    onClose: () => {
      setChunkMenu(null);
      setSnippedIdx([]);
    }
  }), !hideHead && /*#__PURE__*/React.createElement("div", {
    className: "prt-center__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-center__titlerow"
  }, /*#__PURE__*/React.createElement(StateBadge, {
    state: pr.state
  }), /*#__PURE__*/React.createElement("h1", {
    className: "prt-center__title"
  }, pr.title)), /*#__PURE__*/React.createElement("div", {
    className: "prt-center__sub"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-detail__repo"
  }, pr.repo, /*#__PURE__*/React.createElement("span", {
    className: "prt-prrow__num"
  }, "#", pr.id)), /*#__PURE__*/React.createElement("span", {
    className: "prt-prrow__dot"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    className: "prt-center__branch"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "git-branch",
    size: 12
  }), pr.branch), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement(DiffStat, {
    adds: pr.adds,
    dels: pr.dels,
    files: diff.files.length
  }))), /*#__PURE__*/React.createElement("div", {
    className: "prt-center__work"
  }, /*#__PURE__*/React.createElement("aside", {
    className: 'prt-filebar' + (fileSelect ? ' is-spotlit' : ''),
    onKeyDown: onFileKey
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-filebar__h"
  }, fileSelect ? `${VERB_LABEL[fileSelect]} which files?` : `${diff.files.length} files changed`), diff.files.map((f, fi) => {
    const picked = pickedFiles.includes(f.path);
    return /*#__PURE__*/React.createElement("button", {
      key: f.path,
      ref: el => fileRefs.current[fi] = el,
      className: 'prt-filebar__item' + (!fileSelect && activePath === f.path ? ' is-active' : '') + (fileSelect && picked ? ' is-picked' : ''),
      onClick: () => fileSelect ? togglePick(f.path) : setActivePath(f.path),
      title: f.path
    }, fileSelect && /*#__PURE__*/React.createElement("span", {
      className: "prt-filebar__check"
    }, picked ? /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 11
    }) : null), /*#__PURE__*/React.createElement(Icon, {
      name: "file-code",
      size: 14
    }), /*#__PURE__*/React.createElement("span", {
      className: "prt-filebar__name"
    }, f.path), /*#__PURE__*/React.createElement("span", {
      className: "prt-filebar__stat"
    }, /*#__PURE__*/React.createElement("i", {
      className: "add"
    }, "+", f.adds), /*#__PURE__*/React.createElement("i", {
      className: "del"
    }, "\u2212", f.dels)));
  }), fileSelect && /*#__PURE__*/React.createElement("div", {
    className: "prt-fileselbar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-fileselbar__count"
  }, pickedFiles.length, " selected"), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement("button", {
    className: "prt-fileselbar__cancel",
    onClick: () => setFileSelect(null)
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "prt-aibtn prt-aibtn--sm",
    disabled: !pickedFiles.length,
    onClick: runFileSelect,
    style: !pickedFiles.length ? {
      opacity: 0.5,
      pointerEvents: 'none'
    } : undefined
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  }), "Run"))), /*#__PURE__*/React.createElement("div", {
    className: "prt-center__main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-toolbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-seg"
  }, /*#__PURE__*/React.createElement("button", {
    className: 'prt-seg__opt' + (display === 'minimal' ? ' is-active' : ''),
    onClick: () => setDisplay('minimal')
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "list-collapse",
    size: 13
  }), "Minimal"), /*#__PURE__*/React.createElement("button", {
    className: 'prt-seg__opt' + (display === 'full' ? ' is-active' : ''),
    onClick: () => setDisplay('full')
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "code",
    size: 13
  }), "All code")), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement(CodeActionsMenu, {
    onRun: onRun
  })), /*#__PURE__*/React.createElement("div", {
    className: 'prt-center__scroll' + (snipMode ? ' is-spotlit' : ''),
    ref: scrollRef
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-filepath"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "file-code",
    size: 14
  }), /*#__PURE__*/React.createElement("span", {
    className: "prt-filepath__path"
  }, file.path.split('/').map((seg, i, arr) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: "prt-filepath__sep"
  }, "/"), /*#__PURE__*/React.createElement("span", {
    className: i === arr.length - 1 ? 'prt-filepath__leaf' : 'prt-filepath__dir'
  }, seg)))), /*#__PURE__*/React.createElement("span", {
    className: "prt-filepath__stat"
  }, /*#__PURE__*/React.createElement("i", {
    className: "add"
  }, "+", file.adds), /*#__PURE__*/React.createElement("i", {
    className: "del"
  }, "\u2212", file.dels)), /*#__PURE__*/React.createElement("button", {
    className: "prt-filepath__copy",
    title: "Copy path",
    onClick: () => {
      try {
        navigator.clipboard.writeText(file.path);
      } catch (e) {}
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "copy",
    size: 13
  }))), result && result.scope !== 'chunk' && /*#__PURE__*/React.createElement(AiResultBanner, {
    result: result,
    file: file,
    files: diff.files,
    level: level,
    setLevel: setLevel,
    onAdd: onAdd,
    onClose: () => {
      setResult(null);
      setSnippedIdx([]);
    }
  }), deep && /*#__PURE__*/React.createElement(DeepBanner, {
    findings: deep,
    onClose: () => setDeep(null)
  }), discuss && discuss.type !== 'selection' && /*#__PURE__*/React.createElement(DiscussPanel, {
    pr: pr,
    level: level,
    scope: discuss,
    onAdd: onAdd,
    onClose: () => setDiscuss(null)
  }), snipMode && /*#__PURE__*/React.createElement("div", {
    className: "prt-banner prt-banner--instruct"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-banner__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-banner__kicker"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "crop",
    size: 13
  }), "Clip the lines to ", pendingVerb), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement("button", {
    className: "prt-banner__x",
    onClick: () => {
      setSnipMode(false);
      setMarquee(null);
      setSnippedIdx([]);
      setPendingVerb(null);
    },
    title: "Cancel"
  }, "Cancel")), /*#__PURE__*/React.createElement("span", {
    className: "prt-banner__hint"
  }, "Drag a box across the diff (left- or right-click) like \u2318\u21E74 \u2014 every line inside is marked, then Claude will ", pendingVerb, " it.")), /*#__PURE__*/React.createElement("div", {
    className: 'prt-diff__code' + (snipMode || marquee ? ' is-snipping' : ''),
    ref: codeRef,
    onPointerDown: onPointerDown,
    onPointerMove: onPointerMove,
    onPointerUp: onPointerUp,
    onContextMenu: e => {
      if (snipMode) e.preventDefault();
    }
  }, groups.map((group, gi) => /*#__PURE__*/React.createElement("div", {
    className: "prt-hunk",
    key: gi
  }, group.header && /*#__PURE__*/React.createElement("div", {
    className: "prt-hunk__header"
  }, group.header), group.lines.map((line, li) => {
    runningIdx += 1;
    const idx = runningIdx;
    const key = gi + '-' + li;
    const note = analysisMap[line.c.trim()];
    const snipped = snippedIdx.indexOf(idx) !== -1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: key
    }, /*#__PURE__*/React.createElement(DiffLine, {
      line: line,
      idx: idx,
      snipping: snipMode,
      snipped: snipped,
      onAsk: () => {
        setCommentLine(null);
        setOpenLine(openLine === key ? null : key);
      },
      onComment: () => {
        setOpenLine(null);
        setCommentLine(commentLine === key ? null : key);
      }
    }), threads[key] && /*#__PURE__*/React.createElement(InlineThread, {
      comments: threads[key]
    }), note && !snipMode && /*#__PURE__*/React.createElement(AnalyzeNote, {
      note: note
    }), result && result.scope === 'chunk' && result.anchor === idx && /*#__PURE__*/React.createElement("div", {
      className: "prt-inline-ai"
    }, /*#__PURE__*/React.createElement(AiResultBanner, {
      result: result,
      file: file,
      files: diff.files,
      level: level,
      setLevel: setLevel,
      onAdd: onAdd,
      onClose: () => {
        setResult(null);
        setSnippedIdx([]);
      }
    })), discuss && discuss.type === 'selection' && discuss.anchor === idx && /*#__PURE__*/React.createElement("div", {
      className: "prt-inline-ai"
    }, /*#__PURE__*/React.createElement(DiscussPanel, {
      pr: pr,
      level: level,
      scope: discuss,
      onAdd: onAdd,
      onClose: () => {
        setDiscuss(null);
        setSnippedIdx([]);
      }
    })), commentLine === key && !snipMode && /*#__PURE__*/React.createElement(InlineComment, {
      line: line,
      file: file.path,
      onPost: c => postComment(key, {
        ...c,
        line: line.n2 || line.n1
      }),
      onClose: () => setCommentLine(null)
    }), openLine === key && !snipMode && /*#__PURE__*/React.createElement(LineAsk, {
      line: line,
      file: file.path,
      level: level,
      onAdd: onAdd,
      onClose: () => setOpenLine(null)
    }));
  }))))))));
}
Object.assign(window, {
  DiffCenter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/prtracker/DiffCenter.jsx", error: String((e && e.message) || e) }); }

// ui_kits/prtracker/PRRail.jsx
try { (() => {
/* prtracker UI kit — left rail: PR list ordered by time. */

function PRRail({
  data,
  selectedId,
  onSelect
}) {
  const {
    Avatar
  } = window.PrtrackerDesignSystem_2268ce;
  const [scope, setScope] = React.useState('open');
  let prs = data.prs.filter(p => scope === 'all' ? true : p.state === scope);
  // newest first — parse the "Nd" age into days
  prs = [...prs].sort((a, b) => parseInt(a.age) - parseInt(b.age));
  const scopes = [['open', 'Open'], ['all', 'All'], ['merged', 'Merged']];
  const rowRefs = React.useRef([]);
  const onKeyDown = e => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    if (!prs.length) return;
    const cur = prs.findIndex(p => p.repo + p.id === selectedId);
    let next = e.key === 'ArrowDown' ? cur + 1 : cur - 1;
    if (cur === -1) next = 0;
    next = Math.max(0, Math.min(prs.length - 1, next));
    onSelect(prs[next]);
    requestAnimationFrame(() => {
      const el = rowRefs.current[next];
      if (el) el.focus();
    });
  };
  return /*#__PURE__*/React.createElement("aside", {
    className: "prt-rail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-rail__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-rail__title"
  }, "Pull requests"), /*#__PURE__*/React.createElement("div", {
    className: "prt-rail__scopes"
  }, scopes.map(([k, label]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: 'prt-rail__scope' + (scope === k ? ' is-active' : ''),
    onClick: () => setScope(k)
  }, label)))), /*#__PURE__*/React.createElement("div", {
    className: "prt-rail__list",
    onKeyDown: onKeyDown
  }, prs.map((pr, i) => {
    const sel = pr.repo + pr.id === selectedId;
    return /*#__PURE__*/React.createElement("button", {
      key: pr.repo + pr.id,
      ref: el => rowRefs.current[i] = el,
      className: 'prt-railrow' + (sel ? ' is-selected' : ''),
      onClick: () => onSelect(pr)
    }, /*#__PURE__*/React.createElement("span", {
      className: 'prt-railrow__state prt-railrow__state--' + pr.state,
      "aria-hidden": "true"
    }), /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__main"
    }, /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__title"
    }, pr.title), /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__meta"
    }, /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__repo"
    }, pr.repo, /*#__PURE__*/React.createElement("span", {
      className: "prt-prrow__num"
    }, "#", pr.id)), /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__age"
    }, pr.age)), /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__foot"
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: pr.author,
      bot: pr.bot,
      size: "xs"
    }), /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__author"
    }, pr.author), /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__spacer"
    }), /*#__PURE__*/React.createElement("span", {
      className: "prt-railrow__stat"
    }, /*#__PURE__*/React.createElement("i", {
      className: "add"
    }, "+", pr.adds), /*#__PURE__*/React.createElement("i", {
      className: "del"
    }, "\u2212", pr.dels)))));
  })));
}
Object.assign(window, {
  PRRail
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/prtracker/PRRail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/prtracker/Stages.jsx
try { (() => {
/* prtracker UI kit — the three stages of a review:
 * 1 Overview (summary + risks + per-file briefs) · 2 Files (DiffCenter) · 3 Review. */

function levelPick(v, level) {
  if (!v) return null;
  return typeof v === 'string' ? v : v[level] || v.mid;
}
const STEPS = [{
  key: 1,
  label: 'Overview',
  icon: 'scan-text'
}, {
  key: 2,
  label: 'Files',
  icon: 'file-diff'
}, {
  key: 3,
  label: 'Review',
  icon: 'message-square-text'
}];
function Stepper({
  step,
  onStep,
  reviewCount
}) {
  return /*#__PURE__*/React.createElement("nav", {
    className: "prt-stepper"
  }, STEPS.map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: s.key
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: 'prt-stepper__bar' + (step > s.key - 1 ? ' is-done' : '')
  }), /*#__PURE__*/React.createElement("button", {
    className: 'prt-step' + (step === s.key ? ' is-active' : '') + (step > s.key ? ' is-done' : ''),
    onClick: () => onStep(s.key)
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-step__dot"
  }, step > s.key ? /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }) : s.key), /*#__PURE__*/React.createElement("span", {
    className: "prt-step__label"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.icon,
    size: 14
  }), s.label), s.key === 3 && reviewCount > 0 && /*#__PURE__*/React.createElement("span", {
    className: "prt-step__count"
  }, reviewCount)))));
}

/* ---------- Stage 1: Overview ---------- */
const RISK_META = {
  error: {
    icon: 'octagon-alert',
    cls: 'error'
  },
  warn: {
    icon: 'triangle-alert',
    cls: 'warn'
  },
  info: {
    icon: 'info',
    cls: 'info'
  }
};
function OverviewStage({
  pr,
  level,
  onContinue
}) {
  const {
    Button
  } = window.PrtrackerDesignSystem_2268ce;
  const files = window.PRT_DIFF.files;
  const [openFile, setOpenFile] = React.useState(null);
  const totals = files.reduce((a, f) => ({
    adds: a.adds + f.adds,
    dels: a.dels + f.dels
  }), {
    adds: 0,
    dels: 0
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-overview"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ovblock"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ai__kicker"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13
  }), "What this PR does"), /*#__PURE__*/React.createElement("p", {
    className: "prt-prose"
  }, pr.summary)), pr.risks && pr.risks.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "prt-ovblock"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ai__kicker prt-ai__kicker--plain"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "scan-search",
    size: 13
  }), "Worth a look before you merge"), /*#__PURE__*/React.createElement("div", {
    className: "prt-risks"
  }, pr.risks.map((r, i) => {
    const m = RISK_META[r.level] || RISK_META.info;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: 'prt-risk prt-risk--' + m.cls
    }, /*#__PURE__*/React.createElement(Icon, {
      name: m.icon,
      size: 15
    }), /*#__PURE__*/React.createElement("span", null, r.text));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "prt-ovblock"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ov-fileshead"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ai__kicker prt-ai__kicker--plain"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "file-diff",
    size: 13
  }), "Files changed \xB7 ", files.length), /*#__PURE__*/React.createElement(DiffStat, {
    adds: totals.adds,
    dels: totals.dels,
    files: files.length
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-ovfiles"
  }, files.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.path,
    className: 'prt-ovfile' + (openFile === f.path ? ' is-open' : '')
  }, /*#__PURE__*/React.createElement("button", {
    className: "prt-ovfile__row",
    onClick: () => setOpenFile(openFile === f.path ? null : f.path)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 14,
    className: "prt-ovfile__chev"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "file-code",
    size: 14
  }), /*#__PURE__*/React.createElement("span", {
    className: "prt-ovfile__name"
  }, f.path), /*#__PURE__*/React.createElement("span", {
    className: "prt-ovfile__stat"
  }, /*#__PURE__*/React.createElement("i", {
    className: "add"
  }, "+", f.adds), /*#__PURE__*/React.createElement("i", {
    className: "del"
  }, "\u2212", f.dels))), openFile === f.path && /*#__PURE__*/React.createElement("div", {
    className: "prt-ovfile__brief"
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-ovfile__brief-kicker"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 12
  }), "What changed here"), /*#__PURE__*/React.createElement("p", null, levelPick(f.summary, level))))))), /*#__PURE__*/React.createElement("div", {
    className: "prt-ov-cta"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    iconRight: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-right",
      size: 15
    }),
    onClick: onContinue
  }, "Review the files")));
}

/* ---------- Stage 3: Review ---------- */
function ReviewStage({
  pr,
  review,
  onRemove,
  onSubmit,
  onBack
}) {
  const {
    Button,
    Textarea,
    RadioGroup,
    Avatar
  } = window.PrtrackerDesignSystem_2268ce;
  const items = review.filter(r => r.prId === pr.repo + pr.id);
  const [verdict, setVerdict] = React.useState('comment');
  const composed = React.useMemo(() => {
    let body = pr.suggestions;
    if (items.length) body += '\n\nFrom the diff:\n' + items.map(it => `• ${it.line !== 'discussion' ? 'L' + it.line + ' ' : ''}${it.file !== '—' ? it.file + ' — ' : ''}${it.suggestion || it.text}`).join('\n');
    return body;
  }, [pr, items]);
  const [draft, setDraft] = React.useState(composed);
  React.useEffect(() => {
    setDraft(composed);
  }, [composed]);
  return /*#__PURE__*/React.createElement("div", {
    className: "prt-review"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-review__col prt-review__col--comments"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ai__kicker prt-ai__kicker--plain"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "messages-square",
    size: 13
  }), "Comments \xB7 ", items.length), items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "prt-review__empty"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-square-dashed",
    size: 22
  }), /*#__PURE__*/React.createElement("p", null, "No drafted comments yet. Add them from the ", /*#__PURE__*/React.createElement("b", null, "Files"), " step \u2014 Ask, Analyze, or Discuss.")) : /*#__PURE__*/React.createElement("div", {
    className: "prt-review__items"
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    className: "prt-review__item",
    key: it.id
  }, /*#__PURE__*/React.createElement("span", {
    className: 'prt-review__item-tag' + (it.fromAnalyze ? ' is-analyze' : '')
  }, it.line === 'discussion' ? 'Discussion' : it.fromAnalyze ? 'Analysis' : 'L' + it.line), /*#__PURE__*/React.createElement("div", {
    className: "prt-review__item-body"
  }, it.file && it.file !== '—' && /*#__PURE__*/React.createElement("span", {
    className: "prt-review__item-file"
  }, it.file), /*#__PURE__*/React.createElement("p", null, it.suggestion || it.text)), /*#__PURE__*/React.createElement("button", {
    className: "prt-review__item-x",
    title: "Remove",
    onClick: () => onRemove(it.id)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 13
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "prt-review__col prt-review__col--final"
  }, /*#__PURE__*/React.createElement("div", {
    className: "prt-ai__kicker prt-ai__kicker--plain"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pen-line",
    size: 13
  }), "Final review"), /*#__PURE__*/React.createElement("div", {
    className: "prt-review__author"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Pau Soler",
    size: "xs"
  }), "Reviewing as ", /*#__PURE__*/React.createElement("b", null, "Pau\xA0Soler")), /*#__PURE__*/React.createElement(Textarea, {
    value: draft,
    onChange: e => setDraft(e.target.value),
    rows: 12
  }), /*#__PURE__*/React.createElement("div", {
    className: "prt-review__verdict"
  }, /*#__PURE__*/React.createElement(RadioGroup, {
    name: "verdict",
    value: verdict,
    onChange: setVerdict,
    options: [{
      value: 'comment',
      label: 'Comment',
      description: 'Leave feedback without explicit approval'
    }, {
      value: 'approve',
      label: 'Approve',
      description: 'Submit feedback and approve merging'
    }, {
      value: 'changes',
      label: 'Request changes',
      description: 'Feedback that must be addressed before merge'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    className: "prt-review__actions"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "arrow-left",
      size: 14
    }),
    onClick: onBack
  }, "Back to files"), /*#__PURE__*/React.createElement("span", {
    className: "prt-flex1"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    iconLeft: /*#__PURE__*/React.createElement(Icon, {
      name: "check-check",
      size: 15
    }),
    onClick: () => onSubmit(verdict, items.length)
  }, "Submit review"))));
}
Object.assign(window, {
  Stepper,
  OverviewStage,
  ReviewStage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/prtracker/Stages.jsx", error: String((e && e.message) || e) }); }

// ui_kits/prtracker/data.js
try { (() => {
/* prtracker UI kit — sample data.
 * Modeled on the real CLI output (lookiero/buying-recommendation#59) plus a
 * representative spread of PR types, states, authors and bots. */
window.PRT_DATA = {
  org: 'lookiero',
  run: {
    at: '2026-06-18 15:14',
    tokens: 18420,
    calls: 11,
    cost: '$0.21'
  },
  repos: [{
    name: 'buying-recommendation',
    open: 6
  }, {
    name: 'styling-engine',
    open: 3
  }, {
    name: 'web-checkout',
    open: 2
  }],
  prs: [{
    id: 59,
    repo: 'buying-recommendation',
    state: 'open',
    branch: 'renovate/google-auth-2.x-lockfile',
    title: 'Update dependency google-auth to v2.53.0',
    risks: [{
      level: 'warn',
      text: 'Raises the Python floor to 3.10 — any service or CI runner still on 3.8/3.9 could break.'
    }, {
      level: 'warn',
      text: 'cryptography has no upper version bound; a future major could land unannounced.'
    }, {
      level: 'info',
      text: '1 check still pending — the deploy image build.'
    }],
    author: 'renovate[bot]',
    bot: true,
    created: '2026-05-23',
    age: '26d',
    base: 'main',
    adds: 38,
    dels: 41,
    files: 2,
    labels: ['dependencies'],
    summary: 'Bumps google-auth from 2.47.0 to 2.53.0 in poetry.lock. Replaces the rsa dependency with cryptography (>=38.0.3), now added as a direct dependency, and drops rsa from the lockfile. Also raises the minimum Python for google-auth from 3.8 to 3.10 and adjusts platform markers for cffi and pycparser.',
    suggestions: 'Verify the Python floor (>=3.8 → >=3.10 on google-auth) is compatible with the project runtime — it could break 3.8/3.9 environments. Since rsa is swapped for cryptography, confirm nothing imports rsa directly and that the native cryptography wheel builds in the deploy/CI image. As this only touches poetry.lock, run `poetry lock --check` to confirm the lock is in sync with pyproject.toml and that the test suite passes.',
    checks: {
      passed: 4,
      failed: 0,
      pending: 1
    },
    inline: 2
  }, {
    id: 412,
    repo: 'buying-recommendation',
    state: 'open',
    branch: 'feat/size-affinity-v2',
    title: 'Add size-affinity scoring to the recommendation pipeline',
    risks: [{
      level: 'error',
      text: '1 check failing — unit tests on the empty-history scoring path.'
    }, {
      level: 'warn',
      text: 'Feature-store client opens a connection per call; may exhaust connections under load.'
    }, {
      level: 'info',
      text: 'Large change: +1,204 across 14 files — budget review time.'
    }],
    author: 'Pau Soler',
    bot: false,
    created: '2026-06-16',
    age: '2d',
    base: 'main',
    adds: 1204,
    dels: 38,
    files: 14,
    labels: ['feature', 'ml'],
    summary: 'Introduces a size-affinity scorer that blends historical fit feedback with garment measurements, exposed as a new stage in the ranking pipeline. Adds a feature store client, a scoring module, and wires the stage behind a config flag (SIZE_AFFINITY_ENABLED).',
    suggestions: 'The new feature-store client opens a connection per call — consider a pooled/singleton client to avoid exhausting connections under load. The scoring weights are hard-coded in scorer.py; pull them into config so they can be tuned without a deploy. Add a unit test covering the empty-history path, which currently falls through to a default score of 0.0 and may rank items unexpectedly.',
    checks: {
      passed: 6,
      failed: 1,
      pending: 0
    },
    inline: 4
  }, {
    id: 388,
    repo: 'styling-engine',
    state: 'draft',
    branch: 'spike/outfit-graph',
    title: 'Spike: outfit compatibility graph',
    risks: [{
      level: 'info',
      text: 'Draft / spike — no tests, hard-coded sample data. Not for merge yet.'
    }, {
      level: 'warn',
      text: 'In-memory adjacency dict will not scale past a few thousand SKUs.'
    }],
    author: 'Ana Ruiz',
    bot: false,
    created: '2026-06-12',
    age: '6d',
    base: 'main',
    adds: 642,
    dels: 4,
    files: 9,
    labels: ['spike'],
    summary: 'Early exploration of representing outfit compatibility as a weighted graph, with edges learned from co-purchase data. Not production-ready — no tests, hard-coded sample data.',
    suggestions: 'This is a spike, so the bar is lower, but before promoting it: extract the graph-build step from the notebook into a module, and replace the in-memory adjacency dict with a sparse matrix — the dense version will not scale past a few thousand SKUs.',
    checks: {
      passed: 0,
      failed: 0,
      pending: 0
    },
    inline: 0
  }, {
    id: 274,
    repo: 'web-checkout',
    state: 'open',
    branch: 'fix/tax-rounding',
    title: 'Fix tax rounding on multi-item baskets',
    risks: [{
      level: 'warn',
      text: 'No regression test yet for the exact 3-item basket from the bug report.'
    }, {
      level: 'info',
      text: 'Currency still uses float here — consider Decimal to avoid the next surprise.'
    }],
    author: 'Lee Park',
    bot: false,
    created: '2026-06-17',
    age: '1d',
    base: 'main',
    adds: 56,
    dels: 23,
    files: 3,
    labels: ['bug'],
    summary: 'Corrects a rounding error where per-line tax was rounded before summing, causing totals to drift by a cent on baskets with 3+ items. Switches to summing exact values then rounding once.',
    suggestions: 'Good fix. Add a regression test with the exact basket from the bug report (3 items, 21% VAT). Consider using Decimal rather than float for currency throughout this module to prevent the next rounding surprise.',
    checks: {
      passed: 5,
      failed: 0,
      pending: 0
    },
    inline: 1
  }, {
    id: 401,
    repo: 'styling-engine',
    state: 'open',
    branch: 'renovate/pin-numpy',
    title: 'Pin numpy to <2.0 for scorer compatibility',
    risks: [{
      level: 'info',
      text: 'Temporary pin — add a TODO linking the migration ticket so it does not stick.'
    }],
    author: 'renovate[bot]',
    bot: true,
    created: '2026-06-15',
    age: '3d',
    base: 'main',
    adds: 4,
    dels: 2,
    files: 1,
    labels: ['dependencies'],
    summary: 'Pins numpy below 2.0 because the scoring module relies on np.float_, removed in numpy 2.0. A stop-gap until the module is migrated.',
    suggestions: 'Fine as a temporary pin, but leave a TODO linking the migration ticket so it does not become permanent. numpy 2.x has real performance wins for the scorer.',
    checks: {
      passed: 3,
      failed: 0,
      pending: 0
    },
    inline: 0
  }, {
    id: 270,
    repo: 'web-checkout',
    state: 'merged',
    branch: 'chore/upgrade-vite-5',
    title: 'Upgrade Vite to 5.x',
    risks: [{
      level: 'info',
      text: 'Already merged — open for reference only.'
    }],
    author: 'Mira Okonkwo',
    bot: false,
    created: '2026-06-09',
    age: '9d',
    base: 'main',
    adds: 312,
    dels: 410,
    files: 6,
    labels: ['chore'],
    summary: 'Upgrades the checkout front-end to Vite 5, updates the build config and drops two now-redundant plugins.',
    suggestions: 'Clean upgrade. Double-check the legacy-browser build target still emits the expected polyfills after the plugin removal.',
    checks: {
      passed: 7,
      failed: 0,
      pending: 0
    },
    inline: 0
  }]
};

/* Diff for PR #59 — the example PR. Per file: level-keyed summary, the changed
 * hunks (minimal display), the full file (all-code display), and analyze notes. */
window.PRT_DIFF = {
  files: [{
    path: 'poetry.lock',
    lang: 'toml',
    adds: 36,
    dels: 39,
    summary: {
      low: 'This file pins the exact version of every library the project uses. The change updates Google\u2019s auth library to a newer version, swaps one security helper (rsa) for another (cryptography), and bumps the Python version it needs.',
      mid: 'Regenerated lockfile for the google-auth bump. The google-auth entry moves 2.47.0 \u2192 2.53.0 and its Python floor rises to >=3.10; the rsa dependency is dropped and cryptography (>=38.0.3) is pinned as a direct dependency. Platform markers for cffi and pycparser are refreshed.',
      high: 'Lockfile regen for google-auth 2.47\u219252.53: requires-python floor \u2192 >=3.10, rsa removed, cryptography>=38.0.3 promoted to a direct dependency, cffi/pycparser platform markers refreshed. Pure lock delta \u2014 reconcile with pyproject and re-run `poetry lock --check`.'
    },
    hunks: [{
      header: '@@ -1183,9 +1183,8 @@ name = "google-auth"',
      lines: [{
        t: 'ctx',
        n1: 1183,
        n2: 1183,
        c: '[[package]]'
      }, {
        t: 'del',
        n1: 1184,
        c: 'name = "google-auth"'
      }, {
        t: 'del',
        n1: 1185,
        c: 'version = "2.47.0"'
      }, {
        t: 'add',
        n2: 1184,
        c: 'name = "google-auth"'
      }, {
        t: 'add',
        n2: 1185,
        c: 'version = "2.53.0"'
      }, {
        t: 'ctx',
        n1: 1186,
        n2: 1186,
        c: 'description = "Google Authentication Library"'
      }, {
        t: 'del',
        n1: 1187,
        c: 'python-versions = ">=3.8"'
      }, {
        t: 'add',
        n2: 1187,
        c: 'python-versions = ">=3.10"'
      }]
    }, {
      header: '@@ -1201,11 +1200,12 @@ [package.dependencies]',
      lines: [{
        t: 'ctx',
        n1: 1201,
        n2: 1200,
        c: '[package.dependencies]'
      }, {
        t: 'ctx',
        n1: 1202,
        n2: 1201,
        c: 'cachetools = ">=2.0.0,<6.0"'
      }, {
        t: 'del',
        n1: 1203,
        c: 'rsa = ">=3.1.4,<5"'
      }, {
        t: 'add',
        n2: 1202,
        c: 'cryptography = ">=38.0.3"',
        flagged: true
      }, {
        t: 'ctx',
        n1: 1204,
        n2: 1203,
        c: 'pyasn1-modules = ">=0.2.1"'
      }]
    }],
    full: [{
      t: 'ctx',
      n2: 1178,
      c: '[[package]]'
    }, {
      t: 'ctx',
      n2: 1179,
      c: 'name = "cachetools"'
    }, {
      t: 'ctx',
      n2: 1180,
      c: 'version = "5.3.3"'
    }, {
      t: 'ctx',
      n2: 1181,
      c: 'description = "Extensible memoizing collections and decorators"'
    }, {
      t: 'ctx',
      n2: 1182,
      c: 'optional = false'
    }, {
      t: 'ctx',
      n2: 1183,
      c: ''
    }, {
      t: 'ctx',
      n2: 1184,
      c: '[[package]]'
    }, {
      t: 'del',
      n1: 1185,
      c: 'name = "google-auth"'
    }, {
      t: 'del',
      n1: 1186,
      c: 'version = "2.47.0"'
    }, {
      t: 'add',
      n2: 1185,
      c: 'name = "google-auth"'
    }, {
      t: 'add',
      n2: 1186,
      c: 'version = "2.53.0"'
    }, {
      t: 'ctx',
      n2: 1187,
      c: 'description = "Google Authentication Library"'
    }, {
      t: 'ctx',
      n2: 1188,
      c: 'optional = false'
    }, {
      t: 'del',
      n1: 1189,
      c: 'python-versions = ">=3.8"'
    }, {
      t: 'add',
      n2: 1189,
      c: 'python-versions = ">=3.10"'
    }, {
      t: 'ctx',
      n2: 1190,
      c: ''
    }, {
      t: 'ctx',
      n2: 1191,
      c: '[package.dependencies]'
    }, {
      t: 'ctx',
      n2: 1192,
      c: 'cachetools = ">=2.0.0,<6.0"'
    }, {
      t: 'del',
      n1: 1193,
      c: 'rsa = ">=3.1.4,<5"'
    }, {
      t: 'add',
      n2: 1193,
      c: 'cryptography = ">=38.0.3"',
      flagged: true
    }, {
      t: 'ctx',
      n2: 1194,
      c: 'pyasn1-modules = ">=0.2.1"'
    }, {
      t: 'ctx',
      n2: 1195,
      c: 'six = ">=1.9.0"'
    }, {
      t: 'ctx',
      n2: 1196,
      c: ''
    }, {
      t: 'ctx',
      n2: 1197,
      c: '[package.extras]'
    }, {
      t: 'ctx',
      n2: 1198,
      c: 'aiohttp = ["aiohttp (>=3.6.2,<4.0.0)", "requests (>=2.20.0,<3.0.0)"]'
    }, {
      t: 'ctx',
      n2: 1199,
      c: 'pyopenssl = ["pyopenssl (>=20.0.0)", "cryptography (>=38.0.3)"]'
    }],
    analysis: [{
      key: 'cryptography = ">=38.0.3"',
      text: 'Unbounded upper version range — a future cryptography major could land unannounced. Pin a ceiling you test against.',
      suggestion: 'cryptography = ">=38.0.3,<43"'
    }, {
      key: 'python-versions = ">=3.10"',
      text: 'Python floor rises 3.8 → 3.10. Confirm no service or CI runner in the org still targets 3.8/3.9 before merging.'
    }]
  }, {
    path: 'pyproject.toml',
    lang: 'toml',
    adds: 2,
    dels: 2,
    summary: {
      low: 'This is the project\u2019s shopping list of libraries. It asks for a newer Google auth library and adds the security library it now depends on.',
      mid: 'Mirrors the lockfile change in the project manifest: bumps the google-auth caret range and adds cryptography as an explicit dependency so the lock and manifest stay in sync.',
      high: 'Manifest delta mirroring the lock: google-auth caret \u2192 ^2.53.0, cryptography added as an explicit dep to keep lock/manifest coherent. No constraint conflicts introduced.'
    },
    hunks: [{
      header: '@@ -24,7 +24,7 @@ [tool.poetry.dependencies]',
      lines: [{
        t: 'ctx',
        n1: 24,
        n2: 24,
        c: 'python = "^3.10"'
      }, {
        t: 'del',
        n1: 25,
        c: 'google-auth = "^2.47.0"'
      }, {
        t: 'add',
        n2: 25,
        c: 'google-auth = "^2.53.0"'
      }, {
        t: 'add',
        n2: 26,
        c: 'cryptography = "^38.0.3"'
      }, {
        t: 'ctx',
        n1: 26,
        n2: 27,
        c: 'pydantic = "^2.6"'
      }]
    }],
    full: [{
      t: 'ctx',
      n2: 18,
      c: '[tool.poetry]'
    }, {
      t: 'ctx',
      n2: 19,
      c: 'name = "buying-recommendation"'
    }, {
      t: 'ctx',
      n2: 20,
      c: 'version = "3.4.0"'
    }, {
      t: 'ctx',
      n2: 21,
      c: ''
    }, {
      t: 'ctx',
      n2: 22,
      c: '[tool.poetry.dependencies]'
    }, {
      t: 'ctx',
      n2: 23,
      c: 'python = "^3.10"'
    }, {
      t: 'del',
      n1: 24,
      c: 'google-auth = "^2.47.0"'
    }, {
      t: 'add',
      n2: 24,
      c: 'google-auth = "^2.53.0"'
    }, {
      t: 'add',
      n2: 25,
      c: 'cryptography = "^38.0.3"'
    }, {
      t: 'ctx',
      n2: 26,
      c: 'pydantic = "^2.6"'
    }, {
      t: 'ctx',
      n2: 27,
      c: 'fastapi = "^0.110"'
    }, {
      t: 'ctx',
      n2: 28,
      c: 'numpy = "^1.26"'
    }, {
      t: 'ctx',
      n2: 29,
      c: ''
    }, {
      t: 'ctx',
      n2: 30,
      c: '[tool.poetry.group.dev.dependencies]'
    }, {
      t: 'ctx',
      n2: 31,
      c: 'pytest = "^8.1"'
    }, {
      t: 'ctx',
      n2: 32,
      c: 'ruff = "^0.3"'
    }],
    analysis: [{
      key: 'google-auth = "^2.53.0"',
      text: 'Caret range matches the lock. Add `poetry lock --check` to CI so a future manual edit can\u2019t drift the two apart.'
    }]
  }]
};

/* Canned "Ask Claude about this line" insights, keyed by trimmed line content.
 * answer/refine are keyed by knowledge level (low | mid | high) so the
 * knowledge control changes how technical the reply is. */
window.PRT_INSIGHTS = {
  'cryptography = ">=38.0.3"': {
    answer: {
      low: 'This swaps one security helper for another. The new one is usually built during install, so just make sure your setup can install it without errors. Leaving the version open-ended (no upper limit) means a future update could change things unexpectedly — safer to set a ceiling.',
      mid: 'This replaces the old rsa dependency. cryptography ships native wheels, so confirm the build image can install it — and that no module still does `import rsa`. The lower bound is fine, but an unbounded upper range can pull a future breaking major.',
      high: 'rsa→cryptography swap. cryptography ships native (Rust/C) wheels — verify manylinux/musllinux coverage for your deploy arch, else you fall back to a source build needing a Rust toolchain. Audit for residual `import rsa`. Unbounded upper bound risks an ABI/semver-major break; cap it.'
    },
    suggestion: 'cryptography = ">=38.0.3,<43"',
    refine: {
      low: 'If you want to play it safe, set the version range to match what you have already tested, and add a short note saying why.',
      mid: 'If you want to be stricter, pin to the range you actually test against in CI rather than the latest published major. Document the rationale in a comment.',
      high: 'Constrain to the CI-validated range; encode the ceiling rationale inline so the next bump has context. Consider renovate grouping so cryptography and pyca transitive deps move together.'
    }
  },
  'python-versions = ">=3.10"': {
    answer: {
      low: 'This says the library now needs Python 3.10 or newer. If anything you run still uses an older Python (3.8 or 3.9), it could stop working. Worth checking what version your servers use.',
      mid: 'google-auth raises its Python floor from 3.8 to 3.10. If any service or CI runner in this org still builds on 3.8/3.9, this transitively breaks them. Check your deploy base images and the `python` constraint in pyproject.toml.',
      high: 'google-auth bumps requires-python to >=3.10. Transitive constraint break for any 3.8/3.9 consumer in the graph. Reconcile against your base-image matrix and the project `python` caret; expect resolver failures downstream if a sibling service still targets 3.9.'
    },
    suggestion: null,
    refine: {
      low: 'A safe approach: move the servers to a newer Python first in a separate step, then do this update.',
      mid: 'Gate this behind a CI matrix that includes your lowest supported runtime, and bump base images first in a separate PR so the failure surface is isolated.',
      high: 'Stage it: land base-image/runtime bumps independently, run the full matrix incl. the floor, then merge this so a regression localizes cleanly.'
    }
  },
  'version = "2.53.0"': {
    answer: {
      low: 'The library is moving up several versions. The main real change for you is the security-helper swap mentioned elsewhere; the rest is mostly fixes.',
      mid: 'Six minor versions of google-auth (2.47 → 2.53). The headline change for you is the rsa → cryptography swap; the rest is bug fixes and typing improvements. No API you call appears to have changed signature.',
      high: '2.47→2.53. Material change is the crypto backend swap; remainder is bugfix/typing. No public signature drift on the credential paths this service uses — refresh/with_scopes unchanged.'
    },
    suggestion: null
  },
  'google-auth = "^2.53.0"': {
    answer: {
      low: 'This updates which version of the library the project asks for, matching the locked version. As long as the related security library is added too (it is, just below), this is consistent.',
      mid: 'The caret range allows any 2.x ≥ 2.53. That matches the lockfile, so `poetry lock --check` should pass. Just make sure cryptography is added in the same commit (it is, below) or the lock will drift.',
      high: 'Caret pins to >=2.53,<3. Consistent with the lock; `poetry lock --check` should be clean provided cryptography lands atomically (it does). No resolver ambiguity introduced.'
    },
    suggestion: null
  }
};

/* Deep analysis — a thorough, cross-file pass (the "deep clean").
 * Goes beyond per-line notes: tests, CI, rollout, cross-service impact. */
window.PRT_DEEP = [{
  file: 'poetry.lock',
  severity: 'warn',
  text: 'cryptography pulls a native (Rust/C) build. Pin a tested upper bound and cache the wheel in CI, or cold builds will slow the pipeline and a future major could break the image.',
  suggestion: 'cryptography = ">=38.0.3,<43"'
}, {
  file: 'pyproject.toml',
  severity: 'warn',
  text: 'No drift guard between lock and manifest. Add `poetry lock --check` to CI so a manual edit to either file fails fast instead of shipping a desynced dependency set.'
}, {
  file: '—',
  severity: 'error',
  text: 'No test exercises the auth path in this PR. The rsa → cryptography swap is only caught at runtime today — add a smoke test that builds default credentials and signs a token.'
}, {
  file: '—',
  severity: 'warn',
  text: 'Runtime floor moved to 3.10. Audit the deploy base image and every sibling service that imports this package before merge; a 3.9 consumer will fail to resolve.'
}, {
  file: '—',
  severity: 'info',
  text: 'Group future google-auth + pyca bumps with renovate so transitive crypto dependencies move together and get tested in one matrix run.'
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/prtracker/data.js", error: String((e && e.message) || e) }); }

// ui_kits/prtracker/tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/prtracker/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/prtracker/ui.jsx
try { (() => {
/* prtracker UI kit — shared helpers (loaded via Babel; attaches to window). */

// Lucide icon wrapper. Renders a placeholder, then lucide swaps it for an <svg>.
function Icon({
  name,
  size = 16,
  className = '',
  style = {}
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = `<i data-lucide="${name}"></i>`;
      window.lucide.createIcons({
        attrs: {
          width: size,
          height: size,
          'stroke-width': 1.75
        }
      });
    }
  });
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    className: className,
    style: {
      display: 'inline-flex',
      lineHeight: 0,
      ...style
    },
    "aria-hidden": "true"
  });
}
const STATE_LABEL = {
  open: 'Open',
  merged: 'Merged',
  closed: 'Closed',
  draft: 'Draft'
};
const STATE_ICON = {
  open: 'git-pull-request-arrow',
  merged: 'git-merge',
  closed: 'git-pull-request-closed',
  draft: 'git-pull-request-draft'
};
function StateBadge({
  state,
  size = 'sm'
}) {
  const {
    Badge
  } = window.PrtrackerDesignSystem_2268ce;
  return /*#__PURE__*/React.createElement(Badge, {
    variant: state,
    size: size,
    icon: /*#__PURE__*/React.createElement(Icon, {
      name: STATE_ICON[state],
      size: size === 'md' ? 13 : 12
    })
  }, STATE_LABEL[state]);
}

// "+1,204 −38" diff stat with colored squares.
function DiffStat({
  adds,
  dels,
  files
}) {
  const total = adds + dels || 1;
  const ratio = Math.max(1, Math.round(adds / total * 5));
  return /*#__PURE__*/React.createElement("span", {
    className: "prt-diffstat",
    title: `${adds} additions, ${dels} deletions across ${files} files`
  }, /*#__PURE__*/React.createElement("span", {
    className: "prt-diffstat__add"
  }, "+", adds.toLocaleString()), /*#__PURE__*/React.createElement("span", {
    className: "prt-diffstat__del"
  }, "\u2212", dels.toLocaleString()), /*#__PURE__*/React.createElement("span", {
    className: "prt-diffstat__bar"
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("i", {
    key: i,
    className: i < ratio ? 'on-add' : 'on-del'
  }))));
}
function Checks({
  checks
}) {
  if (!checks || !checks.passed && !checks.failed && !checks.pending) return null;
  if (checks.failed) return /*#__PURE__*/React.createElement("span", {
    className: "prt-checks fail"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 13
  }), checks.failed, " failing");
  if (checks.pending) return /*#__PURE__*/React.createElement("span", {
    className: "prt-checks pend"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 13
  }), checks.pending, " pending");
  return /*#__PURE__*/React.createElement("span", {
    className: "prt-checks pass"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check-check",
    size: 13
  }), "Checks passed");
}
Object.assign(window, {
  Icon,
  StateBadge,
  DiffStat,
  Checks,
  STATE_LABEL
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/prtracker/ui.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.AvatarGroup = __ds_scope.AvatarGroup;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.RadioGroup = __ds_scope.RadioGroup;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Dropdown = __ds_scope.Dropdown;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.ToastViewport = __ds_scope.ToastViewport;

__ds_ns.Tooltip = __ds_scope.Tooltip;

})();
