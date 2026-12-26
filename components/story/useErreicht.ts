'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Meldet einmalig, dass ein Abschnitt beim Scrollen erreicht wurde.
 * `rand` ist der untere Teil des Fensters, der noch nicht zählt.
 * Liegt der Abschnitt schon oberhalb (Sprung per Anker), gilt er als erreicht.
 */
export function useErreicht<T extends Element>(rand = '35%') {
  const ref = useRef<T>(null);
  const [erreicht, setErreicht] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const beobachter = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) {
          setErreicht(true);
          beobachter.disconnect();
        }
      },
      { rootMargin: `0px 0px -${rand} 0px` },
    );
    beobachter.observe(el);
    return () => beobachter.disconnect();
  }, [rand]);

  return [ref, erreicht] as const;
}
