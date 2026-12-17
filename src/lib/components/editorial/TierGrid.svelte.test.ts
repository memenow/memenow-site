import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import TierGrid, { type TierItem } from './TierGrid.svelte';

const SAMPLE_ITEMS: TierItem[] = [
	{
		id: 'freeBase',
		badge: '基础免费',
		title: '基础账号',
		priceLabel: '免费',
		summary: '本命基础报告与日常时序。',
		features: ['本人基础报告与命主卡', '按个人时区查看今日与 7 日节奏'],
		ctaLabel: '打开 YinYang',
		ctaHref: 'https://yinyang.memenow.xyz'
	},
	{
		id: 'monthlyMember',
		badge: '按月订阅',
		title: '月度会员',
		priceLabel: '$9.69/月',
		summary: '专题深读、双盘合看与持续对话。',
		features: ['解锁大运流年与每月 10 次四类专题深读', '每月含 5 份档案额度与双盘合看'],
		highlight: true,
		ctaLabel: '查看月度会员',
		ctaHref: 'https://yinyang.memenow.xyz'
	}
];

describe('TierGrid', () => {
	it('renders every tier with price, features, highlight marker, and ledger disclaimer', async () => {
		const screen = await render(TierGrid, {
			props: {
				items: SAMPLE_ITEMS,
				disclaimer: '最终价格与币种以结算页或应用商店为准。'
			}
		});

		await expect.element(screen.getByRole('heading', { name: '基础账号' })).toBeInTheDocument();
		await expect.element(screen.getByRole('heading', { name: '月度会员' })).toBeInTheDocument();
		await expect.element(screen.getByText('$9.69/月')).toBeInTheDocument();
		await expect
			.element(screen.getByText('解锁大运流年与每月 10 次四类专题深读'))
			.toBeInTheDocument();
		await expect
			.element(screen.getByText('最终价格与币种以结算页或应用商店为准。'))
			.toBeInTheDocument();

		const highlighted = document.querySelectorAll('.c-tier-card--highlight');
		expect(highlighted).toHaveLength(1);
	});
});
