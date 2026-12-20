import type { Attachment } from 'svelte/attachments';

/**
 * Wipes an element up into place when it scrolls into view (styles in layout.css).
 * Server-rendered markup stays fully visible; the hidden state is only applied once
 * this runs in the browser, and never when the visitor prefers reduced motion.
 *
 * Not an IntersectionObserver: Chrome applies an element's own clip-path when measuring
 * intersection, and the hidden state clips to nothing, so the element can never be seen
 * as on screen and stays hidden. Instead one shared, frame-throttled check compares each
 * pending element's box with the viewport.
 */

const pending = new Set<HTMLElement>();
let frame = 0;

/** Reveals once its top passes 88% of the viewport height, including anything already scrolled past. */
const inView = (node: HTMLElement) => node.getBoundingClientRect().top < innerHeight * 0.88;

function check() {
	frame = 0;
	for (const node of pending) {
		if (!inView(node)) continue;
		node.dataset.reveal = 'done';
		pending.delete(node);
	}
	if (pending.size === 0) stop();
}

const schedule = () => {
	frame ||= requestAnimationFrame(check);
};

function start() {
	addEventListener('scroll', schedule, { passive: true });
	addEventListener('resize', schedule, { passive: true });
}

function stop() {
	removeEventListener('scroll', schedule);
	removeEventListener('resize', schedule);
}

export const reveal: Attachment<HTMLElement> = (node) => {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	node.dataset.reveal = 'pending';
	if (pending.size === 0) start();
	pending.add(node);
	schedule();

	return () => {
		pending.delete(node);
		if (pending.size === 0) stop();
	};
};
