import { langFromParam } from '#lib/i18n.js';
import type { LayoutLoad } from './$types';

// Every page is static HTML unless a route opts out (the /api endpoints do).
export const prerender = true;

// Bangla at the root, English under /en: every page reads `data.lang`.
// `landing` marks the /start page, which stands alone without the site header and footer.
export const load: LayoutLoad = ({ params, route }) => ({
	lang: langFromParam(params.lang),
	landing: route.id === '/[[lang=lang]]/start'
});
