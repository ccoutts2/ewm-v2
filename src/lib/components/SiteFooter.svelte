<script lang="ts">
	import { resolve } from '$app/paths';
	import { company } from '#lib/data/site.js';

	const year = new Date().getFullYear();
</script>

<footer class="bg-navy text-on-navy-muted">
	<div class="wrap grid gap-10 py-14 text-sm md:grid-cols-[1fr_auto_1fr] md:items-center">
		<img
			src="/images/ewm/monogram-orange.svg"
			alt="EWM"
			width="480"
			height="161"
			class="h-9 w-auto"
		/>

		<a href="#top" class="link-cut justify-self-start text-pale md:justify-self-center"
			>Return to the top</a
		>

		<div class="grid gap-1 md:justify-items-end md:text-right">
			<a
				href="https://www.instagram.com/ewm_bespoke_interiors/"
				class="link-cut justify-self-start text-pale md:justify-self-end"
				rel="noopener">Instagram</a
			>
			<p>{company.name}, {year}</p>
		</div>
	</div>

	<!-- Company details a UK limited company must show on its website -->
	<div
		class="wrap grid gap-2 border-t border-line-dark py-6 text-xs md:flex md:justify-between md:gap-10"
	>
		<p>
			{company.name}. Registered in {company.registeredIn}, company number {company.number}.
			Registered office: {company.address.join(', ')}.
		</p>
		<a href={resolve('/privacy')} class="link-cut shrink-0 justify-self-start text-pale"
			>Privacy notice</a
		>
	</div>
</footer>
