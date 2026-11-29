import { PUBLIC_SITE_URL } from '$app/env/public';
import { TELEGRAM_URL } from '#lib/attribution.svelte.js';

export const site = {
	name: 'Dollar Man Learning',
	url: PUBLIC_SITE_URL,
	description:
		'Learn a valuable new skill from zero, free for a limited time: step-by-step lessons, live classes on Telegram, free tools and a supportive community.',
	// Default social share image (1200×630). Replace static/og-image.png with a designed banner any time.
	ogImage: '/og-image.png' as string | null,
	// Facebook Page URL. Shown in the footer, the "connect with us" cards and the `sameAs` schema.
	facebookUrl: 'https://www.facebook.com/share/19r87XYwRM/' as string | null,
	// Home page showcase. Drop a new photo in static/showcase/ and point featuredImage at it.
	showcase: {
		// PLACEHOLDER: the YouTube video id of the intro video (the part after watch?v=). While it is
		// null the big card shows the photo only, with no play button.
		introVideoId: 'wNbt2FVUB-8' as string | null,
		featuredImage: '/showcase/instructor-towers-smile.jpg'
	},
	// Used by the "connect with us" cards; a "/" link shows the platform name instead of a handle.
	socials: {
		youtube: 'https://www.youtube.com/@dollar_mann' as string,
		tiktok: 'https://www.tiktok.com/@dollar.man.smh' as string
	},
	// YouTube (6k+), Telegram (50k+) and 7+ years are the real figures.
	// PLACEHOLDER: the active-student number (5k+) still needs the real figure before launch.
	// Shown in the stats band under the home showcase; labels are in i18n.ts (home.stats).
	stats: [
		{ key: 'youtube', icon: 'youtube', value: '6k+' },
		{ key: 'telegram', icon: 'telegram', value: '50k+' },
		{ key: 'students', icon: 'students', value: '5k+' },
		{ key: 'years', icon: 'award', value: '7+' }
	] as const,
	// PLACEHOLDER: support contact shown on the legal pages.
	contactEmail: 'contact@dollarmanlearning.com'
};

/** Official profiles, used for the Organization `sameAs` schema. */
export const socialProfiles = () =>
	[site.facebookUrl, TELEGRAM_URL, site.socials.youtube, site.socials.tiktok].filter(
		(url): url is string => !!url && url.startsWith('http')
	);

export const absoluteUrl = (pathname: string) => new URL(pathname, `${site.url}/`).href;
