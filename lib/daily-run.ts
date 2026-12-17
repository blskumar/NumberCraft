// The unfinished official Daily attempt, so a reload resumes it instead of giving a fresh one.
import type { AgeTier } from './types';

export const DAILY_RUN_KEY = 'numbercraft_daily_run_v1';

export interface DailyRun {
  dateKey: string;
  tier: AgeTier;
  startedAt: number;
  mistakes: number;
  hintsUsed: number;
  solvedValues: (number | null)[];
  hintUsedOnStep: boolean[];
}

export function loadDailyRun(dateKey: string): DailyRun | null {
  try {
    const r = JSON.parse(window.localStorage.getItem(DAILY_RUN_KEY) ?? 'null') as DailyRun | null;
    const ok =
      r?.dateKey === dateKey &&
      ['explorers', 'challengers', 'strategists'].includes(r.tier) &&
      [r.startedAt, r.mistakes, r.hintsUsed].every(Number.isFinite) &&
      Array.isArray(r.solvedValues) && r.solvedValues.length === 3 &&
      Array.isArray(r.hintUsedOnStep) && r.hintUsedOnStep.length === 3;
    return ok ? r : null;
  } catch {
    return null;
  }
}

export function saveDailyRun(run: DailyRun): void {
  try {
    window.localStorage.setItem(DAILY_RUN_KEY, JSON.stringify(run));
  } catch {
    // Blocked storage: the attempt simply does not survive a reload.
  }
}

export function clearDailyRun(): void {
  try {
    window.localStorage.removeItem(DAILY_RUN_KEY);
  } catch {
    // Ignore storage errors
  }
}
