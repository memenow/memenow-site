// Single source of truth for the public sitemap. Paths are the LOGICAL routes
// (no locale prefix); `sitemap.xml/+server.ts` expands each one across the
// supported locales with mutual hreflang alternates.
//
// `lastmod` is frozen per route (a hand-bumped ISO date) — search crawlers
// discount the "every URL changed today" pattern, so updating these stamps is a
// deliberate editorial action, not derived from build time.
//
// Lives under `$lib/data` (rather than next to `+server.ts`) because SvelteKit
// only allows a fixed set of named exports from `+server.ts`. Sharing the array
// with the route handler's tests keeps the URL list authoritative in one place.
export const SITEMAP_ROUTES: ReadonlyArray<readonly [path: string, lastmod: string]> = [
	['/', '2026-12-16'],
	['/products', '2026-12-16'],
	['/products/yinyang', '2026-12-16'],
	['/company', '2026-12-16'],
	['/privacy', '2026-12-16'],
	['/terms', '2026-12-16']
];
