import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { apiRequest } from '../hooks/useApi.js';
import { company } from '../data/site.js';

const empty = { name: '', company: '', email: '', phone: '', location: '', requirement: '', details: '', website: '' };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.phone.trim() && !/^[+\d][\d\s()-]{6,19}$/.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  if (values.details.trim() && values.details.trim().length < 10) errors.details = 'Please add a little more detail.';
  return errors;
}

export default function EnquiryForm({
  requirementOptions = [],
  initialRequirement = '',
  initialDetails = '',
  idPrefix = 'enquiry',
  embedded = false,
  autoFocus = false,
}) {
  const [values, setValues] = useState({
    ...empty,
    requirement: initialRequirement || '',
    details: initialDetails,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const successRef = useRef(null);

  useEffect(() => {
    if (status.state === 'success') successRef.current?.focus({ preventScroll: false });
  }, [status.state]);

  const update = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ state: 'error', message: 'Please check the highlighted fields.' });
      event.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    setStatus({ state: 'submitting', message: '' });
    try {
      await apiRequest('/enquiries', { method: 'POST', body: JSON.stringify(values) });
      setStatus({
        state: 'success',
        message: `Thanks, ${values.name.trim().split(' ')[0]}. Your enquiry has reached the KEE team — we’ll respond ${company.responseTime}.`,
      });
      setValues(empty);
    } catch (error) {
      if (error.fields) setErrors(error.fields);
      setStatus({
        state: 'error',
        message: error.fields
          ? error.message
          : `${error.message}. You can also email us at ${company.email}.`,
      });
    }
  };

  const fieldId = (name) => `${idPrefix}-${name}`;

  const field = (name) => ({
    name,
    id: fieldId(name),
    value: values[name],
    onChange: update,
    'aria-invalid': Boolean(errors[name]) || undefined,
    'aria-describedby': errors[name] ? `${fieldId(name)}-error` : undefined,
  });

  const errorText = (name) =>
    errors[name] && (
      <span className="field__error" id={`${fieldId(name)}-error`}>
        {errors[name]}
      </span>
    );

  if (status.state === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className={`enquiry-form enquiry-form--success${embedded ? ' enquiry-form--embedded' : ''}`}
        role="status"
      >
        <CheckCircle2 size={48} aria-hidden="true" />
        <h3>Enquiry sent</h3>
        <p>{status.message}</p>
        <button type="button" className="button button--outline" onClick={() => setStatus({ state: 'idle', message: '' })}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const submitting = status.state === 'submitting';

  return (
    <form className={`enquiry-form${embedded ? ' enquiry-form--embedded' : ''}`} onSubmit={submit} noValidate>
      {!embedded && (
        <div className="enquiry-form__head">
          <h3>Request a quote</h3>
          <p>Fields marked * are required.</p>
        </div>
      )}

      <div className="field-row">
        <div className="field">
          <label htmlFor={fieldId('name')}>Name *</label>
          <input {...field('name')} autoComplete="name" required {...(autoFocus ? { 'data-autofocus': 'true' } : {})} />
          {errorText('name')}
        </div>
        <div className="field">
          <label htmlFor={fieldId('company')}>Company</label>
          <input {...field('company')} autoComplete="organization" />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor={fieldId('email')}>Work email *</label>
          <input {...field('email')} type="email" autoComplete="email" required />
          {errorText('email')}
        </div>
        <div className="field">
          <label htmlFor={fieldId('phone')}>Phone</label>
          <input {...field('phone')} type="tel" autoComplete="tel" />
          {errorText('phone')}
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor={fieldId('requirement')}>What do you need?</label>
          <select {...field('requirement')} className={values.requirement ? undefined : 'is-placeholder'}>
            <option value="">Select a product or service</option>
            {requirementOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={fieldId('location')}>Site location</label>
          <input {...field('location')} autoComplete="address-level2" placeholder="City, State" />
        </div>
      </div>

      <div className="field">
        <label htmlFor={fieldId('details')}>Project details</label>
        <textarea
          {...field('details')}
          rows={5}
          placeholder="Ratings, quantity, enclosure / IP requirement, timeline — anything that helps us quote accurately."
        />
        {errorText('details')}
      </div>

      <div className="field--trap" aria-hidden="true">
        <label htmlFor={fieldId('website')}>Website</label>
        <input {...field('website')} tabIndex={-1} autoComplete="off" />
      </div>

      <button className="button button--block" type="submit" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 size={18} className="spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            Send enquiry <ArrowRight size={16} aria-hidden="true" />
          </>
        )}
      </button>

      <p className="form-consent">
        By sending this form you agree that {company.short} may contact you about your enquiry. We never share your
        details.
      </p>

      <p className={`form-message ${status.state === 'error' ? 'is-error' : ''}`} role="status" aria-live="polite">
        {status.state === 'error' && (
          <>
            <AlertCircle size={16} aria-hidden="true" /> {status.message}
          </>
        )}
      </p>
    </form>
  );
}
