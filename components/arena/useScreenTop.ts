import { useEffect, useRef } from 'react';

/**
 * When the screen changes, brings it into view and moves focus to it: phones
 * otherwise keep the old scroll position and keyboard users lose their place.
 * `toPageTop` is for whole-tab changes; arenas scroll just below the sticky header.
 */
export function useScreenTop(screen: string, toPageTop = false) {
  const shown = useRef(screen);
  useEffect(() => {
    if (shown.current === screen) return;
    shown.current = screen;
    const region = document.getElementById('studio-active-container');
    if (!region) return;
    const header = document.querySelector<HTMLElement>('header.sticky')?.offsetHeight ?? 0;
    const top = toPageTop ? 0 : region.getBoundingClientRect().top + window.scrollY - header;
    window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    region.focus({ preventScroll: true });
  }, [screen, toPageTop]);
}
