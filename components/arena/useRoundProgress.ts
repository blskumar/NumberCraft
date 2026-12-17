import { useEffect } from 'react';

export interface RoundProgress {
  solved: number;
  attempted: number;
  /** True while a round is being played. */
  active: boolean;
  /** True once the player has made a move, so leaving should be confirmed. */
  touched: boolean;
}

/**
 * Reports the in-flight (not yet recorded) round to the session tracker so the
 * End-of-Session summary counts questions answered in an abandoned round.
 * It is a snapshot, not a delta: zero whenever the round is not being played,
 * so a finished round (already counted via its match record) is never doubled.
 */
export function useRoundProgress(
  report: ((p: RoundProgress) => void) | undefined,
  active: boolean,
  solved: number,
  attempted: number,
  touched = attempted > 0
) {
  useEffect(() => {
    report?.(
      active
        ? { solved, attempted, active, touched }
        : { solved: 0, attempted: 0, active, touched: false }
    );
  }, [report, active, solved, attempted, touched]);
}
