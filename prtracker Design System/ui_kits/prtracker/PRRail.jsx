/* prtracker UI kit — left rail: PR list ordered by time. */

function PRRail({ data, selectedId, onSelect }) {
  const { Avatar } = window.PrtrackerDesignSystem_2268ce;
  const [scope, setScope] = React.useState('open');

  let prs = data.prs.filter(p => scope === 'all' ? true : p.state === scope);
  // newest first — parse the "Nd" age into days
  prs = [...prs].sort((a, b) => parseInt(a.age) - parseInt(b.age));

  const scopes = [['open', 'Open'], ['all', 'All'], ['merged', 'Merged']];
  const rowRefs = React.useRef([]);

  const onKeyDown = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    if (!prs.length) return;
    const cur = prs.findIndex(p => p.repo + p.id === selectedId);
    let next = e.key === 'ArrowDown' ? cur + 1 : cur - 1;
    if (cur === -1) next = 0;
    next = Math.max(0, Math.min(prs.length - 1, next));
    onSelect(prs[next]);
    requestAnimationFrame(() => { const el = rowRefs.current[next]; if (el) el.focus(); });
  };

  return (
    <aside className="prt-rail">
      <div className="prt-rail__head">
        <div className="prt-rail__title">Pull requests</div>
        <div className="prt-rail__scopes">
          {scopes.map(([k, label]) => (
            <button key={k} className={'prt-rail__scope' + (scope === k ? ' is-active' : '')} onClick={() => setScope(k)}>{label}</button>
          ))}
        </div>
      </div>
      <div className="prt-rail__list" onKeyDown={onKeyDown}>
        {prs.map((pr, i) => {
          const sel = pr.repo + pr.id === selectedId;
          return (
            <button key={pr.repo + pr.id} ref={el => rowRefs.current[i] = el} className={'prt-railrow' + (sel ? ' is-selected' : '')} onClick={() => onSelect(pr)}>
              <span className={'prt-railrow__state prt-railrow__state--' + pr.state} aria-hidden="true" />
              <span className="prt-railrow__main">
                <span className="prt-railrow__title">{pr.title}</span>
                <span className="prt-railrow__meta">
                  <span className="prt-railrow__repo">{pr.repo}<span className="prt-prrow__num">#{pr.id}</span></span>
                  <span className="prt-railrow__age">{pr.age}</span>
                </span>
                <span className="prt-railrow__foot">
                  <Avatar name={pr.author} bot={pr.bot} size="xs" />
                  <span className="prt-railrow__author">{pr.author}</span>
                  <span className="prt-railrow__spacer" />
                  <span className="prt-railrow__stat"><i className="add">+{pr.adds}</i><i className="del">−{pr.dels}</i></span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

Object.assign(window, { PRRail });
