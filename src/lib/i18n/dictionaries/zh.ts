/**
 * Simplified Chinese dictionary — the schema owner. Every other locale is
 * annotated as `MessageSchema`, so a missing or extra key in any dictionary
 * fails typechecking. No `as const`: literal widening to `string` is what makes
 * the locales mutually assignable.
 *
 * Style contract: short, concrete, plain human copy — facts over filler,
 * zero self-praise, zero patronizing cues, zero LLM clichés, zero jargon,
 * zero exclamation marks, zero fatalism. Brand `memenow` and flagship
 * `YinYang` are never translated.
 *
 * Legal strings contain intentional inline markup (`strong`, `code`, `a`)
 * consumed via `TrustedHtml` — trusted, static, authored here, never user input.
 */

export const zh = {
	common: {
		brand: 'memenow',
		home: '首页',
		products: '产品',
		company: '关于',
		contact: '联系',
		legal: '条款',
		privacy: '隐私政策',
		terms: '使用条款',
		skipToContent: '跳至正文',
		scrollToContent: '向下滚动',
		navAriaLabel: '主导航',
		brandHomeAriaLabel: 'memenow 首页',
		mastheadCta: '打开 YinYang',
		footerTagline: '懂你的 AI 伙伴',
		sponsorsLabel: '赞助商',
		studioRegion: '美国特拉华州',
		rightsReserved: '© {year} memenow LLC · 保留所有权利',
		theme: {
			switchToDark: '切换至暗色主题',
			switchToLight: '切换至明亮主题'
		},
		motion: {
			reduce: '减弱动效',
			allow: '允许动效'
		},
		language: {
			menuLabel: '切换语言',
			footerTitle: '语言'
		}
	},
	catalog: {
		freeLabel: '免费',
		perMonthSuffix: '/月',
		perYearSuffix: '/年',
		disclaimer: '最终价格与币种以结算页或应用商店为准。',
		tiers: {
			freeBase: {
				badge: '基础免费',
				title: '基础账号',
				summary: '本命基础报告与日常时序。',
				features: [
					'本人基础报告（序与本命四章）与命主卡',
					'按个人时区查看今日与 7 日节奏',
					'首张本人盘赠 3 次 AI 问答，另含本地规则问答'
				],
				cta: '打开 YinYang'
			},
			profilePack: {
				badge: '按需补充',
				title: '档案额度包',
				summary: '补充 2 份成人档案额度。',
				features: ['永不过期，按需添加经授权成人档案', '首张本人盘及经核验监护档案不占额度'],
				cta: '查看额度包'
			},
			singleUnlock: {
				badge: '单次解锁',
				title: '单次解锁',
				summary: '单张本人命盘的大运与流年。',
				features: ['解锁当前命盘的大运与流年两章', '当前周期有效期内可持续回看'],
				cta: '解锁大运流年'
			},
			monthlyMember: {
				badge: '按月订阅',
				title: '月度会员',
				summary: '专题深读、双盘合看与持续对话。',
				features: [
					'解锁大运与流年，每月含 10 次四类专题深读',
					'每月含 5 份档案额度，支持双向授权双盘合看',
					'持续命盘对话与可选语音听写'
				],
				cta: '查看月度会员'
			},
			annualMember: {
				badge: '按年订阅',
				title: '年度会员',
				summary: '按月发放同等会员权益。',
				features: ['连续 12 个月，每月 5 份档案额度与 10 次深读', '含大运流年、双盘合看与持续对话'],
				cta: '查看年度会员'
			}
		},
		platforms: {
			web: {
				statusLabel: '已上线 · 8 语言地区',
				title: '网页与主屏幕应用',
				body: 'yinyang.memenow.xyz，浏览器直开，支持添加到 iPhone 主屏幕与通用定时提醒。'
			},
			ios: {
				statusLabel: '开发中',
				title: 'iPhone 与 iPad 应用',
				body: '原生应用，支持 Apple 登录、应用内购买、本地与推送提醒及后台隐私遮罩。'
			},
			chatgpt: {
				statusLabel: '开发中',
				title: 'ChatGPT 只读接入',
				body: '经授权在 ChatGPT 中只读查看今日、本周及已交付报告，不采集生辰、不支持下单，随时可断开。'
			}
		}
	},
	home: {
		meta: {
			title: 'memenow — 懂你的 AI 伙伴',
			description: 'memenow LLC，独立开发个人 AI 产品，代表作 YinYang。',
			ogTitle: 'memenow — 懂你的 AI 伙伴',
			ogDescription: 'YinYang：节气与候选盘排盘、多尺度时序、双盘合看与隐私隔离对话。'
		},
		hero: {
			title: '懂你的 AI 伙伴',
			primaryCta: '了解 YinYang',
			secondaryCta: '直接打开'
		},
		approach: {
			title: '产品原则',
			beliefs: [
				{
					num: '01',
					title: '规则排盘',
					body: '排盘与时序由独立规则引擎计算，时辰不明时不强行猜测。'
				},
				{
					num: '02',
					title: '有据可查',
					body: '结论附对应干支与流派依据，不以黑箱代替判断。'
				},
				{
					num: '03',
					title: '隐私归你',
					body: '零追踪、分项授权，生辰不进写作模型，数据可导出或注销。'
				}
			]
		},
		flagship: {
			title: 'YinYang',
			kicker: '八字排盘 · 多尺度时序 · 隐私隔离对话',
			meta: 'yinyang.memenow.xyz · 8 语言地区',
			pillars: [
				{
					num: '01',
					title: '节气与候选盘排盘',
					body: '公历农历、历史时区与真太阳时；时辰不明时仅保留候选盘共识。'
				},
				{
					num: '02',
					title: '本命与多尺度时序',
					body: '免费读本命四章与命主卡，贯通大运、流年与 7 日节奏。'
				},
				{
					num: '03',
					title: '深读、双盘与听写',
					body: '事业财务感情状态深读、双向授权双盘合看与可选语音听写。'
				},
				{
					num: '04',
					title: '隐私隔离与通用提醒',
					body: '生辰与往事反馈不交给写作模型；锁屏提醒不含命盘或解读内容。'
				}
			],
			cta: '打开 YinYang',
			detailLink: '查看详情'
		},
		access: {
			title: '使用方式',
			items: [
				{
					num: '免费',
					title: '基础报告与日常时序',
					body: '免费含本命四章、命主卡、日周时序与 3 次 AI 问答，另含本地规则问答。'
				},
				{
					num: '付费',
					title: '按需解锁或会员',
					body: '额度包 $3.99 · 单次解锁 $5.99 · 月会员 $9.69/月 · 年会员 $85.90/年。'
				},
				{
					num: '平台',
					title: '网页版与多端推进',
					body: '网页与主屏幕应用支持 8 语言地区；iPhone/iPad 与 ChatGPT 接入开发中。'
				}
			],
			cta: '方案与价格',
			detailLink: 'YinYang 详情'
		}
	},
	products: {
		meta: {
			title: '产品与方案 — memenow',
			description: 'YinYang 方案、权益与公开参考价格。',
			ogTitle: '产品与方案 — memenow',
			ogDescription: '基础账号、档案额度包、单次解锁、月度会员与年度会员。'
		},
		hero: {
			title: '产品与方案',
			primaryCta: '打开 YinYang',
			secondaryCta: '产品详情'
		},
		yinyang: {
			title: 'YinYang',
			status: '已上线 · 8 语言地区',
			summary: '循着八字与大运回看转折，结合日常时序展开隐私隔离的个人对话。',
			tags: ['节气与候选盘', '本命与大运流年', '双盘合看与深读', '隐私隔离对话'],
			primaryCta: '打开应用',
			detailLink: '产品与方法'
		},
		plans: {
			title: '方案与价格',
			cta: '打开 YinYang',
			sampleLink: '先看解读示例'
		}
	},
	productYinyang: {
		meta: {
			title: 'YinYang — memenow',
			description: '从出生那天读到今天：节气与候选盘排盘、多尺度时序、双盘合看与隐私隔离对话。',
			ogTitle: 'YinYang — 从出生那天，读到今天',
			ogDescription: '节气与候选盘排盘、子平与盲派双依据、多尺度时序与隐私隔离对话。'
		},
		hero: {
			title: '从出生那天，读到今天',
			lede: '节气与候选盘排盘、子平与盲派双依据、多尺度时序、双盘合看与隐私隔离对话。',
			primaryCta: '打开 YinYang',
			secondaryCta: '方案与价格'
		},
		reading: {
			title: '核心功能',
			highlights: [
				{
					num: '01',
					title: '排盘与不确定时辰',
					body: '支持公历、农历闰月、历史时区与真太阳时；时辰模糊或留空时计算全部候选盘，仅输出共同结论。'
				},
				{
					num: '02',
					title: '本命与多尺度时序',
					body: '免费含序、本命四章与 20 款命主卡；贯通大运、流年、流月与按时区生成的 7 日节奏和拟一句草稿。'
				},
				{
					num: '03',
					title: '专题深读与双盘合看',
					body: '会员每月含事业、财务、感情、状态四类深读；成人经双向授权可合看双盘或管理他人档案。'
				},
				{
					num: '04',
					title: '问答、听写与定时提醒',
					body: '结合命盘与时序追问，可选语音听写转可编辑草稿；支持定时通用提醒，锁屏不展示命盘或解读内容。'
				}
			]
		},
		method: {
			title: '推演方法',
			lede: '公历农历与节气定盘 → 子平与盲派双派依据 → 候选盘共识与过往印证。',
			comparison: {
				caption: 'YinYang 与通用 AI 对比',
				genericLabel: '通用 AI 聊天',
				yinyangLabel: 'YinYang',
				rows: [
					{
						feature: '排盘与时辰',
						generic: '常忽略节气交界与时区，时辰不明仍强行编造',
						yinyang: '节气与历史时区排盘，时辰不明时仅输出候选盘共识'
					},
					{
						feature: '推演依据',
						generic: '单次通用话术，只给结论无出处',
						yinyang: '子平调候与盲派格局双依据，逐段关联命盘事实'
					},
					{
						feature: '隐私隔离',
						generic: '生辰与聊天原文直接送入外部模型',
						yinyang: '生辰与往事反馈不进 AI 写作模型，常规边界本地作答'
					},
					{
						feature: '时间尺度',
						generic: '单轮闲聊，缺少跨周期延续',
						yinyang: '贯通本命、十年大运、流年、流月与 7 日节奏'
					},
					{
						feature: '授权与数据',
						generic: '对话留存与跨端权限边界模糊',
						yinyang: '对话、听写、提醒分项授权，随时清空、加密导出或注销'
					}
				]
			}
		},
		boundaries: {
			title: '隐私与边界',
			items: [
				{
					num: '01',
					title: '模型零生辰',
					body: '原始生辰、经纬度与往事反馈不交给 AI 写作模型，不留存推理日志或共享缓存。'
				},
				{
					num: '02',
					title: '分项明示授权',
					body: '外部 AI 对话、语音听写与定时提醒各自独立开关；语音录音与未发草稿不留存。'
				},
				{
					num: '03',
					title: '成人与监护隔离',
					body: '账号仅面向成年人；经人工核验的监护档案仅提供规则照护文案，不进入 AI、分享或外部接入。'
				},
				{
					num: '04',
					title: '导出与即时冻结注销',
					body: '对话记录随时清空；支持近期验证后的限时加密导出，注销提交后立即冻结会话、提醒与外部授权。'
				}
			]
		},
		platforms: {
			title: '支持平台',
			plansCta: '方案与价格',
			sampleLink: '先看解读示例'
		}
	},
	company: {
		meta: {
			title: '关于 — memenow',
			description: 'memenow LLC，2024 年成立于美国特拉华州，独立开发个人 AI 产品。',
			ogTitle: '关于 memenow',
			ogDescription: '独立 AI 产品公司 memenow LLC，代表作 YinYang。'
		},
		hero: {
			title: '关于 memenow',
			lede: '独立开发个人 AI 产品。'
		},
		studio: {
			title: 'memenow LLC',
			stats: {
				foundedYear: '2024',
				foundedLabel: '成立',
				foundedDesc: '独立运营。',
				jurisdictionValue: '特拉华州',
				jurisdictionLabel: '注册地',
				jurisdictionDesc: '美国 LLC。',
				localeCount: '8',
				localeLabel: '产品语言',
				localeDesc: '简、繁（台/港）、英、日、韩、西、法。'
			}
		},
		principles: {
			title: '产品标准',
			items: [
				{
					num: '01',
					title: '说人话',
					body: '写清楚，不堆术语。'
				},
				{
					num: '02',
					title: '给依据',
					body: '展示推演，不黑箱。'
				},
				{
					num: '03',
					title: '守边界',
					body: '无弹窗，分项授权，明暗双主题。'
				},
				{
					num: '04',
					title: '零追踪',
					body: '官网无统计，应用无广告追踪且数据可导出或注销。'
				}
			]
		},
		work: {
			title: '历程',
			thanks: 'Anthropic 与 Cloudflare 提供额度赞助。',
			timeline: [
				{
					year: '2024',
					title: '成立 memenow LLC',
					body: '注册于特拉华州，启动个人 AI 研发。'
				},
				{
					year: '2025',
					title: '发布初版网页应用',
					body: '上线节气排盘与子平盲派双视角解读。'
				},
				{
					year: '2026',
					title: 'YinYang 重构与多端推进',
					body: '升级独立排盘、模型零生辰隔离与 8 语言地区支持，推进 iPhone/iPad 与 ChatGPT 只读接入。'
				}
			]
		}
	},
	privacy: {
		meta: {
			title: '隐私政策 — memenow',
			description: 'memenow.xyz 隐私声明。'
		},
		hero: {
			updated: '更新于 2026-12-16',
			title: '隐私政策',
			lede: '无广告与统计脚本，仅本地保存显示偏好。'
		},
		summaryTitle: '要点',
		summaryPoints: [
			'无第三方广告或追踪脚本。',
			'主题与动效偏好仅存本地，不上传。',
			'YinYang 支持应用内撤回授权、加密导出与注销，亦可致信 privacy@memenow.xyz。'
		],
		scope: {
			title: '适用范围',
			body: '适用于 <strong>memenow LLC</strong> 运营的 <strong>memenow.xyz</strong> 公开页面。YinYang 另有应用内隐私说明、分项授权与数据导出注销工具。'
		},
		data: {
			title: '本地偏好与日志',
			p1: '本站无第三方统计或广告。主题与动效偏好（<code class="prose-code">memenow.theme</code>、<code class="prose-code">memenow.motion</code>）仅存浏览器本地；语言偏好（<code class="prose-code">memenow.locale</code>）使用第一方 Cookie 维持当前语种。',
			p2: '托管商 Cloudflare 仅按安全惯例记录基础请求日志（IP、浏览器标识、时间与路径），不关联个人身份。'
		},
		email: {
			title: '数据请求',
			body: '隐私与数据请求致信 <a href="mailto:privacy@memenow.xyz">privacy@memenow.xyz</a>，一般联系致信 <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>。来信仅用于回复。'
		}
	},
	terms: {
		meta: {
			title: '使用条款 — memenow',
			description: 'memenow.xyz 使用条款。'
		},
		hero: {
			updated: '更新于 2026-12-16',
			title: '使用条款',
			lede: '服务边界、成年人适用、文化参考定位与内容归属。'
		},
		summaryTitle: '要点',
		summaryPoints: [
			'YinYang 账号仅面向成年人；八字内容属文化参考，不替代医疗、心理、法律或财务建议。',
			'个人解读、命主卡与有效期内的报告可供本人保存及非商业分享。',
			'联系 hello@memenow.xyz 或 support@memenow.xyz。'
		],
		scope: {
			title: '适用范围',
			body: '适用于 <strong>memenow LLC</strong> 运营的 <strong>memenow.xyz</strong> 公开页面。YinYang 另附产品使用说明、资格要求与退款规则。'
		},
		disclaimer: {
			title: '文化参考与 AI 阐释',
			p1: '四柱八字与五行内容源自传统文化，仅作自我反思参考，<strong>不构成亦不替代医疗、心理、法律或财务建议</strong>。',
			p2: '解读由规则排盘事实与可选 AI 辅助生成，不对未来事件作承诺，现实决策由你自主负责。'
		},
		warranty: {
			title: '按原样提供',
			body: '本站内容按「原样」提供，不作额外明示或默示担保。'
		},
		offer: {
			title: '非金融要约',
			body: '本站内容不构成证券或金融工具要约，亦非投资建议。'
		},
		ip: {
			title: '权益归属',
			p1: '「memenow」与「YinYang」商标及设计归 memenow LLC 所有。',
			p2: '你在 YinYang 生成的个人解读、命主卡及有效期内的报告，仅供你本人阅读、保存与非商业分享。'
		},
		law: {
			title: '适用法律',
			p1: '受美国特拉华州法律管辖（不含冲突法规则）。',
			p2: '条款咨询致信 <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>，产品或账单致信 <a href="mailto:support@memenow.xyz">support@memenow.xyz</a>。'
		}
	},
	error: {
		meta: {
			title: '{status} · memenow'
		},
		notFoundTitle: '页面未找到',
		serverErrorTitle: '页面暂不可用',
		notFoundLede: '页面不存在或已移动。',
		serverErrorLede: '加载遇到临时问题，请稍后重试。',
		returnHome: '返回首页',
		statusLabel: '状态 · {status}',
		notFoundLabel: '未找到',
		errorLabel: '暂不可用'
	}
};

export type MessageSchema = typeof zh;
