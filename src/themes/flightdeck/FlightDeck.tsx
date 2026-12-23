import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { courses, type Course } from '../../data/courseCatalog';
import { coursesData } from '../../data/coursesData';
import { upcomingBatches } from '../../data/weeklyBatches';
import { ApplyFields, BatchDay, CONTACT, Duration, Fee, IMG, PLink, bySlug, slugOf, usePreview } from '../shared';
import type { ThemeProps } from '../academy/Academy';
import './flightdeck.css';

const goals: [string, string, string[]][] = [
  ['pilot', 'Become a licensed remote pilot', ['dgca-small', 'dgca-medium', 'medium-upgrade', 'dgca-combined', 'refresher-course']],
  ['teach', 'Become a drone instructor', ['ttt-small', 'ttt-medium']],
  ['map', 'Survey and mapping', ['2d-mapping', '3d-mapping', 'site-asset-inspection', 'mining-excavation', 'data-processing', 'gis-analytics']],
  ['farm', 'Agriculture', ['drone-didi-agri', 'agriculture-precision']],
  ['film', 'Aerial filming and FPV', ['aerial-cinematography', 'fpv-basic', 'fpv-advanced']],
  ['build', 'Build, repair and inspect', ['assembly-basic', 'assembly-advanced', 'thermal-lidar']],
];
const popular = ['dgca-small', 'dgca-medium', 'dgca-combined'].map((s) => bySlug(s)!);

const Card: React.FC<{ c: Course; compared?: boolean; onCompare?: () => void; level?: 'h2' | 'h3' }> = ({ c, compared, onCompare, level: Title = 'h3' }) => {
  const { t } = usePreview();
  return (
    <li className="fd-card">
      <p className="fd-tag"><bdi>{c.Class}</bdi></p>
      <Title className="fd-title"><PLink path={`courses/${slugOf(c)}`}><bdi>{c.title}</bdi></PLink></Title>
      <dl>
        <div><dt>{t('duration')}</dt><dd><Duration course={c} /></dd></div>
        <div><dt>{t('nextBatch')}</dt><dd><BatchDay course={c} /></dd></div>
      </dl>
      <p className="fd-price"><Fee course={c} /></p>
      <div className="actions">
        <PLink path={`apply?course=${slugOf(c)}`} className="btn btn-primary">{t('apply')}</PLink>
        {onCompare && <label className="fd-compare"><input type="checkbox" checked={!!compared} onChange={onCompare} /> {t('compare')}</label>}
      </div>
    </li>
  );
};

const Home: React.FC = () => {
  const { t, to } = usePreview();
  const [goal, setGoal] = useState('pilot');
  const navigate = useNavigate();
  return (
    <>
      <section className="fd-hero">
        <div className="wrap fd-hero-in">
          <div>
            <h1>{t('heroTitle')}</h1>
            <p>{t('heroLead')}</p>
            <p className="fd-auth">{t('authText')}</p>
          </div>
          <form className="fd-finder" onSubmit={(e) => { e.preventDefault(); navigate(to(`courses?goal=${goal}`)); }}>
            <h2>{t('finder')}</h2>
            <div className="field"><label htmlFor="goal">{t('finderGoal')}</label>
              <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value)}>{goals.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select>
            </div>
            <button className="btn btn-primary" type="submit">{t('show')}</button>
          </form>
        </div>
      </section>
      <section><div className="wrap">
        <h2>{t('popular')}</h2>
        <ul className="plain fd-grid">{popular.map((c) => <Card key={c.id} c={c} />)}</ul>
        <p><PLink path="courses">{t('allCourses')} ({courses.length})</PLink></p>
      </div></section>
      <section className="fd-green"><div className="wrap">
        <h2>{t('weekly')}</h2>
        <ul className="plain fd-batches">{upcomingBatches.slice(0, 6).map((b) => <li key={b.course}><strong><bdi>{b.startDate}</bdi></strong><span><bdi>{b.course}</bdi></span><small><bdi>{b.location}</bdi></small></li>)}</ul>
      </div></section>
      <section><div className="wrap fd-half">
        <img src={`${IMG}/field.webp`} alt="Trainees practising with a drone outdoors" width="1200" height="800" loading="lazy" />
        <div><h2>{t('practical')}</h2><p>{t('practicalText')}</p><p>{t('eligibilityText')}</p></div>
      </div></section>
      <section className="fd-soft"><div className="wrap">
        <h2>{t('uses')}</h2>
        <ul className="plain fd-uses">{goals.slice(2).map(([id, label, list]) => <li key={id}><PLink path={`courses?goal=${id}`}><span>{label}</span><bdi>{list.length}</bdi></PLink></li>)}</ul>
      </div></section>
      <section><div className="wrap fd-end"><h2>{t('steps')}</h2><ol>{(['step1', 'step2', 'step3', 'step4'] as const).map((k) => <li key={k}>{t(k)}</li>)}</ol>
        <div className="actions"><PLink path="apply" className="btn btn-primary">{t('apply')}</PLink><a className="btn btn-line" href={CONTACT.whatsapp}>{t('whatsapp')}</a></div></div></section>
    </>
  );
};

const Courses: React.FC = () => {
  const { t } = usePreview();
  const [goal, setGoal] = useState(new URLSearchParams(useLocation().search).get('goal') ?? 'all');
  const [text, setText] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const slugs = goals.find((g) => g[0] === goal)?.[2];
  const list = courses.filter((c) => (!slugs || slugs.includes(slugOf(c))) && c.title.toLowerCase().includes(text.trim().toLowerCase()));
  const chosen = picked.map((s) => bySlug(s)!);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p.slice(-2), s]));
  return (
    <section><div className="wrap">
      <h1>{t('programmes')}</h1>
      <div className="field fd-search"><label htmlFor="q">{t('search')}</label><input id="q" type="search" value={text} onChange={(e) => setText(e.target.value)} /></div>
      <div className="fd-chips" role="group" aria-label={t('category')}>
        {[['all', t('all')], ...goals.map(([id, label]) => [id, label])].map(([id, label]) => <button type="button" key={id} aria-pressed={goal === id} onClick={() => setGoal(id)}>{label}</button>)}
      </div>
      {chosen.length > 1 && (
        <div className="fd-table" role="region" aria-label={t('comparing')} tabIndex={0}>
          <table><caption>{t('comparing')} <button type="button" onClick={() => setPicked([])}>{t('clear')}</button></caption>
            <thead><tr><td />{chosen.map((c) => <th scope="col" key={c.id}><bdi>{c.title}</bdi></th>)}</tr></thead>
            <tbody>
              <tr><th scope="row">{t('fee')}</th>{chosen.map((c) => <td key={c.id}><Fee course={c} /></td>)}</tr>
              <tr><th scope="row">{t('duration')}</th>{chosen.map((c) => <td key={c.id}><Duration course={c} /></td>)}</tr>
              <tr><th scope="row">{t('nextBatch')}</th>{chosen.map((c) => <td key={c.id}><BatchDay course={c} /></td>)}</tr>
              <tr><th scope="row">{t('level')}</th>{chosen.map((c) => <td key={c.id}><bdi>{c.level}</bdi></td>)}</tr>
            </tbody>
          </table>
        </div>
      )}
      <p role="status" className="fd-count">{list.length ? <><bdi>{list.length}</bdi> {t('programmes')}</> : t('noResults')}</p>
      <ul className="plain fd-grid">{list.map((c) => <Card key={c.id} c={c} level="h2" compared={picked.includes(slugOf(c))} onCompare={() => toggle(slugOf(c))} />)}</ul>
    </div></section>
  );
};

const Detail: React.FC<{ slug: string }> = ({ slug }) => {
  const { t } = usePreview();
  const c = bySlug(slug);
  const d = coursesData[slug];
  if (!c || !d) return <section><div className="wrap"><h1>{t('notFound')}</h1><PLink path="courses">{t('allCourses')}</PLink></div></section>;
  return (
    <>
      <section className="fd-hero"><div className="wrap">
        <p><PLink path="courses">{t('allCourses')}</PLink></p>
        <h1><bdi>{d.title}</bdi></h1>
        <p><bdi>{d.subtitle}</bdi></p>
        <dl className="fd-figures">
          <div><dt>{t('fee')}</dt><dd><Fee course={c} /></dd></div>
          <div><dt>{t('duration')}</dt><dd><Duration course={c} /></dd></div>
          <div><dt>{t('nextBatch')}</dt><dd><BatchDay course={c} /></dd></div>
          <div><dt>{t('location')}</dt><dd><bdi>{d.locations.join(', ')}</bdi></dd></div>
        </dl>
        <div className="actions"><PLink path={`apply?course=${slug}`} className="btn btn-primary">{t('apply')}</PLink><a className="btn btn-line" href={CONTACT.whatsapp}>{t('whatsapp')}</a></div>
      </div></section>
      <section><div className="wrap fd-half fd-start">
        <div><h2>{t('learn')}</h2><ul className="plain fd-checks">{d.learningOutcomes.map((o) => <li key={o}><bdi>{o}</bdi></li>)}</ul></div>
        <div><img src={`${IMG}/${slug.includes('medium') ? 'medium' : 'drone'}.webp`} alt="Training drone used at India Drone Academy" width="1200" height="800" />
          <h2>{t('overview')}</h2><p dir="auto">{d.description}</p>
          <p><strong>{t('language')}:</strong> <bdi>{d.language}</bdi></p></div>
      </div></section>
      <section className="fd-soft"><div className="wrap fd-narrow"><h2>{t('questions')}</h2>{d.faq.map((f) => <details key={f.question}><summary><bdi>{f.question}</bdi></summary><p dir="auto">{f.answer}</p></details>)}</div></section>
    </>
  );
};

const FlightDeck: React.FC<ThemeProps> = ({ path, form, menu, toggleMenu }) => {
  const { t } = usePreview();
  const [page, slug] = path.split('/');
  return (
    <>
      <header className="fd-header"><div className="wrap">
        <PLink><img src="/theme-preview/logo-white.png" alt="India Drone Academy, home" className="fd-logo" /></PLink>
        <button type="button" className="fd-menu" aria-expanded={menu} aria-controls="fd-nav" onClick={toggleMenu}>{t('menu')}</button>
        <nav id="fd-nav" className={menu ? 'open' : ''} aria-label={t('menu')}>
          <PLink path="courses">{t('programmes')}</PLink>
          <PLink path="apply">{t('admission')}</PLink>
          <a href={CONTACT.tel}><bdi dir="ltr">{CONTACT.phone}</bdi></a>
          <PLink path="apply" className="btn btn-primary">{t('apply')}</PLink>
        </nav>
      </div></header>
      <main id="main">
        {page === 'courses' && slug ? <Detail slug={slug} />
          : page === 'courses' ? <Courses />
          : page === 'apply' ? <section className="fd-soft"><div className="wrap fd-form"><h1>{t('apply')}</h1><p>{t('eligibilityText')}</p><ApplyFields state={form[0]} setState={form[1]} /></div></section>
          : <Home />}
      </main>
      <footer className="fd-footer"><div className="wrap"><strong>India Drone Academy</strong><p><bdi>{CONTACT.address}</bdi></p><p><a href={CONTACT.tel}>{t('call')} <bdi dir="ltr">{CONTACT.phone}</bdi></a></p></div></footer>
      {page !== 'apply' && (
        <nav className="fd-bar" aria-label={t('enquire')}><PLink path={slug ? `apply?course=${slug}` : 'apply'} className="btn btn-primary">{t('apply')}</PLink><a className="btn btn-line" href={CONTACT.whatsapp}>{t('enquire')}</a></nav>
      )}
    </>
  );
};

export default FlightDeck;
