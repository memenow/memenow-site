import type { MessageSchema } from './zh';

/**
 * Traditional Chinese dictionary — short, concrete, zero-filler copy matching `zh.ts`.
 */

export const zhTW: MessageSchema = {
	common: {
		brand: 'memenow',
		home: '首頁',
		products: '產品',
		company: '關於',
		contact: '聯繫',
		legal: '條款',
		privacy: '隱私政策',
		terms: '使用條款',
		skipToContent: '跳至正文',
		scrollToContent: '向下捲動',
		navAriaLabel: '主導覽',
		brandHomeAriaLabel: 'memenow 首頁',
		mastheadCta: '開啟 YinYang',
		footerTagline: '懂你的 AI 夥伴',
		sponsorsLabel: '贊助商',
		studioRegion: '美國德拉瓦州',
		rightsReserved: '© {year} memenow LLC · 保留所有權利',
		theme: {
			switchToDark: '切換至暗色主題',
			switchToLight: '切換至明亮主題'
		},
		motion: {
			reduce: '減弱動效',
			allow: '允許動效'
		},
		language: {
			menuLabel: '切換語言',
			footerTitle: '語言'
		}
	},
	catalog: {
		freeLabel: '免費',
		perMonthSuffix: '/月',
		perYearSuffix: '/年',
		disclaimer: '最終價格與幣別以結帳頁或應用程式商店為準。',
		tiers: {
			freeBase: {
				badge: '基礎免費',
				title: '基礎帳號',
				summary: '本命基礎報告與日常時序。',
				features: [
					'本人基礎報告（序與本命四章）與命主卡',
					'依個人時區查看今日與 7 日節奏',
					'首張本人盤贈 3 次 AI 問答，另含本地規則問答'
				],
				cta: '開啟 YinYang'
			},
			profilePack: {
				badge: '按需補充',
				title: '檔案額度包',
				summary: '補充 2 份成人檔案額度。',
				features: ['永不過期，按需新增經授權成人檔案', '首張本人盤及經核驗監護檔案不佔額度'],
				cta: '查看額度包'
			},
			singleUnlock: {
				badge: '單次解鎖',
				title: '單次解鎖',
				summary: '單張本人命盤的大運與流年。',
				features: ['解鎖目前命盤的大運與流年兩章', '於當前週期有效期內可持續回看'],
				cta: '解鎖大運流年'
			},
			monthlyMember: {
				badge: '按月訂閱',
				title: '月繳會員',
				summary: '專題深讀、雙盤合看與持續對話。',
				features: [
					'解鎖大運與流年，每月含 10 次四類專題深讀',
					'每月含 5 份檔案額度，支援雙向授權雙盤合看',
					'持續命盤對話與可選語音聽寫'
				],
				cta: '查看月繳會員'
			},
			annualMember: {
				badge: '按年訂閱',
				title: '年繳會員',
				summary: '按月發放同等會員權益。',
				features: ['連續 12 個月，每月 5 份檔案額度與 10 次深讀', '含大運流年、雙盤合看與持續對話'],
				cta: '查看年繳會員'
			}
		},
		platforms: {
			web: {
				statusLabel: '已上線 · 8 語言地區',
				title: '網頁與主畫面應用',
				body: 'yinyang.memenow.xyz，瀏覽器直開，支援加入 iPhone 主畫面與通用定時提醒。'
			},
			ios: {
				statusLabel: '開發中',
				title: 'iPhone 與 iPad 應用',
				body: '原生應用，支援 Apple 登入、App 內購買、本地與推播提醒及背景隱私遮罩。'
			},
			chatgpt: {
				statusLabel: '開發中',
				title: 'ChatGPT 唯讀接入',
				body: '經授權在 ChatGPT 中唯讀查看今日、本週及已交付報告，不蒐集生辰、不支援下單，隨時可中斷。'
			}
		}
	},
	home: {
		meta: {
			title: 'memenow — 懂你的 AI 夥伴',
			description: 'memenow LLC，獨立開發個人 AI 產品，代表作 YinYang。',
			ogTitle: 'memenow — 懂你的 AI 夥伴',
			ogDescription: 'YinYang：節氣與候選盤排盤、多尺度時序、雙盤合看與隱私隔離對話。'
		},
		hero: {
			title: '懂你的 AI 夥伴',
			primaryCta: '了解 YinYang',
			secondaryCta: '直接開啟'
		},
		approach: {
			title: '產品原則',
			beliefs: [
				{
					num: '01',
					title: '規則排盤',
					body: '排盤與時序由獨立規則引擎計算，時辰不明時不強行猜測。'
				},
				{
					num: '02',
					title: '有據可查',
					body: '結論附對應干支與流派依據，不以黑箱取代判斷。'
				},
				{
					num: '03',
					title: '隱私歸你',
					body: '零追蹤、分項授權，生辰不進寫作模型，資料可匯出或註銷。'
				}
			]
		},
		flagship: {
			title: 'YinYang',
			kicker: '八字排盤 · 多尺度時序 · 隱私隔離對話',
			meta: 'yinyang.memenow.xyz · 8 語言地區',
			pillars: [
				{
					num: '01',
					title: '節氣與候選盤排盤',
					body: '國曆農曆、歷史時區與真太陽時；時辰不明時僅保留候選盤共識。'
				},
				{
					num: '02',
					title: '本命與多尺度時序',
					body: '免費讀本命四章與命主卡，貫通大運、流年與 7 日節奏。'
				},
				{
					num: '03',
					title: '深讀、雙盤與聽寫',
					body: '事業財務感情狀態深讀、雙向授權雙盤合看與可選語音聽寫。'
				},
				{
					num: '04',
					title: '隱私隔離與通用提醒',
					body: '生辰與往事回饋不交給寫作模型；鎖定畫面提醒不含命盤或解讀內容。'
				}
			],
			cta: '開啟 YinYang',
			detailLink: '查看詳情'
		},
		access: {
			title: '使用方式',
			items: [
				{
					num: '免費',
					title: '基礎報告與日常時序',
					body: '免費含本命四章、命主卡、日週時序與 3 次 AI 問答，另含本地規則問答。'
				},
				{
					num: '付費',
					title: '按需解鎖或會員',
					body: '額度包 $3.99 · 單次解鎖 $5.99 · 月繳 $9.69/月 · 年繳 $85.90/年。'
				},
				{
					num: '平台',
					title: '網頁版與多端推進',
					body: '網頁與主畫面應用支援 8 語言地區；iPhone/iPad 與 ChatGPT 接入開發中。'
				}
			],
			cta: '方案與價格',
			detailLink: 'YinYang 詳情'
		}
	},
	products: {
		meta: {
			title: '產品與方案 — memenow',
			description: 'YinYang 方案、權益與公開參考價格。',
			ogTitle: '產品與方案 — memenow',
			ogDescription: '基礎帳號、檔案額度包、單次解鎖、月繳會員與年繳會員。'
		},
		hero: {
			title: '產品與方案',
			primaryCta: '開啟 YinYang',
			secondaryCta: '產品詳情'
		},
		yinyang: {
			title: 'YinYang',
			status: '已上線 · 8 語言地區',
			summary: '循著八字與大運回看轉折，結合日常時序展開隱私隔離的個人對話。',
			tags: ['節氣與候選盤', '本命與大運流年', '雙盤合看與深讀', '隱私隔離對話'],
			primaryCta: '開啟應用',
			detailLink: '產品與方法'
		},
		plans: {
			title: '方案與價格',
			cta: '開啟 YinYang',
			sampleLink: '先看解讀範例'
		}
	},
	productYinyang: {
		meta: {
			title: 'YinYang — memenow',
			description: '從出生那天讀到今天：節氣與候選盤排盤、多尺度時序、雙盤合看與隱私隔離對話。',
			ogTitle: 'YinYang — 從出生那天，讀到今天',
			ogDescription: '節氣與候選盤排盤、子平與盲派雙依據、多尺度時序與隱私隔離對話。'
		},
		hero: {
			title: '從出生那天，讀到今天',
			lede: '節氣與候選盤排盤、子平與盲派雙依據、多尺度時序、雙盤合看與隱私隔離對話。',
			primaryCta: '開啟 YinYang',
			secondaryCta: '方案與價格'
		},
		reading: {
			title: '核心功能',
			highlights: [
				{
					num: '01',
					title: '排盤與不確定時辰',
					body: '支援國曆、農曆閏月、歷史時區與真太陽時；時辰模糊或留空時計算全部候選盤，僅輸出共同結論。'
				},
				{
					num: '02',
					title: '本命與多尺度時序',
					body: '免費含序、本命四章與 20 款命主卡；貫通大運、流年、流月與依時區產生的 7 日節奏與回覆草稿。'
				},
				{
					num: '03',
					title: '專題深讀與雙盤合看',
					body: '會員每月含事業、財務、感情、狀態四類深讀；成人經雙向授權可合看雙盤或管理他人檔案。'
				},
				{
					num: '04',
					title: '問答、聽寫與定時提醒',
					body: '結合命盤與時序追問，可選語音聽寫轉可編輯草稿；支援定時通用提醒，鎖定畫面不顯示命盤或解讀內容。'
				}
			]
		},
		method: {
			title: '推演方法',
			lede: '國曆農曆與節氣定盤 → 子平與盲派雙派依據 → 候選盤共識與過往印證。',
			comparison: {
				caption: 'YinYang 與通用 AI 對比',
				genericLabel: '通用 AI 聊天',
				yinyangLabel: 'YinYang',
				rows: [
					{
						feature: '排盤與時辰',
						generic: '常忽略節氣交界與時區，時辰不明仍強行編造',
						yinyang: '節氣與歷史時區排盤，時辰不明時僅輸出候選盤共識'
					},
					{
						feature: '推演依據',
						generic: '單次通用話術，只給結論無出處',
						yinyang: '子平調候與盲派格局雙依據，逐段關聯命盤事實'
					},
					{
						feature: '隱私隔離',
						generic: '生辰與聊天原文直接送入外部模型',
						yinyang: '生辰與往事回饋不進 AI 寫作模型，常規邊界本地作答'
					},
					{
						feature: '時間尺度',
						generic: '單輪閒聊，缺少跨週期延續',
						yinyang: '貫通本命、十年大運、流年、流月與 7 日節奏'
					},
					{
						feature: '授權與資料',
						generic: '對話留存與跨端權限邊界模糊',
						yinyang: '對話、聽寫、提醒分項授權，隨時清空、加密匯出或註銷'
					}
				]
			}
		},
		boundaries: {
			title: '隱私與邊界',
			items: [
				{
					num: '01',
					title: '模型零生辰',
					body: '原始生辰、經緯度與往事回饋不交給 AI 寫作模型，不留存推論日誌或共用快取。'
				},
				{
					num: '02',
					title: '分項明示授權',
					body: '外部 AI 對話、語音聽寫與定時提醒各自獨立開關；語音錄音與未發草稿不留存。'
				},
				{
					num: '03',
					title: '成人與監護隔離',
					body: '帳號僅面向成年人；經人工核驗的監護檔案僅提供規則照護文案，不進入 AI、分享或外部接入。'
				},
				{
					num: '04',
					title: '匯出與即時凍結註銷',
					body: '對話紀錄隨時清空；支援近期驗證後的限時加密匯出，註銷提交後立即凍結工作階段、提醒與外部授權。'
				}
			]
		},
		platforms: {
			title: '支援平台',
			plansCta: '方案與價格',
			sampleLink: '先看解讀範例'
		}
	},
	company: {
		meta: {
			title: '關於 — memenow',
			description: 'memenow LLC，2024 年成立於美國德拉瓦州，獨立開發個人 AI 產品。',
			ogTitle: '關於 memenow',
			ogDescription: '獨立 AI 產品公司 memenow LLC，代表作 YinYang。'
		},
		hero: {
			title: '關於 memenow',
			lede: '獨立開發個人 AI 產品。'
		},
		studio: {
			title: 'memenow LLC',
			stats: {
				foundedYear: '2024',
				foundedLabel: '成立',
				foundedDesc: '獨立營運。',
				jurisdictionValue: '德拉瓦州',
				jurisdictionLabel: '註冊地',
				jurisdictionDesc: '美國 LLC。',
				localeCount: '8',
				localeLabel: '產品語言',
				localeDesc: '簡、繁（台/港）、英、日、韓、西、法。'
			}
		},
		principles: {
			title: '產品標準',
			items: [
				{
					num: '01',
					title: '說人話',
					body: '寫清楚，不堆術語。'
				},
				{
					num: '02',
					title: '給依據',
					body: '展示推演，不黑箱。'
				},
				{
					num: '03',
					title: '守邊界',
					body: '無彈窗，分項授權，明暗雙主題。'
				},
				{
					num: '04',
					title: '零追蹤',
					body: '官網無統計，應用無廣告追蹤且資料可匯出或註銷。'
				}
			]
		},
		work: {
			title: '歷程',
			thanks: 'Anthropic 與 Cloudflare 提供額度贊助。',
			timeline: [
				{
					year: '2024',
					title: '成立 memenow LLC',
					body: '註冊於德拉瓦州，啟動個人 AI 研發。'
				},
				{
					year: '2025',
					title: '發布初版網頁應用',
					body: '上線節氣排盤與子平盲派雙視角解讀。'
				},
				{
					year: '2026',
					title: 'YinYang 重構與多端推進',
					body: '升級獨立排盤、模型零生辰隔離與 8 語言地區支援，推進 iPhone/iPad 與 ChatGPT 唯讀接入。'
				}
			]
		}
	},
	privacy: {
		meta: {
			title: '隱私政策 — memenow',
			description: 'memenow.xyz 隱私聲明。'
		},
		hero: {
			updated: '更新於 2026-12-16',
			title: '隱私政策',
			lede: '無廣告與統計腳本，僅本地保存顯示偏好。'
		},
		summaryTitle: '要點',
		summaryPoints: [
			'無第三方廣告或追蹤腳本。',
			'主題與動效偏好僅存本地，不上傳。',
			'YinYang 支援應用內撤回授權、加密匯出與註銷，亦可致信 privacy@memenow.xyz。'
		],
		scope: {
			title: '適用範圍',
			body: '適用於 <strong>memenow LLC</strong> 營運的 <strong>memenow.xyz</strong> 公開頁面。YinYang 另有應用內隱私說明、分項授權與資料匯出註銷工具。'
		},
		data: {
			title: '本地偏好與日誌',
			p1: '本站無第三方統計或廣告。主題與動效偏好（<code class="prose-code">memenow.theme</code>、<code class="prose-code">memenow.motion</code>）僅存瀏覽器本地；語言偏好（<code class="prose-code">memenow.locale</code>）使用第一方 Cookie 維持目前語種。',
			p2: '託管商 Cloudflare 僅依安全慣例記錄基礎請求日誌（IP、瀏覽器識別、時間與路徑），不關聯個人身分。'
		},
		email: {
			title: '資料請求',
			body: '隱私與資料請求致信 <a href="mailto:privacy@memenow.xyz">privacy@memenow.xyz</a>，一般聯繫致信 <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>。來信僅用於回覆。'
		}
	},
	terms: {
		meta: {
			title: '使用條款 — memenow',
			description: 'memenow.xyz 使用條款。'
		},
		hero: {
			updated: '更新於 2026-12-16',
			title: '使用條款',
			lede: '服務邊界、成年人適用、文化參考定位與內容歸屬。'
		},
		summaryTitle: '要點',
		summaryPoints: [
			'YinYang 帳號僅面向成年人；八字內容屬文化參考，不替代醫療、心理、法律或財務建議。',
			'個人解讀、命主卡與有效期內的報告可供本人保存及非商業分享。',
			'聯繫 hello@memenow.xyz 或 support@memenow.xyz。'
		],
		scope: {
			title: '適用範圍',
			body: '適用於 <strong>memenow LLC</strong> 營運的 <strong>memenow.xyz</strong> 公開頁面。YinYang 另附產品使用說明、資格要求與退款規則。'
		},
		disclaimer: {
			title: '文化參考與 AI 闡釋',
			p1: '四柱八字與五行內容源自傳統文化，僅作自我反思參考，<strong>不構成亦不替代醫療、心理、法律或財務建議</strong>。',
			p2: '解讀由規則排盤事實與可選 AI 輔助產生，不對未來事件作承諾，現實決策由你自主負責。'
		},
		warranty: {
			title: '按原樣提供',
			body: '本站內容按「原樣」提供，不作額外明示或默示擔保。'
		},
		offer: {
			title: '非金融要約',
			body: '本站內容不構成證券或金融工具要約，亦非投資建議。'
		},
		ip: {
			title: '權益歸屬',
			p1: '「memenow」與「YinYang」商標及設計歸 memenow LLC 所有。',
			p2: '你在 YinYang 產生的個人解讀、命主卡及有效期內的報告，僅供你本人閱讀、保存與非商業分享。'
		},
		law: {
			title: '適用法律',
			p1: '受美國德拉瓦州法律管轄（不含衝突法規則）。',
			p2: '條款諮詢致信 <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>，產品或帳單致信 <a href="mailto:support@memenow.xyz">support@memenow.xyz</a>。'
		}
	},
	error: {
		meta: {
			title: '{status} · memenow'
		},
		notFoundTitle: '頁面未找到',
		serverErrorTitle: '頁面暫不可用',
		notFoundLede: '頁面不存在或已移動。',
		serverErrorLede: '載入遇到臨時問題，請稍後重試。',
		returnHome: '返回首頁',
		statusLabel: '狀態 · {status}',
		notFoundLabel: '未找到',
		errorLabel: '暫不可用'
	}
};
