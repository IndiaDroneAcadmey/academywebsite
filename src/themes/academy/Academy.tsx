import React from 'react';
import { courses, type Course } from '../../data/courseCatalog';
import { coursesData } from '../../data/coursesData';
import { ApplyFields, BatchDay, CONTACT, Duration, Fee, IMG, PLink, bySlug, slugOf, usePreview, type FormState } from '../shared';
import './academy.css';

export interface ThemeProps { path: string; form: [FormState, React.Dispatch<React.SetStateAction<FormState>>]; menu: boolean; toggleMenu: () => void }

const dgca = courses.filter((c) => c.Class === 'DGCA Certified');
const others = courses.filter((c) => c.Class !== 'DGCA Certified');

const CourseTable: React.FC<{ list: Course[]; caption: string }> = ({ list, caption }) => {
  const { t } = usePreview();
  return (
    <table className="ac-table">
      <caption>{caption}</caption>
      <thead><tr><th scope="col">{t('course')}</th><th scope="col">{t('duration')}</th><th scope="col">{t('nextBatch')}</th><th scope="col">{t('fee')}</th></tr></thead>
      <tbody>
        {list.map((c) => (
          <tr key={c.id}>
            <th scope="row"><PLink path={`courses/${slugOf(c)}`}><bdi>{c.title}</bdi></PLink></th>
            <td data-label={t('duration')}><Duration course={c} /></td>
            <td data-label={t('nextBatch')}><BatchDay course={c} /></td>
            <td data-label={t('fee')}><Fee course={c} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

const Home: React.FC = () => {
  const { t } = usePreview();
  return (
    <>
      <section className="ac-hero">
        <div className="wrap ac-split">
          <div>
            <h1>{t('heroTitle')}</h1>
            <p className="ac-lead">{t('heroLead')}</p>
            <div className="actions">
              <PLink path="apply" className="btn btn-primary">{t('apply')}</PLink>
              <PLink path="courses" className="btn btn-line">{t('viewCourses')}</PLink>
            </div>
          </div>
          <img src={`${IMG}/hero.webp`} width="1600" height="969" alt="India Drone Academy trainees and instructors with drones at the flying ground" />
        </div>
      </section>
      <section className="ac-auth" aria-labelledby="auth"><div className="wrap ac-auth-in"><h2 id="auth">{t('authorisation')}</h2><p>{t('authText')}</p></div></section>
      <section><div className="wrap">
        <CourseTable list={dgca} caption={t('dgcaCourses')} />
        <p className="ac-more"><PLink path="courses">{t('allCourses')} ({courses.length})</PLink></p>
      </div></section>
      <section className="ac-tint"><div className="wrap">
        <h2>{t('practical')}</h2><p>{t('practicalText')}</p>
        <div className="ac-photos">
          {[['field', 'Trainees practising with a drone outdoors'], ['class', 'Classroom theory session'], ['flight', 'Agriculture drone in flight during training']].map(([f, alt]) => (
            <img key={f} src={`${IMG}/${f}.webp`} alt={alt} loading="lazy" width="600" height="400" />
          ))}
        </div>
      </div></section>
      <section id="admission"><div className="wrap ac-split ac-top">
        <div><h2>{t('steps')}</h2><ol className="ac-steps">{(['step1', 'step2', 'step3', 'step4'] as const).map((k) => <li key={k}>{t(k)}</li>)}</ol></div>
        <div className="ac-box"><h2>{t('eligibility')}</h2><p>{t('eligibilityText')}</p><PLink path="apply" className="btn btn-primary">{t('apply')}</PLink></div>
      </div></section>
    </>
  );
};

const Courses: React.FC = () => {
  const { t } = usePreview();
  return (
    <section><div className="wrap">
      <h1>{t('programmes')}</h1>
      <CourseTable list={dgca} caption={t('dgcaCourses')} />
      <CourseTable list={others} caption={t('otherCourses')} />
    </div></section>
  );
};

const Detail: React.FC<{ slug: string }> = ({ slug }) => {
  const { t } = usePreview();
  const c = bySlug(slug);
  const d = coursesData[slug];
  if (!c || !d) return <section><div className="wrap"><h1>{t('notFound')}</h1><PLink path="courses">{t('allCourses')}</PLink></div></section>;
  const certificate = /DGCA .*Mapping/.test(d.certificate) ? t('tbc') : d.certificate;
  return (
    <section><div className="wrap">
      <nav className="ac-crumbs" aria-label="Breadcrumb"><PLink>{t('home')}</PLink> / <PLink path="courses">{t('programmes')}</PLink> / <bdi>{c.title}</bdi></nav>
      <h1><bdi>{d.title}</bdi></h1>
      <p className="ac-lead"><bdi>{d.subtitle}</bdi></p>
      <div className="ac-detail">
        <aside className="ac-box" aria-labelledby="facts">
          <h2 id="facts">{t('facts')}</h2>
          <dl>
            <dt>{t('fee')}</dt><dd><Fee course={c} /></dd>
            <dt>{t('duration')}</dt><dd><Duration course={c} /></dd>
            <dt>{t('nextBatch')}</dt><dd><BatchDay course={c} /></dd>
            <dt>{t('location')}</dt><dd><bdi>{d.locations.join(', ')}</bdi></dd>
            <dt>{t('mode')}</dt><dd><bdi>{d.mode}</bdi></dd>
            <dt>{t('certificate')}</dt><dd><bdi>{certificate}</bdi></dd>
            <dt>{t('language')}</dt><dd><bdi>{d.language}</bdi></dd>
          </dl>
          <PLink path={`apply?course=${slug}`} className="btn btn-primary">{t('apply')}</PLink>
        </aside>
        <div>
          <img src={`${IMG}/${slug.includes('medium') ? 'medium' : 'drone'}.webp`} alt="Training drone used at India Drone Academy" width="1200" height="800" />
          <h2>{t('overview')}</h2><p dir="auto">{d.description}</p>
          <h2>{t('learn')}</h2><ul className="ac-list">{d.learningOutcomes.map((o) => <li key={o}><bdi>{o}</bdi></li>)}</ul>
          <h2>{t('questions')}</h2>
          {d.faq.map((f) => <details key={f.question}><summary><bdi>{f.question}</bdi></summary><p dir="auto">{f.answer}</p></details>)}
        </div>
      </div>
    </div></section>
  );
};

const Academy: React.FC<ThemeProps> = ({ path, form, menu, toggleMenu }) => {
  const { t } = usePreview();
  const [page, slug] = path.split('/');
  return (
    <>
      <header className="ac-header"><div className="wrap">
        <PLink><img src="/IDA.png" alt="India Drone Academy, home" className="ac-logo" /></PLink>
        <button type="button" className="ac-menu" aria-expanded={menu} aria-controls="ac-nav" onClick={toggleMenu}>{t('menu')}</button>
        <nav id="ac-nav" className={menu ? 'open' : ''} aria-label={t('menu')}>
          <PLink path="courses">{t('programmes')}</PLink>
          <PLink path="apply">{t('admission')}</PLink>
          <a href={CONTACT.whatsapp}>{t('contact')}</a>
          <PLink path="apply" className="btn btn-primary">{t('apply')}</PLink>
        </nav>
      </div></header>
      <main id="main">
        {page === 'courses' && slug ? <Detail slug={slug} />
          : page === 'courses' ? <Courses />
          : page === 'apply' ? <section><div className="wrap ac-form"><h1>{t('admission')}</h1><p className="ac-lead">{t('eligibilityText')}</p><ApplyFields state={form[0]} setState={form[1]} /></div></section>
          : <Home />}
      </main>
      <footer className="ac-footer"><div className="wrap">
        <div><strong>India Drone Academy</strong><p><bdi>{CONTACT.address}</bdi></p></div>
        <div className="actions"><a href={CONTACT.tel}>{t('call')} <bdi dir="ltr">{CONTACT.phone}</bdi></a><a href={CONTACT.whatsapp}>{t('whatsapp')}</a></div>
      </div></footer>
    </>
  );
};

export default Academy;
