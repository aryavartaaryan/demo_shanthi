import { useEffect, useState } from 'react';

/**
 * useMedia — subscribes to a CSS media query.
 * Used to art-direct motion: pointer parallax on desktop, hover gestures
 * only on hover-capable devices, etc.
 */
export default function useMedia(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = () => setMatches(mq.matches);
    handler();
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);
  return matches;
}
