import assert from 'node:assert/strict';
import test from 'node:test';
import { createRoundBook } from './cloud-round';

const busy = () => Object.assign(new Error('busy'), { code: 'functions/resource-exhausted' });
const noSleep = async () => {};

test('a start refused for being too soon is retried', async () => {
  let calls = 0;
  const book = createRoundBook(async () => { if (++calls === 1) throw busy(); return 'r2'; }, noSleep);
  book.begin('odds-urns', 'explorers');
  assert.equal(await book.take('odds-urns'), 'r2');
  assert.equal(await book.take('odds-urns'), null); // a round is used once
});

test('a superseded retry never replaces the newer round', async () => {
  const tiers: string[] = [];
  let release = () => {};
  const book = createRoundBook(
    async (_g, tier) => { tiers.push(tier); if (tiers.length === 1) throw busy(); return tier; },
    () => new Promise<void>((r) => (release = r))
  );
  book.begin('odds-urns', 'explorers');
  await new Promise((r) => setImmediate(r));
  book.begin('odds-urns', 'strategists');
  release();
  assert.equal(await book.take('odds-urns'), 'strategists');
  assert.deepEqual(tiers, ['explorers', 'strategists']);
});

test('other failures give no round and are not retried', async () => {
  let calls = 0;
  const book = createRoundBook(async () => { calls++; throw new Error('offline'); }, noSleep);
  book.begin('odds-urns', 'explorers');
  assert.equal(await book.take('odds-urns'), null);
  assert.equal(calls, 1);
});
