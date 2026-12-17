import { computeEffectiveGuestTrials, loadGuestTrialUsage, saveGuestTrialUsage } from './guest-trial';
import { clearAllLocalProgress, DEFAULT_PROFILE, loadDailyCompletions, loadMatches, saveProfile } from './storage';

/** Erases a guest's history, badges and name. Only the per-game count of used free levels remains. */
export function eraseGuestData(): void {
  const used = computeEffectiveGuestTrials(loadGuestTrialUsage(), loadMatches(), loadDailyCompletions());
  clearAllLocalProgress({ includeTrials: false });
  saveProfile(DEFAULT_PROFILE);
  saveGuestTrialUsage(used);
}
