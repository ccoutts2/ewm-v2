<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { company } from '#lib/data/site.js';

	// Draft for EWM to approve. Written for UK GDPR and the Data Protection Act 2018, around what the
	// site actually does: one enquiry form, no cookies, no analytics, self-hosted fonts.
	// Revisit if analytics, a newsletter or any third-party embed is added.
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
				This website is run by {company.name}, a company registered in {company.registeredIn}
				(company number {company.number}). Our registered office is {company.address.join(', ')}.
			</p>
			<p>
				We are the controller of the personal information described here. If you have a question
				about it, email <a href="mailto:{company.email}">{company.email}</a> or write to us at the address
				above.
			</p>
		</section>

		<section>
			<h2>What we collect</h2>
			<p>We only collect what you choose to send us through the enquiry form:</p>
			<ul>
				<li>your name and email address</li>
				<li>your phone number and company, if you give them</li>
				<li>whether you are a designer, contractor or private client</li>
				<li>what the project is, when it might start, and anything you write in your message</li>
			</ul>
			<p>
				Please don’t include anything sensitive, such as health or financial details, in your
				message. We don’t need it to reply.
			</p>
		</section>

		<section>
			<h2>How we use it, and why we are allowed to</h2>
			<p>
				We use your details to reply to your enquiry, to discuss and quote for your project, and to
				keep a record of our conversation.
			</p>
			<p>
				Our legal basis is our legitimate interest in answering people who contact us about work,
				and, if you ask us for a quote, taking steps at your request before entering into a
				contract. We will not add you to a mailing list or send you marketing.
			</p>
		</section>

		<section>
			<h2>Who we share it with</h2>
			<p>We never sell your information. We share it only with the services that run this site:</p>
			<ul>
				<li>
					<strong>Vercel</strong>, which hosts the website and keeps short-lived technical logs,
					such as IP addresses, to keep it secure and working.
				</li>
				<li>
					<strong>Resend</strong>, which delivers the email your enquiry form sends to us.
				</li>
			</ul>
			<p>
				Both may process data outside the UK. Where they do, they rely on safeguards recognised
				under UK law, such as the UK International Data Transfer Addendum.
			</p>
		</section>

		<section>
			<h2>How long we keep it</h2>
			<p>
				If we don’t go on to work together, we delete your enquiry within two years of our last
				contact. If we do, we keep project records for as long as we need them for the work, and for
				up to six years afterwards for accounting and legal reasons.
			</p>
		</section>

		<section>
			<h2>Cookies</h2>
			<p>
				This website does not use cookies, analytics or advertising trackers, and it doesn’t load
				fonts or scripts from other companies.
			</p>
		</section>

		<section>
			<h2>Your rights</h2>
			<p>You have the right to:</p>
			<ul>
				<li>ask for a copy of the information we hold about you</li>
				<li>ask us to correct it, or to delete it</li>
				<li>object to how we use it, or ask us to restrict it</li>
				<li>ask us to send it to you or someone else in a reusable format</li>
			</ul>
			<p>
				To do any of these, email <a href="mailto:{company.email}">{company.email}</a>. We will
				reply within one month.
			</p>
			<p>
				If you are unhappy with how we have handled your information, you can complain to the
				Information Commissioner’s Office at
				<a href="https://ico.org.uk/make-a-complaint/" rel="noopener">ico.org.uk/make-a-complaint</a
				>, or by calling 0303 123 1113. We would appreciate the chance to put it right first.
			</p>
		</section>
	</div>
</article>

<style>
	.prose-ewm h2 {
		font-size: 1.75rem;
		margin-bottom: 1rem;
	}

	.prose-ewm p,
	.prose-ewm li {
		max-width: 64ch;
		color: var(--color-muted);
	}

	.prose-ewm p + p {
		margin-top: 1rem;
	}

	.prose-ewm ul {
		margin-block: 1rem;
		padding-left: 1.25rem;
		list-style: disc;
	}

	.prose-ewm li + li {
		margin-top: 0.35rem;
	}

	.prose-ewm a {
		color: var(--color-navy);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.prose-ewm strong {
		color: var(--color-navy);
		font-weight: 600;
	}
</style>
