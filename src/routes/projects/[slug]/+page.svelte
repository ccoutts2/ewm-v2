<script lang="ts">
	import { resolve } from '$app/paths';
	import { galleryRows, isLandscape, type Image } from '#lib/data/projects.js';
	import { reveal } from '#lib/reveal.js';
	import Seo from '#lib/components/Seo.svelte';
	import { absolute, canonical, ids } from '#lib/seo.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const project = $derived(data.project);
	const next = $derived(data.next);
	const rows = $derived(galleryRows(project.gallery));
	const wideHero = $derived(isLandscape(project.hero));

	// The project itself: work EWM made, at a place, shown in these photographs
	const work = $derived({
		'@type': 'CreativeWork',
		'@id': `${canonical(`/projects/${project.slug}`)}#project`,
		name: `${project.place}, ${project.area}`,
		description: project.summary,
		genre: project.sector,
		keywords: project.scope.join(', '),
		creator: { '@id': ids.organization },
		locationCreated: {
			'@type': 'Place',
			name: project.place,
			address: { '@type': 'PostalAddress', addressLocality: project.area, addressCountry: 'GB' }
		},
		image: [project.hero, ...project.gallery].map((image) => absolute(image.src))
	});

	const srcset = (image: Image) =>
		image.small ? `${image.small} ${image.width / 2}w, ${image.src} ${image.width}w` : undefined;
</script>

<Seo
	title="{project.place}, {project.area} | EWM Bespoke Interiors"
	description={project.summary}
	path="/projects/{project.slug}"
	image={project.hero}
	imageAlt={project.hero.alt}
	ogType="article"
	crumbs={[
		{ name: 'Home', path: '/' },
		{ name: 'Projects', path: '/projects' },
		{ name: project.place, path: `/projects/${project.slug}` }
	]}
	mainEntity={work}
/>

{#snippet heading()}
	<a href={resolve('/projects')} class="link-cut justify-self-start text-sm font-medium text-orange"
		>All projects</a
	>
	<p class="text-xs font-semibold tracking-[0.14em] text-on-navy-muted uppercase">
		{project.sector}
	</p>
	<h1 class="text-5xl md:text-7xl lg:text-8xl">{project.place}</h1>
	<p class="font-display text-2xl text-on-navy-muted italic md:text-3xl">{project.area}</p>
{/snippet}

{#if wideHero}
	<header class="relative h-[82svh] min-h-[520px] overflow-hidden bg-navy text-pale md:h-[92svh]">
		<img
			src={project.hero.src}
			srcset={srcset(project.hero)}
			sizes="100vw"
			alt={project.hero.alt}
			width={project.hero.width}
			height={project.hero.height}
			fetchpriority="high"
			class="hero-image absolute inset-0 h-full w-full object-cover"
		/>
		<div class="shade absolute inset-0"></div>
		<div class="wrap absolute inset-x-0 bottom-0 grid gap-3 pb-10 md:pb-16">
			{@render heading()}
		</div>
	</header>
{:else}
	<!-- Portrait photographs sit beside the title rather than being cropped to a letterbox -->
	<header class="bg-navy text-pale">
		<div
			class="wrap grid gap-10 pt-28 pb-12 md:min-h-svh md:grid-cols-12 md:gap-6 md:pt-32 md:pb-16"
		>
			<div class="grid content-end gap-3 md:col-span-5">
				{@render heading()}
			</div>
			<div class="overflow-hidden md:col-span-6 md:col-start-7">
				<img
					src={project.hero.src}
					srcset={srcset(project.hero)}
					sizes="(min-width: 768px) 50vw, 100vw"
					alt={project.hero.alt}
					width={project.hero.width}
					height={project.hero.height}
					fetchpriority="high"
					class="hero-image aspect-4/5 w-full object-cover md:aspect-auto md:h-[calc(100svh-12rem)]"
				/>
			</div>
		</div>
	</header>
{/if}

<section class="wrap grid gap-12 py-20 md:grid-cols-12 md:gap-x-6 md:py-28">
	<p class="font-display text-2xl leading-snug md:col-span-7 md:text-4xl md:leading-tight">
		{project.summary}
	</p>

	<div class="md:col-span-4 md:col-start-9">
		<dl class="grid grid-cols-[6.5rem_minmax(0,1fr)] border-t border-navy text-[0.9375rem]">
			<div class="col-span-2 grid grid-cols-subgrid border-b border-line py-3">
				<dt class="text-muted">Location</dt>
				<dd>{project.place}, {project.area}</dd>
			</div>
			{#each project.credits ?? [] as credit (credit.label)}
				<div class="col-span-2 grid grid-cols-subgrid border-b border-line py-3">
					<dt class="text-muted">{credit.label}</dt>
					<dd>{credit.value}</dd>
				</div>
			{/each}
			<div class="col-span-2 grid grid-cols-subgrid border-b border-line py-3">
				<dt class="text-muted">Sector</dt>
				<dd>{project.sector}</dd>
			</div>
			<div class="col-span-2 grid grid-cols-subgrid py-3">
				<dt class="text-muted">Our scope</dt>
				<dd>{project.scope.join(', ')}</dd>
			</div>
		</dl>
	</div>
</section>

<section class="wrap grid gap-6 pb-24 md:gap-10 md:pb-36" aria-label="Photographs">
	{#each rows as row, index (row[0].src)}
		{#if row.length === 2}
			<div class="grid gap-6 sm:grid-cols-2 md:gap-10">
				{#each row as image, i (image.src)}
					<img
						{@attach reveal}
						src={image.src}
						srcset={srcset(image)}
						sizes="(min-width: 640px) 50vw, 100vw"
						alt={image.alt}
						width={image.width}
						height={image.height}
						loading="lazy"
						decoding="async"
						class="aspect-3/4 w-full object-cover {i === 1 ? 'sm:mt-24' : ''}"
					/>
				{/each}
			</div>
		{:else if isLandscape(row[0])}
			<img
				{@attach reveal}
				src={row[0].src}
				srcset={srcset(row[0])}
				sizes="100vw"
				alt={row[0].alt}
				width={row[0].width}
				height={row[0].height}
				loading="lazy"
				decoding="async"
				class="w-full"
			/>
		{:else}
			<img
				{@attach reveal}
				src={row[0].src}
				srcset={srcset(row[0])}
				sizes="(min-width: 768px) 50vw, 100vw"
				alt={row[0].alt}
				width={row[0].width}
				height={row[0].height}
				loading="lazy"
				decoding="async"
				class="aspect-3/4 w-full object-cover sm:w-1/2 {index % 2 ? 'justify-self-end' : ''}"
			/>
		{/if}
	{/each}
</section>

<a
	href={resolve('/projects/[slug]', { slug: next.slug })}
	class="next group relative block overflow-hidden bg-navy text-pale"
>
	<div {@attach reveal} class="overflow-hidden">
		<img
			src={next.hero.src}
			alt=""
			width={next.hero.width}
			height={next.hero.height}
			loading="lazy"
			decoding="async"
			class="zoom h-[56svh] min-h-[360px] w-full object-cover opacity-60 group-hover:opacity-80"
		/>
	</div>
	<div class="wrap absolute inset-x-0 bottom-0 grid gap-2 pb-10 md:pb-14">
		<span class="font-display text-xl text-on-navy-muted italic">Next project</span>
		<span class="font-display text-4xl md:text-6xl">{next.place}</span>
		<span class="text-on-navy-muted">{next.area}</span>
	</div>
</a>

<style>
	.shade {
		background:
			linear-gradient(to bottom, rgb(25 28 34 / 0.55), transparent 25%),
			linear-gradient(to top, rgb(25 28 34 / 0.85), transparent 60%);
	}

	.hero-image {
		animation: settle 2.4s var(--ease-cut) both;
	}

	@keyframes settle {
		from {
			transform: scale(1.06);
		}
	}

	.next::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(25 28 34 / 0.8), transparent 60%);
		pointer-events: none;
	}

	.next > div {
		z-index: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-image {
			animation: none;
		}
	}
</style>
