<!--
	/start: a short landing page for ads and social posts. One centred column: badge, headline,
	three quick facts, the Telegram button, four reasons, a highlight box and a small footer.
	A floating Telegram button in the headline's orange-gold stays at the bottom of the screen.
-->
<script lang="ts">
	import { TELEGRAM_URL } from '#lib/attribution.svelte.js';
	import { t } from '#lib/i18n.js';
	import { href } from '#lib/paths.svelte.js';
	import { reveal, revealChildren } from '#lib/motion.js';
	import { trackLead } from '#lib/tracking.js';
	import { site } from '#lib/site.js';
	import Icon from '#lib/components/Icon.svelte';
	import PointerArrow from '#lib/components/PointerArrow.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import TelegramButton from '#lib/components/TelegramButton.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const dict = $derived(t(data.lang));
	const l = $derived(dict.landing);

	type IconName = 'book' | 'telegram' | 'shield' | 'calculator';
	const year = new Date().getFullYear();
</script>

<Seo title={l.seoTitle} description={l.seoDescription} path="/start" />

<!-- Warm brown at the top fading into deep indigo; slides up under the floating header -->
<div
	class="hero-glow"
	style="background: radial-gradient(70% 45% at 50% 0%, rgb(245 140 20 / 0.16), transparent 70%), linear-gradient(to bottom, #17110c 0%, #120f16 40%, #0f0c1c 100%)"
>
	<div class="mx-auto max-w-5xl px-4 pt-8 pb-32 sm:px-6 sm:pt-12">
		<!-- Hero -->
		<div class="hero-enter flex flex-col items-center text-center">
			<p
				class="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-sm font-semibold text-gold-300"
			>
				<Icon name="target" class="size-4" />{l.badge}
			</p>
			<h1
				class="mt-5 max-w-4xl text-[1.75rem] leading-snug font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]"
			>
				<span class="text-gold">{l.titleHighlight}</span>{l.titleRest}
			</h1>
		</div>

		<!-- Quick facts -->
		<dl
			{@attach reveal({ y: 24 })}
			class="mt-8 grid grid-cols-3 rounded-2xl border border-white/8 bg-white/[0.03] py-4 sm:py-5"
		>
			{#each l.stats as stat (stat.label)}
				<div class="px-2 text-center">
					<dt class="sr-only">{stat.label}</dt>
					<dd class="text-gold text-2xl font-extrabold sm:text-3xl">{stat.value}</dd>
					<dd class="mt-1 text-xs text-muted sm:text-sm">{stat.label}</dd>
				</div>
			{/each}
		</dl>

		<!-- Main button inside a soft halo -->
		<div {@attach reveal({ y: 24, scale: 0.96 })} class="mt-7 flex flex-col items-center">
			<PointerArrow tone="sunrise" />
			<div class="w-full max-w-md rounded-full bg-white/[0.04] p-3 ring-1 ring-white/5">
				<TelegramButton
					placement="landing"
					label={l.cta}
					class="cta-pulse min-h-16 w-full rounded-full! text-lg"
				/>
			</div>
			<p class="mt-3 flex items-center gap-1.5 text-sm text-muted">
				<Icon name="shield" class="size-4 text-gold-400" />{l.ctaNote}
			</p>
		</div>

		<!-- Why us -->
		<h2
			{@attach reveal()}
			class="mt-12 text-center text-2xl font-extrabold tracking-tight text-ink sm:mt-14 sm:text-3xl"
		>
			{l.whyTitle}
		</h2>
		<ul
			{@attach revealChildren({ gap: 0.08 })}
			class="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
		>
			{#each l.features as f (f.title)}
				<li
					class="flex items-start gap-4 rounded-2xl border border-white/8 bg-[#18132b]/80 p-4 sm:p-5 lg:flex-col lg:gap-0"
				>
					<span
						class="flex size-12 shrink-0 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-400"
					>
						<Icon name={f.icon as IconName} class="size-6" />
					</span>
					<span class="min-w-0 lg:mt-5">
						<span class="block text-lg font-bold text-ink">{f.title}</span>
						<span class="mt-1 block text-sm leading-relaxed text-muted">{f.text}</span>
					</span>
				</li>
			{/each}
		</ul>

		<!-- Small footer: this page has no full site footer -->
		<footer
			class="mt-10 border-t border-white/8 pt-6 text-center text-xs leading-relaxed text-muted"
		>
			<p>© {year} {site.name}. {l.rights}</p>
			<p class="mt-1.5">
				{l.risk}
				<a href={href(data.lang, '/disclaimer')} class="underline hover:text-gold-300"
					>{dict.footer.disclaimerLink}</a
				>
				·
				<a href={href(data.lang, '/privacy')} class="underline hover:text-gold-300"
					>{dict.footer.privacy}</a
				>
			</p>
		</footer>
	</div>
</div>

<!-- Floating Telegram button in the headline's orange-gold -->
<a
	href={TELEGRAM_URL}
	data-cta
	rel="noopener"
	onclick={() => trackLead('landing-float')}
	class="btn-sunrise enter-late fixed inset-x-4 bottom-4 z-40 mx-auto flex min-h-14 max-w-sm items-center justify-center gap-2.5 rounded-full text-base font-extrabold sm:right-6 sm:bottom-6 sm:left-auto sm:mx-0 sm:w-auto sm:px-7"
	style="margin-bottom: env(safe-area-inset-bottom)"
>
	<Icon name="telegram" class="size-6" />{l.float}
</a>
