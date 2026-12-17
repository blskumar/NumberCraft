'use client';

import { useCallback } from 'react';
import {
  clearAllLocalProgress,
  loadDailyCompletions,
  loadMatches,
  loadProfile,
  saveDailyCompletions,
  saveMatches,
} from '@/lib/storage';
import { createSampleMatches, isSampleMatch } from '@/lib/notebook-analytics';
import {
  createSampleDashboardData,
  isSampleDailyCompletion,
} from '@/lib/performance-dashboard';
import type { DailyChallengeCompletion, MatchRecord } from '@/lib/types';
import type { AppData } from './useAppData';

/** Real matches + fresh samples (plus any extras), newest first. */
const withSamples = (prev: MatchRecord[], extra: MatchRecord[] = []) =>
  [...prev.filter((m) => !isSampleMatch(m)), ...createSampleMatches(), ...extra].sort(
    (a, b) => new Date(b.playedAt).getTime() - new Date(a.playedAt).getTime()
  );

/** Handlers that load / clear sample progress or wipe all local progress. */
export function useSampleData({
  profileRef, setProfile, matchesRef, setMatches, earnedBadgesRef, setEarnedBadges,
  dailyRef, setDailyCompletions, storedGuestTrialsRef, setStoredGuestTrials,
}: AppData) {
  const handleClearLocalProgress = useCallback(() => {
    clearAllLocalProgress(); // also clears guest trials + profile prefs
    storedGuestTrialsRef.current = {};
    setStoredGuestTrials({});
    const resetProfile = loadProfile();
    profileRef.current = resetProfile;
    setProfile(resetProfile);
    earnedBadgesRef.current = [];
    matchesRef.current = [];
    dailyRef.current = [];
    setMatches([]);
    setEarnedBadges([]);
    setDailyCompletions([]);
  }, [
    storedGuestTrialsRef, setStoredGuestTrials, profileRef, setProfile, earnedBadgesRef,
    matchesRef, dailyRef, setMatches, setEarnedBadges, setDailyCompletions,
  ]);

  // Every change starts from what is stored now, not from this tab's possibly stale state.
  const commit = useCallback(
    (nextMatches: MatchRecord[], nextDaily?: DailyChallengeCompletion[]) => {
      matchesRef.current = nextMatches;
      setMatches(nextMatches);
      saveMatches(nextMatches);
      if (!nextDaily) return;
      dailyRef.current = nextDaily;
      setDailyCompletions(nextDaily);
      saveDailyCompletions(nextDaily);
    },
    [setMatches, matchesRef, setDailyCompletions, dailyRef]
  );

  const handleLoadSampleMatches = useCallback(() => {
    commit(withSamples(loadMatches()));
  }, [commit]);

  const handleClearSampleMatches = useCallback(() => {
    commit(
      loadMatches().filter((m) => !isSampleMatch(m)),
      loadDailyCompletions().filter((c) => !isSampleDailyCompletion(c))
    );
  }, [commit]);

  const handleLoadSampleDashboard = useCallback(() => {
    const { sampleMatches, sampleDaily } = createSampleDashboardData();
    const realOnly = loadDailyCompletions().filter((c) => !isSampleDailyCompletion(c));
    const existingDates = new Set(realOnly.map((c) => c.dateKey));
    commit(
      withSamples(loadMatches(), sampleMatches),
      [...realOnly, ...sampleDaily.filter((c) => !existingDates.has(c.dateKey))].sort((a, b) =>
        a.dateKey < b.dateKey ? 1 : -1
      )
    );
  }, [commit]);

  return {
    handleClearLocalProgress,
    handleLoadSampleMatches,
    handleClearSampleMatches,
    handleLoadSampleDashboard,
  };
}
