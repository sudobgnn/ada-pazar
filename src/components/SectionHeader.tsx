import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { LLink } from './LLink';
import type { RouteKey } from '../i18n/routes';

interface Props {
  title: string;
  subtitle?: string;
  moreRoute?: RouteKey;
  moreRest?: string[];
  moreQuery?: Record<string, string | undefined>;
}

export function SectionHeader({ title, subtitle, moreRoute, moreRest, moreQuery }: Props) {
  const { t } = useTranslation();
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-muted md:text-base">{subtitle}</p>}
      </div>
      {moreRoute && (
        <LLink
          routeKey={moreRoute}
          rest={moreRest}
          query={moreQuery}
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-dark"
        >
          {t('common.viewAll')}
          <ArrowRight size={16} aria-hidden="true" />
        </LLink>
      )}
    </div>
  );
}
