import type { RoundProgress } from './useRoundProgress';
import type { AchievementDefinition } from '@/lib/achievements';
import type { AgeTier, ArithmeticPace, MatchRecord } from '@/lib/types';

export const TOTAL_ROUNDS = 5;
export const TIER_ORDER: AgeTier[] = ['explorers', 'challengers', 'strategists'];
export const PACE_ORDER: ArithmeticPace[] = ['relaxed', 'standard', 'blitz'];

export type ArenaPhase = 'setup' | 'playing' | 'summary';
export type DailyPhase = 'briefing' | 'playing' | 'completed';
export type StageView = 'setup' | 'playing';

export const DAILY_BADGE_IDS = new Set([
  'daily-pioneer',
  'daily-lightning',
  'daily-flawless',
  'daily-streak-3',
  'daily-streak-7',
  'daily-streak-14',
]);

export interface TurnLogEntry {
  id: string;
  actor: string;
  message: string;
  tone: 'safe' | 'hazard' | 'bank' | 'bot';
}

export interface ArenaBaseProps {
  ageTier: AgeTier;
  onChangeTier: (tier: AgeTier) => void;
  playerName: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackToStudio: () => void;
  onOpenNotebook: () => void;
  /** Snapshot of the unrecorded round in progress (see useRoundProgress). */
  onRoundProgress?: (p: RoundProgress) => void;
  /** A leave-the-arena dialog is open: stop the clock. */
  paused?: boolean;
}

export interface AiArenaProps extends ArenaBaseProps {
  onRecordMatch: (record: MatchRecord) => AchievementDefinition[];
  guestTrialLocked?: boolean;
  onRequireRegistration?: () => void;
}
