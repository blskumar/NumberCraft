import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { clearAllLocalProgress, loadMatches } from './storage';

const store = new Map<string, string>();
const localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
};

describe('stored match validation', () => {
  beforeEach(() => {
    store.clear();
    (globalThis as { window?: unknown }).window = { localStorage };
  });

  it('drops records that would crash the screen, keeps one backup, and erases it', () => {
    const good = {
      id: 'a', gameTitle: 'Factor Grid', playedAt: '2026-12-01T00:00:00Z', playerScore: 10,
      opponentScore: 5, primesClaimed: 1, tier: 'explorers', mode: 'solo', result: 'win',
    };
    const raw = JSON.stringify([good, good, { ...good, id: 'b', opponentName: { a: 1 } },
      { ...good, id: 'c', playerScore: 1e308 }]);
    store.set('numbercraft_matches_v1', raw);
    assert.deepEqual(loadMatches().map((m) => m.id), ['a']);
    assert.equal(store.get('numbercraft_matches_v1_backup'), raw);
    clearAllLocalProgress();
    assert.equal(store.get('numbercraft_matches_v1_backup'), undefined);
  });
});
