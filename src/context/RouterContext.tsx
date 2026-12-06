import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';

interface RouterContextValue {
  path: string;
  search: string;
  hash: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function parseLocation() {
  return {
    path: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [loc, setLoc] = useState(parseLocation);

  useEffect(() => {
    const onPopState = () => {
      setLoc(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPath = url.pathname;
    const nextSearch = url.search;
    const nextHash = url.hash;

    const samePathAndSearch =
      nextPath === window.location.pathname && nextSearch === window.location.search;

    if (!samePathAndSearch || nextHash !== window.location.hash) {
      window.history.pushState({}, '', `${nextPath}${nextSearch}${nextHash}`);
      setLoc({path: nextPath, search: nextSearch, hash: nextHash});
    }

    if (nextHash) {
      const targetId = nextHash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }, 60);
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  return (
    <RouterContext.Provider value={{...loc, navigate}}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}
