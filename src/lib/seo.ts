// Canonical URLs and schema.org structured data. Every page emits one JSON-LD @graph whose
// nodes point at each other by @id, so search engines read the site as one connected entity:
// Organization ← WebSite ← WebPage → BreadcrumbList / primary entity.

import { company, contacts } from '#lib/data/site.js';

/** The production origin. Canonical URLs, the sitemap and structured data are built from it. */
export const SITE_URL = 'https://www.ewmbespokeinteriors.co.uk';
export const SITE_NAME = 'EWM Bespoke Interiors';

export const DEFAULT_IMAGE = { src: '/og-default.jpg', width: 1200, height: 630 };

export const absolute = (path: string) => new URL(path, SITE_URL).href;

/** Canonical form: trailing slash only on the root. */
export const canonical = (path: string) => absolute(path === '/' ? '/' : path.replace(/\/+$/, ''));

export const ids = {
	organization: `${SITE_URL}/#organization`,
	website: `${SITE_URL}/#website`,
	logo: `${SITE_URL}/#logo`,
	webpage: (url: string) => `${url}#webpage`,
	breadcrumb: (url: string) => `${url}#breadcrumb`,
	primaryImage: (url: string) => `${url}#primaryimage`
};

export type JsonLd = Record<string, unknown>;
export type Crumb = { name: string; path: string };

export const organization = (): JsonLd => ({
	// A LocalBusiness subtype, so the address, hours and area served are eligible for local results
	'@type': 'HomeAndConstructionBusiness',
	'@id': ids.organization,
	name: SITE_NAME,
	legalName: company.name,
	identifier: {
		'@type': 'PropertyValue',
		propertyID: 'Companies House company number',
		value: company.number
	},
	url: `${SITE_URL}/`,
	email: company.email,
	telephone: contacts[0].phone.replace(/^0/, '+44 '),
	logo: {
		'@type': 'ImageObject',
		'@id': ids.logo,
		url: absolute('/images/ewm/logo-square.png'),
		contentUrl: absolute('/images/ewm/logo-square.png'),
		width: 512,
		height: 512,
		caption: SITE_NAME
	},
	image: { '@id': ids.logo },
	description:
		'Family-run bespoke joinery and upholstery company. Drawn, made and fitted from our Thamesmead workshop for interior designers, developers and private clients.',
	address: {
		'@type': 'PostalAddress',
		streetAddress: `${company.address[0]}, ${company.address[1]}, Thamesmead`,
		addressLocality: 'London',
		addressRegion: 'Greater London',
		postalCode: 'SE28 0FS',
		addressCountry: 'GB'
	},
	areaServed: [
		{ '@type': 'City', name: 'London' },
		{ '@type': 'AdministrativeArea', name: 'South East England' }
	],
	openingHoursSpecification: [
		{
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
			opens: '08:00',
			closes: '17:00'
		}
	],
	employee: contacts.map((person) => ({
		'@type': 'Person',
		name: person.name,
		...(person.role ? { jobTitle: person.role } : {}),
		email: person.email,
		worksFor: { '@id': ids.organization }
	})),
	knowsAbout: ['Bespoke joinery', 'Upholstery', 'Spraying', 'Carpentry', 'Interior fit-out'],
	sameAs: ['https://www.instagram.com/ewm_bespoke_interiors/']
});

export const website = (): JsonLd => ({
	'@type': 'WebSite',
	'@id': ids.website,
	url: `${SITE_URL}/`,
	name: SITE_NAME,
	inLanguage: 'en-GB',
	publisher: { '@id': ids.organization }
});

export const breadcrumbList = (url: string, crumbs: Crumb[]): JsonLd => ({
	'@type': 'BreadcrumbList',
	'@id': ids.breadcrumb(url),
	itemListElement: crumbs.map((crumb, index) => ({
		'@type': 'ListItem',
		position: index + 1,
		name: crumb.name,
		item: canonical(crumb.path)
	}))
});

/** Serialised for a <script type="application/ld+json">, with "<" escaped so no tag can close it early. */
export const serialise = (graph: JsonLd[]) =>
	JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
