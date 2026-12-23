import React, { createContext, useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { courses, type Course } from '../data/courseCatalog';
import { coursesData } from '../data/coursesData';
import { upcomingBatches } from '../data/weeklyBatches';
import { strings, type Lang, type StringKey } from './strings';

export type ThemeId = 'academy' | 'flightdeck';
export const IMG = '/theme-preview';
export const CONTACT = {
  phone: '+91 91888 83344',
  tel: 'tel:+919188883344',
  whatsapp: 'https://wa.me/919188883344',
  address: '5A/6B, White Waters, Timber Lake Colony, Shaikpet, Hyderabad 500008',
};

export const slugOf = (c: Course) => c.link.split('/').pop() as string;
export const bySlug = (slug: string) => courses.find((c) => slugOf(c) === slug);

/** The listing and detail data disagree on some durations: never pick one silently. */
export const durationOf = (c: Course): string | null => {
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
export const batchDayOf = (c: Course): string | null =>
  upcomingBatches.find((b) => b.course === (batchAlias[slugOf(c)] ?? c.title))?.startDate ?? null;

interface Ctx { theme: ThemeId; lang: Lang; t: (k: StringKey) => string; to: (path?: string) => string }
export const PreviewContext = createContext<Ctx>(null as unknown as Ctx);
export const usePreview = () => useContext(PreviewContext);
export const makeT = (lang: Lang) => (k: StringKey) => strings[lang][k];

export const PLink: React.FC<{ path?: string; className?: string; children: React.ReactNode }> = ({ path = '', className, children }) => {
  const { to } = usePreview();
  return <Link className={className} to={to(path)}>{children}</Link>;
};

export const Duration: React.FC<{ course: Course }> = ({ course }) => {
  const { t } = usePreview();
  return <bdi>{durationOf(course) ?? t('tbc')}</bdi>;
};
export const BatchDay: React.FC<{ course: Course }> = ({ course }) => {
  const { t } = usePreview();
  return <bdi>{batchDayOf(course) ?? t('tbc')}</bdi>;
};
export const Fee: React.FC<{ course: Course }> = ({ course }) => (
  <bdi className="fee">{course.price} <small>{course.gst}</small></bdi>
);

/* ---------- Application form: one state and one markup for both themes ---------- */

const required = ['fullName', 'phone', 'email', 'location', 'city', 'state', 'pinCode', 'isEmployed', 'careerPurpose', 'heardFrom'] as const;
export type Field = (typeof required)[number] | 'course' | 'message';
export interface FormState {
  values: Partial<Record<Field, string>>;
  errors: Partial<Record<Field, boolean>>;
  checked: boolean;
}
export const useFormState = () => useState<FormState>({ values: {}, errors: {}, checked: false });

const locations = ['Hyderabad, Telangana', 'Vijayawada, Andhra Pradesh', 'Gurugram, Haryana', 'Harsola, Madhya Pradesh', 'Meerut, Uttar Pradesh', 'Nagpur, Maharashtra', 'Belgaum, Karnataka'];
const purposes = ['Employment', 'Own Business', 'Career Change', 'Aerial Photography', 'Agri Spraying', 'Other'];
const sources = ['Google', 'YouTube', 'Facebook', 'Instagram', 'Other'];

export const ApplyFields: React.FC<{ state: FormState; setState: React.Dispatch<React.SetStateAction<FormState>> }> = ({ state, setState }) => {
  const { t } = usePreview();
  const preset = new URLSearchParams(useLocation().search).get('course') ?? '';
  const value = (f: Field) => state.values[f] ?? (f === 'course' ? preset : '');
  const set = (f: Field, v: string) => setState((s) => ({ values: { ...s.values, [f]: v }, errors: { ...s.errors, [f]: false }, checked: false }));

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors: FormState['errors'] = {};
    required.forEach((f) => { if (!value(f).trim()) errors[f] = true; });
    setState((s) => ({ ...s, errors, checked: Object.keys(errors).length === 0 }));
    const first = required.find((f) => errors[f]);
    if (first) document.getElementById(`f-${first}`)?.focus();
  };

  const field = (f: Field, label: StringKey, control: 'text' | 'tel' | 'email' | 'area' | [string, string][], extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => {
    const bad = !!state.errors[f];
    const common = { id: `f-${f}`, name: f, value: value(f), 'aria-invalid': bad || undefined, 'aria-describedby': bad ? `e-${f}` : undefined, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(f, e.target.value) };
    return (
      <div className={`field field-${f}`}>
        <label htmlFor={`f-${f}`}>{t(label)}{(required as readonly string[]).includes(f) && <span aria-hidden="true"> *</span>}</label>
        {control === 'area' ? <textarea rows={3} {...common} />
          : Array.isArray(control) ? (
            <select {...common}><option value="">{t('select')}</option>{control.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          ) : <input type={control} {...extra} {...common} />}
        {bad && <p className="error" id={`e-${f}`}>{t('requiredError')}</p>}
      </div>
    );
  };

  const hasErrors = Object.values(state.errors).some(Boolean);
  return (
    <form className="apply" noValidate onSubmit={submit}>
      {hasErrors && <p className="notice notice-error" role="alert">{t('errorSummary')}</p>}
      <fieldset>
        <legend>{t('aboutYou')}</legend>
        {field('fullName', 'fullName', 'text', { autoComplete: 'name' })}
        {field('phone', 'phone', 'tel', { autoComplete: 'tel' })}
        {field('email', 'email', 'email', { autoComplete: 'email' })}
      </fieldset>
      <fieldset>
        <legend>{t('training')}</legend>
        {field('course', 'course', courses.map((c) => [slugOf(c), c.title]))}
        {field('location', 'location', locations.map((l) => [l, l]))}
      </fieldset>
      <fieldset>
        <legend>{t('address')}</legend>
        {field('city', 'city', 'text', { autoComplete: 'address-level2' })}
        {field('state', 'state', 'text', { autoComplete: 'address-level1' })}
        {field('pinCode', 'pinCode', 'text', { autoComplete: 'postal-code', inputMode: 'numeric' })}
      </fieldset>
      <fieldset>
        <legend>{t('background')}</legend>
        {field('isEmployed', 'employed', [['Yes', t('yes')], ['No', t('no')]])}
        {field('careerPurpose', 'purpose', purposes.map((p) => [p, p]))}
        {field('heardFrom', 'heard', sources.map((p) => [p, p]))}
        {field('message', 'message', 'area')}
      </fieldset>
      <button type="submit" className="btn btn-primary">{t('submit')}</button>
      {state.checked && <p className="notice notice-ok" role="status">{t('previewSent')}</p>}
    </form>
  );
};
