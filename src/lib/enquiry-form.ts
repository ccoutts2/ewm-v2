// Checks an enquiry from the contact form. Shared by the form (for its types) and the
// /api/enquiry endpoint (which must never trust the browser's own `required` checks).

import { projectTypes, roles, timings } from '#lib/data/enquiry.js';

export type Enquiry = {
	role: string;
	name: string;
	email: string;
	phone: string;
	company: string;
	types: string[];
	timing: string;
	message: string;
};

export type EnquiryResult =
	{ ok: true; enquiry: Enquiry } | { ok: false; errors: Partial<Record<keyof Enquiry, string>> };

/** Submissions faster than this after the form appeared are treated as bots. */
export const MIN_FILL_MS = 2500;

const LIMITS = { name: 120, email: 254, phone: 40, company: 120, message: 5000 } as const;

// Deliberately loose: one @, something either side, a dot in the domain, no spaces.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (form: FormData, key: string) => {
	const value = form.get(key);
	return typeof value === 'string' ? value.trim() : '';
};

export function readEnquiry(form: FormData): EnquiryResult {
	const enquiry: Enquiry = {
		role: text(form, 'role'),
		name: text(form, 'name'),
		email: text(form, 'email'),
		phone: text(form, 'phone'),
		company: text(form, 'company'),
		types: form.getAll('type').filter((value): value is string => typeof value === 'string'),
		timing: text(form, 'timing'),
		message: text(form, 'message')
	};

	const errors: Partial<Record<keyof Enquiry, string>> = {};

	if (!roles.includes(enquiry.role))
		errors.role = 'Choose whether you are a designer, contractor or private client.';
	if (!enquiry.name) errors.name = 'Add your name.';
	if (!EMAIL.test(enquiry.email)) errors.email = 'Add an email address we can reply to.';
	if (!timings.includes(enquiry.timing)) errors.timing = 'Choose when you would like to start.';
	if (!enquiry.message) errors.message = 'Tell us a little about the project.';
	if (enquiry.types.some((type) => !projectTypes.includes(type)))
		errors.types = 'Choose project types from the list.';

	for (const [key, max] of Object.entries(LIMITS) as [keyof typeof LIMITS, number][]) {
		if (enquiry[key].length > max) errors[key] = `Keep this under ${max} characters.`;
	}

	return Object.keys(errors).length ? { ok: false, errors } : { ok: true, enquiry };
}

/**
 * True when the submission looks automated: the hidden "website" field was filled in,
 * or the form was sent implausibly soon after it appeared.
 */
export function looksLikeSpam(form: FormData, now = Date.now()): boolean {
	if (text(form, 'website')) return true;
	const started = Number(text(form, 'started'));
	return !Number.isFinite(started) || started <= 0 || now - started < MIN_FILL_MS;
}
