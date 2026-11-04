'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Next.js skips its scroll-to-top when a sticky header keeps the page top "in view",
// so a link clicked from the footer would open the new page scrolled to the bottom.
export default function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.location.hash) return; // let #anchor links scroll to their target
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.style.scrollBehavior = prev;
  }, [pathname]);
  return null;
}
