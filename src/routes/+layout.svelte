<script lang="ts">
	import './layout.css';
	import { onMount } from 'svelte';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { captureAttribution } from '#lib/attribution.svelte.js';
	import { stripLang, t } from '#lib/i18n.js';
	import { markNavigated } from '#lib/motion.js';
	import { progress } from '#lib/progress.svelte.js';
	import { trackPageView } from '#lib/tracking.js';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	const lang = $derived(data.lang);
	const dict = $derived(t(lang));
	// The /start landing page stays short: it carries its own risk note instead of the full footer
	const showFooter = $derived(stripLang(page.url.pathname) !== '/start');

	onMount(() => {
		captureAttribution(new URL(location.href));
		progress.load();
	});

	// Fires after hydration and after every client-side navigation.
	afterNavigate(() => trackPageView());

	// Moving between pages: the old page fades out as the new one fades in (where the browser
	// supports view transitions), and the new page's sections animate in.
	onNavigate((navigation) => {
		markNavigated();
		if (!document.startViewTransition) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" type="image/png" href="/favicon.png" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/site.webmanifest" />
</svelte:head>

<a
	href="#main"
	class="sr-only z-50 rounded-lg bg-surface px-4 py-3 font-semibold text-gold-300 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
>
	{dict.nav.skip}
</a>

<div class="relative flex min-h-dvh flex-col">
	<div
		class="top-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem]"
		aria-hidden="true"
	></div>
	<SiteHeader {lang} {dict} />
	<main id="main" class="flex-1">
		{@render children()}
	</main>
	{#if showFooter}
		<SiteFooter {lang} {dict} />
	{/if}
</div>
