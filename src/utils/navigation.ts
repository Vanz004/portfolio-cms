/**
 * Global Navigation Utilities
 * 
 * This module ensures consistent scroll behavior across all page navigations.
 * Every page navigation must reset scroll position to the top.
 * 
 * CRITICAL RULE: No exceptions - every navigation MUST start at scroll position 0.
 */

/**
 * Resets scroll position to the top of the page
 * Uses multiple methods to ensure 100% reliability across all browsers
 * NO smooth scrolling - instant reset only
 */
export function scrollToTop() {
  // Method 1: Standard API
  window.scrollTo(0, 0);
  
  // Method 2: Direct DOM manipulation (ensures compatibility)
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  
  // Method 3: Modern API with instant behavior
  try {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior
    });
  } catch (e) {
    // Browser doesn't support 'instant', already handled above
  }
}

/**
 * Forces immediate scroll reset
 * Use this when you need to guarantee scroll position is reset RIGHT NOW
 */
export function forceScrollReset() {
  scrollToTop();
  
  // Double-check after microtask
  setTimeout(() => {
    scrollToTop();
  }, 0);
  
  // Triple-check after small delay (catches any async rendering issues)
  setTimeout(() => {
    scrollToTop();
  }, 10);
}

/**
 * Wrapper for page navigation that enforces scroll reset
 * Use this for any programmatic navigation to guarantee scroll reset
 */
export function navigateWithScrollReset(
  navigateFunction: (page: string) => void,
  page: string
) {
  // Pre-navigation scroll reset
  scrollToTop();
  
  // Execute navigation
  navigateFunction(page);
  
  // Post-navigation scroll reset (backup)
  setTimeout(() => {
    scrollToTop();
  }, 0);
}