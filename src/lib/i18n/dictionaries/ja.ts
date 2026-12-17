import type { MessageSchema } from './zh';

/**
 * Japanese dictionary — short, concrete, zero-filler copy matching `zh.ts`.
 */

export const ja: MessageSchema = {
	common: {
		brand: 'memenow',
		home: 'ホーム',
		products: '製品',
		company: '会社',
		contact: '連絡先',
		legal: '規約',
		privacy: 'プライバシー',
		terms: '利用規約',
		skipToContent: '本文へ',
		scrollToContent: '下へスクロール',
		navAriaLabel: 'メインナビゲーション',
		brandHomeAriaLabel: 'memenow ホーム',
		mastheadCta: 'YinYang を開く',
		footerTagline: 'あなたを理解する AI パートナー',
		sponsorsLabel: 'スポンサー',
		studioRegion: '米国デラウェア州',
		rightsReserved: '© {year} memenow LLC · All rights reserved',
		theme: {
			switchToDark: 'ダークテーマに切替',
			switchToLight: 'ライトテーマに切替'
		},
		motion: {
			reduce: '動きを減らす',
			allow: '動きを許可'
		},
		language: {
			menuLabel: '言語',
			footerTitle: '言語'
		}
	},
	catalog: {
		freeLabel: '無料',
		perMonthSuffix: '/月',
		perYearSuffix: '/年',
		disclaimer: '最終的な金額と通貨は決済画面または App Store の表示に準じます。',
		tiers: {
			freeBase: {
				badge: '基本無料',
				title: '基本アカウント',
				summary: '本命の基礎レポートと日々のリズム。',
				features: [
					'本人基礎レポート（序と本命4章）と日主カード',
					'設定タイムゾーンでの今日と7日間のリズム',
					'初回本人命式に AI 質問3回付き、ローカル回答は無料'
				],
				cta: 'YinYang を開く'
			},
			profilePack: {
				badge: '都度追加',
				title: '命式作成パック',
				summary: '成人プロフィール枠を2件追加。',
				features: [
					'有効期限なし・同意済みの成人プロフィールを追加',
					'初回本人命式と審査済み保護者向け命式は枠を消費しない'
				],
				cta: 'パックを見る'
			},
			singleUnlock: {
				badge: '単発購入',
				title: '単発購入',
				summary: '確認済み本人命式の大運と年運。',
				features: ['当該命式の大運と年運の2章を解放', '該当の大運・年運の有効期間内は継続閲覧可'],
				cta: '大運・年運を解放'
			},
			monthlyMember: {
				badge: '月額',
				title: '月額会員',
				summary: 'テーマ深掘り、2人の鑑定、継続対話。',
				features: [
					'大運・年運に加え、4テーマの深掘り鑑定を毎月10回',
					'毎月5件のプロフィール枠と相互同意による2人の鑑定',
					'継続的な命式対話と任意の音声文字起こし'
				],
				cta: '月額会員を見る'
			},
			annualMember: {
				badge: '年額',
				title: '年額会員',
				summary: '毎月同等の会員枠を12か月付与。',
				features: [
					'毎月5件のプロフィール枠と10回の深掘り鑑定を継続付与',
					'大運・年運、2人の鑑定、継続対話をすべて含む'
				],
				cta: '年額会員を見る'
			}
		},
		platforms: {
			web: {
				statusLabel: '公開中 · 8言語地域',
				title: 'Web・ホーム画面アプリ',
				body: 'yinyang.memenow.xyz。ブラウザで即利用でき、iPhone ホーム画面追加と汎用リマインダーに対応。'
			},
			ios: {
				statusLabel: '開発中',
				title: 'iPhone・iPad アプリ',
				body: 'ネイティブアプリ。Apple サインイン、アプリ内課金、ローカル・プッシュ通知、バックグラウンド時のプライバシーカバーに対応。'
			},
			chatgpt: {
				statusLabel: '開発中',
				title: 'ChatGPT 閲覧専用連携',
				body: '同意のうえ ChatGPT 内で今日・今週・配信済みレポートを閲覧。生年月日の入力や決済はなく、随時解除可能。'
			}
		}
	},
	home: {
		meta: {
			title: 'memenow — あなたを理解する AI パートナー',
			description: '独立してパーソナル AI 製品を開発する memenow LLC。代表作 YinYang。',
			ogTitle: 'memenow — あなたを理解する AI パートナー',
			ogDescription:
				'YinYang：節気と候補命式の算出、多段階の時運、2人の鑑定、プライバシー分離対話。'
		},
		hero: {
			title: 'あなたを理解する AI パートナー',
			primaryCta: 'YinYang を見る',
			secondaryCta: '直接開く'
		},
		approach: {
			title: '製品方針',
			beliefs: [
				{
					num: '01',
					title: 'ルール計算を優先',
					body: '独立した計算エンジンで四柱と時運を算出し、出生時刻が不明なまま推測しない。'
				},
				{
					num: '02',
					title: '根拠の提示',
					body: '平易な言葉とあわせて、対応する干支と流派の根拠を明示。'
				},
				{
					num: '03',
					title: 'プライバシー主権',
					body: '追跡ゼロ・項目別同意。出生情報は執筆モデルへ渡さず、随時出力・削除が可能。'
				}
			]
		},
		flagship: {
			title: 'YinYang',
			kicker: '四柱排盤 · 多段階の時運 · プライバシー分離対話',
			meta: 'yinyang.memenow.xyz · 8言語地域',
			pillars: [
				{
					num: '01',
					title: '節気と候補命式',
					body: '西暦・旧暦閏月、歴史タイムゾーンと真太陽時。時刻不明時は全候補の共通点のみ出力。'
				},
				{
					num: '02',
					title: '本命から日々のリズムへ',
					body: '無料の本命4章と日主カードから、大運・年運・7日間の予定確認まで連動。'
				},
				{
					num: '03',
					title: '深掘り・2人の鑑定・音声入力',
					body: '仕事・お金・恋愛・コンディションの深掘り、相互同意の2人の鑑定、任意の音声文字起こし。'
				},
				{
					num: '04',
					title: 'プライバシー分離と汎用通知',
					body: '出生情報や過去フィードバックは AI 執筆モデルへ送信しない。ロック画面通知に鑑定内容を出さない。'
				}
			],
			cta: 'YinYang を開く',
			detailLink: '詳細'
		},
		access: {
			title: '利用方法',
			items: [
				{
					num: '無料',
					title: '基礎レポートと日々のリズム',
					body: '本命4章・日主カード・今日と7日間のリズム・AI 質問3回とローカル回答が無料。'
				},
				{
					num: '有料',
					title: '都度解放または会員',
					body: 'パック $3.99 · 単発 $5.99 · 月額 $9.69/月 · 年額 $85.90/年。'
				},
				{
					num: '環境',
					title: 'Web 公開中・マルチ展開',
					body: 'Web・ホーム画面アプリは8言語地域対応。iPhone/iPad と ChatGPT 連携を開発中。'
				}
			],
			cta: 'プランと料金',
			detailLink: 'YinYang 詳細'
		}
	},
	products: {
		meta: {
			title: '製品とプラン — memenow',
			description: 'YinYang のプラン、利用枠、公開参考料金。',
			ogTitle: '製品とプラン — memenow',
			ogDescription: '基本アカウント、命式作成パック、単発購入、月額会員、年額会員。'
		},
		hero: {
			title: '製品とプラン',
			primaryCta: 'YinYang を開く',
			secondaryCta: '詳細'
		},
		yinyang: {
			title: 'YinYang',
			status: '公開中 · 8言語地域',
			summary: '四柱と大運で節目をたどり、日々のリズムとあわせてプライバシー分離環境で対話する。',
			tags: ['節気と候補命式', '本命と大運・年運', '2人の鑑定と深掘り', 'プライバシー分離対話'],
			primaryCta: 'アプリを開く',
			detailLink: '製品と方法'
		},
		plans: {
			title: 'プランと料金',
			cta: 'YinYang を開く',
			sampleLink: 'まずは鑑定例を見る'
		}
	},
	productYinyang: {
		meta: {
			title: 'YinYang — memenow',
			description:
				'生まれた日から今日までをひもとく：節気と候補命式、多段階の時運、2人の鑑定、プライバシー分離対話。',
			ogTitle: 'YinYang — 生まれた日から、今日までをひもとく',
			ogDescription: '節気と候補命式、子平・盲派の二根拠、多段階の時運、プライバシー分離対話。'
		},
		hero: {
			title: '生まれた日から、今日までをひもとく',
			lede: '節気と候補命式、子平・盲派の二根拠、多段階の時運、2人の鑑定、プライバシー分離対話。',
			primaryCta: 'YinYang を開く',
			secondaryCta: 'プランと料金'
		},
		reading: {
			title: '主な機能',
			highlights: [
				{
					num: '01',
					title: '排盤と時刻不明への対応',
					body: '西暦・旧暦閏月、歴史タイムゾーンと任意の真太陽時に対応。時刻が曖昧な場合は全候補を算出し共通結論のみ残す。'
				},
				{
					num: '02',
					title: '本命と多段階の時運',
					body: '無料の序・本命4章と20種の日主カード。大運・年運・月運からタイムゾーン別の7日間リズムと返信下書きまで接続。'
				},
				{
					num: '03',
					title: 'テーマ深掘りと2人の鑑定',
					body: '仕事・お金・恋愛・コンディションの月間深掘り鑑定に加え、成人同士の相互同意による2人の鑑定と他者プロフィール管理に対応。'
				},
				{
					num: '04',
					title: '対話・音声入力・汎用通知',
					body: '命式や時運に沿って質問でき、音声文字起こしを下書き編集後に送信。ロック画面に鑑定内容を出さない定時リマインダーに対応。'
				}
			]
		},
		method: {
			title: '推論方法',
			lede: '西暦旧暦と節気の算出 → 子平・盲派の二流派根拠 → 候補一致と過去照合。',
			comparison: {
				caption: 'YinYang と汎用 AI の比較',
				genericLabel: '汎用 AI チャット',
				yinyangLabel: 'YinYang',
				rows: [
					{
						feature: '排盤と時刻',
						generic: '節気境界や時差を落とし、不明時刻も推測で埋める',
						yinyang: '天文節気と歴史タイムゾーンで算出し、時刻不明時は候補一致のみ出力'
					},
					{
						feature: '根拠',
						generic: '一度きりの汎用文言で出典なし',
						yinyang: '子平調候と盲派格局の根拠を各節へ対応付け'
					},
					{
						feature: 'プライバシー分離',
						generic: '生年月日や会話全文を外部モデルへ直接送信',
						yinyang: '出生情報と過去フィードバックを執筆モデルへ渡さず、定型境界はローカル応答'
					},
					{
						feature: '時間尺度',
						generic: '単発の対話で周期の連続性がない',
						yinyang: '本命・10年大運・年運・月運・7日間リズムを一貫接続'
					},
					{
						feature: '同意とデータ',
						generic: '保存範囲や外部連携の権限が曖昧',
						yinyang: 'AI・音声・通知を個別同意。履歴消去・暗号化出力・即時削除に対応'
					}
				]
			}
		},
		boundaries: {
			title: 'プライバシーと境界',
			items: [
				{
					num: '01',
					title: 'モデルへ出生情報を渡さない',
					body: '生の生年月日、座標、過去フィードバックは AI 執筆モデルへ送信せず、推論ログや共有キャッシュを残さない。'
				},
				{
					num: '02',
					title: '項目別の明示同意',
					body: '外部 AI 対話、音声文字起こし、リマインダーは独立スイッチで制御。録音音声と未送信下書きは保存しない。'
				},
				{
					num: '03',
					title: '成人利用と保護者枠の分離',
					body: 'アカウントは成人限定。審査済みの保護者枠はルールベースの配慮案内のみ提供し、AI・共有・外部連携から遮断。'
				},
				{
					num: '04',
					title: '出力と即時凍結削除',
					body: '会話履歴は随時消去可能。再認証後の期限付き暗号化出力と、セッション・通知・外部認可を即時停止する削除手続きに対応。'
				}
			]
		},
		platforms: {
			title: '対応環境',
			plansCta: 'プランと料金',
			sampleLink: 'まずは鑑定例を見る'
		}
	},
	company: {
		meta: {
			title: '会社情報 — memenow',
			description: '2024年米国デラウェア州設立。パーソナル AI を独立開発する memenow LLC。',
			ogTitle: 'memenow について',
			ogDescription: '独立 AI 製品会社 memenow LLC。代表作 YinYang。'
		},
		hero: {
			title: 'memenow について',
			lede: 'パーソナル AI 製品を独立開発。'
		},
		studio: {
			title: 'memenow LLC',
			stats: {
				foundedYear: '2024',
				foundedLabel: '設立',
				foundedDesc: '独立運営。',
				jurisdictionValue: 'デラウェア',
				jurisdictionLabel: '登記地',
				jurisdictionDesc: '米国 LLC。',
				localeCount: '8',
				localeLabel: '製品言語',
				localeDesc: '簡・繁（台/港）・英・日・韓・西・仏。'
			}
		},
		principles: {
			title: '製品基準',
			items: [
				{
					num: '01',
					title: '明快な言葉',
					body: '専門用語を並べず端的に書く。'
				},
				{
					num: '02',
					title: '根拠を示す',
					body: 'ブラックボックスにしない。'
				},
				{
					num: '03',
					title: '境界を守る',
					body: 'ポップアップなし、項目別同意、明暗テーマ対応。'
				},
				{
					num: '04',
					title: '追跡ゼロ',
					body: 'サイト解析なし。アプリも広告追跡なしで随時出力・削除。'
				}
			]
		},
		work: {
			title: '沿革',
			thanks: 'Anthropic・Cloudflare よりクレジット提供。',
			timeline: [
				{
					year: '2024',
					title: 'memenow LLC 設立',
					body: 'デラウェア州登記、パーソナル AI 開発開始。'
				},
				{
					year: '2025',
					title: '初期 Web 版公開',
					body: '節気排盤と子平・盲派の二視点読解をリリース。'
				},
				{
					year: '2026',
					title: 'YinYang 再構築とマルチ展開',
					body: '独立排盤・出生情報非送信 AI 分離・8言語地域対応を整備し、iPhone/iPad と ChatGPT 閲覧専用連携を開発中。'
				}
			]
		}
	},
	privacy: {
		meta: {
			title: 'プライバシーポリシー — memenow',
			description: 'memenow.xyz のプライバシー方針。'
		},
		hero: {
			updated: '2026-12-16 更新',
			title: 'プライバシーポリシー',
			lede: '広告・解析スクリプトなし。表示設定のみ端末保存。'
		},
		summaryTitle: '要点',
		summaryPoints: [
			'第三者の広告・追跡スクリプトなし。',
			'テーマ・動き設定は端末内のみに保存。',
			'YinYang はアプリ内で同意撤回・暗号化出力・削除に対応。privacy@memenow.xyz へも請求可。'
		],
		scope: {
			title: '適用範囲',
			body: '<strong>memenow LLC</strong> 運営の <strong>memenow.xyz</strong> 公開ページに適用。YinYang はアプリ内に個別のプライバシー説明、同意管理、出力・削除機能を備えます。'
		},
		data: {
			title: '端末保存とログ',
			p1: '第三者解析・広告なし。テーマと動き設定（<code class="prose-code">memenow.theme</code>、<code class="prose-code">memenow.motion</code>）はブラウザ内保存、言語（<code class="prose-code">memenow.locale</code>）は表示維持用の第一者Cookieのみ使用。',
			p2: 'Cloudflare は安全確保のため基本アクセス情報（IP、UA、日時、パス）のみ記録し、個人特定には使いません。'
		},
		email: {
			title: 'データ請求',
			body: 'プライバシー・データ請求は <a href="mailto:privacy@memenow.xyz">privacy@memenow.xyz</a>、一般連絡は <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a> へ。返信のみに使用。'
		}
	},
	terms: {
		meta: {
			title: '利用規約 — memenow',
			description: 'memenow.xyz の利用規約。'
		},
		hero: {
			updated: '2026-12-16 更新',
			title: '利用規約',
			lede: '適用範囲、成人対象、文化的参照の位置づけと権利帰属。'
		},
		summaryTitle: '要点',
		summaryPoints: [
			'YinYang アカウントは成人対象。四柱推命は文化的参考であり、医療・法律・財務助言ではありません。',
			'個人鑑定、日主カード、有効期間内のレポートは個人保存および非商用共有に利用できます。',
			'連絡先：hello@memenow.xyz / support@memenow.xyz。'
		],
		scope: {
			title: '適用範囲',
			body: '<strong>memenow LLC</strong> 運営の <strong>memenow.xyz</strong> 公開ページに適用。YinYang には個別の利用説明、資格要件、返金規定があります。'
		},
		disclaimer: {
			title: '文化的参照とAI支援',
			p1: '四柱推命・五行は伝統文化に基づく自己省察の参考であり、<strong>医療・心理・法律・財務助言に代わるものではありません</strong>。',
			p2: 'ルール算出の命式事実と任意のAI支援による解釈であり将来を保証しません。現実の判断はご自身の責任です。'
		},
		warranty: {
			title: '現状有姿',
			body: '本サイトは現状有姿で提供し、追加の明示・黙示保証は行いません。'
		},
		offer: {
			title: '金融勧誘の否定',
			body: '有価証券や金融商品の勧誘・投資助言を構成しません。'
		},
		ip: {
			title: '権利帰属',
			p1: '「memenow」「YinYang」の商標・デザインは memenow LLC に帰属します。',
			p2: 'YinYang で生成された個人鑑定、日主カード、有効期間内のレポートはご本人の閲覧・保存・非商用共有に利用できます。'
		},
		law: {
			title: '準拠法',
			p1: '米国デラウェア州法（抵触法を除く）に準拠します。',
			p2: '規約は <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>、製品・課金は <a href="mailto:support@memenow.xyz">support@memenow.xyz</a> へ。'
		}
	},
	error: {
		meta: {
			title: '{status} · memenow'
		},
		notFoundTitle: 'ページが見つかりません',
		serverErrorTitle: '表示できません',
		notFoundLede: 'ページが存在しないか移動しました。',
		serverErrorLede: '一時的な問題が発生しました。後ほどお試しください。',
		returnHome: 'ホームへ戻る',
		statusLabel: 'ステータス · {status}',
		notFoundLabel: '未検出',
		errorLabel: '一時不可'
	}
};
