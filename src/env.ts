import { defineEnvVars } from '@sveltejs/kit/env';

// Optional, so the site still builds and runs before Resend is set up:
// the enquiry endpoint answers "not set up yet" until the first two are present.
const optional = (value: string | undefined) => value?.trim() || undefined;

export const variables = defineEnvVars({
	RESEND_API_KEY: {
		schema: optional,
		description: 'Sending-only API key from Resend, used by /api/enquiry'
	},
	ENQUIRY_TO: {
		schema: (value) => {
			const addresses = value
				?.split(',')
				.map((address) => address.trim())
				.filter(Boolean);
			return addresses?.length ? addresses : undefined;
		},
		description: 'Where enquiries are delivered; comma-separate several addresses'
	},
	ENQUIRY_FROM: {
		schema: optional,
		description:
			"Sender on a domain verified in Resend. Unset means Resend's test sender, which only delivers to the Resend account owner"
	}
});
