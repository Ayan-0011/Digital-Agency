import { brand } from '../config/brand.js';
import emailjs from '@emailjs/browser';

// EmailJS public configuration is safe to use in the browser; delivery is controlled by the EmailJS template.
const EMAILJS_SERVICE_ID = import.meta.env?.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env?.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env?.VITE_EMAILJS_PUBLIC_KEY;
const HAS_EMAILJS = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);

// Optional custom endpoint fallback. Without either provider, open a pre-filled email draft.
const ENDPOINT = import.meta.env?.VITE_CONTACT_ENDPOINT;

export const submitMode = HAS_EMAILJS ? 'emailjs' : ENDPOINT ? 'endpoint' : 'mailto';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * rules: { fieldName: { required?, label, email?, min? } }  ->  { fieldName: 'message' } (empty when valid)
 */
export function validate(values, rules) {
  const errors = {};
  Object.entries(rules).forEach(([name, rule]) => {
    const value = (values[name] ?? '').trim();
    if (rule.required && !value) errors[name] = `Please add ${rule.label}.`;
    else if (value && rule.email && !EMAIL.test(value)) errors[name] = 'That email address doesn\u2019t look right.';
    else if (value && rule.min && value.length < rule.min) errors[name] = `Please give us a little more detail (at least ${rule.min} characters).`;
  });
  return errors;
}

const LABELS = {
  name: 'Name',
  email: 'Email',
  company: 'Company',
  service: 'Service',
  budget: 'Budget',
  timeline: 'Timeline',
  message: 'Project',
};

function buildMailto(values) {
  const lines = Object.keys(LABELS)
    .filter(key => (values[key] ?? '').trim())
    .map(key => (key === 'message' ? `\n${values[key].trim()}` : `${LABELS[key]}: ${values[key].trim()}`));
  const subject = `New project enquiry from ${values.name.trim()}`;
  return `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

/** Resolves with { mode } on success; rejects (with a readable message) when the request fails. */
export async function sendInquiry(values) {
  if (HAS_EMAILJS) {
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();
    const templateParams = {
      to_email: brand.email,
      subject: `New project enquiry from ${name}`,
      from_name: name,
      from_email: email,
      reply_to: email,
      name,
      email,
      company: values.company?.trim() || 'Not provided',
      service: values.service?.trim() || 'Not provided',
      budget: values.budget?.trim() || 'Not provided',
      timeline: values.timeline?.trim() || 'Not provided',
      message,
      project: message,
    };

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
    } catch {
      throw new Error('We couldn’t send your message just now. Please try again or email us directly.');
    }
    return { mode: 'emailjs' };
  }

  if (ENDPOINT) {
    let response;
    try {
      response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
    } catch {
      throw new Error('We couldn\u2019t reach the server. Check your connection and try again.');
    }
    if (!response.ok) throw new Error('Something went wrong on our side. Please try again.');
    return { mode: 'endpoint' };
  }

  window.location.href = buildMailto(values);
  return { mode: 'mailto' };
}
