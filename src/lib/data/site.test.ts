import { describe, expect, it } from 'vitest';
import { en } from '$lib/i18n/dictionaries/en';
import { zh } from '$lib/i18n/dictionaries/zh';
import { SITE_EMAILS, SITE_ORIGIN, YINYANG_APP_ORIGIN, yinyangAppHref } from './site';
import {
	YINYANG_FREE_INITIAL_AI_TURNS,
	YINYANG_MEMBER_MONTHLY_CHARTS,
	YINYANG_MEMBER_MONTHLY_DEEP_READS,
	YINYANG_PLATFORMS,
	YINYANG_PROFILE_PACK_CREDITS,
	YINYANG_SUPPORTED_APP_LOCALES,
	YINYANG_TIERS,
	buildTierItems
} from './yinyang';

describe('site helpers', () => {
	it('builds single-entry YinYang root and public anchor URLs', () => {
		expect(yinyangAppHref()).toBe(YINYANG_APP_ORIGIN);
		expect(yinyangAppHref('')).toBe(YINYANG_APP_ORIGIN);
		expect(yinyangAppHref('sample')).toBe(`${YINYANG_APP_ORIGIN}/#sample`);
		expect(yinyangAppHref('method')).toBe(`${YINYANG_APP_ORIGIN}/#method`);
		expect(yinyangAppHref('timing')).toBe(`${YINYANG_APP_ORIGIN}/#timing`);
	});

	it('keeps official origins and emails on memenow.xyz', () => {
		expect(SITE_ORIGIN).toBe('https://memenow.xyz');
		expect(SITE_EMAILS.hello).toBe('hello@memenow.xyz');
		expect(SITE_EMAILS.support).toBe('support@memenow.xyz');
		expect(SITE_EMAILS.privacy).toBe('privacy@memenow.xyz');
	});
});

describe('YinYang catalog facts', () => {
	it('matches the 5-tier value ladder and server commerce catalog constants', () => {
		expect(YINYANG_FREE_INITIAL_AI_TURNS).toBe(3);
		expect(YINYANG_PROFILE_PACK_CREDITS).toBe(2);
		expect(YINYANG_MEMBER_MONTHLY_CHARTS).toBe(5);
		expect(YINYANG_MEMBER_MONTHLY_DEEP_READS).toBe(10);
		expect(YINYANG_SUPPORTED_APP_LOCALES).toBe(8);
		expect(YINYANG_TIERS.map((t) => [t.id, t.priceUsd, t.billingInterval])).toEqual([
			['freeBase', null, null],
			['profilePack', '$3.99', null],
			['singleUnlock', '$5.99', null],
			['monthlyMember', '$9.69', 'month'],
			['annualMember', '$85.90', 'year']
		]);
	});

	it('lists the web, iOS, and ChatGPT platform surfaces with honest readiness states', () => {
		expect(YINYANG_PLATFORMS).toEqual([
			{ id: 'web', status: 'live' },
			{ id: 'ios', status: 'preparing' },
			{ id: 'chatgpt', status: 'preparing' }
		]);
	});

	it('maps catalog tiers into localized TierItems with single-entry app links', () => {
		const zhItems = buildTierItems(zh.catalog);
		expect(zhItems).toHaveLength(5);
		expect(zhItems[0].priceLabel).toBe('免费');
		expect(zhItems[0].ctaHref).toBe('https://yinyang.memenow.xyz');
		expect(zhItems[1].priceLabel).toBe('$3.99');
		expect(zhItems[2].priceLabel).toBe('$5.99');
		expect(zhItems[3].priceLabel).toBe('$9.69/月');
		expect(zhItems[3].highlight).toBe(true);
		expect(zhItems[4].priceLabel).toBe('$85.90/年');

		const enItems = buildTierItems(en.catalog);
		expect(enItems[0].priceLabel).toBe('Free');
		expect(enItems[3].priceLabel).toBe('$9.69/mo');
		expect(enItems[4].priceLabel).toBe('$85.90/yr');
		for (const item of enItems) {
			expect(item.ctaHref).toBe('https://yinyang.memenow.xyz');
		}
	});
});
