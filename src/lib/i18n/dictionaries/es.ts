import type { MessageSchema } from './zh';

/**
 * Spanish dictionary — short, concrete, zero-filler copy matching `zh.ts`.
 */

export const es: MessageSchema = {
	common: {
		brand: 'memenow',
		home: 'Inicio',
		products: 'Productos',
		company: 'Empresa',
		contact: 'Contacto',
		legal: 'Legal',
		privacy: 'Privacidad',
		terms: 'Términos',
		skipToContent: 'Ir al contenido',
		scrollToContent: 'Desplazar abajo',
		navAriaLabel: 'Navegación principal',
		brandHomeAriaLabel: 'Inicio de memenow',
		mastheadCta: 'Abrir YinYang',
		footerTagline: 'Un compañero de IA que te conoce',
		sponsorsLabel: 'Patrocinadores',
		studioRegion: 'Delaware, EE. UU.',
		rightsReserved: '© {year} memenow LLC · Todos los derechos reservados',
		theme: {
			switchToDark: 'Cambiar a tema oscuro',
			switchToLight: 'Cambiar a tema claro'
		},
		motion: {
			reduce: 'Reducir movimiento',
			allow: 'Permitir movimiento'
		},
		language: {
			menuLabel: 'Idioma',
			footerTitle: 'Idioma'
		}
	},
	catalog: {
		freeLabel: 'Gratis',
		perMonthSuffix: '/mes',
		perYearSuffix: '/año',
		disclaimer: 'El precio final y la divisa aparecen al pagar o en el App Store.',
		tiers: {
			freeBase: {
				badge: 'Base gratis',
				title: 'Cuenta base',
				summary: 'Informe natal personal y ritmo diario.',
				features: [
					'Introducción, 4 capítulos natales y Retrato',
					'Ritmo de hoy y 7 días en tu huso horario',
					'3 turnos de IA gratis en tu carta + respuestas locales por reglas'
				],
				cta: 'Abrir YinYang'
			},
			profilePack: {
				badge: 'Recarga',
				title: 'Paquete de perfiles',
				summary: 'Suma 2 créditos de perfil adulto.',
				features: [
					'Sin caducidad; añade perfiles adultos con permiso',
					'Tu primera carta y los perfiles de tutela aprobados no consumen créditos'
				],
				cta: 'Ver paquete'
			},
			singleUnlock: {
				badge: 'Pago único',
				title: 'Desbloqueo único',
				summary: 'Ciclo de diez años y lectura anual para una carta.',
				features: [
					'Desbloquea ambos capítulos de período en tu carta personal confirmada',
					'Legible durante la vigencia del año y la década activos'
				],
				cta: 'Desbloquear períodos'
			},
			monthlyMember: {
				badge: 'Mensual',
				title: 'Membresía mensual',
				summary: 'Lecturas profundas, lectura conjunta y chat continuo.',
				features: [
					'Ciclo de diez años, lectura anual y 10 lecturas profundas/mes en 4 temas',
					'5 créditos de perfil/mes y lectura conjunta con permiso mutuo',
					'Diálogo continuo y dictado por voz opcional'
				],
				cta: 'Ver plan mensual'
			},
			annualMember: {
				badge: 'Anual',
				title: 'Membresía anual',
				summary: 'Cupos mensuales de membresía durante 12 meses.',
				features: [
					'5 créditos de perfil y 10 lecturas profundas cada mes',
					'Incluye períodos, lectura conjunta y diálogo continuo'
				],
				cta: 'Ver plan anual'
			}
		},
		platforms: {
			web: {
				statusLabel: 'Activo · 8 variantes',
				title: 'Web y app de inicio',
				body: 'yinyang.memenow.xyz — abre en navegador, añade a la pantalla de inicio en iPhone y activa avisos genéricos.'
			},
			ios: {
				statusLabel: 'En desarrollo',
				title: 'App iPhone y iPad',
				body: 'App nativa con inicio de sesión de Apple, compras integradas, avisos locales o push y cubierta privada.'
			},
			chatgpt: {
				statusLabel: 'En desarrollo',
				title: 'ChatGPT solo lectura',
				body: 'Consulta hoy, la semana e informes ya entregados en ChatGPT con tu permiso. Sin datos natales ni pagos; revocable al instante.'
			}
		}
	},
	home: {
		meta: {
			title: 'memenow — Un compañero de IA que te conoce',
			description: 'memenow LLC crea productos de IA personal, empezando por YinYang.',
			ogTitle: 'memenow — Un compañero de IA que te conoce',
			ogDescription:
				'YinYang: cálculo por términos solares y candidatas, ritmo en varias escalas, lectura conjunta y diálogo con privacidad aislada.'
		},
		hero: {
			title: 'Un compañero de IA que te conoce',
			primaryCta: 'Conocer YinYang',
			secondaryCta: 'Abrir app'
		},
		approach: {
			title: 'Principios',
			beliefs: [
				{
					num: '01',
					title: 'Cálculo por reglas',
					body: 'Un motor independiente calcula pilares y períodos sin inventar horas de nacimiento ausentes.'
				},
				{
					num: '02',
					title: 'Mostrar la base',
					body: 'Cada sección cita sus pilares y reglas de escuela junto al texto claro.'
				},
				{
					num: '03',
					title: 'Privacidad bajo tu control',
					body: 'Cero rastreo, permisos separados, sin datos natales en modelos de redacción y exportación o borrado cuando quieras.'
				}
			]
		},
		flagship: {
			title: 'YinYang',
			kicker: 'Cuatro Pilares · Varias escalas · Diálogo privado',
			meta: 'yinyang.memenow.xyz · 8 variantes',
			pillars: [
				{
					num: '01',
					title: 'Términos solares y candidatas',
					body: 'Calendario solar, lunar con mes intercalar, husos históricos y hora solar opcional; sin hora exacta, solo muestra lo común.'
				},
				{
					num: '02',
					title: 'De lo natal al ritmo diario',
					body: '4 capítulos natales y Retrato gratis, conectados con ciclos de 10 años, lecturas anuales y 7 días.'
				},
				{
					num: '03',
					title: 'Lecturas profundas, dúo y voz',
					body: 'Trabajo, Finanzas, Amor y Energía; lectura conjunta con permiso mutuo y dictado por voz opcional.'
				},
				{
					num: '04',
					title: 'Aislamiento y avisos genéricos',
					body: 'Los datos natales y tus notas del pasado nunca llegan al modelo; los avisos en pantalla bloqueada no revelan lecturas.'
				}
			],
			cta: 'Abrir YinYang',
			detailLink: 'Detalles'
		},
		access: {
			title: 'Acceso',
			items: [
				{
					num: 'Gratis',
					title: 'Informe base y ritmo diario',
					body: '4 capítulos natales, Retrato, ritmo diario y semanal, 3 turnos de IA y respuestas locales.'
				},
				{
					num: 'Pago',
					title: 'Créditos, desbloqueo o membresía',
					body: 'Paquete $3.99 · Único $5.99 · Mensual $9.69/mes · Anual $85.90/año.'
				},
				{
					num: 'Plataformas',
					title: 'Web activa, más plataformas en marcha',
					body: '8 variantes en Web y app de inicio; iPhone/iPad y ChatGPT solo lectura en desarrollo.'
				}
			],
			cta: 'Planes y precios',
			detailLink: 'Detalles de YinYang'
		}
	},
	products: {
		meta: {
			title: 'Productos y planes — memenow',
			description: 'Planes, cupos y precios públicos de referencia de YinYang.',
			ogTitle: 'Productos y planes — memenow',
			ogDescription:
				'Cuenta base, Paquete de perfiles, Desbloqueo único, Membresía mensual y Membresía anual.'
		},
		hero: {
			title: 'Productos y planes',
			primaryCta: 'Abrir YinYang',
			secondaryCta: 'Detalles'
		},
		yinyang: {
			title: 'YinYang',
			status: 'Activo · 8 variantes',
			summary:
				'Recorre puntos de inflexión con BaZi y ciclos de diez años, y conversa sobre el presente con privacidad aislada.',
			tags: [
				'Términos solares y candidatas',
				'Natal a ciclo anual',
				'Lectura conjunta y temas',
				'Privacidad aislada'
			],
			primaryCta: 'Abrir app',
			detailLink: 'Producto y método'
		},
		plans: {
			title: 'Planes y precios',
			cta: 'Abrir YinYang',
			sampleLink: 'Ver un ejemplo'
		}
	},
	productYinyang: {
		meta: {
			title: 'YinYang — memenow',
			description:
				'Desde el día en que naciste hasta hoy: cartas candidatas por términos solares, escalas de tiempo, lectura conjunta y diálogo privado.',
			ogTitle: 'YinYang — Desde el día en que naciste hasta hoy',
			ogDescription:
				'Cartas por términos solares y candidatas, bases Ziping y Mangpai, escalas de tiempo y privacidad aislada.'
		},
		hero: {
			title: 'Desde el día en que naciste hasta hoy',
			lede: 'Cartas por términos solares y candidatas, bases Ziping y Mangpai, varias escalas de tiempo, lectura conjunta y diálogo privado.',
			primaryCta: 'Abrir YinYang',
			secondaryCta: 'Planes y precios'
		},
		reading: {
			title: 'Funciones',
			highlights: [
				{
					num: '01',
					title: 'Cálculo y hora incierta',
					body: 'Calendario solar y lunar con mes intercalar, husos históricos y longitud opcional; calcula todas las cartas candidatas si falta la hora.'
				},
				{
					num: '02',
					title: 'Carta natal y escalas de tiempo',
					body: 'Introducción, 4 capítulos natales y 20 Retratos gratis; enlaza ciclos de 10 años, año, mes y 7 días con borradores sin enviar.'
				},
				{
					num: '03',
					title: 'Lecturas profundas y conjuntas',
					body: 'Lecturas mensuales de Trabajo, Finanzas, Amor y Energía, además de lectura conjunta con permiso mutuo y perfiles de otros adultos.'
				},
				{
					num: '04',
					title: 'Diálogo, dictado y avisos',
					body: 'Pregunta sobre tu carta o el calendario, dicta borradores editables por voz y recibe avisos genéricos sin texto sensible.'
				}
			]
		},
		method: {
			title: 'Método',
			lede: 'Calendario y términos solares → bases Ziping y Mangpai → consenso de candidatas y contraste.',
			comparison: {
				caption: 'YinYang vs. IA genérica',
				genericLabel: 'Chat de IA genérico',
				yinyangLabel: 'YinYang',
				rows: [
					{
						feature: 'Carta y hora',
						generic: 'Omite cortes solares e inventa horas ausentes',
						yinyang: 'Términos astronómicos y husos históricos; solo consenso entre candidatas'
					},
					{
						feature: 'Base',
						generic: 'Texto genérico en una pasada sin citas',
						yinyang: 'Equilibrio Ziping y estructura Mangpai enlazados a cada sección'
					},
					{
						feature: 'Privacidad',
						generic: 'Envía fecha natal y chats enteros a modelos externos',
						yinyang: 'Datos natales y notas del pasado fuera del modelo; reglas locales primero'
					},
					{
						feature: 'Escalas',
						generic: 'Chat aislado sin continuidad de ciclos',
						yinyang: 'Une carta natal, ciclos de 10 años, año, mes y semana de 7 días'
					},
					{
						feature: 'Permisos y datos',
						generic: 'Retención y accesos entre apps poco claros',
						yinyang:
							'Interruptores separados para IA, voz y avisos; borrar, exportar o eliminar cuenta'
					}
				]
			}
		},
		boundaries: {
			title: 'Privacidad y límites',
			items: [
				{
					num: '01',
					title: 'Sin datos natales en la IA',
					body: 'Fechas natales, coordenadas y notas del pasado nunca llegan a los modelos de redacción, sin registros de inferencia ni caché compartida.'
				},
				{
					num: '02',
					title: 'Permisos independientes',
					body: 'El diálogo con IA externa, el dictado por voz y los avisos usan controles separados; el audio y los borradores sin enviar no se guardan.'
				},
				{
					num: '03',
					title: 'Separación adulto y tutela',
					body: 'Las cuentas son solo para adultos; los perfiles de tutela aprobados reciben guías por reglas y quedan aislados de IA, opciones para compartir y apps externas.'
				},
				{
					num: '04',
					title: 'Exportación y borrado inmediato',
					body: 'Vacía el historial cuando quieras, descarga una exportación cifrada tras reautenticar o solicita baja para congelar sesiones, avisos y accesos.'
				}
			]
		},
		platforms: {
			title: 'Plataformas',
			plansCta: 'Planes y precios',
			sampleLink: 'Ver un ejemplo'
		}
	},
	company: {
		meta: {
			title: 'Empresa — memenow',
			description: 'memenow LLC, fundada en 2024 en Delaware, crea productos de IA personal.',
			ogTitle: 'Sobre memenow',
			ogDescription: 'Empresa independiente de IA personal memenow LLC, creadores de YinYang.'
		},
		hero: {
			title: 'Sobre memenow',
			lede: 'Productos independientes de IA personal.'
		},
		studio: {
			title: 'memenow LLC',
			stats: {
				foundedYear: '2024',
				foundedLabel: 'Fundación',
				foundedDesc: 'Estudio independiente.',
				jurisdictionValue: 'Delaware',
				jurisdictionLabel: 'Registro',
				jurisdictionDesc: 'LLC en EE. UU.',
				localeCount: '8',
				localeLabel: 'Variantes',
				localeDesc: 'ZH-CN, ZH-TW, ZH-HK, EN, JA, KO, ES, FR.'
			}
		},
		principles: {
			title: 'Estándares',
			items: [
				{
					num: '01',
					title: 'Texto directo',
					body: 'Claro y sin tecnicismos.'
				},
				{
					num: '02',
					title: 'Sin caja negra',
					body: 'Razonamiento visible en cada respuesta.'
				},
				{
					num: '03',
					title: 'Límites claros',
					body: 'Sin ventanas emergentes, permisos por función y tema claro u oscuro.'
				},
				{
					num: '04',
					title: 'Sin rastreo',
					body: 'Sin analítica aquí ni rastreadores en la app; exporta o borra tus datos.'
				}
			]
		},
		work: {
			title: 'Trayectoria',
			thanks: 'Créditos patrocinados por Anthropic y Cloudflare.',
			timeline: [
				{
					year: '2024',
					title: 'Fundación de memenow LLC',
					body: 'Constituida en Delaware; inicio en IA personal.'
				},
				{
					year: '2025',
					title: 'Primera versión web',
					body: 'Publicación del cálculo por términos solares y lectura Ziping y Mangpai.'
				},
				{
					year: '2026',
					title: 'Rediseño técnico de YinYang',
					body: 'Motor de cálculo aislado, IA sin datos natales y 8 variantes; apps iPhone/iPad y ChatGPT solo lectura en desarrollo.'
				}
			]
		}
	},
	privacy: {
		meta: {
			title: 'Privacidad — memenow',
			description: 'Aviso de privacidad de memenow.xyz.'
		},
		hero: {
			updated: 'ACTUALIZADO 2026-12-16',
			title: 'Política de privacidad',
			lede: 'Sin anuncios ni analítica: solo preferencias locales.'
		},
		summaryTitle: 'Resumen',
		summaryPoints: [
			'Sin anuncios ni scripts de rastreo.',
			'Tema y movimiento quedan solo en tu navegador.',
			'Retira permisos, exporta o borra tu cuenta dentro de YinYang, o escribe a privacy@memenow.xyz.'
		],
		scope: {
			title: 'Alcance',
			body: 'Aplica a <strong>memenow.xyz</strong> de <strong>memenow LLC</strong>. YinYang incluye su propio aviso de privacidad, interruptores de permiso y controles de exportación y baja.'
		},
		data: {
			title: 'Preferencias y registros',
			p1: 'Sin analítica ni anuncios. Tema y movimiento (<code class="prose-code">memenow.theme</code>, <code class="prose-code">memenow.motion</code>) quedan en almacenamiento local; idioma (<code class="prose-code">memenow.locale</code>) usa una cookie propia solo para mantener el idioma.',
			p2: 'Cloudflare registra metadatos estándar (IP, navegador, hora, ruta) solo por seguridad, sin vincular identidad.'
		},
		email: {
			title: 'Solicitudes',
			body: 'Privacidad o datos: <a href="mailto:privacy@memenow.xyz">privacy@memenow.xyz</a>. Consultas generales: <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>. Solo para responder.'
		}
	},
	terms: {
		meta: {
			title: 'Términos — memenow',
			description: 'Términos de uso de memenow.xyz.'
		},
		hero: {
			updated: 'ACTUALIZADO 2026-12-16',
			title: 'Términos de uso',
			lede: 'Alcance, uso para adultos, referencia cultural y derechos sobre tus lecturas.'
		},
		summaryTitle: 'Resumen',
		summaryPoints: [
			'Las cuentas de YinYang son para adultos; el contenido es cultural y no sustituye asesoría médica, legal ni financiera.',
			'Tus lecturas, Retratos e informes vigentes son tuyos para guardar y compartir sin fines comerciales.',
			'Contacto: hello@memenow.xyz o support@memenow.xyz.'
		],
		scope: {
			title: 'Alcance',
			body: 'Aplica a <strong>memenow.xyz</strong> de <strong>memenow LLC</strong>. YinYang dispone de términos de producto, elegibilidad y reglas de reembolso propios.'
		},
		disclaimer: {
			title: 'Referencia cultural e IA',
			p1: 'Cuatro Pilares y Cinco Elementos son referencia cultural para reflexión personal y <strong>no sustituyen asesoría médica, psicológica, legal ni financiera</strong>.',
			p2: 'Combinan hechos de carta calculados por reglas con redacción asistida opcional por IA, sin promesas futuras; tus decisiones dependen solo de ti.'
		},
		warranty: {
			title: 'Tal cual',
			body: 'Ofrecido «tal cual», sin garantías adicionales expresas ni implícitas.'
		},
		offer: {
			title: 'No es oferta financiera',
			body: 'Nada aquí constituye oferta de valores ni asesoría de inversión.'
		},
		ip: {
			title: 'Derechos',
			p1: 'Las marcas y diseño «memenow» y «YinYang» pertenecen a memenow LLC.',
			p2: 'Las lecturas personales, Retratos e informes vigentes que generas en YinYang son tuyos para leer, guardar y compartir sin fines comerciales.'
		},
		law: {
			title: 'Ley aplicable',
			p1: 'Regido por la ley de Delaware, sin normas de conflicto.',
			p2: 'Legal: <a href="mailto:hello@memenow.xyz">hello@memenow.xyz</a>. Producto o pagos: <a href="mailto:support@memenow.xyz">support@memenow.xyz</a>.'
		}
	},
	error: {
		meta: {
			title: '{status} · memenow'
		},
		notFoundTitle: 'Página no encontrada',
		serverErrorTitle: 'No disponible',
		notFoundLede: 'No existe o se ha movido.',
		serverErrorLede: 'Error temporal. Inténtalo en unos momentos.',
		returnHome: 'Volver al inicio',
		statusLabel: 'Estado · {status}',
		notFoundLabel: 'No encontrada',
		errorLabel: 'No disponible'
	}
};
