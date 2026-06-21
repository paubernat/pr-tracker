/* Phase 0 smoke test: the design-system mockup was ported from window-global
 * scripts to ES modules. This verifies that port — every component module
 * resolves its imports and exports a function. If a cross-module import path or
 * an export name is wrong, these imports throw and the test fails. */
import { test, expect } from 'vitest';

import { Icon, StateBadge, DiffStat, Checks, STATE_LABEL } from '../components/ui.jsx';
import { TopBar } from '../components/AppShell.jsx';
import { PRRail } from '../components/PRRail.jsx';
import { Stepper, OverviewStage, ReviewStage } from '../components/Stages.jsx';
import { DiffCenter } from '../components/DiffCenter.jsx';
import { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor } from '../components/tweaks-panel.jsx';
import { App } from '../App.jsx';

test('every component module exports a function (ESM wiring intact)', () => {
  const components = {
    Icon, StateBadge, DiffStat, Checks, TopBar, PRRail,
    Stepper, OverviewStage, ReviewStage, DiffCenter,
    useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor, App,
  };
  for (const [name, c] of Object.entries(components)) {
    expect(typeof c, `${name} should be a function`).toBe('function');
  }
});

test('ui.jsx re-exports the STATE_LABEL map', () => {
  expect(STATE_LABEL).toMatchObject({ open: 'Open', merged: 'Merged', closed: 'Closed', draft: 'Draft' });
});
