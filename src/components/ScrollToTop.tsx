import { useLayoutEffect, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  // Force scroll to top on initial page load
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  // Force scroll to top on every route change (before paint)
  useLayoutEffect(() => {
    // If a hash is present, allow native anchor scrolling.
    if (hash) return;

    // Multiple approaches to ensure scroll reset works
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return null;
}
