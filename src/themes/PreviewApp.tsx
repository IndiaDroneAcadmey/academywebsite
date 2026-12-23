import React, { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import Academy from './academy/Academy';
import FlightDeck from './flightdeck/FlightDeck';
import { PreviewContext, makeT, useFormState, type ThemeId } from './shared';
import type { Lang } from './strings';
import './base.css';

const names: Record<ThemeId, string> = { academy: 'A: Academy', flightdeck: 'B: Flight Deck' };

const PreviewApp: React.FC = () => {
  const { pathname } = useLocation();
  const [params, setParams] = useSearchParams();
  const [, , themeSegment, ...rest] = pathname.split('/');
  const theme: ThemeId = themeSegment === 'flightdeck' ? 'flightdeck' : 'academy';
  const path = rest.join('/');
  const lang: Lang = (['te', 'ur'] as const).find((l) => l === params.get('lang')) ?? 'en';
  const form = useFormState(); // held here so that switching theme or language keeps typed values
  const [menu, setMenu] = useState(false);
  const t = makeT(lang);
  const query = lang === 'en' ? '' : `?lang=${lang}`;
  const to = (p = '') => {
    const [base, q] = p.split('?');
    const search = [q, query.slice(1)].filter(Boolean).join('&');
    return `/preview/${theme}${base ? `/${base}` : ''}${search ? `?${search}` : ''}`;
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    return () => { document.documentElement.lang = 'en'; document.documentElement.dir = 'ltr'; };
  }, [lang]);
  useEffect(() => setMenu(false), [pathname]);

  const Theme = theme === 'academy' ? Academy : FlightDeck;
  return (
    <PreviewContext.Provider value={{ theme, lang, t, to }}>
      <div className={`pv pv-${theme}`}>
        <a className="skip" href="#main">{t('skip')}</a>
        <aside className="pv-bar" aria-label={t('previewBar')}>
          <strong>{t('previewBar')}{t('draftNote') && ` · ${t('draftNote')}`}</strong>
          {(Object.keys(names) as ThemeId[]).map((id) => (
            <Link key={id} aria-current={id === theme ? 'page' : undefined} to={`/preview/${id}${path ? `/${path}` : ''}${params.toString() ? `?${params}` : ''}`}>{names[id]}</Link>
          ))}
          <a href="/">{t('existing')}</a>
          <select aria-label="Language" value={lang} onChange={(e) => {
            const next = new URLSearchParams(params);
            if (e.target.value === 'en') next.delete('lang'); else next.set('lang', e.target.value);
            setParams(next, { replace: true });
          }}>
            <option value="en">English</option><option value="te">తెలుగు</option><option value="ur">اردو</option>
          </select>
        </aside>
        <Theme path={path} form={form} menu={menu} toggleMenu={() => setMenu((m) => !m)} />
      </div>
    </PreviewContext.Provider>
  );
};

export default PreviewApp;
