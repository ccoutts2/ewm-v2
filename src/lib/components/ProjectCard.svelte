<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Project } from '#lib/data/projects.js';
	import { reveal } from '#lib/reveal.js';

	let { project, headingLevel = 'h2' }: { project: Project; headingLevel?: 'h2' | 'h3' } = $props();

	const href = $derived(resolve('/projects/[slug]', { slug: project.slug }));
</script>

<article class="group grid content-start gap-5">
	<!-- Reveal on the link, zoom on the image: the two transitions must not share an element -->
	<a {@attach reveal} {href} class="block overflow-hidden bg-navy" tabindex="-1" aria-hidden="true">
		<img
			src={project.hero.small ?? project.hero.src}
			alt=""
			width={project.hero.width}
			height={project.hero.height}
			loading="lazy"
			decoding="async"
			class="zoom aspect-4/5 w-full object-cover"
		/>
	</a>
	<div class="grid gap-1.5">
		<p class="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{project.sector}</p>
		<svelte:element this={headingLevel} class="text-3xl md:text-4xl">
			<a {href} class="link-cut">{project.place}</a>
		</svelte:element>
		<p class="text-muted">{project.area}</p>
	</div>
</article>
