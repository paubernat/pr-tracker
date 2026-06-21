/* prtracker UI kit — slim top bar. */
import { Icon } from './ui.jsx';

function TopBar({ data, theme, onToggleTheme, onRefresh, railOpen, onToggleRail }) {
  const { Input, IconButton, Avatar } = window.PrtrackerDesignSystem_2268ce;
  const run = data.run;
  const runLabel = run && run.calls != null
    ? `${run.calls} ${run.calls === 1 ? 'summary' : 'summaries'}${run.cost ? ' · ' + run.cost : ''}`
    : `${(data.prs || []).length} PRs`;
  return (
    <header className="prt-topbar">
      <IconButton label={railOpen ? 'Hide pull requests' : 'Show pull requests'} variant="ghost" active={!railOpen} onClick={onToggleRail}>
        <Icon name={railOpen ? 'panel-left-close' : 'panel-left-open'} size={17} />
      </IconButton>
      <div className="prt-topbar__brand">
        <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
          <path d="M9 9.5 V22.5" stroke="var(--text-strong)" strokeWidth="2.4" strokeLinecap="round"/>
          <path d="M9 12.5 C9 18, 14 18.5, 18.5 18.5 L23 18.5" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" fill="none"/>
          <circle cx="9" cy="7.5" r="3" fill="none" stroke="var(--text-strong)" strokeWidth="2.4"/>
          <circle cx="9" cy="24.5" r="3" fill="none" stroke="var(--text-strong)" strokeWidth="2.4"/>
          <circle cx="25" cy="18.5" r="3" fill="var(--accent)"/>
        </svg>
        <span className="prt-topbar__name">prtracker</span>
        <span className="prt-topbar__org"><Icon name="chevron-right" size={13} />{data.org}</span>
      </div>
      <div className="prt-topbar__search">
        <Input iconLeft={<Icon name="search" size={15} />} placeholder="Search PRs, repos, authors…" />
      </div>
      <div className="prt-topbar__actions">
        <span className="prt-run" title={run && run.at ? `Last run ${run.at}` : 'No runs yet'}>
          <Icon name="sparkles" size={13} />
          {runLabel}
        </span>
        <IconButton label="Re-run all summaries" variant="ghost" onClick={onRefresh}><Icon name="refresh-cw" size={16} /></IconButton>
        <IconButton label="Toggle theme" variant="ghost" onClick={onToggleTheme}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
        </IconButton>
        <Avatar name="Pau Soler" size="sm" status="online" />
      </div>
    </header>
  );
}

export { TopBar };
