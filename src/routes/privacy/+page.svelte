<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { company } from '#lib/data/site.js';

	// Deliberately minimal: only what UK GDPR Article 13 requires for one enquiry form
	// (who we are, purpose and lawful basis, recipients and overseas transfers, retention, rights).
	// The site sets no cookies, so no cookie section is needed. Revisit if analytics,
	// a newsletter or any third-party embed is added. Draft for EWM to approve.
	const updated = '20 December 2026';
</script>

<Seo
	title="Privacy notice | EWM Bespoke Interiors"
	description="How EWM Bespoke Interiors uses the personal information you send us through this website."
	path="/privacy"
	crumbs={[
		{ name: 'Home', path: '/' },
		{ name: 'Privacy notice', path: '/privacy' }
	]}
/>

<header class="bg-navy pt-40 pb-16 text-pale md:pt-52 md:pb-20">
	<div class="wrap">
		<h1 class="text-5xl md:text-7xl">Privacy notice</h1>
		<p class="mt-6 text-on-navy-muted">Last updated {updated}</p>
	</div>
</header>

<article class="wrap prose-ewm grid gap-12 py-20 md:grid-cols-12 md:py-28">
	<div class="grid gap-10 md:col-span-8">
		<section>
			<h2>Who we are</h2>
			<p>
				{company.name} (company number {company.number}), {company.address.join(', ')}. Contact us
				at <a href="mailto:{company.email}">{company.email}</a>.
			</p>
		</section>

		<section>
			<h2>What we collect and why</h2>
			<p>
				When you send an enquiry, we collect the details you give us so we can reply and discuss
				your project. We rely on our legitimate interest in responding to enquiries. You don’t have
				to give us your details, but we can’t reply without them. Our website host and email
				provider handle them for us, sometimes outside the UK, with safeguards recognised under UK
				law. We never sell your information.
			</p>
		</section>

		<section>
			<h2>How long we keep it</h2>
			<p>
				Up to two years if we don’t go on to work together. If we do, up to six years after the
				project, for accounting and legal reasons.
			</p>
		</section>

		<section>
			<h2>Your rights</h2>
			<p>
				You can ask to see, correct or delete your information, object to how we use it, or ask us
				to restrict it or send it to you. Email
				<a href="mailto:{company.email}">{company.email}</a>. You can also complain to the
				Information Commissioner’s Office at
				<a href="https://ico.org.uk/make-a-complaint/" rel="noopener">ico.org.uk</a>.
			</p>
		</section>
	</div>
</article>

<style>
	.prose-ewm h2 {
		font-size: 1.75rem;
		margin-bottom: 1rem;
	}

	.prose-ewm p {
		max-width: 64ch;
		color: var(--color-muted);
	}

	.prose-ewm a {
		color: var(--color-navy);
		text-decoration: underline;
		text-underline-offset: 3px;
	}
</style>
