'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { StudioTab } from '@/components/TopNav';
import type { RoundProgress } from '@/components/arena/useRoundProgress';
import { isActiveGameTab, type ArenaSessionStats } from '@/lib/session-tracker';

const EMPTY_ACCUMULATOR = () => ({
  problemsSolved: 0,
  problemsAttempted: 0,
  matchesRecorded: 0,
  newlyEarnedSeals: [] as string[],
});

/** Persistent elapsed session clock + per-arena metric accumulator + pending End-of-Session modal state. */
export function useSessionTracking(activeTab: StudioTab) {
  const [sessionElapsedSeconds, setSessionElapsedSeconds] = useState(0);
  const [pendingLeaveTab, setPendingLeaveTab] = useState<StudioTab | null>(null);
  const [pendingSessionSummary, setPendingSessionSummary] =
    useState<ArenaSessionStats | null>(null);
  const sessionAccumulatorRef = useRef(EMPTY_ACCUMULATOR());

  // Unrecorded round in flight (arenas report snapshots; see useRoundProgress)
  const roundProgressRef = useRef({ solved: 0, attempted: 0, touched: false });
  const roundActiveRef = useRef(false);
  const handleRoundProgress = useCallback((p: RoundProgress) => {
    roundProgressRef.current = p;
    roundActiveRef.current = p.active;
  }, []);

  const inActiveGameArena = isActiveGameTab(activeTab);

  // Reload, close and the plain footer links leave the page: ask first when a move would be lost.
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (inActiveGameArena && roundProgressRef.current.touched) e.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [inActiveGameArena]);

  useEffect(() => {
    if (!inActiveGameArena || pendingLeaveTab !== null) return;
    const id = window.setInterval(() => {
      setSessionElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [inActiveGameArena, pendingLeaveTab]);

  const resetArenaSession = useCallback(() => {
    setSessionElapsedSeconds(0);
    roundProgressRef.current = { solved: 0, attempted: 0, touched: false };
    roundActiveRef.current = false;
    sessionAccumulatorRef.current = EMPTY_ACCUMULATOR();
  }, []);

  return {
    inActiveGameArena,
    sessionElapsedSeconds,
    sessionAccumulatorRef,
    roundProgressRef,
    roundActiveRef,
    handleRoundProgress,
    resetArenaSession,
    pendingLeaveTab,
    setPendingLeaveTab,
    pendingSessionSummary,
    setPendingSessionSummary,
  };
}

export type SessionTracking = ReturnType<typeof useSessionTracking>;
