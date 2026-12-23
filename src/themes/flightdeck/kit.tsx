import React from 'react';
import { courses, type Course } from '../../data/courseCatalog';
import { coursesData } from '../../data/coursesData';
import { upcomingBatches } from '../../data/weeklyBatches';

export const IMG = '/flightdeck';
export const CONTACT = {
  phone: '+91 91888 83344',
  tel: 'tel:+919188883344',
  whatsapp: 'https://wa.me/919188883344',
};
const TBC = 'To be confirmed';

export const slugOf = (c: Course) => c.link.split('/').pop() as string;
export const bySlug = (slug: string) => courses.find((c) => slugOf(c) === slug);

/** The listing and detail data disagree on some durations: never pick one silently. */
const durationOf = (c: Course): string | null => {
  const detail = coursesData[slugOf(c)];
  return detail && detail.duration !== c.duration ? null : c.duration;
};

const batchAlias: Record<string, string> = {
  'site-asset-inspection': 'Site Asset Mapping',
  'assembly-basic': 'Drone Assembly & Repair',
  'assembly-advanced': 'Drone Assembly & Repair',
  'fpv-basic': 'FPV Drone Training',
  'fpv-advanced': 'FPV Drone Training',
};
const batchDayOf = (c: Course): string | null =>
  upcomingBatches.find((b) => b.course === (batchAlias[slugOf(c)] ?? c.title))?.startDate ?? null;

export const Duration: React.FC<{ course: Course }> = ({ course }) => <>{durationOf(course) ?? TBC}</>;
export const BatchDay: React.FC<{ course: Course }> = ({ course }) => <>{batchDayOf(course) ?? TBC}</>;
export const Fee: React.FC<{ course: Course }> = ({ course }) => (
  <span className="fee">{course.price} <small>{course.gst}</small></span>
);

/** Scopes the theme's CSS to its own parts; the rest of the site keeps its current styling. */
export const Scope: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = '', children }) => (
  <div className={`fd ${className}`}>{children}</div>
);
