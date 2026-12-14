// Project profiles from the client's "3. PROJECT PROFILES" folder (Dec 2026).
// Pages lead with where the work is and who it was for; copy is kept to a sentence.
// Summaries are draft, written from the photographs: confirm scope with EWM before launch.
// Private homes are named by street and area only, never by house number.

export type Image = {
	src: string;
	/** A half-size copy for cards and phones. */
	small?: string;
	alt: string;
	width: number;
	height: number;
};

export type Sector = 'Residential' | 'Commercial';

export type Project = {
	slug: string;
	/** The headline: a street, building or venue. */
	place: string;
	/** Neighbourhood or town shown beneath the place. */
	area: string;
	sector: Sector;
	/** One sentence. */
	summary: string;
	scope: string[];
	/** Who the work was for, where EWM has permission to say so. */
	credits?: { label: string; value: string }[];
	hero: Image;
	/** In page order. Landscape images run full width; portraits pair up. */
	gallery: Image[];
};

const photo = (slug: string, n: number, width: number, height: number, alt: string): Image => {
	const base = `/images/projects/${slug}/${String(n).padStart(2, '0')}`;
	return { src: `${base}.jpg`, small: `${base}-sm.jpg`, alt, width, height };
};

const set = (slug: string, shots: [number, number, string][]) =>
	shots.map(([width, height, alt], i) => photo(slug, i + 1, width, height, alt));

const cadogan = set('cadogan-gardens', [
	[
		1800,
		2400,
		'Open wardrobe in pale oak veneer with LED strips set into the frame and a brass hanging rail'
	],
	[1800, 2400, 'A run of full-height oak-veneered wardrobe doors beside a staircase'],
	[1800, 2400, 'Wall cabinet in oak veneer with glass shelves and concealed lighting'],
	[1800, 2400, 'Tall cupboard with lit oak shelving behind open doors'],
	[1800, 2400, 'Looking up into a lit wardrobe with a brass rail and grey shelf edges']
]);

const tachbrook = set('tachbrook-street', [
	[1200, 1600, 'Study wall in oak with a long desk, drawers and a lit shelf against a green wall'],
	[1200, 1600, 'Walk-in dressing room with linen-panelled wardrobe doors framed in oak'],
	[1536, 2048, 'Sideboard in a dark bronze finish with fluted doors and a glass top'],
	[1536, 2048, 'Fluted sideboard on slender legs, seen from the corner'],
	[1200, 1600, 'Oak desk unit with fluted drawer fronts and a lit shelf above'],
	[1200, 1600, 'Double vanity unit with stone top and drawers beneath a mirrored cabinet'],
	[1200, 1600, 'Oak-framed wardrobe doors with linen panels and bronze handles']
]);

const ripplevale = set('ripplevale-grove', [
	[1600, 1200, 'Oak veneer kitchen with a stone island, under-cabinet lighting and a tall larder'],
	[1200, 1600, 'Kitchen island in oak veneer with a stone top and integrated sink'],
	[1200, 1600, 'Oak drawers and a tall larder unit beside a gas hob'],
	[1200, 1600, 'Run of oak base units under a lit stone splashback'],
	[1200, 1600, 'Oak kitchen run with white wall units above']
]);

const ascot = set('ascot-racecourse', [
	[
		1536,
		2048,
		'Curved bar with an aged metal front beneath yellow pendant lights, the course beyond'
	],
	[1536, 2048, 'Back bar with arched glass cabinets and the front of the bar in the foreground'],
	[1536, 2048, 'Oak sideboard and panelling beneath a framed racehorse painting'],
	[1536, 2048, 'Marble vanity on a brass stand in a tiled cloakroom'],
	[1536, 2048, 'Bar and back bar seen across the patterned carpet of the box'],
	[1536, 2048, 'Full-height oak cupboards in a panelled corridor'],
	[1536, 2048, 'Cane-panelled wardrobe doors set into a white frame'],
	[1536, 2048, 'Open shelving lined in red beside panelled walls']
]);

const newStreet = set('new-street', [
	[2400, 1600, 'Round bar with a marble top on a fluted walnut base with a brass plinth'],
	[2400, 1600, 'Walnut back bar with lit glass shelving and a marble counter'],
	[2400, 1600, 'Curved walnut bar with upholstered stools'],
	[2400, 1600, 'Walnut pegged wall with lit shelves for wine and glassware'],
	[1600, 2400, 'Walnut cabinetry beside a tall glass-fronted wine fridge'],
	[2400, 1600, 'Walnut desk with a leather-inset top and brass plinth'],
	[2400, 1600, 'Reception desk in walnut with a marble top, between cast-iron columns'],
	[1600, 2400, 'Dark painted cabinet with a lit, open display bay']
]);

const hibernia = set('new-hibernia-house', [
	[2400, 1600, 'Lounge and kitchen in a warehouse office, against exposed brick and timber beams'],
	[1600, 2400, 'Kitchen run with wine fridge and dark cabinetry beside exposed brick'],
	[2400, 1600, 'Breakout space with the kitchen island to one side'],
	[2400, 1600, 'Open-plan office floor with joinery to the left and timber ceiling above'],
	[2400, 1586, 'Kitchen island in stone with dark tall units behind']
]);

export const projects: Project[] = [
	{
		slug: 'cadogan-gardens',
		place: 'Cadogan Gardens',
		area: 'Chelsea',
		sector: 'Residential',
		summary:
			'Wardrobes and cabinetry in oak veneer and sprayed lacquer, with lighting set into the frames, for a private residence in Chelsea.',
		scope: ['Bespoke joinery', 'Spraying', 'Installation'],
		hero: cadogan[0],
		gallery: cadogan.slice(1)
	},
	{
		slug: 'ascot-racecourse',
		place: 'Ascot Racecourse',
		area: 'The AA Box, Berkshire',
		sector: 'Commercial',
		summary:
			'The bar, oak panelling, cupboards and cloakroom joinery for a private hospitality box at Ascot.',
		scope: ['Bespoke joinery', 'Carpentry', 'Installation'],
		hero: ascot[0],
		gallery: ascot.slice(1)
	},
	{
		slug: 'tachbrook-street',
		place: 'Tachbrook Street',
		area: 'Pimlico',
		sector: 'Residential',
		summary:
			'Joinery throughout a Pimlico home: a study wall, a walk-in dressing room, wardrobes, vanities and a fluted sideboard.',
		scope: ['Bespoke joinery', 'Spraying', 'Installation'],
		hero: tachbrook[0],
		gallery: tachbrook.slice(1)
	},
	{
		slug: 'new-street',
		place: '3–4 New Street',
		area: 'Liverpool Street, City of London',
		sector: 'Commercial',
		summary:
			'Walnut and marble throughout a headquarters office: a round bar, back bar, reception desk, boardroom and storage.',
		scope: ['Bespoke joinery', 'Upholstery', 'Spraying', 'Installation'],
		hero: newStreet[0],
		gallery: newStreet.slice(1)
	},
	{
		slug: 'ripplevale-grove',
		place: 'Ripplevale Grove',
		area: 'Islington',
		sector: 'Residential',
		summary: 'An oak veneer kitchen and island with a stone top, for a family home in Islington.',
		scope: ['Bespoke joinery', 'Installation'],
		hero: ripplevale[0],
		gallery: ripplevale.slice(1)
	},
	{
		slug: 'new-hibernia-house',
		place: 'New Hibernia House',
		area: 'London Bridge',
		sector: 'Commercial',
		summary:
			'Kitchen, breakout and storage joinery for a warehouse office, set against exposed brick and timber.',
		scope: ['Bespoke joinery', 'Installation'],
		hero: hibernia[0],
		gallery: hibernia.slice(1)
	}
];

/**
 * Other work named in the client's project folders, listed by name only until photographs
 * are chosen. Folders marked "DO NOT ADD TO WEBSITE" are left out. Confirm each with EWM.
 */
export const otherWork: { place: string; area: string }[] = [
	{ place: 'Woodbury House art gallery', area: 'Mayfair' },
	{ place: 'Hyde Park Corner', area: 'Knightsbridge' },
	{ place: 'Priestman Goode', area: 'Farringdon' },
	{ place: '1–2 Finsbury Square', area: 'City of London' },
	{ place: '210 Pentonville Road', area: 'King’s Cross' },
	{ place: 'Fulton Mews', area: 'Bayswater' },
	{ place: 'Dalling Road', area: 'Hammersmith' },
	{ place: 'Galleywall Road', area: 'Bermondsey' },
	{ place: 'Yester Park', area: 'Kent' },
	{ place: 'Capability Green', area: 'Luton' },
	{ place: 'University of Glasgow', area: 'Glasgow' },
	{ place: 'Lloyds Bank', area: 'Screen reupholstery' }
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const nextProject = (slug: string) => {
	const index = projects.findIndex((project) => project.slug === slug);
	return projects[(index + 1) % projects.length];
};

export const isLandscape = (image: Image) => image.width > image.height;

/** Groups a gallery into rows: each landscape image alone, portraits two to a row. */
export function galleryRows(images: Image[]): Image[][] {
	const rows: Image[][] = [];
	let pending: Image | null = null;

	for (const image of images) {
		if (isLandscape(image)) {
			rows.push([image]);
		} else if (pending) {
			rows.push([pending, image]);
			pending = null;
		} else {
			pending = image;
		}
	}

	if (pending) rows.push([pending]);
	return rows;
}
