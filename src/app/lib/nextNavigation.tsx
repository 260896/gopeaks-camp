'use client';

import Link from 'next/link';
import {
  useParams as useNextParams,
  usePathname,
  useRouter,
} from 'next/navigation';
import { useEffect, useMemo, useState, type ComponentProps } from 'react';

type LinkProps = ComponentProps<typeof Link> & {
  to?: string;
};

export function AppLink({ to, href, ...props }: LinkProps) {
  return <Link href={href ?? to ?? '/'} {...props} />;
}

export function useParams<T extends Record<string, string | string[] | undefined>>() {
  return useNextParams() as T;
}

export function useLocation() {
  const pathname = usePathname();
  const [search, setSearch] = useState('');

  useEffect(() => {
    const update = () => {
      setSearch(window.location.search);
    };

    update();
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  return useMemo(() => {
    return {
      pathname,
      search,
      hash: '',
      key: pathname,
    };
  }, [pathname, search]);
}

export function useNavigate() {
  const router = useRouter();

  return (to: string | number) => {
    if (typeof to === 'number') {
      if (to < 0) {
        router.back();
        return;
      }

      if (to > 0) {
        router.forward();
      }

      return;
    }

    router.push(to);
  };
}

export function useSearchParams() {
  const [searchParams, setSearchParams] = useState(() => new URLSearchParams());

  useEffect(() => {
    const update = () => {
      setSearchParams(new URLSearchParams(window.location.search));
    };

    update();
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  return [searchParams] as const;
}

export { AppLink as Link };
