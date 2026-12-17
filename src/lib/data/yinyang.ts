import type { MessageSchema } from '$lib/i18n';
import type { TierItem } from '$lib/components/editorial/TierGrid.svelte';
import { yinyangAppHref, type YinyangAppAnchor } from './site';

/**
 * Structured product facts for YinYang, aligned with the current server
 * commerce catalog and multi-platform product surfaces (Web, iOS, ChatGPT).
 * Pure data — safe for client and SSR bundles; all user-facing prose lives in
 * `$lib/i18n/dictionaries/`.
 */

export const YINYANG_FREE_INITIAL_AI_TURNS = 3;
export const YINYANG_PROFILE_PACK_CREDITS = 2;
export const YINYANG_MEMBER_MONTHLY_CHARTS = 5;
export const YINYANG_MEMBER_MONTHLY_DEEP_READS = 10;
export const YINYANG_SUPPORTED_APP_LOCALES = 8;

export type YinyangTierId =
	'freeBase' | 'profilePack' | 'singleUnlock' | 'monthlyMember' | 'annualMember';

export interface YinyangCatalogTier {
	readonly id: YinyangTierId;
	/** Public USD reference price (`null` for the free base tier). Final pricing appears at checkout. */
	readonly priceUsd: string | null;
	readonly billingInterval: 'month' | 'year' | null;
	/** Optional public section anchor on `yinyang.memenow.xyz` for this tier's CTA. */
	readonly appAnchor: YinyangAppAnchor;
	readonly highlight?: boolean;
}

export const YINYANG_TIERS: ReadonlyArray<YinyangCatalogTier> = [
	{
		id: 'freeBase',
		priceUsd: null,
		billingInterval: null,
		appAnchor: ''
	},
	{
		id: 'profilePack',
		priceUsd: '$3.99',
		billingInterval: null,
		appAnchor: ''
	},
	{
		id: 'singleUnlock',
		priceUsd: '$5.99',
		billingInterval: null,
		appAnchor: ''
	},
	{
		id: 'monthlyMember',
		priceUsd: '$9.69',
		billingInterval: 'month',
		appAnchor: '',
		highlight: true
	},
	{
		id: 'annualMember',
		priceUsd: '$85.90',
		billingInterval: 'year',
		appAnchor: ''
	}
];

export type YinyangPlatformId = 'web' | 'ios' | 'chatgpt';
export type YinyangPlatformStatus = 'live' | 'preparing';

export interface YinyangPlatform {
	readonly id: YinyangPlatformId;
	readonly status: YinyangPlatformStatus;
}

export const YINYANG_PLATFORMS: ReadonlyArray<YinyangPlatform> = [
	{ id: 'web', status: 'live' },
	{ id: 'ios', status: 'preparing' },
	{ id: 'chatgpt', status: 'preparing' }
];

/** Combine catalog price/routing facts with localized copy for `TierGrid`. */
export function buildTierItems(catalog: MessageSchema['catalog']): TierItem[] {
	return YINYANG_TIERS.map((tier) => {
		const copy = catalog.tiers[tier.id];
		const priceLabel =
			tier.priceUsd === null
				? catalog.freeLabel
				: tier.billingInterval === 'month'
					? `${tier.priceUsd}${catalog.perMonthSuffix}`
					: tier.billingInterval === 'year'
						? `${tier.priceUsd}${catalog.perYearSuffix}`
						: tier.priceUsd;
		return {
			id: tier.id,
			badge: copy.badge,
			title: copy.title,
			priceLabel,
			summary: copy.summary,
			features: copy.features,
			highlight: tier.highlight,
			ctaLabel: copy.cta,
			ctaHref: yinyangAppHref(tier.appAnchor)
		};
	});
}
