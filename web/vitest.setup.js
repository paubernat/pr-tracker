/* Test setup: the components are written against classic globals (React, the
 * design-system bundle, the mock data). Stub them so the ESM modules import in
 * jsdom without loading the real UMD bundles. Render-time behavior is out of
 * scope for Phase 0 — these tests assert the module wiring (imports/exports). */

const fnProxy = new Proxy({}, { get: () => () => null });

// Design-system primitives (window.PrtrackerDesignSystem_2268ce.{Button,...}).
window.PrtrackerDesignSystem_2268ce = fnProxy;

// Minimal React stub (components only touch React at render time, not import).
const React = {
  createElement: () => null,
  Fragment: 'Fragment',
  useState: (v) => [v, () => {}],
  useRef: () => ({ current: null }),
  useEffect: () => {},
  useMemo: (f) => f(),
  useCallback: (f) => f,
};
window.React = React;
globalThis.React = React;

// Mock data the modules read at module/render time.
window.PRT_DATA = { org: 'x', prs: [] };
window.PRT_DIFF = { files: [] };
window.PRT_INSIGHTS = {};
window.PRT_DEEP = [];
