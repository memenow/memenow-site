import type { MessageSchema } from './zh';

/**
 * Korean dictionary — short, concrete, zero-filler copy matching `zh.ts`.
 */

export const ko: MessageSchema = {
	common: {
		brand: 'memenow',
		home: '홈',
		products: '제품',
		company: '소개',
		contact: '연락처',
		legal: '약관',
		privacy: '개인정보',
		terms: '이용약관',
		skipToContent: '본문으로',
		scrollToContent: '아래로 스크롤',
		navAriaLabel: '주요 내비게이션',
		brandHomeAriaLabel: 'memenow 홈',
		mastheadCta: 'YinYang 열기',
		footerTagline: '당신을 이해하는 AI 동반자',
		sponsorsLabel: '스폰서',
		studioRegion: '미국 델라웨어주',
		rightsReserved: '© {year} memenow LLC · All rights reserved',
		theme: {
			switchToDark: '다크 테마로 전환',
			switchToLight: '라이트 테마로 전환'
		},
		motion: {
			reduce: '모션 줄이기',
			allow: '모션 허용'
		},
		language: {
			menuLabel: '언어',
			footerTitle: '언어'
		}
	},
	catalog: {
		freeLabel: '무료',
		perMonthSuffix: '/월',
		perYearSuffix: '/년',
		disclaimer: '최종 금액과 통화는 결제 화면 또는 앱 스토어 기준입니다.',
		tiers: {
			freeBase: {
				badge: '기본 무료',
				title: '기본 계정',
				summary: '본인 기초 리포트와 일상 시서.',
				features: [
					'본인 기초 리포트(서문·원국 4장) 및 일간 카드',
					'선택 시간대 기준 오늘과 7일 리듬',
					'첫 본인 명식에 AI 질문 3회 제공, 로컬 규칙 응답 무료'
				],
				cta: 'YinYang 열기'
			},
			profilePack: {
				badge: '필요 시 추가',
				title: '명식 작성권 묶음',
				summary: '성인 프로필 작성권 2건 추가.',
				features: [
					'유효기간 없음, 동의받은 성인 프로필 추가 가능',
					'첫 본인 명식과 승인된 보호자 명식은 차감 없음'
				],
				cta: '묶음 보기'
			},
			singleUnlock: {
				badge: '단건 해제',
				title: '1회 잠금 해제',
				summary: '확인된 본인 명식 1건의 대운과 세운.',
				features: ['해당 명식의 대운·세운 2장 잠금 해제', '현재 대운·세운 유효기간 동안 계속 열람'],
				cta: '대운·세운 해제'
			},
			monthlyMember: {
				badge: '월간 구독',
				title: '월간 멤버십',
				summary: '주제 심층 해석, 두 명식 비교, 지속 대화.',
				features: [
					'대운·세운과 4개 주제 심층 해석 매월 10회',
					'매월 프로필 5건 및 상호 동의 두 명식 비교',
					'지속 명식 대화와 선택형 음성 받아쓰기'
				],
				cta: '월간 멤버십 보기'
			},
			annualMember: {
				badge: '연간 구독',
				title: '연간 멤버십',
				summary: '12개월간 매월 동일한 멤버십 혜택 지급.',
				features: [
					'매월 프로필 5건과 심층 해석 10회 지급',
					'대운·세운, 두 명식 비교, 지속 대화 포함'
				],
				cta: '연간 멤버십 보기'
			}
		},
		platforms: {
			web: {
				statusLabel: '운영 중 · 8개 언어 지역',
				title: '웹 & 홈 화면 앱',
				body: 'yinyang.memenow.xyz. 브라우저 즉시 실행, iPhone 홈 화면 추가 및 일반 문구 알림 지원.'
			},
			ios: {
				statusLabel: '개발 중',
				title: 'iPhone & iPad 앱',
				body: '네이티브 앱. Apple 로그인, 앱 내 결제, 로컬·푸시 알림, 백그라운드 프라이버시 커버 지원.'
			},
			chatgpt: {
				statusLabel: '개발 중',
				title: 'ChatGPT 읽기 전용 연동',
				body: '동의 후 ChatGPT에서 오늘·이번 주·전달된 리포트만 열람. 생년월일 입력·결제 불가, 언제든 해제.'
			}
		}
	},
	home: {
		meta: {
			title: 'memenow — 당신을 이해하는 AI 동반자',
			description: '개인 AI 제품을 독립 개발하는 memenow LLC. 대표작 YinYang.',
			ogTitle: 'memenow — 당신을 이해하는 AI 동반자',
			ogDescription:
				'YinYang: 절기·후보 명식 배반, 다척도 시서, 두 명식 비교, 프라이버시 분리 대화.'
		},
		hero: {
			title: '당신을 이해하는 AI 동반자',
			primaryCta: 'YinYang 보기',
			secondaryCta: '바로 열기'
		},
		approach: {
			title: '제품 원칙',
			beliefs: [
				{
					num: '01',
					title: '규칙 기반 계산',
					body: '독립 엔진이 사주와 시서를 계산하며, 출생 시각이 불확실할 때 억지로 추측하지 않습니다.'
				},
				{
					num: '02',
					title: '근거 공개',
					body: '쉬운 설명과 함께 해당 간지 및 학파 근거를 함께 표시합니다.'
				},
				{
					num: '03',
					title: '프라이버시 주권',
					body: '추적 제로, 항목별 동의, 생년월일 모델 미전송, 언제든 내보내기·삭제.'
				}
			]
		},
		flagship: {
			title: 'YinYang',
			kicker: '사주 배반 · 다척도 시서 · 프라이버시 분리 대화',
			meta: 'yinyang.memenow.xyz · 8개 언어 지역',
			pillars: [
				{
					num: '01',
					title: '절기 및 후보 명식',
					body: '양력·음력 윤달, 역사 시간대, 선택형 진태양시. 시각 미상 시 모든 후보의 공통점만 출력.'
				},
				{
					num: '02',
					title: '원국에서 7일 리듬까지',
					body: '무료 원국 4장과 일간 카드, 대운·세운·월운과 시간대별 7일 리듬을 연결.'
				},
				{
					num: '03',
					title: '심층 해석·두 명식 비교·음성',
					body: '일·재정·관계·컨디션 심층 해석, 상호 동의 두 명식 비교, 선택형 음성 받아쓰기.'
				},
				{
					num: '04',
					title: '프라이버시 분리와 일반 알림',
					body: '생년월일과 과거 피드백은 AI 작성 모델로 보내지 않으며, 잠금 화면 알림에 해석 내용을 노출하지 않음.'
				}
			],
			cta: 'YinYang 열기',
			detailLink: '상세'
		},
		access: {
			title: '이용 방식',
			items: [
				{
					num: '무료',
					title: '기초 리포트와 일상 시서',
					body: '원국 4장, 일간 카드, 오늘·7일 리듬, AI 질문 3회 및 로컬 규칙 응답 무료.'
				},
				{
					num: '유료',
					title: '단건 해제 또는 멤버십',
					body: '묶음 $3.99 · 단건 $5.99 · 월간 $9.69/월 · 연간 $85.90/년.'
				},
				{
					num: '플랫폼',
					title: '웹 운영 중, 멀티 확장',
					body: '웹·홈 화면 앱 8개 언어 지역 지원. iPhone/iPad 앱과 ChatGPT 읽기 전용 연동 개발 중.'
				}
			],
			cta: '플랜 및 요금',
			detailLink: 'YinYang 상세'
		}
	},
	products: {
		meta: {
			title: '제품 및 플랜 — memenow',
			description: 'YinYang 플랜, 제공 한도 및 공개 참고 요금.',
			ogTitle: '제품 및 플랜 — memenow',
			ogDescription: '기본 계정, 명식 작성권 묶음, 1회 잠금 해제, 월간 멤버십, 연간 멤버십.'
		},
		hero: {
			title: '제품 및 플랜',
			primaryCta: 'YinYang 열기',
			secondaryCta: '제품 상세'
		},
		yinyang: {
			title: 'YinYang',
			status: '운영 중 · 8개 언어 지역',
			summary:
				'사주와 대운으로 전환점을 짚고, 일상 시서에 맞춰 프라이버시가 분리된 공간에서 대화합니다.',
			tags: ['절기·후보 명식', '원국·대운·세운', '두 명식 비교·심층', '프라이버시 분리 대화'],
			primaryCta: '앱 열기',
			detailLink: '제품 및 방법'
		},
		plans: {
			title: '플랜 및 요금',
			cta: 'YinYang 열기',
			sampleLink: '해석 예시 먼저 보기'
		}
	},
	productYinyang: {
		meta: {
			title: 'YinYang — memenow',
			description:
				'태어난 날부터 오늘의 나까지: 절기·후보 명식, 다척도 시서, 두 명식 비교, 프라이버시 분리 대화.',
			ogTitle: 'YinYang — 태어난 날부터 오늘의 나까지',
			ogDescription: '절기·후보 명식 배반, 자평·맹파 이중 근거, 다척도 시서, 프라이버시 분리 대화.'
		},
		hero: {
			title: '태어난 날부터 오늘의 나까지',
			lede: '절기·후보 명식 배반, 자평·맹파 이중 근거, 다척도 시서, 두 명식 비교, 프라이버시 분리 대화.',
			primaryCta: 'YinYang 열기',
			secondaryCta: '플랜 및 요금'
		},
		reading: {
			title: '핵심 기능',
			highlights: [
				{
					num: '01',
					title: '배반과 불확실 시각 처리',
					body: '양력·음력 윤달, 역사 시간대, 선택형 경도 진태양시 지원. 시각이 모호하면 모든 후보를 계산해 공통 결론만 유지.'
				},
				{
					num: '02',
					title: '원국과 다척도 시서',
					body: '무료 서문·원국 4장과 20종 일간 카드. 대운·세운·월운과 시간대별 7일 리듬, 미전송 답장 초안을 연결.'
				},
				{
					num: '03',
					title: '심층 해석과 두 명식 비교',
					body: '일·재정·관계·컨디션 4개 주제 월간 심층 해석과 성인 간 상호 동의 두 명식 비교·타인 프로필 관리 지원.'
				},
				{
					num: '04',
					title: '대화·음성 받아쓰기·일반 알림',
					body: '명식과 시서를 근거로 질문하고 음성 받아쓰기를 초안으로 편집. 잠금 화면에 해석 내용이 없는 정시 알림 제공.'
				}
			]
		},
		method: {
			title: '해석 방법',
			lede: '양음력·절기 계산 → 자평·맹파 이중 근거 → 후보 일치 및 과거 대조.',
			comparison: {
				caption: 'YinYang vs 일반 AI',
				genericLabel: '일반 AI 채팅',
				yinyangLabel: 'YinYang',
				rows: [
					{
						feature: '배반과 시각',
						generic: '절기 경계·시차 누락, 미상 시각도 임의 추정',
						yinyang: '천문 절기·역사 시간대 계산, 미상 시각은 후보 공통점만 출력'
					},
					{
						feature: '추론 근거',
						generic: '출처 없는 단발성 일반 문구',
						yinyang: '자평 조후와 맹파 격국 근거를 각 절에 연결'
					},
					{
						feature: '프라이버시 분리',
						generic: '생년월일과 대화 전문을 외부 모델로 전송',
						yinyang: '생년월일·과거 피드백은 작성 모델 제외, 일반 경계는 로컬 응답'
					},
					{
						feature: '시간 척도',
						generic: '주기 연속성 없는 단발 채팅',
						yinyang: '원국·10년 대운·세운·월운·7일 리듬을 일관 연결'
					},
					{
						feature: '동의와 데이터',
						generic: '보관 범위와 외부 연동 권한 불명확',
						yinyang: 'AI·음성·알림 개별 동의, 기록 비우기·암호화 내보내기·즉시 삭제'
					}
				]
			}
		},
		boundaries: {
			title: '프라이버시와 경계',
			items: [
				{
					num: '01',
					title: '모델에 생년월일 미전송',
					body: '원본 생년월일·좌표·과거 피드백은 AI 작성 모델에 전달하지 않으며, 추론 로그와 공유 캐시를 남기지 않습니다.'
				},
				{
					num: '02',
					title: '항목별 명시적 동의',
					body: '외부 AI 대화, 음성 받아쓰기, 알림을 각기 독립 스위치로 제어하며 녹음과 미전송 초안은 저장하지 않습니다.'
				},
				{
					num: '03',
					title: '성인·보호자 모드 분리',
					body: '계정은 성인 전용입니다. 승인된 보호자 명식은 규칙 기반 돌봄 안내만 제공하며 AI·공유·외부 연동에서 차단됩니다.'
				},
				{
					num: '04',
					title: '내보내기와 즉시 동결 삭제',
					body: '대화 기록을 언제든 비울 수 있으며, 재인증 후 기간 한정 암호화 내보내기와 세션·알림·외부 권한을 즉시 동결하는 탈퇴를 지원합니다.'
				}
			]
		},
		platforms: {
			title: '지원 플랫폼',
			plansCta: '플랜 및 요금',
			sampleLink: '해석 예시 먼저 보기'
		}
	},
	company: {
		meta: {
			title: '소개 — memenow',
			description: '2024년 델라웨어 설립. 개인 AI 제품을 독립 개발하는 memenow LLC.',
			ogTitle: 'memenow 소개',
			ogDescription: '독립 AI 회사 memenow LLC. 대표작 YinYang.'
		},
		hero: {
			title: 'memenow 소개',
			lede: '개인 AI 제품을 독립 개발합니다.'
		},
		studio: {
			title: 'memenow LLC',
			stats: {
				foundedYear: '2024',
				foundedLabel: '설립',
				foundedDesc: '독립 운영.',
				jurisdictionValue: '델라웨어',
				jurisdictionLabel: '등록지',
				jurisdictionDesc: '미국 LLC.',
				localeCount: '8',
				localeLabel: '제품 언어',
				localeDesc: '간·번(대만/홍콩)·영·일·한·스·프.'
			}
		},
		principles: {
			title: '제품 기준',
			items: [
				{
					num: '01',
					title: '쉬운 문장',
					body: '용어 남발 없이 핵심만.'
				},
				{
					num: '02',
					title: '근거 제시',
					body: '블랙박스 없이 추론 공개.'
				},
				{
					num: '03',
					title: '명확한 경계',
					body: '팝업 없음, 항목별 동의, 라이트·다크 지원.'
				},
				{
					num: '04',
					title: '추적 제로',
					body: '사이트 통계 없음, 앱 광고 추적 없음, 데이터 내보내기·삭제.'
				}
			]
		},
		work: {
			title: '연혁',
			thanks: 'Anthropic·Cloudflare 크레딧 후원.',
			timeline: [
				{
					year: '2024',
					title: 'memenow LLC 설립',
					body: '델라웨어 등록, 개인 AI 개발 착수.'
				},
				{
					year: '2025',
					title: '초기 웹 버전 공개',
					body: '절기 배반과 자평·맹파 이중 해석 출시.'
				},
				{
					year: '2026',
					title: 'YinYang 재구축 및 멀티 플랫폼',
					body: '독립 배반 엔진·생년월일 비전송 AI·8개 언어 지역 지원 정비, iPhone/iPad 및 ChatGPT 읽기 전용 연동 개발 중.'
				}
			]
		}
	},
	privacy: {
		meta: {
			title: '개인정보 처리방침 — memenow',
			description: 'memenow.xyz 개인정보 처리방침.'
		},
		hero: {
			updated: '2026-12-16 업데이트',
			title: '개인정보 처리방침',
			lede: '광고·추적 없음. 화면 설정만 로컬 저장.'
		},
		summaryTitle: '요약',
		summaryPoints: [
			'제3자 광고·추적 스크립트 없음.',
			'테마·모션 설정은 브라우저에만 보관.',
			'YinYang 앱 내 동의 철회·암호화 내보내기·탈퇴 지원, 또는 privacy@memenow.xyz 문의.'
		],
		scope: {
			title: '적용 범위',
			body: '<strong>memenow LLC</strong> 운영 <strong>memenow.xyz</strong> 공개 페이지에 적용. YinYang은 앱 내 별도 개인정보 안내, 동의 제어 및 내보내기·삭제 도구를 제공합니다.'
		},
		data: {
			title: '로컬 설정 및 로그',
			p1: '제3자 분석·광고 없음. 테마·모션(<code class="prose-code">memenow.theme</code>, <code class="prose-code">memenow.motion</code>)은 브라우저 저장, 언어(<code class="prose-code">memenow.locale</code>)는 표시용 1차 쿠키만 사용.',
			p2: 'Cloudflare는 보안용 기본 요청 메타데이터(IP, UA, 시각, 경로)만 기록하며 신원과 결합하지 않습니다.'
		},
		email: {
			title: '데이터 요청',
			body: '개인정보·데이터 요청: <a href="mailto:privacy@memenow.xyz">privacy@memenow.xyz</a>, 일반 문의: <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>. 회신에만 사용.'
		}
	},
	terms: {
		meta: {
			title: '이용약관 — memenow',
			description: 'memenow.xyz 이용약관.'
		},
		hero: {
			updated: '2026-12-16 업데이트',
			title: '이용약관',
			lede: '적용 범위, 성인 자격, 문화적 참고 기준 및 권리.'
		},
		summaryTitle: '요약',
		summaryPoints: [
			'YinYang 계정은 성인 전용이며 사주 콘텐츠는 문화 참고용으로 의료·법률·재무 자문이 아닙니다.',
			'개인 해석, 일간 카드 및 유효기간 내 리포트는 본인 보관·비상업 공유 가능.',
			'문의: hello@memenow.xyz / support@memenow.xyz.'
		],
		scope: {
			title: '적용 범위',
			body: '<strong>memenow LLC</strong> 운영 <strong>memenow.xyz</strong> 공개 페이지에 적용. YinYang은 별도 이용 안내, 자격 요건과 환불 규정을 따릅니다.'
		},
		disclaimer: {
			title: '문화적 참고 및 AI',
			p1: '사주·오행은 전통 문화 기반 성찰 참고 자료이며 <strong>의료·심리·법률·재무 자문을 대체하지 않습니다</strong>.',
			p2: '규칙 기반 명식 사실과 선택형 AI 작문을 결합한 해석으로 미래를 보장하지 않으며 결정 책임은 본인에게 있습니다.'
		},
		warranty: {
			title: '있는 그대로 제공',
			body: '‘있는 그대로’ 제공하며 추가 명시적·묵시적 보증은 없습니다.'
		},
		offer: {
			title: '금융 권유 아님',
			body: '증권·금융상품 매도 제안이나 투자 자문이 아닙니다.'
		},
		ip: {
			title: '권리',
			p1: '‘memenow’·‘YinYang’ 상표와 디자인은 memenow LLC 소유입니다.',
			p2: 'YinYang에서 생성된 개인 해석, 일간 카드 및 유효기간 내 리포트는 본인 열람·보관·비상업 공유할 수 있습니다.'
		},
		law: {
			title: '준거법',
			p1: '미국 델라웨어주 법(국제사법 제외)을 따릅니다.',
			p2: '약관: <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>, 제품·결제: <a href="mailto:support@memenow.xyz">support@memenow.xyz</a>.'
		}
	},
	error: {
		meta: {
			title: '{status} · memenow'
		},
		notFoundTitle: '페이지를 찾을 수 없습니다',
		serverErrorTitle: '일시 이용 불가',
		notFoundLede: '페이지가 없거나 이동했습니다.',
		serverErrorLede: '일시 오류가 발생했습니다. 잠시 후 다시 시도하세요.',
		returnHome: '홈으로',
		statusLabel: '상태 · {status}',
		notFoundLabel: '없음',
		errorLabel: '일시 불가'
	}
};
