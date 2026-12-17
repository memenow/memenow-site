import type { MessageSchema } from './zh';

/**
 * American English dictionary — short, concrete, zero-filler copy matching `zh.ts`.
 */

export const en: MessageSchema = {
	common: {
		brand: 'memenow',
		home: 'Home',
		products: 'Products',
		company: 'Company',
		contact: 'Contact',
		legal: 'Legal',
		privacy: 'Privacy',
		terms: 'Terms',
		skipToContent: 'Skip to content',
		scrollToContent: 'Scroll down',
		navAriaLabel: 'Primary navigation',
		brandHomeAriaLabel: 'memenow home',
		mastheadCta: 'Open YinYang',
		footerTagline: 'An AI companion that knows you',
		sponsorsLabel: 'Sponsors',
		studioRegion: 'Delaware, USA',
		rightsReserved: '© {year} memenow LLC · All rights reserved',
		theme: {
			switchToDark: 'Switch to dark theme',
			switchToLight: 'Switch to light theme'
		},
		motion: {
			reduce: 'Reduce motion',
			allow: 'Allow motion'
		},
		language: {
			menuLabel: 'Language',
			footerTitle: 'Language'
		}
	},
	catalog: {
		freeLabel: 'Free',
		perMonthSuffix: '/mo',
		perYearSuffix: '/yr',
		disclaimer: 'Final prices and currency appear at checkout or in the App Store.',
		tiers: {
			freeBase: {
				badge: 'Free base',
				title: 'Base Account',
				summary: 'Personal birth-chart report and daily rhythm.',
				features: [
					'Introduction, 4 birth-chart chapters, and Day Master Portrait',
					'Today and 7-day timing in your selected time zone',
					'3 free AI turns on your chart plus rule-based local answers'
				],
				cta: 'Open YinYang'
			},
			profilePack: {
				badge: 'Top-up',
				title: 'Profile Credit Pack',
				summary: 'Adds 2 adult profile credits.',
				features: [
					'Never expires; add consented adult profiles anytime',
					'First self chart and approved guardian charts use 0 credits'
				],
				cta: 'View credit pack'
			},
			singleUnlock: {
				badge: 'One-time',
				title: 'One-Time Unlock',
				summary: 'Ten-year cycle and annual outlook for one chart.',
				features: [
					'Unlocks both period chapters for your confirmed self chart',
					'Readable throughout the active year and decade period'
				],
				cta: 'Unlock period report'
			},
			monthlyMember: {
				badge: 'Monthly',
				title: 'Monthly Membership',
				summary: 'Deep topical reads, paired readings, and ongoing chat.',
				features: [
					'Ten-year cycle, annual outlook, and 10 deep reads/mo across 4 topics',
					'5 profile credits/mo plus mutual-consent paired readings',
					'Ongoing chart dialogue and optional voice dictation'
				],
				cta: 'View monthly plan'
			},
			annualMember: {
				badge: 'Annual',
				title: 'Annual Membership',
				summary: 'Monthly member allowances across 12 months.',
				features: [
					'5 profile credits and 10 deep reads issued every month',
					'Includes period reports, paired readings, and ongoing chat'
				],
				cta: 'View annual plan'
			}
		},
		platforms: {
			web: {
				statusLabel: 'Live · 8 locales',
				title: 'Web & Home Screen App',
				body: 'yinyang.memenow.xyz — open in any browser, add to iPhone Home Screen, and receive generic reminders.'
			},
			ios: {
				statusLabel: 'In development',
				title: 'iPhone & iPad App',
				body: 'Native app with Sign in with Apple, in-app purchases, local and push reminders, and background privacy cover.'
			},
			chatgpt: {
				statusLabel: 'In development',
				title: 'ChatGPT Read-Only App',
				body: 'Read today, this week, and delivered reports in ChatGPT with explicit consent. No birth entry or checkout; disconnect anytime.'
			}
		}
	},
	home: {
		meta: {
			title: 'memenow — An AI companion that knows you',
			description: 'memenow LLC builds personal AI products, starting with YinYang.',
			ogTitle: 'memenow — An AI companion that knows you',
			ogDescription:
				'YinYang: solar-term charting, multi-scale timing, paired readings, and privacy-isolated dialogue.'
		},
		hero: {
			title: 'An AI companion that knows you',
			primaryCta: 'Explore YinYang',
			secondaryCta: 'Open app'
		},
		approach: {
			title: 'Principles',
			beliefs: [
				{
					num: '01',
					title: 'Rule-based charting',
					body: 'An independent engine calculates pillars and timing without guessing missing birth hours.'
				},
				{
					num: '02',
					title: 'Show the work',
					body: 'Every section cites its pillars and school evidence alongside plain language.'
				},
				{
					num: '03',
					title: 'Your data, your terms',
					body: 'Zero ad tracking, granular consent, no birth data in AI prompts, and export or deletion anytime.'
				}
			]
		},
		flagship: {
			title: 'YinYang',
			kicker: 'Four Pillars · Multi-Scale Timing · Private Dialogue',
			meta: 'yinyang.memenow.xyz · 8 locales',
			pillars: [
				{
					num: '01',
					title: 'Solar-term & candidate charts',
					body: 'Gregorian, lunar leap months, historical time zones, and optional solar time; keeps only shared facts when birth time is unsure.'
				},
				{
					num: '02',
					title: 'Birth chart to daily rhythm',
					body: 'Free 4-chapter birth reading and Portrait, extending across ten-year cycles, annual outlooks, and 7-day schedules.'
				},
				{
					num: '03',
					title: 'Deep reads, paired charts & voice',
					body: 'Career, Finances, Relationships, and Energy deep reads, mutual-consent paired readings, and optional voice dictation.'
				},
				{
					num: '04',
					title: 'Privacy isolation & generic alerts',
					body: 'Birth details and past feedback never reach writing models; lock-screen alerts carry no chart or reading text.'
				}
			],
			cta: 'Open YinYang',
			detailLink: 'Details'
		},
		access: {
			title: 'Access',
			items: [
				{
					num: 'Free',
					title: 'Base report & daily timing',
					body: '4 birth-chart chapters, Day Master Portrait, daily/weekly rhythm, 3 AI turns, and local rule-based answers.'
				},
				{
					num: 'Paid',
					title: 'Credits, unlock, or membership',
					body: 'Pack $3.99 · Unlock $5.99 · Monthly $9.69/mo · Annual $85.90/yr.'
				},
				{
					num: 'Platforms',
					title: 'Web live, multi-platform ahead',
					body: '8 locales on Web and Home Screen App; iPhone/iPad and read-only ChatGPT in development.'
				}
			],
			cta: 'Plans & pricing',
			detailLink: 'YinYang details'
		}
	},
	products: {
		meta: {
			title: 'Products & Plans — memenow',
			description: 'YinYang plans, allowances, and public reference pricing.',
			ogTitle: 'Products & Plans — memenow',
			ogDescription:
				'Base Account, Profile Credit Pack, One-Time Unlock, Monthly Membership, and Annual Membership.'
		},
		hero: {
			title: 'Products & Plans',
			primaryCta: 'Open YinYang',
			secondaryCta: 'Details'
		},
		yinyang: {
			title: 'YinYang',
			status: 'Live · 8 locales',
			summary:
				'Trace turning points through BaZi and ten-year cycles, then talk through today in a privacy-isolated workspace.',
			tags: [
				'Solar-term & candidate charts',
				'Birth chart to annual cycles',
				'Paired & topical deep reads',
				'Privacy-isolated dialogue'
			],
			primaryCta: 'Open app',
			detailLink: 'Product & method'
		},
		plans: {
			title: 'Plans & Pricing',
			cta: 'Open YinYang',
			sampleLink: 'Read a sample'
		}
	},
	productYinyang: {
		meta: {
			title: 'YinYang — memenow',
			description:
				'From birth to today: solar-term candidate charting, multi-scale timing, paired readings, and privacy-isolated dialogue.',
			ogTitle: 'YinYang — From birth to today',
			ogDescription:
				'Solar-term & candidate charts, Ziping & Mangpai evidence, multi-scale timing, and privacy-isolated dialogue.'
		},
		hero: {
			title: 'From birth to today',
			lede: 'Solar-term candidate charts, Ziping & Mangpai evidence, multi-scale timing, paired readings, and privacy-isolated dialogue.',
			primaryCta: 'Open YinYang',
			secondaryCta: 'Plans & pricing'
		},
		reading: {
			title: 'Core Features',
			highlights: [
				{
					num: '01',
					title: 'Charting & uncertain birth times',
					body: 'Gregorian and lunar calendars with leap months, historical time zones, and optional solar longitude; computes all candidate charts when time is unsure.'
				},
				{
					num: '02',
					title: 'Birth chart & multi-scale timing',
					body: 'Free introduction, 4 birth chapters, and 20 Day Master portraits; connects ten-year cycles, annual outlooks, and 7-day timing with unsent reply drafts.'
				},
				{
					num: '03',
					title: 'Deep reads & paired comparison',
					body: 'Monthly deep reads across Career, Finances, Relationships, and Energy, plus mutual-consent paired readings and other adult profiles.'
				},
				{
					num: '04',
					title: 'Dialogue, dictation & reminders',
					body: 'Ask follow-ups tied to chart facts or timing, dictate editable drafts by voice, and enable generic lock-screen reminders.'
				}
			]
		},
		method: {
			title: 'Method',
			lede: 'Solar-term & calendar math → Ziping & Mangpai school evidence → candidate consensus & past check.',
			comparison: {
				caption: 'YinYang vs. generic AI',
				genericLabel: 'Generic AI chat',
				yinyangLabel: 'YinYang',
				rows: [
					{
						feature: 'Charting & hour',
						generic: 'Misses solar cutoffs and guesses missing birth hours',
						yinyang: 'Solar terms & historical time zones; keeps only candidate consensus'
					},
					{
						feature: 'Evidence',
						generic: 'One-shot generic copy with no citations',
						yinyang: 'Ziping balance & Mangpai structure linked to every section'
					},
					{
						feature: 'Privacy boundary',
						generic: 'Sends raw birth data and full chats to external models',
						yinyang: 'Birth details & past feedback excluded from AI writing; local rules first'
					},
					{
						feature: 'Time scales',
						generic: 'Single-turn chat without cycle continuity',
						yinyang: 'Connects birth chart, 10-year cycles, years, months, and 7-day rhythm'
					},
					{
						feature: 'Consent & data',
						generic: 'Unclear retention and cross-app permissions',
						yinyang: 'Separate toggles for AI, voice, and alerts; clear, export, or delete anytime'
					}
				]
			}
		},
		boundaries: {
			title: 'Privacy & Boundaries',
			items: [
				{
					num: '01',
					title: 'Zero birth data in AI',
					body: 'Raw birth dates, coordinates, and past feedback never reach writing models, with inference logging and shared caching off.'
				},
				{
					num: '02',
					title: 'Separate explicit consent',
					body: 'External AI dialogue, voice dictation, and reminders use independent toggles; audio and unsent drafts are never stored.'
				},
				{
					num: '03',
					title: 'Adult & guardian separation',
					body: 'Accounts are adults-only; reviewed guardian profiles receive rule-based care notes only and stay isolated from AI, sharing, and external apps.'
				},
				{
					num: '04',
					title: 'Export & immediate freeze deletion',
					body: 'Clear chat history anytime, download a short-lived encrypted export after fresh sign-in, or delete to immediately freeze sessions, alerts, and grants.'
				}
			]
		},
		platforms: {
			title: 'Platforms',
			plansCta: 'Plans & pricing',
			sampleLink: 'Read a sample'
		}
	},
	company: {
		meta: {
			title: 'Company — memenow',
			description: 'memenow LLC, founded in 2024 in Delaware, builds personal AI products.',
			ogTitle: 'About memenow',
			ogDescription: 'Independent AI company memenow LLC, makers of YinYang.'
		},
		hero: {
			title: 'About memenow',
			lede: 'Independent personal AI products.'
		},
		studio: {
			title: 'memenow LLC',
			stats: {
				foundedYear: '2024',
				foundedLabel: 'Founded',
				foundedDesc: 'Independent studio.',
				jurisdictionValue: 'Delaware',
				jurisdictionLabel: 'Jurisdiction',
				jurisdictionDesc: 'US LLC.',
				localeCount: '8',
				localeLabel: 'Product locales',
				localeDesc: 'ZH-CN, ZH-TW, ZH-HK, EN, JA, KO, ES, FR.'
			}
		},
		principles: {
			title: 'Standards',
			items: [
				{
					num: '01',
					title: 'Plain language',
					body: 'Clear writing, no jargon.'
				},
				{
					num: '02',
					title: 'Show the work',
					body: 'Visible reasoning, no black box.'
				},
				{
					num: '03',
					title: 'Clear boundaries',
					body: 'No pop-ups, granular consent, light and dark themes.'
				},
				{
					num: '04',
					title: 'Zero tracking',
					body: 'No site analytics; no app ad tracking; export or delete data anytime.'
				}
			]
		},
		work: {
			title: 'Timeline',
			thanks: 'Credits sponsored by Anthropic and Cloudflare.',
			timeline: [
				{
					year: '2024',
					title: 'memenow LLC founded',
					body: 'Formed in Delaware; started personal AI work.'
				},
				{
					year: '2025',
					title: 'Initial web release',
					body: 'Shipped solar-term charting and Ziping & Mangpai readings.'
				},
				{
					year: '2026',
					title: 'YinYang rebuild & multi-platform push',
					body: 'Isolated rule engine, zero-birth-data AI, and 8 locales; iPhone/iPad and read-only ChatGPT apps underway.'
				}
			]
		}
	},
	privacy: {
		meta: {
			title: 'Privacy — memenow',
			description: 'Privacy notice for memenow.xyz.'
		},
		hero: {
			updated: 'UPDATED 2026-12-16',
			title: 'Privacy Policy',
			lede: 'No ads or analytics—local display settings only.'
		},
		summaryTitle: 'Summary',
		summaryPoints: [
			'No third-party ads or tracking scripts.',
			'Theme and motion stay in your browser.',
			'Withdraw consent, export, or delete inside YinYang, or email privacy@memenow.xyz.'
		],
		scope: {
			title: 'Scope',
			body: 'Covers public pages on <strong>memenow.xyz</strong> by <strong>memenow LLC</strong>. YinYang has its own in-app privacy notice, consent toggles, and export or deletion controls.'
		},
		data: {
			title: 'Local settings & logs',
			p1: 'No third-party analytics or ads. Theme and motion (<code class="prose-code">memenow.theme</code>, <code class="prose-code">memenow.motion</code>) stay in local browser storage; language (<code class="prose-code">memenow.locale</code>) uses a first-party cookie to keep your chosen locale.',
			p2: 'Cloudflare logs standard request metadata (IP, user agent, time, path) for security only, never tied to personal identity.'
		},
		email: {
			title: 'Data requests',
			body: 'Privacy or data requests: <a href="mailto:privacy@memenow.xyz">privacy@memenow.xyz</a>. General inquiries: <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>. Emails are used only to reply.'
		}
	},
	terms: {
		meta: {
			title: 'Terms — memenow',
			description: 'Terms of use for memenow.xyz.'
		},
		hero: {
			updated: 'UPDATED 2026-12-16',
			title: 'Terms of Use',
			lede: 'Scope, adult eligibility, cultural reference notice, and reading rights.'
		},
		summaryTitle: 'Summary',
		summaryPoints: [
			'YinYang accounts are for adults only; BaZi content is cultural reference, not medical, legal, or financial advice.',
			'Your personal readings, Portraits, and active period reports are for your personal reading and non-commercial sharing.',
			'Contact hello@memenow.xyz or support@memenow.xyz.'
		],
		scope: {
			title: 'Scope',
			body: 'Covers public pages on <strong>memenow.xyz</strong> by <strong>memenow LLC</strong>. YinYang has separate product terms, eligibility requirements, and refund rules.'
		},
		disclaimer: {
			title: 'Cultural reference & AI',
			p1: 'Four Pillars and Five Elements content draws on traditional culture for personal reflection and <strong>does not replace medical, psychological, legal, or financial advice</strong>.',
			p2: 'Readings combine rule-based chart facts with optional AI writing, make no promises about future events, and leave real-world decisions to you.'
		},
		warranty: {
			title: 'As is',
			body: 'Provided “as is,” without additional express or implied warranties.'
		},
		offer: {
			title: 'No financial offer',
			body: 'Nothing here is an offer of securities or investment advice.'
		},
		ip: {
			title: 'Rights',
			p1: '“memenow” and “YinYang” marks and design belong to memenow LLC.',
			p2: 'Personal readings, Portraits, and active period reports you generate in YinYang are yours to read, save, and share non-commercially.'
		},
		law: {
			title: 'Governing law',
			p1: 'Governed by Delaware law, excluding conflict-of-law rules.',
			p2: 'Legal: <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>. Product or billing: <a href="mailto:support@memenow.xyz">support@memenow.xyz</a>.'
		}
	},
	error: {
		meta: {
			title: '{status} · memenow'
		},
		notFoundTitle: 'Page not found',
		serverErrorTitle: 'Page unavailable',
		notFoundLede: 'This page does not exist or moved.',
		serverErrorLede: 'Temporary loading issue. Try again shortly.',
		returnHome: 'Return home',
		statusLabel: 'Status · {status}',
		notFoundLabel: 'Not found',
		errorLabel: 'Unavailable'
	}
};
