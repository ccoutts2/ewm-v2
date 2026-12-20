// The email EWM receives for each enquiry, in plain text and simple HTML.
// Everything the visitor typed is escaped before it goes into the HTML.

import type { Enquiry } from '#lib/enquiry-form.js';

const escape = (value: string) =>
	value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');

const rows = (enquiry: Enquiry): [string, string][] => [
	['Name', enquiry.name],
	['Email', enquiry.email],
	['Phone', enquiry.phone || 'Not given'],
	['Company', enquiry.company || 'Not given'],
	['They are', enquiry.role],
	['Project', enquiry.types.length ? enquiry.types.join(', ') : 'Not chosen'],
	['Start', enquiry.timing]
];

export function enquirySubject(enquiry: Enquiry) {
	const who = enquiry.company ? `${enquiry.name}, ${enquiry.company}` : enquiry.name;
	return `Website enquiry from ${who}`;
}

export function enquiryText(enquiry: Enquiry) {
	return [
		...rows(enquiry).map(([label, value]) => `${label}: ${value}`),
		'',
		'Message:',
		enquiry.message,
		'',
		'Reply to this email to answer them directly.'
	].join('\n');
}

export function enquiryHtml(enquiry: Enquiry) {
	const table = rows(enquiry)
		.map(
			([label, value]) =>
				`<tr><td style="padding:6px 16px 6px 0;color:#4e5461;vertical-align:top;white-space:nowrap">${label}</td>` +
				`<td style="padding:6px 0;color:#191c22">${escape(value)}</td></tr>`
		)
		.join('');

	const message = escape(enquiry.message).replace(/\r?\n/g, '<br>');

	return `<!doctype html>
<html lang="en-GB">
<body style="margin:0;padding:24px;background:#f2f2f2;font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6">
	<div style="max-width:560px;margin:0 auto;background:#ffffff;padding:28px 32px;border-top:3px solid #ed7215">
		<p style="margin:0 0 20px;font-size:13px;color:#4e5461">New enquiry from the EWM website</p>
		<table style="border-collapse:collapse;margin-bottom:20px">${table}</table>
		<p style="margin:0 0 6px;color:#4e5461">Message</p>
		<p style="margin:0 0 24px;color:#191c22">${message}</p>
		<p style="margin:0;font-size:13px;color:#4e5461">Reply to this email to answer them directly.</p>
	</div>
</body>
</html>`;
}
