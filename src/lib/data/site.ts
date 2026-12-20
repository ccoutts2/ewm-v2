// Contact details from the Residential Capabilities deck (v01). Discipline copy is draft.

import { carpentryGlyph, joineryGlyph, sprayingGlyph, upholsteryGlyph } from './glyphs.js';

export const contacts = [
	{
		name: 'Johnnie Wynne',
		role: 'Managing Director',
		portrait: '/images/placeholder/portrait-johnnie.jpg',
		email: 'johnnie@ewmbespokeinteriors.co.uk',
		phone: '07515 829 261'
	},
	{
		name: 'Georgie Wynne',
		// Role from the previous site's team page. Portrait to come from EWM.
		role: 'Operations Director',
		portrait: '/images/placeholder/portrait-georgie.jpg',
		email: 'georgie@ewmbespokeinteriors.co.uk',
		phone: '07734 387 217'
	}
];

/** A wide photograph of the Thamesmead workshop. None supplied yet, so the homepage leaves it out. */
export const workshopPhoto: { src: string; alt: string; width: number; height: number } | null =
	null;

export const company = {
	name: 'EWM Bespoke Interiors Ltd',
	email: 'info@ewmbespokeinteriors.co.uk',
	address: [
		'Unit 12, Nathan Way Business Park',
		'82–100 Nathan Way',
		'Thamesmead, London SE28 0FS'
	],
	hours: 'Monday to Friday, 8am to 5pm. Saturday by appointment. Closed Sunday.',
	// From Companies House. The registered office is also the workshop.
	number: '11243661',
	registeredIn: 'England and Wales'
};

export const disciplines = [
	{
		title: 'Bespoke joinery',
		items: [
			'Kitchens and utilities',
			'Wardrobes and dressing rooms',
			'Media walls',
			'Vanity units'
		],
		icon: joineryGlyph
	},
	{
		title: 'Upholstery',
		items: ['Built-in seating', 'Banquettes', 'Headboards', 'Reupholstery'],
		icon: upholsteryGlyph
	},
	{
		title: 'Spraying',
		items: [
			'Farrow & Ball, Little Green, Dulux and more',
			'Water or PU-based paints',
			'Staining and sealing with Osmo',
			'Restoring existing furniture',
			'A standalone service for other makers'
		],
		icon: sprayingGlyph
	},
	{
		title: 'Carpentry',
		items: ['First and second fix', 'Panelling', 'Staircase storage', 'Site-fitted joinery'],
		icon: carpentryGlyph
	}
];

// Sector copy from the EWM Concept Presentation (v02, page 4), lightly edited.
export const sectors = [
	{
		title: 'Residential',
		text: 'Kitchens, wardrobes, media walls and storage, designed and made to fit your home exactly.',
		image: {
			src: '/images/sectors/residential.jpg',
			small: '/images/sectors/residential-sm.jpg',
			alt: 'Glass-fronted wardrobes lit from within, lining a room at Hyde Park Corner',
			width: 1600,
			height: 1200
		}
	},
	{
		title: 'Retail',
		text: 'From reception desks to banquette seating, we make a wide range of pieces for shops, restaurants and showrooms to complement your design.',
		image: {
			src: '/images/sectors/retail.jpg',
			small: '/images/sectors/retail-sm.jpg',
			alt: 'Curved bar in aged brass beneath yellow pendant lights, in a hospitality box at Ascot Racecourse',
			width: 1600,
			height: 1200
		}
	},
	{
		title: 'Heritage & Culture',
		text: 'Buildings of historic and cultural importance need a careful approach to detail and specification. We have worked in everything from Grade I listed museums to high-end art galleries, mostly on bespoke joinery and carpentry.',
		image: {
			src: '/images/sectors/heritage.jpg',
			small: '/images/sectors/heritage-sm.jpg',
			alt: 'Reception desk and seating in a Mayfair art gallery at Woodbury House',
			width: 1600,
			height: 1200
		}
	},
	{
		title: 'Cat A/B office fit-out',
		text: 'Our widest range of services: first and second fix carpentry, bespoke joinery, vanity units and office furniture. A dedicated team handles each element and works closely with yours.',
		image: {
			src: '/images/sectors/office.jpg',
			small: '/images/sectors/office-sm.jpg',
			alt: 'Upholstered banquette on a fluted oak base in an office at Finsbury Square',
			width: 1600,
			height: 1200
		}
	}
];

// Suppliers named in the concept presentation. Logos were recoloured to one navy from the files
// on the previous site; ask each brand for an official SVG and confirm usage before launch.
export const suppliers = [
	{ name: 'ASSA ABLOY', logo: '/images/suppliers/assa-abloy.png', width: 613, height: 160 },
	{ name: 'Camira', logo: '/images/suppliers/camira.png', width: 608, height: 143 },
	{ name: 'Egger', logo: '/images/suppliers/egger.png', width: 697, height: 160 },
	{ name: 'Farrow & Ball', logo: '/images/suppliers/farrow-and-ball.png', width: 160, height: 160 },
	{ name: 'Häfele', logo: '/images/suppliers/hafele.png', width: 576, height: 93 },
	{ name: 'Kronospan', logo: '/images/suppliers/kronospan.png', width: 805, height: 160 },
	{ name: 'Kvadrat', logo: '/images/suppliers/kvadrat.png', width: 450, height: 96 },
	{ name: 'Panelco', logo: '/images/suppliers/panelco.png', width: 543, height: 160 },
	{ name: 'Verco', logo: '/images/suppliers/verco.png', width: 617, height: 147 }
];
