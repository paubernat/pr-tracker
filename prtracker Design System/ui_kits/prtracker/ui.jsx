/* prtracker UI kit — shared helpers (loaded via Babel; attaches to window). */

// Lucide icon wrapper. Renders a placeholder, then lucide swaps it for an <svg>.
function Icon({ name, size = 16, className = '', style = {} }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = `<i data-lucide="${name}"></i>`;
      window.lucide.createIcons({ attrs: { width: size, height: size, 'stroke-width': 1.75 } });
    }
  });
  return <span ref={ref} className={className} style={{ display: 'inline-flex', lineHeight: 0, ...style }} aria-hidden="true" />;
}

const STATE_LABEL = { open: 'Open', merged: 'Merged', closed: 'Closed', draft: 'Draft' };
const STATE_ICON = { open: 'git-pull-request-arrow', merged: 'git-merge', closed: 'git-pull-request-closed', draft: 'git-pull-request-draft' };

function StateBadge({ state, size = 'sm' }) {
  const { Badge } = window.PrtrackerDesignSystem_2268ce;
  return <Badge variant={state} size={size} icon={<Icon name={STATE_ICON[state]} size={size === 'md' ? 13 : 12} />}>{STATE_LABEL[state]}</Badge>;
}

// "+1,204 −38" diff stat with colored squares.
function DiffStat({ adds, dels, files }) {
  const total = adds + dels || 1;
  const ratio = Math.max(1, Math.round((adds / total) * 5));
  return (
    <span className="prt-diffstat" title={`${adds} additions, ${dels} deletions across ${files} files`}>
      <span className="prt-diffstat__add">+{adds.toLocaleString()}</span>
      <span className="prt-diffstat__del">−{dels.toLocaleString()}</span>
      <span className="prt-diffstat__bar">
        {[0,1,2,3,4].map(i => <i key={i} className={i < ratio ? 'on-add' : 'on-del'} />)}
      </span>
    </span>
  );
}

function Checks({ checks }) {
  if (!checks || (!checks.passed && !checks.failed && !checks.pending)) return null;
  if (checks.failed) return <span className="prt-checks fail"><Icon name="x" size={13} />{checks.failed} failing</span>;
  if (checks.pending) return <span className="prt-checks pend"><Icon name="clock" size={13} />{checks.pending} pending</span>;
  return <span className="prt-checks pass"><Icon name="check-check" size={13} />Checks passed</span>;
}

Object.assign(window, { Icon, StateBadge, DiffStat, Checks, STATE_LABEL });
