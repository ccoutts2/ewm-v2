<script lang="ts">
	import {
		absolute,
		breadcrumbList,
		canonical,
		DEFAULT_IMAGE,
		ids,
		organization,
		serialise,
		SITE_NAME,
		website,
		type Crumb,
		type JsonLd
	} from '#lib/seo.js';

	let {
		title,
		description,
		path,
		image = DEFAULT_IMAGE,
		imageAlt = '',
		pageType = 'WebPage',
		crumbs = [],
		/** The page's main subject, e.g. a project. Linked from the WebPage as mainEntity. */
		mainEntity,
		ogType = 'website'
	}: {
		title: string;
		description: string;
		path: string;
		image?: { src: string; width: number; height: number };
		imageAlt?: string;
		pageType?: string;
		crumbs?: Crumb[];
		mainEntity?: JsonLd;
		ogType?: 'website' | 'article';
	} = $props();

	const url = $derived(canonical(path));
	const imageUrl = $derived(absolute(image.src));

	const jsonLd = $derived.by(() => {
		const graph: JsonLd[] = [
			organization(),
			website(),
			{
				'@type': pageType,
				'@id': ids.webpage(url),
				url,
				name: title,
				description,
				inLanguage: 'en-GB',
				isPartOf: { '@id': ids.website },
				about: { '@id': ids.organization },
				primaryImageOfPage: { '@id': ids.primaryImage(url) },
				image: { '@id': ids.primaryImage(url) },
				...(crumbs.length > 1 ? { breadcrumb: { '@id': ids.breadcrumb(url) } } : {}),
				...(mainEntity ? { mainEntity: { '@id': mainEntity['@id'] } } : {})
			},
			{
				'@type': 'ImageObject',
				'@id': ids.primaryImage(url),
				url: imageUrl,
				contentUrl: imageUrl,
				width: image.width,
				height: image.height,
				...(imageAlt ? { caption: imageAlt } : {})
			}
		];
		if (crumbs.length > 1) graph.push(breadcrumbList(url, crumbs));
		if (mainEntity) graph.push(mainEntity);
		return serialise(graph);
	});

	// The closing tag is split so it can never end this component's own <script> block
	const ldScript = $derived(`<script type="application/ld+json">${jsonLd}<` + `/script>`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />

	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="en_GB" />
	<meta property="og:type" content={ogType} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:width" content={String(image.width)} />
	<meta property="og:image:height" content={String(image.height)} />
	{#if imageAlt}<meta property="og:image:alt" content={imageAlt} />{/if}

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />

	<!-- serialise() escapes "<" and the data is our own, so raw HTML is safe here -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html ldScript}
</svelte:head>
