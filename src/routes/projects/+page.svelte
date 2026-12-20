<script lang="ts">
	import { resolve } from '$app/paths';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { canonical } from '#lib/seo.js';
	import { otherWork, projects, type Sector } from '#lib/data/projects.js';

	const filters: ('All' | Sector)[] = ['All', 'Residential', 'Commercial'];
	const projectList = {
		'@type': 'ItemList',
		'@id': `${canonical('/projects')}#projects`,
		name: 'Projects',
		numberOfItems: projects.length,
		itemListElement: projects.map((project, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: `${project.place}, ${project.area}`,
			url: canonical(`/projects/${project.slug}`)
		}))
	};

	let filter = $state<'All' | Sector>('All');

	const shown = $derived(
		filter === 'All' ? projects : projects.filter((project) => project.sector === filter)
	);
</script>

<Seo
	title="Projects | EWM Bespoke Interiors"
	description="Bespoke joinery for private homes and commercial interiors, from Chelsea and Pimlico to Ascot Racecourse and the City of London."
	path="/projects"
	pageType="CollectionPage"
	crumbs={[
		{ name: 'Home', path: '/' },
		{ name: 'Projects', path: '/projects' }
	]}
	mainEntity={projectList}
/>

<header class="bg-navy pt-40 pb-20 text-pale md:pt-52 md:pb-28">
	<div class="wrap grid gap-10 md:grid-cols-12 md:items-end">
		<h1 class="text-6xl md:col-span-6 md:text-8xl">Projects</h1>
		<div class="grid gap-4 text-on-navy-muted md:col-span-5 md:col-start-8">
			<p class="text-lg text-pale">
				Private homes and commercial interiors across London and beyond, from Chelsea to Ascot
				Racecourse.
			</p>
			<p>
				Much of our work is for private clients and is never photographed. These are the projects we
				are able to show.
			</p>
		</div>
	</div>
</header>

<section class="wrap py-20 md:py-28" aria-label="Project list">
	<div class="flex flex-wrap gap-x-8 gap-y-3 border-b border-line pb-5 text-sm font-medium">
		{#each filters as option (option)}
			<button
				type="button"
				class="filter"
				aria-pressed={filter === option}
				onclick={() => (filter = option)}>{option}</button
			>
		{/each}
	</div>

	<div class="mt-14 grid gap-x-6 gap-y-20 sm:grid-cols-2 md:mt-20 md:gap-y-28">
		{#each shown as project, index (project.slug)}
			<div class={index % 2 ? 'sm:mt-32' : ''}>
				<ProjectCard {project} />
			</div>
		{/each}
	</div>
</section>

<section class="bg-pale py-20 md:py-28" aria-labelledby="also-title">
	<div class="wrap grid gap-10 md:grid-cols-12">
		<div class="md:col-span-4">
			<h2 id="also-title" class="text-3xl md:text-4xl">Also by EWM</h2>
			<p class="mt-4 max-w-sm text-muted">
				A selection of other homes, offices and galleries we have made and fitted joinery for.
			</p>
		</div>
		<ul class="grid gap-x-6 sm:grid-cols-2 md:col-span-7 md:col-start-6">
			{#each otherWork as item (item.place)}
				<li class="grid gap-0.5 border-t border-line py-4">
					<span class="font-display text-xl">{item.place}</span>
					<span class="text-sm text-muted">{item.area}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<section class="wrap grid gap-6 py-20 md:grid-cols-12 md:items-end md:py-28">
	<h2 class="text-4xl md:col-span-7 md:text-5xl">Planning something similar?</h2>
	<a
		href={resolve('/#contact')}
		class="justify-self-start bg-navy px-6 py-3.5 text-sm font-semibold text-pale transition-transform active:scale-[0.98] md:col-span-4 md:col-start-9 md:justify-self-end"
		>Get in touch</a
	>
</section>

<style>
	.filter {
		position: relative;
		padding-block: 0.25rem;
		color: var(--color-muted);
		transition: color 0.25s ease;
	}

	.filter:hover,
	.filter[aria-pressed='true'] {
		color: var(--color-navy);
	}

	/* Orange is a mark only on light grounds: the active filter is underlined, not coloured */
	.filter::after {
		content: '';
		position: absolute;
		inset-inline: 0;
		bottom: -1.3rem;
		height: 2px;
		background: var(--color-orange);
		scale: 0 1;
		transform-origin: left;
		transition: scale 0.4s var(--ease-cut);
	}

	.filter[aria-pressed='true']::after {
		scale: 1 1;
	}
</style>
