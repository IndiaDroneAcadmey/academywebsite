import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { courses, type Course } from '../../data/courseCatalog';
import { coursesData } from '../../data/coursesData';
import { upcomingBatches } from '../../data/weeklyBatches';
import BrochureModal from '../../components/BrochureModal';
import ThemeSelect from '../../theme/ThemeSelect';
import ApplyForm from './ApplyForm';
import { BatchDay, CONTACT, Duration, Fee, IMG, Scope, bySlug, slugOf } from './kit';
import './deck.css';

const goals: [string, string, string[]][] = [
  ['pilot', 'Become a licensed remote pilot', ['dgca-small', 'dgca-medium', 'medium-upgrade', 'dgca-combined', 'refresher-course']],
  ['teach', 'Become a drone instructor', ['ttt-small', 'ttt-medium']],
  ['map', 'Survey and mapping', ['2d-mapping', '3d-mapping', 'site-asset-inspection', 'mining-excavation', 'data-processing', 'gis-analytics']],
  ['farm', 'Agriculture', ['drone-didi-agri', 'agriculture-precision']],
  ['film', 'Aerial filming and FPV', ['aerial-cinematography', 'fpv-basic', 'fpv-advanced']],
  ['build', 'Build, repair and inspect', ['assembly-basic', 'assembly-advanced', 'thermal-lidar']],
];
const popular = ['dgca-small', 'dgca-medium', 'dgca-combined'].map((s) => bySlug(s)!);
const steps = ['Send your application', 'A counsellor contacts you', 'Confirm your batch and fee', 'Attend training'];

const Card: React.FC<{ c: Course; compared?: boolean; onCompare?: () => void; level?: 'h2' | 'h3' }> = ({ c, compared, onCompare, level: Title = 'h3' }) => (
  <li className="fd-card">
    <p className="fd-tag">{c.Class}</p>
    <Title className="fd-title"><Link to={c.link}>{c.title}</Link></Title>
    <dl>
      <div><dt>Duration</dt><dd><Duration course={c} /></dd></div>
      <div><dt>Batch starts</dt><dd><BatchDay course={c} /></dd></div>
    </dl>
    <p className="fd-price"><Fee course={c} /></p>
    <div className="actions">
      <Link to={`/apply?course=${slugOf(c)}`} className="btn btn-primary">Apply now</Link>
      {onCompare && <label className="fd-compare"><input type="checkbox" checked={!!compared} onChange={onCompare} /> Compare</label>}
    </div>
  </li>
);

export const Home: React.FC = () => {
  const [goal, setGoal] = useState('pilot');
  const navigate = useNavigate();
  return (
    <Scope>
      <section className="fd-hero">
        <div className="wrap fd-hero-in">
          <div>
            <h1>Drone pilot training in Hyderabad</h1>
            <p>DGCA-authorised remote pilot training, with practical flying, and skill courses in mapping, agriculture, inspection and filming.</p>
            <p className="fd-auth">DGCA-authorised Remote Pilot Training Organisation. Authorisation No. 06/2025, valid February 2025 to February 2030.</p>
          </div>
          <form className="fd-finder" onSubmit={(e) => { e.preventDefault(); navigate(`/courses?goal=${goal}`); }}>
            <h2>Find your course</h2>
            <div className="field"><label htmlFor="goal">What do you want to do?</label>
              <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value)}>{goals.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select>
            </div>
            <button className="btn btn-primary" type="submit">Show courses</button>
          </form>
        </div>
      </section>
      <section><div className="wrap">
        <h2>Popular courses</h2>
        <ul className="plain fd-grid">{popular.map((c) => <Card key={c.id} c={c} />)}</ul>
        <p><Link to="/courses">All courses ({courses.length})</Link></p>
      </div></section>
      <section className="fd-green"><div className="wrap">
        <h2>Weekly batches</h2>
        <ul className="plain fd-batches">{upcomingBatches.slice(0, 6).map((b) => <li key={b.course}><strong>{b.startDate}</strong><span>{b.course}</span><small>{b.location}</small></li>)}</ul>
      </div></section>
      <section><div className="wrap fd-half">
        <img src={`${IMG}/field.webp`} alt="Trainees practising with a drone outdoors" width="1200" height="800" loading="lazy" />
        <div><h2>Practical training</h2><p>Students at field sessions and in the classroom.</p><p>Age 18 or above, 10th standard pass, basic English. No flying experience needed.</p></div>
      </div></section>
      <section className="fd-soft"><div className="wrap">
        <h2>Where drone skills are used</h2>
        <ul className="plain fd-uses">{goals.slice(2).map(([id, label, list]) => <li key={id}><Link to={`/courses?goal=${id}`}><span>{label}</span><span>{list.length}</span></Link></li>)}</ul>
      </div></section>
      <section><div className="wrap fd-end"><h2>How admission works</h2><ol>{steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <div className="actions"><Link to="/apply" className="btn btn-primary">Apply now</Link><a className="btn btn-line" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a></div></div></section>
    </Scope>
  );
};

export const Courses: React.FC = () => {
  const [goal, setGoal] = useState(new URLSearchParams(useLocation().search).get('goal') ?? 'all');
  const [text, setText] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [brochure, setBrochure] = useState(false);
  const slugs = goals.find((g) => g[0] === goal)?.[2];
  const list = courses.filter((c) => (!slugs || slugs.includes(slugOf(c))) && c.title.toLowerCase().includes(text.trim().toLowerCase()));
  const chosen = picked.map((s) => bySlug(s)!);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p.slice(-2), s]));
  return (
    <>
      <Scope><section><div className="wrap">
        <h1>Courses</h1>
        <div className="field fd-search"><label htmlFor="q">Search courses</label><input id="q" type="search" value={text} onChange={(e) => setText(e.target.value)} /></div>
        <div className="fd-chips" role="group" aria-label="Category">
          {[['all', 'All'], ...goals.map(([id, label]) => [id, label])].map(([id, label]) => <button type="button" key={id} aria-pressed={goal === id} onClick={() => setGoal(id)}>{label}</button>)}
        </div>
        {chosen.length > 1 && (
          <div className="fd-table" role="region" aria-label="Comparison" tabIndex={0}>
            <table><caption>Comparison <button type="button" onClick={() => setPicked([])}>Clear</button></caption>
              <thead><tr><td />{chosen.map((c) => <th scope="col" key={c.id}>{c.title}</th>)}</tr></thead>
              <tbody>
                <tr><th scope="row">Fee</th>{chosen.map((c) => <td key={c.id}><Fee course={c} /></td>)}</tr>
                <tr><th scope="row">Duration</th>{chosen.map((c) => <td key={c.id}><Duration course={c} /></td>)}</tr>
                <tr><th scope="row">Batch starts</th>{chosen.map((c) => <td key={c.id}><BatchDay course={c} /></td>)}</tr>
                <tr><th scope="row">Level</th>{chosen.map((c) => <td key={c.id}>{c.level}</td>)}</tr>
              </tbody>
            </table>
          </div>
        )}
        <p role="status" className="fd-count">{list.length ? `${list.length} courses` : 'No course matches. Clear the search or choose All.'}</p>
        <ul className="plain fd-grid">{list.map((c) => <Card key={c.id} c={c} level="h2" compared={picked.includes(slugOf(c))} onCompare={() => toggle(slugOf(c))} />)}</ul>
        <button type="button" className="btn btn-line" onClick={() => setBrochure(true)}>Download all brochures</button>
      </div></section></Scope>
      {brochure && <BrochureModal onClose={() => setBrochure(false)} />}
    </>
  );
};

export const Detail: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const [brochure, setBrochure] = useState(false);
  const c = bySlug(slug);
  const d = coursesData[slug];
  if (!c || !d) return <Scope><section><div className="wrap"><h1>Course not found.</h1><Link to="/courses">All courses</Link></div></section></Scope>;
  return (
    <>
      <Scope>
        <section className="fd-hero"><div className="wrap">
          <p><Link to="/courses">All courses</Link></p>
          <h1>{d.title}</h1>
          <p>{d.subtitle}</p>
          <dl className="fd-figures">
            <div><dt>Fee</dt><dd><Fee course={c} /></dd></div>
            <div><dt>Duration</dt><dd><Duration course={c} /></dd></div>
            <div><dt>Batch starts</dt><dd><BatchDay course={c} /></dd></div>
            <div><dt>Location</dt><dd>{d.locations.join(', ')}</dd></div>
          </dl>
          <div className="actions">
            <Link to={`/apply?course=${slug}`} className="btn btn-primary">Apply now</Link>
            <button type="button" className="btn btn-line" onClick={() => setBrochure(true)}>Download brochure</button>
            <a className="btn btn-line" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div></section>
        <section><div className="wrap fd-half fd-start">
          <div><h2>What you will learn</h2><ul className="plain fd-checks">{d.learningOutcomes.map((o) => <li key={o}>{o}</li>)}</ul></div>
          <div><img src={`${IMG}/${slug.includes('medium') ? 'medium' : 'drone'}.webp`} alt="Training drone used at India Drone Academy" width="1200" height="800" />
            <h2>Overview</h2><p>{d.description}</p>
            <p><strong>Teaching language:</strong> {d.language}</p></div>
        </div></section>
        <section className="fd-soft"><div className="wrap fd-narrow"><h2>Questions</h2>{d.faq.map((f) => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div></section>
      </Scope>
      {brochure && <BrochureModal course={{ title: c.title, brochureLink: c.brochureLink }} onClose={() => setBrochure(false)} />}
    </>
  );
};

export const Apply: React.FC = () => (
  <Scope><section className="fd-soft"><div className="wrap fd-form"><ApplyForm /></div></section></Scope>
);

const main = [['/courses', 'Courses'], ['/why-ida', 'Why IDA?'], ['/success-stories', 'Success stories'], ['/partnerships', 'Partnerships'], ['/contact', 'Contact']];
const more = [['/collaborate', 'Collaborate with us'], ['/applyintern', 'Internships'], ['/applyworkshop', 'Workshops'], ['/gallery', 'Gallery'], ['/video', 'Videos']];

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  useEffect(() => { setMenu(false); setMoreOpen(false); }, [pathname]);
  const link = ([to, label]: string[]) => <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined}>{label}</Link>;
  return (
    <Scope className="fd-top">
      <a className="skip" href="#main">Skip to content</a>
      <header className="fd-header"><div className="wrap">
        <Link to="/"><img src={`${IMG}/logo-white.png`} alt="India Drone Academy, home" className="fd-logo" /></Link>
        <button type="button" className="fd-menu" aria-expanded={menu} aria-controls="fd-nav" onClick={() => setMenu((m) => !m)}>Menu</button>
        <nav id="fd-nav" className={menu ? 'open' : ''} aria-label="Main">
          {main.map(link)}
          <details className="fd-more" open={moreOpen} onToggle={(e) => setMoreOpen(e.currentTarget.open)}>
            <summary>More</summary>
            <div>{more.map(link)}</div>
          </details>
          <a href={CONTACT.tel}>{CONTACT.phone}</a>
          <ThemeSelect className="fd-theme" />
          <Link to="/apply" className="btn btn-primary">Apply now</Link>
        </nav>
      </div></header>
    </Scope>
  );
};

/** Phone-width bar that keeps the two main actions in reach. */
export const ActionBar: React.FC = () => {
  const { pathname } = useLocation();
  if (pathname === '/apply') return null;
  const slug = pathname.match(/^\/courses\/([^/]+)$/)?.[1];
  return (
    <Scope>
      <nav className="fd-bar" aria-label="Enquire">
        <Link to={slug ? `/apply?course=${slug}` : '/apply'} className="btn btn-primary">Apply now</Link>
        <a className="btn btn-line" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </nav>
    </Scope>
  );
};
