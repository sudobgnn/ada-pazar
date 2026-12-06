import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, Images } from 'lucide-react';
import { LLink } from './LLink';
import { CategoryIcon } from './CategoryIcon';
import { categories } from '../data/taxonomy';
import { useLang } from '../hooks/useLang';
import { formatPrice, formatRelativeDays } from '../lib/format';
import { toggleFavorite, useDB, type Listing } from '../lib/store';
import { daysAgo, listingTitle } from '../lib/listing';
import { buildPath } from '../i18n/routes';

/** Marketplace listing card. Price is always shown in the seller's original currency. */
export function ListingCard({ item }: { item: Listing }) {
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const db = useDB();
  const cat = categories.find((c) => c.slug === item.category);
  const title = listingTitle(item, t);
  const fav = !!db.session && (db.favorites[db.session] ?? []).includes(item.id);

  const onFav = () => {
    if (!toggleFavorite(item.id)) navigate(`${buildPath(lang, 'login')}?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
  };

  return (
    <article className="group relative">
      <LLink routeKey="listing" rest={[item.id]} className="block" aria-label={title}>
        <div className="relative aspect-[4/3] overflow-hidden rounded bg-sand">
          {item.images[0] ? (
            <img src={item.images[0]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-accent opacity-30 transition-transform duration-500 group-hover:scale-105">
              {cat && <CategoryIcon name={cat.icon} size={56} strokeWidth={1.1} />}
            </div>
          )}
          {item.demo && <span className="badge-demo absolute left-2 top-2">{t('common.demo')}</span>}
          {item.status === 'sold' && <span className="absolute left-2 top-2 rounded-sm bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">{t('status.sold')}</span>}
          {item.featured && (
            <span className="absolute bottom-2 left-2 rounded-sm bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              {t('common.featured')}
            </span>
          )}
          {item.images.length > 1 && (
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-sm bg-black/60 px-1.5 py-0.5 text-[11px] text-white">
              <Images size={12} aria-hidden="true" /> {item.images.length}
            </span>
          )}
        </div>
        <div className="pt-3">
          <p className="text-[17px] font-semibold tracking-tight text-ink">
            {item.price === null ? (
              <span className="text-sm font-medium text-muted">{t('common.contactForPrice')}</span>
            ) : (
              <>
                {formatPrice(item.price, item.currency, lang)}
                {item.monthly && <span className="ml-1 text-sm font-normal text-muted">{t('common.perMonth')}</span>}
              </>
            )}
          </p>
          <h3 className="mt-1 line-clamp-2 pr-6 text-[15px] leading-snug text-body group-hover:text-accent">{title}</h3>
          <p className="mt-1.5 text-xs text-muted">
            {t(`districts.${item.district}`)} · {t(`categories.${item.sub}`)}
          </p>
          <p className="mt-0.5 text-xs text-muted">{formatRelativeDays(daysAgo(item.createdAt), lang, t('common.justNow'))}</p>
        </div>
      </LLink>
      <button
        type="button"
        onClick={onFav}
        aria-pressed={fav}
        aria-label={fav ? t('listing.unfavorite') : t('listing.favorite')}
        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:scale-105"
      >
        <Heart size={17} strokeWidth={1.8} className={fav ? 'fill-accent text-accent' : ''} aria-hidden="true" />
      </button>
    </article>
  );
}
