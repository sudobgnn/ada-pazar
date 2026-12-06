import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { useLang } from '../hooks/useLang';
import { usePrefs } from '../hooks/usePrefs';
import { buildPath } from '../i18n/routes';
import { buildQuery } from './LLink';
import { categories, districts } from '../data/taxonomy';

/** Main marketplace search: keyword + category + district. Submits to the localized listings URL. */
export function SearchForm({ onDone }: { onDone?: () => void }) {
  const { t } = useTranslation();
  const lang = useLang();
  const navigate = useNavigate();
  const { district: savedDistrict } = usePrefs();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [district, setDistrict] = useState(savedDistrict);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate(`${buildPath(lang, 'listings')}${buildQuery({ q: q.trim() || undefined, category: category || undefined, district: district || undefined })}`);
    onDone?.();
  };

  return (
    <form
      onSubmit={submit}
      role="search"
      className="grid gap-2 rounded-lg border border-line bg-white p-2 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.25)] md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
    >
      <label className="relative block">
        <span className="sr-only">{t('search.placeholderLong')}</span>
        <Search size={18} strokeWidth={1.6} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('search.placeholderLong')}
          className="field border-transparent bg-sand pl-10"
        />
      </label>
      <label className="block">
        <span className="sr-only">{t('search.category')}</span>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="field border-transparent bg-sand">
          <option value="">{t('search.allCategories')}</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {t(`categories.${c.slug}`)}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="sr-only">{t('search.district')}</span>
        <select value={district} onChange={(e) => setDistrict(e.target.value)} className="field border-transparent bg-sand">
          <option value="">{t('search.allDistrictsOption')}</option>
          {districts.map((d) => (
            <option key={d.slug} value={d.slug}>
              {t(`districts.${d.slug}`)}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn-accent h-11 md:px-8">
        {t('search.button')}
      </button>
    </form>
  );
}
