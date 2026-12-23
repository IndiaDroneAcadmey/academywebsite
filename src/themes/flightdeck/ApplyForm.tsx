import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useApplication, type ApplicationData } from '../../apply/ApplicationContext';
import { applyCourses, locations } from '../../data/applyOptions';

type TextField = { [K in keyof ApplicationData]: ApplicationData[K] extends string ? K : never }[keyof ApplicationData];

const purposes = [
  ['Employment', 'Employment'],
  ['Own Business', 'Own business'],
  ['Career Change', 'Change career or learn new technology'],
  ['Aerial Photography', 'Aerial photography and videography'],
  ['Agri Spraying', 'Agriculture spraying'],
  ['Other', 'Other'],
];
const sources = [['Google', 'Google search'], ['YouTube', 'YouTube'], ['Facebook', 'Facebook'], ['Instagram', 'Instagram'], ['Other', 'Other']];

/** Same fields, checks and destination as the current theme's form: only the layout differs. */
const ApplyForm: React.FC = () => {
  const { formData, errors, isSubmitting, isSubmitted, handleInputChange, handleCheckboxChange, handleSubmit } = useApplication();
  const formRef = useRef<HTMLFormElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [params] = useSearchParams();

  // Arriving from a course page ticks that course once.
  const preset = applyCourses.find((c) => c.value === params.get('course'))?.label;
  const presetDone = useRef(false);
  useEffect(() => {
    if (presetDone.current || !preset) return;
    presetDone.current = true;
    if (!formData.preferredCourses.includes(preset)) handleCheckboxChange(preset);
  }, [preset, formData.preferredCourses, handleCheckboxChange]);

  useEffect(() => {
    if (attempt) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [attempt]);

  if (isSubmitted) {
    return (
      <div className="fd-done" role="status">
        <h1>Application received</h1>
        <p>Thank you for applying to India Drone Academy. A counsellor will contact you about your course and the next steps.</p>
        <Link className="btn btn-primary" to="/courses">Back to courses</Link>
      </div>
    );
  }

  const field = (name: TextField, label: string, control: 'text' | 'tel' | 'email' | 'area' | string[][], opts: { required?: boolean; extra?: React.InputHTMLAttributes<HTMLInputElement> } = {}) => {
    const error = errors[name];
    const common = { id: `a-${name}`, name, value: formData[name], onChange: handleInputChange, 'aria-required': opts.required || undefined, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `e-${name}` : undefined } as const;
    return (
      <div className="field">
        <label htmlFor={common.id}>{label}{opts.required && <span aria-hidden="true"> *</span>}</label>
        {control === 'area' ? <textarea rows={3} {...common} />
          : Array.isArray(control) ? (
            <select {...common}><option value="">Select</option>{control.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
          ) : <input type={control} {...opts.extra} {...common} />}
        {error && <p className="error" id={`e-${name}`}>{error}</p>}
      </div>
    );
  };
  const req = { required: true };

  return (
    <>
      <h1>Apply now</h1>
      <p>Age 18 or above, 10th standard pass, basic English. No flying experience needed.</p>
      <form ref={formRef} className="apply" onSubmit={(e) => { handleSubmit(e); setAttempt((n) => n + 1); }}>
        {Object.values(errors).some(Boolean) && <p className="notice notice-error" role="alert">Please complete the marked fields.</p>}
        <fieldset>
          <legend>About you</legend>
          {field('fullName', 'Full name', 'text', { ...req, extra: { autoComplete: 'name' } })}
          {field('phone', 'Phone number', 'tel', { ...req, extra: { autoComplete: 'tel' } })}
          {field('email', 'Email address', 'email', { ...req, extra: { autoComplete: 'email' } })}
        </fieldset>
        <fieldset>
          <legend>Training</legend>
          <fieldset className="fd-group">
            <legend>Courses you are interested in</legend>
            <div className="fd-choices">
              {applyCourses.map((c) => (
                <label key={c.value}><input type="checkbox" checked={formData.preferredCourses.includes(c.label)} onChange={() => handleCheckboxChange(c.label)} /> {c.label}</label>
              ))}
            </div>
          </fieldset>
          {field('location', 'Preferred training location', locations.map((l) => [l, l]), req)}
        </fieldset>
        <fieldset>
          <legend>Address</legend>
          {field('city', 'City', 'text', { ...req, extra: { autoComplete: 'address-level2' } })}
          {field('state', 'State', 'text', { ...req, extra: { autoComplete: 'address-level1' } })}
          {field('pinCode', 'PIN code', 'text', { ...req, extra: { autoComplete: 'postal-code', inputMode: 'numeric' } })}
        </fieldset>
        <fieldset>
          <legend>Background</legend>
          <fieldset className="fd-group" aria-describedby={errors.isEmployed ? 'e-isEmployed' : undefined}>
            <legend>Are you currently employed?<span aria-hidden="true"> *</span></legend>
            <div className="fd-radios">
              {['Yes', 'No'].map((v) => (
                <label key={v}><input type="radio" name="isEmployed" value={v} checked={formData.isEmployed === v} onChange={handleInputChange} aria-invalid={errors.isEmployed ? true : undefined} /> {v}</label>
              ))}
            </div>
            {errors.isEmployed && <p className="error" id="e-isEmployed">{errors.isEmployed}</p>}
          </fieldset>
          {field('careerPurpose', 'What do you want the certificate for?', purposes, req)}
          {field('heardFrom', 'How did you hear about us?', sources, req)}
        </fieldset>
        <fieldset>
          <legend>Anything else</legend>
          {field('groupDetails', 'Group discount: number of members and their names', 'area')}
          {field('discountCode', 'Discount code, if you have one', 'text')}
          {field('message', 'Message (optional)', 'area')}
        </fieldset>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? 'Sending application…' : 'Submit application'}</button>
        <p className="fd-small">By submitting this form, you agree to our <Link to="/privacy">privacy policy</Link>. We respect your data and will only use it to contact you about your application.</p>
      </form>
    </>
  );
};

export default ApplyForm;
