/** Canonical production origin. Used to build absolute URLs for canonical,
 * hreflang, and og: tags (crawlers require absolute og:image). */
export const SITE_ORIGIN = 'https://memenow.xyz';

/** Origin of the YinYang web app (a separate single-entry SPA deployment). */
export const YINYANG_APP_ORIGIN = 'https://yinyang.memenow.xyz';

/** Official contact routing for memenow LLC. */
export const SITE_EMAILS = {
	hello: 'hello@memenow.xyz',
	support: 'support@memenow.xyz',
	privacy: 'privacy@memenow.xyz'
} as const;

/** Public section anchors supported by the YinYang web entrance. */
export type YinyangAppAnchor = '' | 'sample' | 'method' | 'timing' | 'help' | 'privacy' | 'terms';

/**
 * Link into the YinYang web app. The app is a single-entry SPA at `/` that
 * negotiates language from browser preferences and in-app settings; non-root
 * paths enter the private session flow, so links stay on `/` plus an optional
 * public section anchor (e.g. `'sample'`, `'method'`).
 */
export function yinyangAppHref(anchor: YinyangAppAnchor = ''): string {
	const clean = anchor.trim().replace(/^#+/, '');
	return clean ? `${YINYANG_APP_ORIGIN}/#${clean}` : YINYANG_APP_ORIGIN;
}
