import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { coursesData } from '../data/coursesData';

const SITE = 'India Drone Academy';
const pages: Record<string, [string, string]> = {
  '/': ['Drone Pilot Training in Hyderabad', 'India Drone Academy, Hyderabad: remote pilot training and drone skill courses in mapping, agriculture, inspection and filming.'],
  '/courses': ['Drone Training Courses and Fees', 'Compare India Drone Academy courses: remote pilot training, mapping, agriculture, inspection, filming and FPV, with fees and durations.'],
  '/apply': ['Apply for Drone Training', 'Apply for a drone training course at India Drone Academy. A counsellor will contact you about your batch.'],
  '/contact': ['Contact Us', 'Call, WhatsApp or visit India Drone Academy in Hyderabad.'],
  '/why-ida': ['Why India Drone Academy', 'Training approach, facilities and instructors at India Drone Academy.'],
  '/success-stories': ['Student Success Stories', 'Stories from students trained at India Drone Academy.'],
  '/partnerships': ['Partnerships', 'Partner with India Drone Academy for drone training and industry programmes.'],
  '/collaborate': ['Institutional Collaboration', 'Drone training programmes for colleges, universities and organisations.'],
  '/curriculum': ['Institutional Curriculum', 'Drone curriculum options for institutions.'],
  '/applyintern': ['Drone Internship Programme', 'Apply for an internship at India Drone Academy.'],
  '/applyworkshop': ['Drone Workshops', 'Register for a drone workshop at India Drone Academy.'],
  '/gallery': ['Gallery', 'Photos from training at India Drone Academy.'],
  '/video': ['Videos', 'Videos from India Drone Academy.'],
  '/blog': ['Blog', 'Articles on drone training and careers from India Drone Academy.'],
  '/privacy': ['Privacy Policy', 'How India Drone Academy handles personal information.'],
  '/terms': ['Terms and Conditions', 'Terms and conditions for India Drone Academy.'],
  '/sitemap': ['Sitemap', 'All pages on the India Drone Academy website.'],
};

/** Gives each page its own title and description (they were identical on every page). */
const PageMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const course = pathname.startsWith('/courses/') ? coursesData[pathname.split('/')[2]] : undefined;
    const [title, description] = course ? [course.title, course.subtitle] : pages[pathname] ?? ['Page not found', ''];
    document.title = `${title} | ${SITE}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description || pages['/'][1]);
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const hide = !course && !pages[pathname]; // unknown and unlisted pages stay out of search
    if (hide && !robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots); }
    if (robots) robots.content = hide ? 'noindex' : 'index, follow';
  }, [pathname]);
  return null;
};

export default PageMeta;
