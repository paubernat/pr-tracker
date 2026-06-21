/* prtracker UI kit — center pane (stage 2).
 * One clip selector (⌘⇧4-style drag) feeds every AI action; a single
 * (ESM port — see import below.)
 * Code Actions menu runs Discuss / Summarize / Explain / Analyze at
 * chunk · file · files scope; inline GitHub-style comments with AI refine. */
import { Icon, StateBadge, DiffStat } from './ui.jsx';

const LEVELS = [['low', 'Low'], ['mid', 'Mid'], ['high', 'High']];
function pickLevel(v, level) { if (!v) return null; return typeof v === 'string' ? v : (v[level] || v.mid); }
function knownIn(lines, level) {
  return lines.map(l => window.PRT_INSIGHTS[l.c.trim()]).filter(Boolean).map(k => pickLevel(k.answer, level));
}
function explainSelection(lines, level) {
  const known = knownIn(lines, level);
  const frame = { low: 'In plain terms — ', mid: '', high: '' }[level];
  if (known.length) return frame + known.slice(0, 3).join(' ');
  const adds = lines.filter(l => l.t === 'add').length, dels = lines.filter(l => l.t === 'del').length;
  const real = lines.filter(l => l.c.trim()).map(l => l.c.trim());
  const lead = real[0] ? `\`${real[0]}\`${real.length > 1 ? ' …' : ''}` : 'this region';
  return `${frame}You clipped ${lines.length} line${lines.length === 1 ? '' : 's'} (${adds} added, ${dels} removed), starting at ${lead}. Nothing here looks behavior-changing on its own — it's declaration/config rather than logic.`;
}
function aiText(verb, scope, ctx, level) {
  const { file, files, lines } = ctx;
  if (scope === 'chunk') {
    const k = knownIn(lines, level);
    if (verb === 'explain') return explainSelection(lines, level);
    return k.length ? k.slice(0, 3).join(' ') : explainSelection(lines, level);
  }
  if (scope === 'file') {
    const base = pickLevel(file.summary, level);
    if (verb === 'explain') { const k = knownIn(file.hunks.flatMap(h => h.lines), level); return base + (k.length ? '\n\nLine by line: ' + k.join(' ') : ''); }
    return base;
  }
  return files.map(f => `${f.path} — ${pickLevel(f.summary, level)}`).join('\n\n');
}
function refineComment(text, style) {
  const t = (text || '').trim() || 'This change looks reasonable to me.';
  switch (style) {
    case 'clearer': return 'To be clear: ' + t.charAt(0).toLowerCase() + t.slice(1);
    case 'specific': return t.replace(/[.!?]?$/, '') + ' — specifically around the lines changed in this hunk.';
    case 'friendly': return 'Nice work on this! ' + t;
    case 'shorter': return t.split(/[.!?]/)[0].trim() + '.';
    default: return t;
  }
}
function discussReply(q, pr, level) {
  const t = (q || '').toLowerCase(); const head = pr.summary.split('.')[0];
  if (/best|better|alternativ|instead|option|should we|worth|recommend/.test(t)) {
    return { low: `This approach is reasonable. The main alternative would be to wait and group it with other dependency updates so they get tested together. For a single security-related change like this, doing it on its own is fine — just make sure there's an upper version limit so it can't drift later.`,
      mid: `It's a defensible choice. Realistic alternatives: (1) hold and batch it with the next dependency sweep so CI runs once, or (2) split the Python 3.10 floor bump into its own PR so a failure localizes cleanly. Given this is security-adjacent, I'd land it alone with a capped ceiling and a lock --check gate. Want me to draft that as a review note?`,
      high: `Defensible. Alternatives: batch with the next dep sweep (amortizes CI), or isolate the requires-python bump to bound blast radius. For a security-adjacent bump I'd land solo, cap the ceiling, gate on lock --check.` }[level];
  }
  if (/safe|risk|break|danger|fail|concern/.test(t)) {
    return { low: `The riskiest part is the Python version requirement going up to 3.10 — if anything that runs this still uses an older Python, it could stop working. Worth a quick check of your servers before merging.`,
      mid: `The two things I'd watch: the Python floor moving to 3.10 (breaks any 3.8/3.9 consumer), and the unbounded cryptography range. Neither is a blocker, but both are worth a line in your review. The pending deploy-image check should confirm the native wheel installs.`,
      high: `Risk surface: requires-python 3.10 transitive break + unbounded cryptography upper bound. Gate on the deploy-image build (native wheel) and a runtime matrix incl. your floor.` }[level];
  }
  return { low: `Big picture: ${head}. Nothing here looks dangerous — the main thing is to confirm everything that runs this is on a recent enough Python.`,
    mid: `Big picture: ${head}. The things I'd verify are the runtime/Python constraint and that the lockfile matches pyproject. Happy to dig into any specific file or line — just point me at it.`,
    high: `${head}. Watch the requires-python delta and lock/manifest coherence; the rest is mechanical.` }[level];
}

/* ---------- Code Actions menu ---------- */
function CodeActionsMenu({ onRun }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!open) return;
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h);
  }, [open]);
  const verbs = [
    { key: 'discuss', label: 'Discuss', icon: 'messages-square' },
    { key: 'summarize', label: 'Summarize changes', icon: 'sparkles' },
    { key: 'explain', label: 'Explain', icon: 'text-search' },
    { key: 'analyze', label: 'Analyze & suggest', icon: 'scan-search' },
  ];
  const scopes = [['chunk', 'Chunk'], ['file', 'File'], ['files', 'Files']];
  return (
    <span className="prt-ca-wrap" ref={ref}>
      <button className={'prt-aibtn prt-aibtn--dark' + (open ? ' is-open' : '')} onClick={() => setOpen(o => !o)}>
        <Icon name="sparkles" size={14} />Code actions<Icon name="chevron-down" size={14} />
      </button>
      {open && (
        <div className="prt-ca" role="menu">
          {verbs.map(v => (
            <div className="prt-ca__row" key={v.key}>
              <span className="prt-ca__verb"><Icon name={v.icon} size={15} />{v.label}</span>
              <span className="prt-ca__scopes">
                {scopes.map(([s, lbl]) => (
                  <button key={s} className="prt-ca__scope" onClick={() => { setOpen(false); onRun(v.key, s); }}>{lbl}</button>
                ))}
              </span>
            </div>
          ))}
          <button className="prt-ca__deep" onClick={() => { setOpen(false); onRun('deep', 'files'); }}>
            <Icon name="radar" size={16} />
            <span className="prt-ca__deep-text"><b>Deep analysis</b><span>All files, in depth — tests, CI, rollout &amp; cross-service impact</span></span>
            <Icon name="arrow-right" size={14} />
          </button>
          <div className="prt-ca__hint"><Icon name="crop" size={12} />“Chunk” clips lines like ⌘⇧4 — or right-click + drag the diff any time.</div>
        </div>
      )}
    </span>
  );
}

/* ---------- AI result banner (summarize / explain) ---------- */
function scopeLabel(scope, lines, file, files) {
  if (scope === 'chunk') return `${lines.length} clipped line${lines.length === 1 ? '' : 's'}`;
  if (scope === 'file') return file.path;
  return `${files.length} files`;
}
function AiResultBanner({ result, file, files, level, setLevel, onAdd, onClose }) {
  const lines = result.lines || [];
  const fileList = result.files || files;
  const text = aiText(result.verb, result.scope, { file, files: fileList, lines }, level);
  const title = (result.verb === 'summarize' ? 'Summary' : 'Explanation') + ' · ' + scopeLabel(result.scope, lines, file, fileList);
  const [added, setAdded] = React.useState(false);
  return (
    <div className="prt-banner">
      <div className="prt-banner__head">
        <span className="prt-banner__kicker"><Icon name={result.verb === 'summarize' ? 'sparkles' : 'text-search'} size={13} />{title}</span>
        <span className="prt-flex1" />
        <span className="prt-banner__lvl-label">Detail:</span>
        <div className="prt-seg prt-seg--sm prt-seg--ai">
          {LEVELS.map(([k, lbl]) => <button key={k} className={'prt-seg__opt' + (level === k ? ' is-active' : '')} onClick={() => setLevel(k)}>{lbl}</button>)}
        </div>
        <button className="prt-banner__x" onClick={onClose} title="Dismiss"><Icon name="x" size={14} /></button>
      </div>
      <p className="prt-banner__text prt-banner__text--multiline">{text}</p>
      <div className="prt-banner__foot">
        <button className="prt-msg__add" disabled={added}
          onClick={() => { setAdded(true); onAdd({ file: result.scope === 'files' ? 'all files' : file.path, line: result.verb, lineCode: title, text }); }}>
          <Icon name={added ? 'check' : 'plus'} size={12} />{added ? 'Added to review' : 'Add to review'}
        </button>
      </div>
    </div>
  );
}

/* ---------- line-level Ask Claude ---------- */
function LineAsk({ line, file, level, onAdd, onClose }) {
  const { Button, Textarea } = window.PrtrackerDesignSystem_2268ce;
  const insight = window.PRT_INSIGHTS[line.c.trim()];
  const [q, setQ] = React.useState('');
  const [stage, setStage] = React.useState('ask');
  const [refined, setRefined] = React.useState(false);
  const [added, setAdded] = React.useState(false);
  const answer = refined
    ? (pickLevel(insight && insight.refine, level) || pickLevel(insight && insight.answer, level))
    : (pickLevel(insight && insight.answer, level) || `At a ${level} level: this line changes \`${line.c.trim()}\`. Check nothing downstream depends on the old behavior and that tests cover it.`);
  const suggestion = insight && insight.suggestion;
  const send = () => { setStage('thinking'); setTimeout(() => setStage('answered'), 600); };
  return (
    <div className="prt-ask">
      {stage === 'ask' && (
        <div>
          <div className="prt-ask__kicker"><Icon name="sparkles" size={13} />Ask Claude about line {line.n2 || line.n1}</div>
          <Textarea value={q} onChange={e => setQ(e.target.value)} rows={2} placeholder="e.g. Is this safe to merge? What could break?" />
          <div className="prt-ask__actions">
            <div className="prt-ask__chips">
              {['What does this change?', 'What could break?', 'Suggest a safer version'].map(s => <button key={s} className="prt-ask__chip" onClick={() => setQ(s)}>{s}</button>)}
            </div>
            <span className="prt-flex1" />
            <Button size="sm" variant="ghost" onClick={onClose}>Cancel</Button>
            <button className="prt-aibtn prt-aibtn--sm" onClick={send}><Icon name="sparkles" size={13} />Ask</button>
          </div>
        </div>
      )}
      {stage === 'thinking' && <div className="prt-ask__thinking"><span className="prt-ask__pulse"><Icon name="sparkles" size={14} /></span>Claude is reading the change…</div>}
      {stage === 'answered' && (
        <div className="prt-ask__msg">
          <span className="prt-ask__claude"><Icon name="sparkles" size={14} /></span>
          <div className="prt-ask__body">
            <p className="prt-ask__text">{answer}</p>
            {suggestion && (
              <div className="prt-ask__suggestion">
                <div className="prt-ask__suggestion-h"><Icon name="git-pull-request-arrow" size={12} />Suggested change</div>
                <code>{suggestion}</code>
              </div>
            )}
            <div className="prt-ask__answer-actions">
              <Button size="sm" variant={added ? 'subtle' : 'primary'} disabled={added} iconLeft={<Icon name={added ? 'check' : 'plus'} size={13} />}
                onClick={() => { setAdded(true); onAdd({ file, line: line.n2 || line.n1, lineCode: line.c.trim(), text: answer, suggestion }); }}>
                {added ? 'Added to review' : 'Add to review'}
              </Button>
              {!refined && <Button size="sm" variant="ghost" iconLeft={<Icon name="refresh-cw" size={13} />} onClick={() => setRefined(true)}>Iterate</Button>}
              <span className="prt-flex1" />
              <Button size="sm" variant="ghost" onClick={onClose}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- inline comment composer (GitHub-style + AI refine) ---------- */
function InlineComment({ line, file, onPost, onClose }) {
  const { Button, Textarea, Dropdown } = window.PrtrackerDesignSystem_2268ce;
  const [val, setVal] = React.useState('');
  const [refining, setRefining] = React.useState(false);
  const refine = (style) => { setRefining(true); setTimeout(() => { setVal(v => refineComment(v, style)); setRefining(false); }, 420); };
  return (
    <div className="prt-icmt">
      <div className="prt-icmt__head"><Icon name="message-square-plus" size={13} />Comment on line {line.n2 || line.n1}</div>
      <Textarea value={val} onChange={e => setVal(e.target.value)} rows={3} placeholder="Leave a comment for the author…" />
      <div className="prt-icmt__actions">
        <Dropdown trigger={
          <button className="prt-aibtn prt-aibtn--outline prt-aibtn--sm">{refining ? <span className="prt-ask__pulse"><Icon name="sparkles" size={13} /></span> : <Icon name="sparkles" size={13} />}Refine with AI<Icon name="chevron-down" size={13} /></button>
        } items={[
          { label: 'Make it clearer', icon: <Icon name="sparkles" size={14} />, onSelect: () => refine('clearer') },
          { label: 'More specific', icon: <Icon name="sparkles" size={14} />, onSelect: () => refine('specific') },
          { label: 'Friendlier tone', icon: <Icon name="sparkles" size={14} />, onSelect: () => refine('friendly') },
          { label: 'Shorter', icon: <Icon name="sparkles" size={14} />, onSelect: () => refine('shorter') },
        ]} />
        <span className="prt-flex1" />
        <Button size="sm" variant="ghost" onClick={onClose}>Cancel</Button>
        <Button size="sm" variant="primary" disabled={!val.trim()} iconLeft={<Icon name="plus" size={13} />}
          onClick={() => { onPost({ author: 'Pau Soler', text: val }); }}>Add comment</Button>
      </div>
    </div>
  );
}

function InlineThread({ comments }) {
  const { Avatar, Badge } = window.PrtrackerDesignSystem_2268ce;
  return (
    <div className="prt-ithread">
      {comments.map((c, i) => (
        <div className="prt-ithread__msg" key={i}>
          <Avatar name={c.author} size="xs" />
          <div className="prt-ithread__body">
            <div className="prt-ithread__head"><b>{c.author}</b><Badge variant="warn" size="sm">Pending</Badge></div>
            <p>{c.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- analyze inline note ---------- */
function AnalyzeNote({ note }) {
  return (
    <div className="prt-ask prt-ask--analyze">
      <div className="prt-ask__msg">
        <span className="prt-ask__claude"><Icon name="scan-search" size={14} /></span>
        <div className="prt-ask__body">
          <div className="prt-analyze-tag">Analysis</div>
          <p className="prt-ask__text">{note.text}</p>
          {note.suggestion && (
            <div className="prt-ask__suggestion">
              <div className="prt-ask__suggestion-h"><Icon name="git-pull-request-arrow" size={12} />Suggested change</div>
              <code>{note.suggestion}</code>
            </div>
          )}
          <div className="prt-analyze-foot"><Icon name="check" size={12} />Added to review</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- discussion panel ---------- */
function DiscussPanel({ pr, level, scope, onAdd, onClose }) {
  const { Textarea } = window.PrtrackerDesignSystem_2268ce;
  const selLines = (scope && scope.type === 'selection') ? scope.lines.filter(l => l.c.trim()) : null;
  const intro = selLines
    ? `Looking at the ${scope.lines.length} line${scope.lines.length === 1 ? '' : 's'} you clipped. Ask me whether this is the right call, what you'd do instead, or anything risky.`
    : scope && scope.type === 'files'
      ? `I've read all ${window.PRT_DIFF.files.length} changed files in ${pr.repo}#${pr.id}. Ask me anything about the change as a whole.`
      : `I've read ${pr.repo}#${pr.id}. Ask me anything — whether this is the right approach, what you'd pick instead, or what's worth flagging.`;
  const [msgs, setMsgs] = React.useState([{ role: 'claude', text: intro }]);
  const [val, setVal] = React.useState('');
  const [thinking, setThinking] = React.useState(false);
  const threadRef = React.useRef(null);
  React.useEffect(() => { if (threadRef.current) threadRef.current.scrollTop = threadRef.current.scrollHeight; }, [msgs, thinking]);
  const send = (text) => {
    const q = (text != null ? text : val).trim(); if (!q) return;
    setMsgs(m => [...m, { role: 'user', text: q }]); setVal(''); setThinking(true);
    setTimeout(() => { setThinking(false); setMsgs(m => [...m, { role: 'claude', text: discussReply(q, pr, level), canAdd: true }]); }, 700);
  };
  return (
    <div className="prt-discuss">
      <div className="prt-discuss__head">
        <span className="prt-banner__kicker"><Icon name="messages-square" size={13} />Discuss with Claude</span>
        <span className="prt-discuss__lvl">{selLines ? `${scope.lines.length} lines` : scope && scope.type === 'files' ? 'all files' : 'this file'} · {level} detail</span>
        <span className="prt-flex1" />
        <button className="prt-banner__x" onClick={onClose} title="Close"><Icon name="x" size={14} /></button>
      </div>
      {selLines && selLines.length > 0 && (
        <div className="prt-discuss__context">
          {selLines.slice(0, 4).map((l, i) => <code key={i}>{l.c.trim()}</code>)}
          {selLines.length > 4 && <span className="prt-discuss__more">+{selLines.length - 4} more</span>}
        </div>
      )}
      <div className="prt-discuss__thread" ref={threadRef}>
        {msgs.map((m, i) => (
          <div key={i} className={'prt-msg prt-msg--' + m.role}>
            {m.role === 'claude' && <span className="prt-msg__av"><Icon name="sparkles" size={13} /></span>}
            <div className="prt-msg__bubble">
              <p>{m.text}</p>
              {m.canAdd && <button className="prt-msg__add" onClick={() => onAdd({ file: '—', line: 'discussion', lineCode: 'Discussion', text: m.text })}><Icon name="plus" size={12} />Add to review</button>}
            </div>
          </div>
        ))}
        {thinking && <div className="prt-msg prt-msg--claude"><span className="prt-msg__av"><Icon name="sparkles" size={13} /></span><div className="prt-msg__bubble prt-msg__bubble--think"><span className="prt-ask__pulse"><Icon name="sparkles" size={13} /></span>Thinking…</div></div>}
      </div>
      <div className="prt-discuss__compose">
        <div className="prt-ask__chips">
          {['Is this the best option?', 'What would you do instead?', 'Anything risky here?'].map(s => <button key={s} className="prt-ask__chip" onClick={() => send(s)}>{s}</button>)}
        </div>
        <div className="prt-discuss__inputrow">
          <Textarea value={val} onChange={e => setVal(e.target.value)} rows={2} placeholder="Ask Claude about this change…" />
          <button className="prt-aibtn" onClick={() => send()}><Icon name="arrow-up" size={15} /></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- deep analysis result ---------- */
const DEEP_META = { error: { icon: 'octagon-alert', cls: 'error' }, warn: { icon: 'triangle-alert', cls: 'warn' }, info: { icon: 'info', cls: 'info' } };
function DeepBanner({ findings, onClose }) {
  return (
    <div className="prt-banner prt-banner--deep">
      <div className="prt-banner__head">
        <span className="prt-banner__kicker"><Icon name="radar" size={14} />Deep analysis · {findings.length} findings · all files</span>
        <span className="prt-flex1" />
        <span className="prt-deep__added"><Icon name="check" size={12} />Added to review</span>
        <button className="prt-banner__x" onClick={onClose} title="Dismiss"><Icon name="x" size={14} /></button>
      </div>
      <div className="prt-deep__list">
        {findings.map((f, i) => {
          const m = DEEP_META[f.severity] || DEEP_META.info;
          return (
            <div key={i} className={'prt-deep__item prt-deep__item--' + m.cls}>
              <Icon name={m.icon} size={15} />
              <div className="prt-deep__body">
                <span className="prt-deep__file">{f.file === '—' ? 'Cross-file' : f.file}</span>
                <p>{f.text}</p>
                {f.suggestion && <code>{f.suggestion}</code>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- chunk action menu (after a right-drag clip) ---------- */
function ChunkActionMenu({ x, y, count, onPick, onClose }) {
  React.useEffect(() => { const h = () => onClose(); window.addEventListener('mousedown', h); return () => window.removeEventListener('mousedown', h); }, []);
  const items = [['analyze', 'scan-search', 'Analyze & suggest'], ['explain', 'text-search', 'Explain'], ['summarize', 'sparkles', 'Summarize'], ['discuss', 'messages-square', 'Discuss']];
  return (
    <div className="prt-chunkmenu" style={{ left: x, top: y }} onMouseDown={e => e.stopPropagation()}>
      <div className="prt-chunkmenu__h"><Icon name="crop" size={12} />{count} line{count === 1 ? '' : 's'} clipped</div>
      {items.map(([k, ic, lbl]) => (
        <button key={k} className="prt-chunkmenu__item" onClick={() => onPick(k)}><Icon name={ic} size={14} />{lbl}</button>
      ))}
    </div>
  );
}

/* ---------- diff line ---------- */
function DiffLine({ line, idx, snipping, snipped, onAsk, onComment }) {
  const cls = 'prt-dl prt-dl--' + line.t + (line.flagged ? ' is-flagged' : '') + (snipped ? ' is-snipped' : '');
  const sign = line.t === 'add' ? '+' : line.t === 'del' ? '−' : '';
  return (
    <div className={cls} data-idx={idx}>
      <span className="prt-dl__g">{line.n2 ?? line.n1 ?? ''}</span>
      <span className="prt-dl__sign">{sign}</span>
      <span className="prt-dl__code">{line.c || '\u00a0'}</span>
      {!snipping && (
        <span className="prt-dl__tools">
          <button className="prt-dl__tool" title="Comment on this line" onClick={(e) => { e.stopPropagation(); onComment(); }}><Icon name="message-square-plus" size={12} /></button>
          <button className="prt-dl__tool" title="Ask Claude about this line" onClick={(e) => { e.stopPropagation(); onAsk(); }}><Icon name="sparkles" size={12} /></button>
        </span>
      )}
    </div>
  );
}

function DiffCenter({ pr, level, setLevel, onAdd, hideHead }) {
  const diff = window.PRT_DIFF;
  const [activePath, setActivePath] = React.useState(diff.files[0].path);
  const [display, setDisplay] = React.useState('minimal');
  const [openLine, setOpenLine] = React.useState(null);
  const [commentLine, setCommentLine] = React.useState(null);
  const [threads, setThreads] = React.useState({});       // key -> [comments]
  const [result, setResult] = React.useState(null);        // summarize/explain banner
  const [deep, setDeep] = React.useState(null);            // deep analysis findings
  const [discuss, setDiscuss] = React.useState(null);
  const [analyzedByFile, setAnalyzedByFile] = React.useState({});
  const [snipMode, setSnipMode] = React.useState(false);
  const [pendingVerb, setPendingVerb] = React.useState(null);
  const [marquee, setMarquee] = React.useState(null);      // client coords {x0,y0,x1,y1}
  const [snippedIdx, setSnippedIdx] = React.useState([]);
  const [chunkMenu, setChunkMenu] = React.useState(null);  // {x,y,lines} after a right-drag clip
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

  const resetAi = () => { setResult(null); setDeep(null); setDiscuss(null); setOpenLine(null); setCommentLine(null); setSnipMode(false); setMarquee(null); setSnippedIdx([]); setPendingVerb(null); setFileSelect(null); };
  React.useEffect(() => { resetAi(); }, [activePath, pr]);

  // flat list of rendered lines (for clip selection)
  const groups = display === 'full' ? [{ header: null, lines: file.full }] : file.hunks;
  const flat = [];
  groups.forEach((g) => g.lines.forEach((line) => flat.push(line)));
  flatRef.current = flat;

  const bandIdx = (yA, yB) => {
    const min = Math.min(yA, yB), max = Math.max(yA, yB), out = [];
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
    const onDown = (e) => {
      if (e.button !== 2) return;            // right button only
      rdrag.current = true; startRef.current = { x: e.clientX, y: e.clientY };
      setChunkMenu(null); setMarquee({ x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY });
      setSnippedIdx(bandIdx(e.clientY, e.clientY)); e.preventDefault();
    };
    const onMove = (e) => {
      if (!rdrag.current) return;
      setMarquee({ x0: startRef.current.x, y0: startRef.current.y, x1: e.clientX, y1: e.clientY });
      setSnippedIdx(bandIdx(startRef.current.y, e.clientY));
    };
    const onUp = (e) => {
      if (!rdrag.current) return; rdrag.current = false;
      const idxs = bandIdx(startRef.current.y, e.clientY);
      setMarquee(null);
      if (idxs.length) { setSnippedIdx(idxs); setChunkMenu({ x: Math.min(e.clientX, window.innerWidth - 220), y: e.clientY, lines: idxs.map(i => flatRef.current[i]).filter(Boolean), anchor: Math.max.apply(null, idxs) }); }
      else setSnippedIdx([]);
    };
    const onCtx = (e) => { e.preventDefault(); };
    el.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    el.addEventListener('contextmenu', onCtx);
    return () => { el.removeEventListener('mousedown', onDown); window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); el.removeEventListener('contextmenu', onCtx); };
  }, [activePath, display]);

  // ⌘⇧4-style marquee for the menu-driven (left-button) Chunk flow.
  const idxsInBand = (yA, yB) => bandIdx(yA, yB);
  const onPointerDown = (e) => {
    if (!snipMode) return;
    dragging.current = true; startRef.current = { x: e.clientX, y: e.clientY };
    setMarquee({ x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY });
    setSnippedIdx(idxsInBand(e.clientY, e.clientY));
    try { codeRef.current.setPointerCapture(e.pointerId); } catch (x) {}
    e.preventDefault();
  };
  const onPointerMove = (e) => {
    if (!snipMode || !dragging.current) return;
    setMarquee({ x0: startRef.current.x, y0: startRef.current.y, x1: e.clientX, y1: e.clientY });
    setSnippedIdx(idxsInBand(startRef.current.y, e.clientY));
  };
  const onPointerUp = (e) => {
    if (!snipMode || !dragging.current) return; dragging.current = false;
    const idxs = idxsInBand(startRef.current ? startRef.current.y : e.clientY, e.clientY);
    const lines = idxs.map(i => flat[i]).filter(Boolean);
    const verb = pendingVerb;
    setSnipMode(false); setMarquee(null); setPendingVerb(null);
    if (lines.length) applyVerb(verb, 'chunk', lines, Math.max.apply(null, idxs));
    else setSnippedIdx([]);
  };

  const applyVerb = (verb, scope, lines, anchor) => {
    if (verb === 'deep') { runDeep(); return; }
    if (verb === 'discuss') { setDiscuss({ type: scope === 'chunk' ? 'selection' : scope, lines, anchor }); return; }
    if (verb === 'summarize' || verb === 'explain') { setResult({ verb, scope, lines, anchor }); return; }
    if (verb === 'analyze') runAnalyze(scope); 
  };

  const runDeep = () => {
    const findings = window.PRT_DEEP || [];
    const nextAnalyzed = {};
    diff.files.forEach(f => { nextAnalyzed[f.path] = true; });
    setAnalyzedByFile(a => ({ ...a, ...nextAnalyzed }));
    const seen = addedRef.current['deep' + pr.repo + pr.id] || (addedRef.current['deep' + pr.repo + pr.id] = new Set());
    let n = 0;
    findings.forEach((f, i) => { if (seen.has(i)) return; seen.add(i); n++; onAdd({ file: f.file, line: 'deep', lineCode: 'Deep analysis', text: f.text, suggestion: f.suggestion, fromAnalyze: true }); });
    setDeep(findings);
    if (window.PRT_TOAST) window.PRT_TOAST({ variant: 'success', title: 'Deep analysis complete', message: `${n || findings.length} findings across all files added to the review.` });
  };

  const runAnalyze = (scope, filesArr) => {
    const targets = filesArr || (scope === 'files' ? diff.files : [file]);
    const nextAnalyzed = { ...analyzedByFile };
    let n = 0;
    targets.forEach(f => {
      nextAnalyzed[f.path] = true;
      const seen = addedRef.current[pr.repo + pr.id + f.path] || (addedRef.current[pr.repo + pr.id + f.path] = new Set());
      (f.analysis || []).forEach(a => { if (seen.has(a.key)) return; seen.add(a.key); n++; onAdd({ file: f.path, line: a.line || '·', lineCode: a.key, text: a.text, suggestion: a.suggestion, fromAnalyze: true }); });
    });
    setAnalyzedByFile(nextAnalyzed);
    if (window.PRT_TOAST) window.PRT_TOAST({ variant: 'success', title: 'Analysis complete', message: `${n || 'No new'} note${n === 1 ? '' : 's'} added to the review${scope === 'files' ? ' across all files' : ''}.` });
  };

  const onRun = (verb, scope) => {
    resetAi();
    if (verb === 'deep') { runDeep(); return; }
    if (scope === 'chunk') { setPendingVerb(verb); setSnipMode(true); return; }
    if (scope === 'files') { setFileSelect(verb); setPickedFiles(diff.files.map(f => f.path)); return; }
    applyVerb(verb, 'file', file.hunks.flatMap(h => h.lines));
  };

  const togglePick = (path) => setPickedFiles(p => p.includes(path) ? p.filter(x => x !== path) : [...p, path]);
  const runFileSelect = () => {
    const verb = fileSelect;
    const picked = diff.files.filter(f => pickedFiles.includes(f.path));
    setFileSelect(null);
    if (!picked.length) return;
    if (verb === 'discuss') setDiscuss({ type: 'files', lines: [] });
    else if (verb === 'summarize' || verb === 'explain') setResult({ verb, scope: 'files', lines: [], files: picked });
    else if (verb === 'analyze') runAnalyze('files', picked);
  };
  const VERB_LABEL = { discuss: 'Discuss', summarize: 'Summarize', explain: 'Explain', analyze: 'Analyze' };

  const postComment = (key, comment) => {
    setThreads(t => ({ ...t, [key]: [...(t[key] || []), comment] }));
    setCommentLine(null);
    onAdd({ file: file.path, line: comment.line, lineCode: 'Inline comment', text: comment.text });
  };

  const onFileKey = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const cur = diff.files.findIndex(f => f.path === activePath);
    let next = e.key === 'ArrowDown' ? cur + 1 : cur - 1;
    next = Math.max(0, Math.min(diff.files.length - 1, next));
    const f = diff.files[next];
    if (fileSelect) togglePick(f.path); else setActivePath(f.path);
    requestAnimationFrame(() => { const el = fileRefs.current[next]; if (el) el.focus(); });
  };

  const analysisMap = analyzedByFile[activePath] ? Object.fromEntries((file.analysis || []).map(a => [a.key, a])) : {};
  let runningIdx = -1;

  // Bring a chunk result into view, inline below the clipped lines.
  React.useEffect(() => {
    const isChunk = (result && result.scope === 'chunk') || (discuss && discuss.type === 'selection');
    if (!isChunk) return;
    const sc = scrollRef.current; if (!sc) return;
    requestAnimationFrame(() => {
      const p = sc.querySelector('.prt-inline-ai'); if (!p) return;
      const pr = p.getBoundingClientRect(), sr = sc.getBoundingClientRect();
      sc.scrollTop += (pr.top - sr.top) - 90;
    });
  }, [result, discuss]);

  return (
    <section className="prt-center">
      {(snipMode || fileSelect) && <div className="prt-scrim" onClick={() => { setSnipMode(false); setMarquee(null); setSnippedIdx([]); setPendingVerb(null); setFileSelect(null); }} />}
      {marquee && (
        <div className="prt-marquee" style={{ left: Math.min(marquee.x0, marquee.x1), top: Math.min(marquee.y0, marquee.y1), width: Math.abs(marquee.x1 - marquee.x0), height: Math.abs(marquee.y1 - marquee.y0) }} />
      )}
      {chunkMenu && <ChunkActionMenu x={chunkMenu.x} y={chunkMenu.y} count={chunkMenu.lines.length}
        onPick={(verb) => { const { lines, anchor } = chunkMenu; setChunkMenu(null); applyVerb(verb, 'chunk', lines, anchor); }}
        onClose={() => { setChunkMenu(null); setSnippedIdx([]); }} />}
      {!hideHead && (
      <div className="prt-center__head">
        <div className="prt-center__titlerow"><StateBadge state={pr.state} /><h1 className="prt-center__title">{pr.title}</h1></div>
        <div className="prt-center__sub">
          <span className="prt-detail__repo">{pr.repo}<span className="prt-prrow__num">#{pr.id}</span></span>
          <span className="prt-prrow__dot">·</span>
          <span className="prt-center__branch"><Icon name="git-branch" size={12} />{pr.branch}</span>
          <span className="prt-flex1" /><DiffStat adds={pr.adds} dels={pr.dels} files={diff.files.length} />
        </div>
      </div>
      )}

      <div className="prt-center__work">
        <aside className={'prt-filebar' + (fileSelect ? ' is-spotlit' : '')} onKeyDown={onFileKey}>
          <div className="prt-filebar__h">{fileSelect ? `${VERB_LABEL[fileSelect]} which files?` : `${diff.files.length} files changed`}</div>
          {diff.files.map((f, fi) => {
            const picked = pickedFiles.includes(f.path);
            return (
              <button key={f.path} ref={el => fileRefs.current[fi] = el} className={'prt-filebar__item' + (!fileSelect && activePath === f.path ? ' is-active' : '') + (fileSelect && picked ? ' is-picked' : '')}
                onClick={() => fileSelect ? togglePick(f.path) : setActivePath(f.path)} title={f.path}>
                {fileSelect && <span className="prt-filebar__check">{picked ? <Icon name="check" size={11} /> : null}</span>}
                <Icon name="file-code" size={14} />
                <span className="prt-filebar__name">{f.path}</span>
                <span className="prt-filebar__stat"><i className="add">+{f.adds}</i><i className="del">−{f.dels}</i></span>
              </button>
            );
          })}
          {fileSelect && (
            <div className="prt-fileselbar">
              <span className="prt-fileselbar__count">{pickedFiles.length} selected</span>
              <span className="prt-flex1" />
              <button className="prt-fileselbar__cancel" onClick={() => setFileSelect(null)}>Cancel</button>
              <button className="prt-aibtn prt-aibtn--sm" disabled={!pickedFiles.length} onClick={runFileSelect}
                style={!pickedFiles.length ? { opacity: 0.5, pointerEvents: 'none' } : undefined}>
                <Icon name="sparkles" size={13} />Run
              </button>
            </div>
          )}
        </aside>

        <div className="prt-center__main">
          <div className="prt-toolbar">
            <div className="prt-seg">
              <button className={'prt-seg__opt' + (display === 'minimal' ? ' is-active' : '')} onClick={() => setDisplay('minimal')}><Icon name="list-collapse" size={13} />Minimal</button>
              <button className={'prt-seg__opt' + (display === 'full' ? ' is-active' : '')} onClick={() => setDisplay('full')}><Icon name="code" size={13} />All code</button>
            </div>
            <span className="prt-flex1" />
            <CodeActionsMenu onRun={onRun} />
          </div>

          <div className={'prt-center__scroll' + (snipMode ? ' is-spotlit' : '')} ref={scrollRef}>
            <div className="prt-filepath">
              <Icon name="file-code" size={14} />
              <span className="prt-filepath__path">
                {file.path.split('/').map((seg, i, arr) => (
                  <React.Fragment key={i}>
                    {i > 0 && <span className="prt-filepath__sep">/</span>}
                    <span className={i === arr.length - 1 ? 'prt-filepath__leaf' : 'prt-filepath__dir'}>{seg}</span>
                  </React.Fragment>
                ))}
              </span>
              <span className="prt-filepath__stat"><i className="add">+{file.adds}</i><i className="del">−{file.dels}</i></span>
              <button className="prt-filepath__copy" title="Copy path" onClick={() => { try { navigator.clipboard.writeText(file.path); } catch (e) {} }}><Icon name="copy" size={13} /></button>
            </div>

            {result && result.scope !== 'chunk' && <AiResultBanner result={result} file={file} files={diff.files} level={level} setLevel={setLevel} onAdd={onAdd} onClose={() => { setResult(null); setSnippedIdx([]); }} />}
            {deep && <DeepBanner findings={deep} onClose={() => setDeep(null)} />}
            {discuss && discuss.type !== 'selection' && <DiscussPanel pr={pr} level={level} scope={discuss} onAdd={onAdd} onClose={() => setDiscuss(null)} />}
            {snipMode && (
              <div className="prt-banner prt-banner--instruct">
                <div className="prt-banner__head">
                  <span className="prt-banner__kicker"><Icon name="crop" size={13} />Clip the lines to {pendingVerb}</span>
                  <span className="prt-flex1" />
                  <button className="prt-banner__x" onClick={() => { setSnipMode(false); setMarquee(null); setSnippedIdx([]); setPendingVerb(null); }} title="Cancel">Cancel</button>
                </div>
                <span className="prt-banner__hint">Drag a box across the diff (left- or right-click) like ⌘⇧4 — every line inside is marked, then Claude will {pendingVerb} it.</span>
              </div>
            )}

            <div className={'prt-diff__code' + (snipMode || marquee ? ' is-snipping' : '')} ref={codeRef}
              onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}
              onContextMenu={(e) => { if (snipMode) e.preventDefault(); }}>
              {groups.map((group, gi) => (
                <div className="prt-hunk" key={gi}>
                  {group.header && <div className="prt-hunk__header">{group.header}</div>}
                  {group.lines.map((line, li) => {
                    runningIdx += 1;
                    const idx = runningIdx;
                    const key = gi + '-' + li;
                    const note = analysisMap[line.c.trim()];
                    const snipped = snippedIdx.indexOf(idx) !== -1;
                    return (
                      <React.Fragment key={key}>
                        <DiffLine line={line} idx={idx} snipping={snipMode} snipped={snipped}
                          onAsk={() => { setCommentLine(null); setOpenLine(openLine === key ? null : key); }}
                          onComment={() => { setOpenLine(null); setCommentLine(commentLine === key ? null : key); }} />
                        {threads[key] && <InlineThread comments={threads[key]} />}
                        {note && !snipMode && <AnalyzeNote note={note} />}
                        {result && result.scope === 'chunk' && result.anchor === idx && (
                          <div className="prt-inline-ai"><AiResultBanner result={result} file={file} files={diff.files} level={level} setLevel={setLevel} onAdd={onAdd} onClose={() => { setResult(null); setSnippedIdx([]); }} /></div>
                        )}
                        {discuss && discuss.type === 'selection' && discuss.anchor === idx && (
                          <div className="prt-inline-ai"><DiscussPanel pr={pr} level={level} scope={discuss} onAdd={onAdd} onClose={() => { setDiscuss(null); setSnippedIdx([]); }} /></div>
                        )}
                        {commentLine === key && !snipMode && <InlineComment line={line} file={file.path} onPost={(c) => postComment(key, { ...c, line: line.n2 || line.n1 })} onClose={() => setCommentLine(null)} />}
                        {openLine === key && !snipMode && <LineAsk line={line} file={file.path} level={level} onAdd={onAdd} onClose={() => setOpenLine(null)} />}
                      </React.Fragment>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { DiffCenter };
