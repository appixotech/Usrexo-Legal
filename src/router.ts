import { useCallback, useEffect, useState } from 'react';

export interface RouteState {
  pathname: string;
  search: string;
  hash: string;
}

function readRoute(): RouteState {
  return {
    pathname: window.location.pathname.replace(/\/+$/, '') || '/',
    search: window.location.search,
    hash: window.location.hash,
  };
}

export function useRouter() {
  const [route, setRoute] = useState<RouteState>(readRoute);

  useEffect(() => {
    const onPop = () => setRoute(readRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname.replace(/\/+$/, '') || '/';
    const current = window.location.pathname.replace(/\/+$/, '') || '/';
    if (
      nextPath !== current ||
      url.search !== window.location.search ||
      url.hash !== window.location.hash
    ) {
      window.history.pushState({}, '', `${nextPath}${url.search}${url.hash}`);
      setRoute({ pathname: nextPath, search: url.search, hash: url.hash });
    }
    if (url.hash) {
      window.setTimeout(() => {
        const el = document.getElementById(url.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate };
}
