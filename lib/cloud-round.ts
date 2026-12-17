// Keeps the one open server round per game (see startRound in functions/).
import type { PlayableGameId } from './guest-trial';
import type { AgeTier } from './types';

/** The server refuses two starts within 2 s of each other. */
const RETRY_MS = 2100;
const ATTEMPTS = 3;

export function createRoundBook(
  start: (gameId: PlayableGameId, tier: AgeTier) => Promise<string | null>,
  sleep: (ms: number) => Promise<unknown> = (ms) => new Promise((r) => setTimeout(r, ms)),
  onError: (error: unknown) => void = () => {}
) {
  const open = new Map<PlayableGameId, Promise<string | null>>();
  const latest = new Map<PlayableGameId, number>();
  return {
    begin(gameId: PlayableGameId, tier: AgeTier): void {
      const seq = (latest.get(gameId) ?? 0) + 1;
      latest.set(gameId, seq);
      const run = async (left: number): Promise<string | null> => {
        try {
          return await start(gameId, tier);
        } catch (error) {
          const busy = (error as { code?: string }).code === 'functions/resource-exhausted';
          if (!busy || left <= 1) {
            onError(error);
            return null;
          }
          await sleep(RETRY_MS);
          // A newer request replaced this one: use its round, never supersede it.
          if (latest.get(gameId) !== seq) return open.get(gameId) ?? null;
          return run(left - 1);
        }
      };
      open.set(gameId, run(ATTEMPTS));
    },
    has: (gameId: PlayableGameId): boolean => open.has(gameId),
    /** Hands out the round once; resolves after any start still in flight. */
    take(gameId: PlayableGameId): Promise<string | null> {
      const round = open.get(gameId) ?? Promise.resolve(null);
      open.delete(gameId);
      return round;
    },
  };
}
