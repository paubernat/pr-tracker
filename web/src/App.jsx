/* prtracker web app — root component.
 * Ported from the design-system mockup's inline App (ui_kits/prtracker/index.html).
 * Phase 1: the PR rail + header now run on REAL data fetched from GET /api/prs
 * (the engine's latest snapshot, mapped by engine/presenter.js). The diff viewer
 * and per-file briefs still read the mock window.PRT_DIFF — that's Phase 3. */
import { TopBar } from './components/AppShell.jsx';
import { PRRail } from './components/PRRail.jsx';
import { Stepper, OverviewStage, ReviewStage } from './components/Stages.jsx';
import { DiffCenter } from './components/DiffCenter.jsx';
import { Icon, StateBadge, DiffStat, Checks } from './components/ui.jsx';
import { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor } from './components/tweaks-panel.jsx';

const { ToastViewport, Toast } = window.PrtrackerDesignSystem_2268ce;

const ACCENTS = ['#58a6ff', '#8a93ff', '#3fb9b0', '#e3b341'];
const TWEAK_DEFAULTS = { density: 'comfortable', accent: '#58a6ff', ai: 'vivid' };
const EMPTY_PAYLOAD = { org: '', run: null, repos: [], prs: [] };

function App() {
  const [data, setData] = React.useState(null);          // null = still loading
  const [selected, setSelected] = React.useState(null);
  const [theme, setTheme] = React.useState('dark');
  const [level, setLevel] = React.useState('mid');
  const [railOpen, setRailOpen] = React.useState(true);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [step, setStep] = React.useState(1);
  const [review, setReview] = React.useState([]);
  const [toasts, setToasts] = React.useState([]);

  React.useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);

  const pushToast = (t) => {
    const id = Math.random();
    setToasts(ts => [...ts, { ...t, id }]);
    setTimeout(() => setToasts(ts => ts.filter(x => x.id !== id)), 4200);
  };
  React.useEffect(() => { window.PRT_TOAST = pushToast; }, []);

  // Load real PRs from the service. On a network error fall back to the mock
  // window.PRT_DATA so the UI still renders in a dev environment with no server.
  const load = React.useCallback((announce) => {
    return fetch('/api/prs')
      .then(r => r.json())
      .then(payload => {
        setData(payload);
        if (announce) pushToast({ variant: 'info', title: 'Refreshed', message: 'Reloaded the latest snapshot.' });
      })
      .catch(() => {
        setData(window.PRT_DATA || EMPTY_PAYLOAD);
        if (announce) pushToast({ variant: 'error', title: 'Refresh failed', message: 'Could not reach the prtracker service.' });
      });
  }, []);

  React.useEffect(() => { load(false); }, [load]);

  // Once data arrives, select the first open PR (or the first PR) if nothing is.
  React.useEffect(() => {
    if (data && !selected && data.prs.length) {
      setSelected(data.prs.find(p => p.state === 'open') || data.prs[0]);
    }
  }, [data, selected]);

  const selectPR = (pr) => { setSelected(pr); setStep(1); };

  const startRun = () => {
    fetch('/api/run', { method: 'POST' })
      .then(() => pushToast({ variant: 'info', title: 'Run started', message: 'Claude is reading your open PRs — hit refresh in a moment.' }))
      .catch(() => pushToast({ variant: 'error', title: 'Could not start run', message: 'The prtracker service is unreachable.' }));
  };

  const addReview = (item) => {
    const id = Math.random();
    setReview(r => [...r, { ...item, id, prId: selected.repo + selected.id }]);
    pushToast({ variant: 'success', title: 'Added to review', message: 'Find it on the Review step — it folds into your final comment.' });
  };
  const removeReview = (id) => setReview(r => r.filter(x => x.id !== id));
  const reviewCount = selected ? review.filter(r => r.prId === selected.repo + selected.id).length : 0;

  const appCls = 'prt-app' + (t.density === 'compact' ? ' is-compact' : '') + (t.ai === 'subtle' ? ' is-ai-subtle' : '');
  const accentVars = { '--accent': t.accent, '--accent-text': t.accent, '--accent-hover': t.accent, '--accent-press': t.accent, '--ring': t.accent + '66' };

  // Loading: data not yet fetched.
  if (!data) {
    return (
      <div className={appCls} style={accentVars}>
        <div className="prt-loading"><Icon name="loader" size={20} /> Loading pull requests…</div>
      </div>
    );
  }

  const selectedId = selected ? selected.repo + selected.id : null;

  return (
    <div className={appCls} style={accentVars}>
      <TopBar data={data} theme={theme} railOpen={railOpen} onToggleRail={() => setRailOpen(o => !o)}
        onToggleTheme={() => setTheme(th => th === 'dark' ? 'light' : 'dark')}
        onRefresh={() => load(true)} />
      <div className={'prt-app__main' + (railOpen ? '' : ' is-railhidden')}>
        {railOpen && <PRRail data={data} selectedId={selectedId} onSelect={selectPR} />}
        <main className="prt-main">
          {data.prs.length === 0 ? (
            <div className="prt-empty">
              <Icon name="git-pull-request-arrow" size={26} />
              <h2>No pull requests yet</h2>
              <p>Run <code>prtracker run</code> in your terminal — or kick one off here — to fetch your org's open PRs and summarize them.</p>
              <button className="prt-empty__btn" onClick={startRun}><Icon name="sparkles" size={14} /> Run prtracker</button>
            </div>
          ) : !selected ? null : (
            <>
              <div className="prt-stagehead">
                <div className="prt-stagehead__titlerow">
                  <StateBadge state={selected.state} size="md" />
                  <h1 className="prt-stagehead__title">{selected.title}</h1>
                </div>
                <div className="prt-stagehead__sub">
                  <span className="prt-detail__repo">{selected.repo}<span className="prt-prrow__num">#{selected.id}</span></span>
                  <span className="prt-prrow__dot">·</span>
                  <span className="prt-center__branch"><Icon name="git-branch" size={12} />{selected.branch} <Icon name="arrow-right" size={11} /> {selected.base}</span>
                  <span className="prt-flex1" />
                  <Checks checks={selected.checks} />
                  <DiffStat adds={selected.adds} dels={selected.dels} files={selected.files} />
                </div>
              </div>
              <Stepper step={step} onStep={setStep} reviewCount={reviewCount} />
              <div className="prt-main__body">
                {step === 1 && <OverviewStage pr={selected} level={level} onContinue={() => setStep(2)} />}
                {step === 2 && <DiffCenter pr={selected} level={level} setLevel={setLevel} onAdd={addReview} hideHead />}
                {step === 3 && <ReviewStage pr={selected} review={review} onRemove={removeReview} onBack={() => setStep(2)}
                  onSubmit={(verdict, n) => pushToast({ variant: 'success', title: 'Review submitted', message: `${verdict === 'changes' ? 'Change request' : verdict[0].toUpperCase() + verdict.slice(1)} sent${n ? ` with ${n} comment${n > 1 ? 's' : ''}` : ''}.` })} />}
              </div>
            </>
          )}
        </main>
      </div>
      <ToastViewport placement="bottom-right">
        {toasts.map(t => <Toast key={t.id} {...t} onClose={() => setToasts(ts => ts.filter(x => x.id !== t.id))} />)}
      </ToastViewport>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Layout" />
        <TweakRadio label="Density" value={t.density} options={['comfortable', 'compact']} onChange={(v) => setTweak('density', v)} />
        <TweakSection label="Identity" />
        <TweakColor label="Accent" value={t.accent} options={ACCENTS} onChange={(v) => setTweak('accent', v)} />
        <TweakRadio label="AI emphasis" value={t.ai} options={['vivid', 'subtle']} onChange={(v) => setTweak('ai', v)} />
      </TweaksPanel>
    </div>
  );
}

export { App };
