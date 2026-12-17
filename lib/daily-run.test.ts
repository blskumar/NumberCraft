import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateAchievements } from './achievements';
import { clearDailyRun, loadDailyRun, saveDailyRun, type DailyRun } from './daily-run';
import { createSampleDashboardData } from './performance-dashboard';

const store = new Map<string, string>();
Object.assign(globalThis, {
  window: { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) } },
});

const run: DailyRun = { dateKey: '2026-12-05', tier: 'explorers', startedAt: 1000, mistakes: 2, hintsUsed: 1, solvedValues: [5, null, null], hintUsedOnStep: [true, false, false] };

test('an unfinished daily survives a reload, for its own day only', () => {
  saveDailyRun(run);
  assert.deepEqual(loadDailyRun('2026-12-05'), run);
  assert.equal(loadDailyRun('2026-12-06'), null);
  clearDailyRun();
  assert.equal(loadDailyRun('2026-12-05'), null);
});

test('damaged stored runs are ignored', () => {
  for (const bad of ['{', 'null', '{"dateKey":"2026-12-05"}', JSON.stringify({ ...run, solvedValues: 'x' })]) {
    store.set('numbercraft_daily_run_v1', bad);
    assert.equal(loadDailyRun('2026-12-05'), null, bad);
  }
});

test('sample daily history unlocks no seals', () => {
  const { sampleMatches, sampleDaily } = createSampleDashboardData();
  assert.deepEqual(evaluateAchievements(sampleMatches, [], sampleDaily).newlyUnlocked, []);
});
