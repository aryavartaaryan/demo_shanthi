/**
 * Minimal path router for the two-page site.
 * Keeps SPA navigation without pulling in a routing dependency;
 * swap for react-router later if the site grows.
 */
const listeners = new Set();

export function getPath() {
  return window.location.pathname + window.location.search + window.location.hash;
}

export function navigate(to) {
  const url = new URL(to, window.location.origin);
  window.history.pushState({}, '', url.pathname + url.search + url.hash);
  listeners.forEach((fn) => fn());
  if (url.pathname !== window.location.pathname) window.scrollTo({ top: 0 });
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => listeners.forEach((fn) => fn()));
}

/** Smooth-scroll to an in-page anchor, crossing routes when needed. */
export function goSection(e, href) {
  if (e) e.preventDefault();
  if (href.startsWith('/')) {
    navigate(href);
    const hash = href.split('#')[1];
    if (hash) {
      let tries = 0;
      const attempt = () => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (tries++ < 8) {
          window.setTimeout(attempt, 150);
        }
      };
      window.setTimeout(attempt, 120);
    }
    return;
  }
  const id = href.startsWith('#') ? href.slice(1) : href;
  const scroll = () => {
    // the destination may still be mounting after a route change — retry briefly
    let tries = 0;
    const attempt = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tries++ < 8) {
        window.setTimeout(attempt, 150);
      }
    };
    attempt();
  };
  if (window.location.pathname === '/') {
    scroll();
  } else {
    navigate('/');
    window.setTimeout(scroll, 260);
  }
}
