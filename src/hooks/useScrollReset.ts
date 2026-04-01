import { useEffect } from 'react';

/**
 * Custom hook that enforces scroll position reset on component mount
 * 
 * CRITICAL: Every page component MUST use this hook to guarantee
 * the page loads at the top of the viewport.
 * 
 * This is a defense-in-depth mechanism that works alongside the
 * global scroll reset in App.tsx
 */
export function useScrollReset() {
  useEffect(() => {
    // Immediate scroll reset on mount
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Backup reset after microtask (ensures DOM is ready)
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 0);

    return () => clearTimeout(timeout);
  }, []); // Empty dependency array = runs once on mount only
}
