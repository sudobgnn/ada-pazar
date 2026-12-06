import { Link, type LinkProps } from 'react-router-dom';
import { useLang } from '../hooks/useLang';
import { buildPath, type RouteKey } from '../i18n/routes';

type Props = Omit<LinkProps, 'to'> & {
  routeKey: RouteKey;
  rest?: string[];
  query?: Record<string, string | undefined>;
  hash?: string;
};

export function buildQuery(query?: Record<string, string | undefined>): string {
  if (!query) return '';
  const entries = Object.entries(query).filter(([, v]) => v) as [string, string][];
  return entries.length ? `?${new URLSearchParams(entries).toString()}` : '';
}

/** Language-aware link: builds /tr/ilanlar, /en/listings or /ru/obyavleniya from a route key. */
export function LLink({ routeKey, rest, query, hash, ...props }: Props) {
  const lang = useLang();
  const to = `${buildPath(lang, routeKey, rest)}${buildQuery(query)}${hash ? `#${hash}` : ''}`;
  return <Link to={to} {...props} />;
}
