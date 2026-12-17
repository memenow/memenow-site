import type { MessageSchema } from './zh';

/**
 * French dictionary — short, concrete, zero-filler copy matching `zh.ts`.
 */

export const fr: MessageSchema = {
	common: {
		brand: 'memenow',
		home: 'Accueil',
		products: 'Produits',
		company: 'Société',
		contact: 'Contact',
		legal: 'Légal',
		privacy: 'Confidentialité',
		terms: 'Conditions',
		skipToContent: 'Aller au contenu',
		scrollToContent: 'Défiler vers le bas',
		navAriaLabel: 'Navigation principale',
		brandHomeAriaLabel: 'Accueil memenow',
		mastheadCta: 'Ouvrir YinYang',
		footerTagline: 'Un compagnon d’IA qui vous connaît',
		sponsorsLabel: 'Sponsors',
		studioRegion: 'Delaware, États-Unis',
		rightsReserved: '© {year} memenow LLC · Tous droits réservés',
		theme: {
			switchToDark: 'Passer au thème sombre',
			switchToLight: 'Passer au thème clair'
		},
		motion: {
			reduce: 'Réduire les animations',
			allow: 'Autoriser les animations'
		},
		language: {
			menuLabel: 'Langue',
			footerTitle: 'Langue'
		}
	},
	catalog: {
		freeLabel: 'Gratuit',
		perMonthSuffix: '/mois',
		perYearSuffix: '/an',
		disclaimer: 'Le prix final et la devise s’affichent au paiement ou sur l’App Store.',
		tiers: {
			freeBase: {
				badge: 'Base gratuite',
				title: 'Compte de base',
				summary: 'Rapport natal personnel et rythme quotidien.',
				features: [
					'Introduction, 4 chapitres natals et Portrait du Maître du Jour',
					'Rythme du jour et sur 7 jours selon votre fuseau horaire',
					'3 tours d’IA offerts sur votre thème + réponses locales par règles'
				],
				cta: 'Ouvrir YinYang'
			},
			profilePack: {
				badge: 'Recharge',
				title: 'Lot de crédits de profil',
				summary: 'Ajoute 2 crédits de profil adulte.',
				features: [
					'Sans expiration ; ajoutez des profils adultes autorisés',
					'Premier thème personnel et profils de tutelle validés sans crédit'
				],
				cta: 'Voir le lot'
			},
			singleUnlock: {
				badge: 'Paiement unique',
				title: 'Déblocage à l’unité',
				summary: 'Cycle de dix ans et lecture annuelle pour un thème.',
				features: [
					'Débloque les deux chapitres de période pour votre thème confirmé',
					'Lisible pendant toute la durée de l’année et de la décennie actives'
				],
				cta: 'Débloquer les périodes'
			},
			monthlyMember: {
				badge: 'Mensuel',
				title: 'Abonnement mensuel',
				summary: 'Lectures approfondies, comparaison à deux et dialogue continu.',
				features: [
					'Cycle 10 ans, lecture annuelle et 10 lectures approfondies/mois sur 4 thèmes',
					'5 crédits de profil/mois et comparaison à deux sur accord mutuel',
					'Dialogue continu et dictée vocale optionnelle'
				],
				cta: 'Voir l’offre mensuelle'
			},
			annualMember: {
				badge: 'Annuel',
				title: 'Abonnement annuel',
				summary: 'Mêmes quotas mensuels attribués sur 12 mois.',
				features: [
					'5 crédits de profil et 10 lectures approfondies chaque mois',
					'Inclut les périodes, la comparaison à deux et le dialogue continu'
				],
				cta: 'Voir l’offre annuelle'
			}
		},
		platforms: {
			web: {
				statusLabel: 'En ligne · 8 variantes',
				title: 'Web et app écran d’accueil',
				body: 'yinyang.memenow.xyz — direct sur navigateur, ajoutable à l’écran d’accueil iPhone avec rappels génériques.'
			},
			ios: {
				statusLabel: 'En développement',
				title: 'App iPhone et iPad',
				body: 'App native avec Connexion avec Apple, achats intégrés, rappels locaux ou push et voile privé en arrière-plan.'
			},
			chatgpt: {
				statusLabel: 'En développement',
				title: 'ChatGPT en lecture seule',
				body: 'Consultez le jour, la semaine et vos rapports livrés dans ChatGPT après accord. Sans saisie natale ni paiement ; révocable à tout moment.'
			}
		}
	},
	home: {
		meta: {
			title: 'memenow — Un compagnon d’IA qui vous connaît',
			description: 'memenow LLC développe des produits d’IA personnelle, dont YinYang.',
			ogTitle: 'memenow — Un compagnon d’IA qui vous connaît',
			ogDescription:
				'YinYang : thèmes par termes solaires et candidats, multi-échelles, comparaison à deux et dialogue isolé.'
		},
		hero: {
			title: 'Un compagnon d’IA qui vous connaît',
			primaryCta: 'Découvrir YinYang',
			secondaryCta: 'Ouvrir l’app'
		},
		approach: {
			title: 'Principes',
			beliefs: [
				{
					num: '01',
					title: 'Calcul par règles',
					body: 'Un moteur indépendant calcule piliers et cycles sans inventer une heure de naissance absente.'
				},
				{
					num: '02',
					title: 'Montrer la base',
					body: 'Chaque section relie le texte clair aux piliers et règles d’école correspondants.'
				},
				{
					num: '03',
					title: 'Données sous votre contrôle',
					body: 'Zéro suivi, consentements séparés, aucune donnée natale dans les modèles d’écriture, export ou suppression libres.'
				}
			]
		},
		flagship: {
			title: 'YinYang',
			kicker: 'Quatre Piliers · Multi-échelles · Dialogue privé',
			meta: 'yinyang.memenow.xyz · 8 variantes',
			pillars: [
				{
					num: '01',
					title: 'Termes solaires et thèmes candidats',
					body: 'Calendriers solaire et lunaire (mois intercalaires), fuseaux historiques et heure solaire optionnelle ; sans heure sûre, seul le consensus reste.'
				},
				{
					num: '02',
					title: 'Du thème natal au rythme quotidien',
					body: '4 chapitres natals et Portrait gratuits, reliés aux cycles de 10 ans, à l’année et à la semaine de 7 jours.'
				},
				{
					num: '03',
					title: 'Approfondis, comparaison et voix',
					body: 'Carrière, Finances, Vie affective, Énergie ; comparaison à deux sur accord mutuel et dictée vocale optionnelle.'
				},
				{
					num: '04',
					title: 'Isolement privé et rappels sobres',
					body: 'Dates natales et retours passés exclus des modèles d’écriture ; notifications verrouillées sans texte de lecture.'
				}
			],
			cta: 'Ouvrir YinYang',
			detailLink: 'Détails'
		},
		access: {
			title: 'Accès',
			items: [
				{
					num: 'Gratuit',
					title: 'Rapport de base et rythme quotidien',
					body: '4 chapitres natals, Portrait, rythme jour/semaine, 3 tours d’IA et réponses locales par règles.'
				},
				{
					num: 'Payant',
					title: 'Crédits, déblocage ou abonnement',
					body: 'Lot $3.99 · Unité $5.99 · Mensuel $9.69/mois · Annuel $85.90/an.'
				},
				{
					num: 'Plateformes',
					title: 'Web en ligne, multi-supports en cours',
					body: '8 variantes sur Web et écran d’accueil ; iPhone/iPad et ChatGPT en lecture seule en développement.'
				}
			],
			cta: 'Offres et tarifs',
			detailLink: 'Détails YinYang'
		}
	},
	products: {
		meta: {
			title: 'Produits et offres — memenow',
			description: 'Offres, quotas et tarifs publics de référence de YinYang.',
			ogTitle: 'Produits et offres — memenow',
			ogDescription:
				'Compte de base, Lot de crédits, Déblocage à l’unité, Abonnement mensuel et Abonnement annuel.'
		},
		hero: {
			title: 'Produits et offres',
			primaryCta: 'Ouvrir YinYang',
			secondaryCta: 'Détails'
		},
		yinyang: {
			title: 'YinYang',
			status: 'En ligne · 8 variantes',
			summary:
				'Relisez vos tournants au fil du BaZi et des cycles de dix ans, puis échangez sur le présent dans un espace isolé.',
			tags: [
				'Termes solaires et candidats',
				'Natal au cycle annuel',
				'Comparaison et approfondis',
				'Dialogue isolé'
			],
			primaryCta: 'Ouvrir l’app',
			detailLink: 'Produit et méthode'
		},
		plans: {
			title: 'Offres et tarifs',
			cta: 'Ouvrir YinYang',
			sampleLink: 'Voir un exemple'
		}
	},
	productYinyang: {
		meta: {
			title: 'YinYang — memenow',
			description:
				'De votre naissance à aujourd’hui : thèmes candidats par termes solaires, multi-échelles, comparaison à deux et dialogue isolé.',
			ogTitle: 'YinYang — De votre naissance à aujourd’hui',
			ogDescription:
				'Termes solaires et thèmes candidats, bases Ziping et Mangpai, multi-échelles et dialogue isolé.'
		},
		hero: {
			title: 'De votre naissance à aujourd’hui',
			lede: 'Termes solaires et thèmes candidats, bases Ziping et Mangpai, multi-échelles, comparaison à deux et dialogue isolé.',
			primaryCta: 'Ouvrir YinYang',
			secondaryCta: 'Offres et tarifs'
		},
		reading: {
			title: 'Fonctions',
			highlights: [
				{
					num: '01',
					title: 'Calcul et heure incertaine',
					body: 'Calendriers solaire et lunaire (mois intercalaires), fuseaux historiques et longitude optionnelle ; calcule tous les candidats si l’heure manque.'
				},
				{
					num: '02',
					title: 'Thème natal et multi-échelles',
					body: 'Introduction, 4 chapitres natals et 20 Portraits gratuits ; relie cycles de 10 ans, année, mois et 7 jours avec brouillons non envoyés.'
				},
				{
					num: '03',
					title: 'Approfondis et lecture à deux',
					body: 'Lectures mensuelles Carrière, Finances, Vie affective et Énergie, plus comparaison à deux sur accord mutuel et profils adultes.'
				},
				{
					num: '04',
					title: 'Dialogue, dictée et rappels',
					body: 'Questions ancrées sur votre thème ou la semaine, dictée vocale éditable avant envoi et rappels génériques sans contenu sensible.'
				}
			]
		},
		method: {
			title: 'Méthode',
			lede: 'Calendrier et termes solaires → bases Ziping et Mangpai → consensus des candidats et vérification.',
			comparison: {
				caption: 'YinYang vs IA générique',
				genericLabel: 'Chat IA générique',
				yinyangLabel: 'YinYang',
				rows: [
					{
						feature: 'Thème et heure',
						generic: 'Omet les termes solaires et invente l’heure manquante',
						yinyang:
							'Termes astronomiques et fuseaux historiques ; consensus des candidats uniquement'
					},
					{
						feature: 'Bases',
						generic: 'Réponse générique en un jet sans sources',
						yinyang: 'Équilibre Ziping et structure Mangpai reliés à chaque section'
					},
					{
						feature: 'Isolement privé',
						generic: 'Envoie la naissance et les chats bruts aux modèles externes',
						yinyang: 'Naissance et retours passés exclus du modèle ; règles locales d’abord'
					},
					{
						feature: 'Échelles',
						generic: 'Chat ponctuel sans suivi des cycles',
						yinyang: 'Relie thème natal, décennies, année, mois et rythme sur 7 jours'
					},
					{
						feature: 'Consentement et données',
						generic: 'Conservation et accès tiers flous',
						yinyang: 'Choix séparés IA, voix et rappels ; effacement, export chiffré ou suppression'
					}
				]
			}
		},
		boundaries: {
			title: 'Confidentialité et limites',
			items: [
				{
					num: '01',
					title: 'Aucune donnée natale dans l’IA',
					body: 'Dates natales, coordonnées et retours passés n’atteignent jamais les modèles d’écriture, sans journaux d’inférence ni cache partagé.'
				},
				{
					num: '02',
					title: 'Consentements distincts',
					body: 'Dialogue IA externe, dictée vocale et rappels ont chacun leur interrupteur ; l’audio et les brouillons non envoyés ne sont pas stockés.'
				},
				{
					num: '03',
					title: 'Séparation adulte et tutelle',
					body: 'Comptes réservés aux adultes ; les profils de tutelle validés reçoivent uniquement des notes d’accompagnement par règles, sans IA, partage ni app externe.'
				},
				{
					num: '04',
					title: 'Export et suppression immédiate',
					body: 'Effacez le fil à tout moment, téléchargez un export chiffré après reconnexion ou supprimez le compte pour geler sessions, rappels et accès.'
				}
			]
		},
		platforms: {
			title: 'Plateformes',
			plansCta: 'Offres et tarifs',
			sampleLink: 'Voir un exemple'
		}
	},
	company: {
		meta: {
			title: 'Société — memenow',
			description: 'memenow LLC, fondée en 2024 au Delaware, crée des produits d’IA personnelle.',
			ogTitle: 'À propos de memenow',
			ogDescription: 'Société indépendante d’IA memenow LLC, créateurs de YinYang.'
		},
		hero: {
			title: 'À propos de memenow',
			lede: 'Produits indépendants d’IA personnelle.'
		},
		studio: {
			title: 'memenow LLC',
			stats: {
				foundedYear: '2024',
				foundedLabel: 'Création',
				foundedDesc: 'Studio indépendant.',
				jurisdictionValue: 'Delaware',
				jurisdictionLabel: 'Enregistrement',
				jurisdictionDesc: 'LLC américaine.',
				localeCount: '8',
				localeLabel: 'Variantes',
				localeDesc: 'ZH-CN, ZH-TW, ZH-HK, EN, JA, KO, ES, FR.'
			}
		},
		principles: {
			title: 'Standards',
			items: [
				{
					num: '01',
					title: 'Texte direct',
					body: 'Clair, sans jargon.'
				},
				{
					num: '02',
					title: 'Pas de boîte noire',
					body: 'Raisonnement visible sur chaque réponse.'
				},
				{
					num: '03',
					title: 'Limites claires',
					body: 'Zéro pop-up, consentements séparés, thèmes clair et sombre.'
				},
				{
					num: '04',
					title: 'Zéro suivi',
					body: 'Aucune mesure ici ni traceur publicitaire dans l’app ; export ou suppression libres.'
				}
			]
		},
		work: {
			title: 'Parcours',
			thanks: 'Crédits parrainés par Anthropic et Cloudflare.',
			timeline: [
				{
					year: '2024',
					title: 'Création de memenow LLC',
					body: 'Enregistrée au Delaware ; début sur l’IA personnelle.'
				},
				{
					year: '2025',
					title: 'Première version web',
					body: 'Mise en ligne du calcul par termes solaires et double lecture Ziping & Mangpai.'
				},
				{
					year: '2026',
					title: 'Refonte de YinYang et multi-supports',
					body: 'Moteur isolé, IA sans données natales et 8 variantes ; apps iPhone/iPad et ChatGPT en lecture seule en développement.'
				}
			]
		}
	},
	privacy: {
		meta: {
			title: 'Confidentialité — memenow',
			description: 'Politique de confidentialité de memenow.xyz.'
		},
		hero: {
			updated: 'MIS À JOUR LE 2026-12-16',
			title: 'Politique de confidentialité',
			lede: 'Sans pub ni mesure tierce : réglages locaux uniquement.'
		},
		summaryTitle: 'L’essentiel',
		summaryPoints: [
			'Aucune pub ni script de suivi.',
			'Thème et animations restent dans votre navigateur.',
			'Retirez un accord, exportez ou supprimez votre compte dans YinYang, ou écrivez à privacy@memenow.xyz.'
		],
		scope: {
			title: 'Champ d’application',
			body: 'Couvre <strong>memenow.xyz</strong> de <strong>memenow LLC</strong>. YinYang dispose de sa propre notice, de réglages de consentement et d’outils d’export et de suppression.'
		},
		data: {
			title: 'Réglages locaux et journaux',
			p1: 'Sans mesure tierce ni pub. Thème et animations (<code class="prose-code">memenow.theme</code>, <code class="prose-code">memenow.motion</code>) restent en stockage local ; la langue (<code class="prose-code">memenow.locale</code>) utilise un cookie interne pour conserver votre choix.',
			p2: 'Cloudflare consigne des métadonnées techniques (IP, navigateur, date, chemin) uniquement pour la sécurité, sans lien d’identité.'
		},
		email: {
			title: 'Demandes',
			body: 'Confidentialité ou données : <a href="mailto:privacy@memenow.xyz">privacy@memenow.xyz</a>. Questions générales : <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>. Uniquement pour répondre.'
		}
	},
	terms: {
		meta: {
			title: 'Conditions — memenow',
			description: 'Conditions d’utilisation de memenow.xyz.'
		},
		hero: {
			updated: 'MIS À JOUR LE 2026-12-16',
			title: 'Conditions d’utilisation',
			lede: 'Champ d’application, accès adulte, référence culturelle et droits sur vos lectures.'
		},
		summaryTitle: 'L’essentiel',
		summaryPoints: [
			'Les comptes YinYang sont réservés aux adultes ; le contenu est culturel et ne remplace pas un avis médical, juridique ou financier.',
			'Vos lectures personnelles, Portraits et rapports actifs restent vôtres pour sauvegarde et partage non commercial.',
			'Contact : hello@memenow.xyz ou support@memenow.xyz.'
		],
		scope: {
			title: 'Champ d’application',
			body: 'Couvre <strong>memenow.xyz</strong> de <strong>memenow LLC</strong>. YinYang possède ses propres conditions produit, règles d’éligibilité et de remboursement.'
		},
		disclaimer: {
			title: 'Référence culturelle et IA',
			p1: 'Quatre Piliers et Cinq Éléments relèvent de la tradition culturelle à fin de réflexion et <strong>ne remplacent pas un conseil médical, psychologique, juridique ou financier</strong>.',
			p2: 'Ils associent données de thème calculées par règles et rédaction assistée optionnelle par IA, sans promesse sur l’avenir ; vos décisions vous appartiennent.'
		},
		warranty: {
			title: 'En l’état',
			body: 'Fourni « en l’état », sans garantie supplémentaire expresse ou implicite.'
		},
		offer: {
			title: 'Ni offre financière',
			body: 'Ne constitue ni offre de titres ni conseil en investissement.'
		},
		ip: {
			title: 'Droits',
			p1: 'Les marques et le design « memenow » et « YinYang » appartiennent à memenow LLC.',
			p2: 'Les lectures personnelles, Portraits et rapports actifs générés dans YinYang restent vôtres pour lecture, sauvegarde et partage non commercial.'
		},
		law: {
			title: 'Droit applicable',
			p1: 'Régi par le droit du Delaware, hors règles de conflit.',
			p2: 'Juridique : <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>. Produit ou facturation : <a href="mailto:support@memenow.xyz">support@memenow.xyz</a>.'
		}
	},
	error: {
		meta: {
			title: '{status} · memenow'
		},
		notFoundTitle: 'Page introuvable',
		serverErrorTitle: 'Indisponible',
		notFoundLede: 'Introuvable ou déplacée.',
		serverErrorLede: 'Incident temporaire. Réessayez bientôt.',
		returnHome: 'Retour accueil',
		statusLabel: 'Statut · {status}',
		notFoundLabel: 'Introuvable',
		errorLabel: 'Indisponible'
	}
};
