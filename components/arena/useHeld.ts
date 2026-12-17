import { useState } from 'react';

/** Follows `value`, but keeps what it was while `hold` is true (the tier cannot change mid-round). */
export function useHeld<T>(value: T, hold: boolean): T {
  const [held, setHeld] = useState(value);
  if (!hold && held !== value) setHeld(value);
  return hold ? held : value;
}
