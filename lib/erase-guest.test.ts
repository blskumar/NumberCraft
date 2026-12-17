import { it } from 'node:test';
import assert from 'node:assert/strict';
import { eraseGuestData } from './erase-guest';
import { loadGuestTrialUsage } from './guest-trial';
import { loadMatches, loadProfile } from './storage';

it('erases guest history and name without handing out new free levels', () => {
  const store = new Map<string, string>();
  (globalThis as { window?: unknown }).window = {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    },
    matchMedia: () => ({ matches: false }),
  };
  store.set('numbercraft_profile_v1', JSON.stringify({ displayName: 'PrismFox' }));
  store.set('numbercraft_matches_v1', JSON.stringify([{
    id: 'a', gameTitle: 'Factor Grid', playedAt: '2026-12-01T00:00:00Z', playerScore: 10,
    opponentScore: 5, primesClaimed: 1, tier: 'explorers', mode: 'solo', result: 'win',
  }]));
  eraseGuestData();
  assert.equal(loadMatches().length, 0);
  assert.equal(loadProfile().displayName, 'Guest Explorer');
  assert.equal(loadGuestTrialUsage()['factor-grid'], 1);
});
