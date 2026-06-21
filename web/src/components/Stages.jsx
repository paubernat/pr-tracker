/* prtracker UI kit — the three stages of a review:
 * 1 Overview (summary + risks + per-file briefs) · 2 Files (DiffCenter) · 3 Review. */
import { Icon, DiffStat } from './ui.jsx';

function levelPick(v, level) {
  if (!v) return null;
  return typeof v === 'string' ? v : (v[level] || v.mid);
}

const STEPS = [
  { key: 1, label: 'Overview', icon: 'scan-text' },
  { key: 2, label: 'Files', icon: 'file-diff' },
  { key: 3, label: 'Review', icon: 'message-square-text' },
];

function Stepper({ step, onStep, reviewCount }) {
  return (
    <nav className="prt-stepper">
      {STEPS.map((s, i) => (
        <React.Fragment key={s.key}>
          {i > 0 && <span className={'prt-stepper__bar' + (step > s.key - 1 ? ' is-done' : '')} />}
          <button className={'prt-step' + (step === s.key ? ' is-active' : '') + (step > s.key ? ' is-done' : '')} onClick={() => onStep(s.key)}>
            <span className="prt-step__dot">{step > s.key ? <Icon name="check" size={13} /> : s.key}</span>
            <span className="prt-step__label"><Icon name={s.icon} size={14} />{s.label}</span>
            {s.key === 3 && reviewCount > 0 && <span className="prt-step__count">{reviewCount}</span>}
          </button>
        </React.Fragment>
      ))}
    </nav>
  );
}

/* ---------- Stage 1: Overview ---------- */
const RISK_META = {
  error: { icon: 'octagon-alert', cls: 'error' },
  warn: { icon: 'triangle-alert', cls: 'warn' },
  info: { icon: 'info', cls: 'info' },
};

function OverviewStage({ pr, level, onContinue }) {
  const { Button } = window.PrtrackerDesignSystem_2268ce;
  const files = window.PRT_DIFF.files;
  const [openFile, setOpenFile] = React.useState(null);
  const totals = files.reduce((a, f) => ({ adds: a.adds + f.adds, dels: a.dels + f.dels }), { adds: 0, dels: 0 });

  return (
    <div className="prt-overview">
      <div className="prt-ovblock">
        <div className="prt-ai__kicker"><Icon name="sparkles" size={13} />What this PR does</div>
        <p className="prt-prose">{pr.summary}</p>
      </div>

      {pr.risks && pr.risks.length > 0 && (
        <div className="prt-ovblock">
          <div className="prt-ai__kicker prt-ai__kicker--plain"><Icon name="scan-search" size={13} />Worth a look before you merge</div>
          <div className="prt-risks">
            {pr.risks.map((r, i) => {
              const m = RISK_META[r.level] || RISK_META.info;
              return (
                <div key={i} className={'prt-risk prt-risk--' + m.cls}>
                  <Icon name={m.icon} size={15} />
                  <span>{r.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="prt-ovblock">
        <div className="prt-ov-fileshead">
          <div className="prt-ai__kicker prt-ai__kicker--plain"><Icon name="file-diff" size={13} />Files changed · {files.length}</div>
          <DiffStat adds={totals.adds} dels={totals.dels} files={files.length} />
        </div>
        <div className="prt-ovfiles">
          {files.map(f => (
            <div key={f.path} className={'prt-ovfile' + (openFile === f.path ? ' is-open' : '')}>
              <button className="prt-ovfile__row" onClick={() => setOpenFile(openFile === f.path ? null : f.path)}>
                <Icon name="chevron-right" size={14} className="prt-ovfile__chev" />
                <Icon name="file-code" size={14} />
                <span className="prt-ovfile__name">{f.path}</span>
                <span className="prt-ovfile__stat"><i className="add">+{f.adds}</i><i className="del">−{f.dels}</i></span>
              </button>
              {openFile === f.path && (
                <div className="prt-ovfile__brief">
                  <span className="prt-ovfile__brief-kicker"><Icon name="sparkles" size={12} />What changed here</span>
                  <p>{levelPick(f.summary, level)}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="prt-ov-cta">
        <Button variant="primary" iconRight={<Icon name="arrow-right" size={15} />} onClick={onContinue}>Review the files</Button>
      </div>
    </div>
  );
}

/* ---------- Stage 3: Review ---------- */
function ReviewStage({ pr, review, onRemove, onSubmit, onBack }) {
  const { Button, Textarea, RadioGroup, Avatar } = window.PrtrackerDesignSystem_2268ce;
  const items = review.filter(r => r.prId === pr.repo + pr.id);
  const [verdict, setVerdict] = React.useState('comment');
  const composed = React.useMemo(() => {
    let body = pr.suggestions;
    if (items.length) body += '\n\nFrom the diff:\n' + items.map(it => `• ${it.line !== 'discussion' ? 'L' + it.line + ' ' : ''}${it.file !== '—' ? it.file + ' — ' : ''}${it.suggestion || it.text}`).join('\n');
    return body;
  }, [pr, items]);
  const [draft, setDraft] = React.useState(composed);
  React.useEffect(() => { setDraft(composed); }, [composed]);

  return (
    <div className="prt-review">
      <div className="prt-review__col prt-review__col--comments">
        <div className="prt-ai__kicker prt-ai__kicker--plain"><Icon name="messages-square" size={13} />Comments · {items.length}</div>
        {items.length === 0
          ? <div className="prt-review__empty"><Icon name="message-square-dashed" size={22} /><p>No drafted comments yet. Add them from the <b>Files</b> step — Ask, Analyze, or Discuss.</p></div>
          : (
            <div className="prt-review__items">
              {items.map(it => (
                <div className="prt-review__item" key={it.id}>
                  <span className={'prt-review__item-tag' + (it.fromAnalyze ? ' is-analyze' : '')}>
                    {it.line === 'discussion' ? 'Discussion' : it.fromAnalyze ? 'Analysis' : 'L' + it.line}
                  </span>
                  <div className="prt-review__item-body">
                    {it.file && it.file !== '—' && <span className="prt-review__item-file">{it.file}</span>}
                    <p>{it.suggestion || it.text}</p>
                  </div>
                  <button className="prt-review__item-x" title="Remove" onClick={() => onRemove(it.id)}><Icon name="x" size={13} /></button>
                </div>
              ))}
            </div>
          )}
      </div>

      <div className="prt-review__col prt-review__col--final">
        <div className="prt-ai__kicker prt-ai__kicker--plain"><Icon name="pen-line" size={13} />Final review</div>
        <div className="prt-review__author"><Avatar name="Pau Soler" size="xs" />Reviewing as <b>Pau&nbsp;Soler</b></div>
        <Textarea value={draft} onChange={e => setDraft(e.target.value)} rows={12} />
        <div className="prt-review__verdict">
          <RadioGroup name="verdict" value={verdict} onChange={setVerdict} options={[
            { value: 'comment', label: 'Comment', description: 'Leave feedback without explicit approval' },
            { value: 'approve', label: 'Approve', description: 'Submit feedback and approve merging' },
            { value: 'changes', label: 'Request changes', description: 'Feedback that must be addressed before merge' },
          ]} />
        </div>
        <div className="prt-review__actions">
          <Button variant="ghost" iconLeft={<Icon name="arrow-left" size={14} />} onClick={onBack}>Back to files</Button>
          <span className="prt-flex1" />
          <Button variant="primary" iconLeft={<Icon name="check-check" size={15} />} onClick={() => onSubmit(verdict, items.length)}>Submit review</Button>
        </div>
      </div>
    </div>
  );
}

export { Stepper, OverviewStage, ReviewStage };
