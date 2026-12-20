// Receives the contact form and emails it to EWM through Resend.
//
// Configured in src/env.ts. Set in Vercel, and in .env for local testing:
//   RESEND_API_KEY  a sending-only key from Resend
//   ENQUIRY_TO      where enquiries go; comma-separate several addresses
//   ENQUIRY_FROM    the sender, on a domain verified in Resend. Until EWM's domain is verified,
//                   leave it unset: Resend's test sender is used, which can only deliver to the
//                   email address of the Resend account that owns the key.

import { ENQUIRY_FROM, ENQUIRY_TO, RESEND_API_KEY } from '$app/env/private';
import { json } from '@sveltejs/kit';
import { looksLikeSpam, readEnquiry } from '#lib/enquiry-form.js';
import { enquiryHtml, enquirySubject, enquiryText } from '#lib/server/enquiry-email.js';
import type { RequestHandler } from './$types';

// The rest of the site is prerendered; this route has to run on each request.
export const prerender = false;

const TEST_SENDER = 'EWM website <onboarding@resend.dev>';

export const POST: RequestHandler = async ({ request, fetch }) => {
	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return json({ ok: false, message: 'The form could not be read.' }, { status: 400 });
	}

	// Look successful to bots so they have no reason to try again, but send nothing.
	if (looksLikeSpam(form)) return json({ ok: true });

	const result = readEnquiry(form);
	if (!result.ok) return json({ ok: false, errors: result.errors }, { status: 400 });

	if (!RESEND_API_KEY || !ENQUIRY_TO) {
		console.error('Enquiry not sent: RESEND_API_KEY or ENQUIRY_TO is not set');
		return json({ ok: false, message: 'Enquiries are not set up yet.' }, { status: 503 });
	}

	const { enquiry } = result;
	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
		body: JSON.stringify({
			from: ENQUIRY_FROM ?? TEST_SENDER,
			to: ENQUIRY_TO,
			reply_to: enquiry.email,
			subject: enquirySubject(enquiry),
			text: enquiryText(enquiry),
			html: enquiryHtml(enquiry)
		})
	});

	if (!response.ok) {
		// Log Resend's reason for us, but don't show it to the visitor
		console.error('Resend rejected an enquiry', response.status, await response.text());
		return json({ ok: false, message: 'Your enquiry could not be sent.' }, { status: 502 });
	}

	return json({ ok: true });
};
