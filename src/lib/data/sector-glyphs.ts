// Glyphs for sector items the deck has no icon for, drawn to match its style: solid flat
// silhouettes on the same 24 x 24 box, with doors, panels and slots cut out as negative space.
// Placeholders until EWM's designer supplies official versions.

import type { Glyph } from './glyphs.js';

/** A rectangle, optionally with rounded corners, as path data. */
function rect(x: number, y: number, w: number, h: number, r = 0): string {
	if (!r) return `M${x} ${y}h${w}v${h}h${-w}Z`;
	return (
		`M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}` +
		`a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}` +
		`v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`
	);
}

const circle = (cx: number, cy: number, r: number) =>
	`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const shape = (d: string, rule?: 'evenodd') => ({ transform: '', d, ...(rule ? { rule } : {}) });

/** A two-tier reception desk with a fluted front and a monitor behind the upstand. */
export const receptionDeskGlyph: Glyph = [
	shape(rect(13.5, 2.5, 6.5, 4.5, 0.6) + rect(16.2, 7, 1.2, 1.5)),
	shape(rect(1.5, 8.5, 21, 1.8, 0.5)),
	shape(
		rect(3, 11, 18, 8.5, 0.4) +
			[6, 9.5, 13, 16.5].map((x) => rect(x, 12.5, 1.2, 5.5, 0.6)).join(''),
		'evenodd'
	),
	shape(rect(4, 20, 16, 1.5, 0.4))
];

/** Bottles on a lit back-bar shelf above a counter with panelled doors. */
export const barGlyph: Glyph = [
	// Bottles: a neck and a body each
	shape(
		[3.5, 8, 12.5]
			.map((x, i) => {
				const top = [3, 4.5, 2.5][i];
				return rect(x + 0.9, top, 1.2, 2.2, 0.3) + rect(x, top + 2, 3, 8 - top, 0.7);
			})
			.join('')
	),
	// A glass beside them
	shape(rect(17.5, 6.5, 3.5, 3.5, 0.5)),
	shape(rect(1.5, 10.2, 21, 1.4, 0.4)),
	shape(rect(1, 13, 22, 2, 0.5)),
	shape(rect(2.5, 15.5, 19, 6, 0.4) + rect(4, 17, 7, 3, 0.4) + rect(13, 17, 7, 3, 0.4), 'evenodd')
];

/** A wall of four raised-and-fielded panels inside a frame. */
export const panellingGlyph: Glyph = [
	shape(
		rect(2.5, 2.5, 19, 19, 0.6) +
			[
				[4.5, 4.5],
				[12.75, 4.5],
				[4.5, 12.75],
				[12.75, 12.75]
			]
				.map(([x, y]) => rect(x, y, 6.75, 6.75, 0.3) + rect(x + 1.5, y + 1.5, 3.75, 3.75, 0.3))
				.join(''),
		'evenodd'
	)
];

/** A desk with a monitor, and an office chair on castors. */
export const officeFurnitureGlyph: Glyph = [
	shape(rect(4, 3.5, 8.5, 5.5, 0.6) + rect(7.6, 9, 1.3, 1.4)),
	shape(rect(1, 10.4, 15, 1.7, 0.4)),
	shape(rect(2, 12.1, 1.7, 9, 0.4) + rect(13.3, 12.1, 1.7, 9, 0.4)),
	// Chair: back, seat, column, base and castors
	shape(rect(17.6, 6.5, 4.6, 6.5, 1.2)),
	shape(rect(16.3, 13.4, 7.2, 1.9, 0.6)),
	shape(rect(19.3, 15.3, 1.2, 3.2)),
	shape(rect(16.6, 18.5, 6.6, 1.2, 0.5)),
	shape(circle(17.2, 20.6, 0.9) + circle(22.6, 20.6, 0.9))
];
