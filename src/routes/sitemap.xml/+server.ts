import { projects } from '#lib/data/projects.js';
import { canonical } from '#lib/seo.js';

export const prerender = true;

export function GET() {
	const pages = [
		{ path: '/', priority: '1.0' },
		{ path: '/projects', priority: '0.8' },
		...projects.map((project) => ({ path: `/projects/${project.slug}`, priority: '0.7' })),
		{ path: '/privacy', priority: '0.2' }
	];

	const urls = pages
		.map(
			({ path, priority }) =>
				`\t<url>\n\t\t<loc>${canonical(path)}</loc>\n\t\t<priority>${priority}</priority>\n\t</url>`
		)
		.join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
