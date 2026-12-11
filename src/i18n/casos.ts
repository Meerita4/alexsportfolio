// =====================================================================
//  CASOS DE ESTUDIO (páginas de detalle de un proyecto)
//
//  Cada caso tiene su página en src/pages/proyectos/<slug>.astro y en
//  src/pages/<idioma>/proyectos/<slug>.astro. Las cifras son reales:
//  no pongas números que no puedas demostrar.
// =====================================================================
import type { Idioma } from './ui';

export interface Cifra {
	valor: string;
	texto: string;
}

export interface Bloque {
	titulo: string;
	parrafos?: string[];
	puntos?: string[];
}

export interface CasoTexto {
	tipo: string;
	titulo: string;
	resumen: string;
	cliente: string;
	rol: string;
	anio: string;
	cifras: Cifra[];
	reto: Bloque;
	solucion: Bloque[];
	decisiones: Bloque;
	aprendido: Bloque;
}

export interface Caso {
	slug: string;
	web?: string;
	github?: string;
	imagen: string;
	tecnologias: string[];
	textos: Record<Idioma, CasoTexto>;
}

const hermandad: Caso = {
	slug: 'hermandad',
	web: 'https://www.hermandaddesantaangela.com',
	github: 'https://github.com/Meerita4/hermandad',
	imagen: '/images/projects/hermandad.webp',
	tecnologias: ['Astro', 'TypeScript', 'Supabase', 'PostgreSQL', 'Row-Level Security', 'Sharp', 'Vercel'],
	textos: {
		es: {
			tipo: 'Caso de estudio',
			titulo: 'Web oficial y panel de gestión de la Hermandad de Santa Ángela',
			resumen:
				'Diseñé y desarrollé de principio a fin la web pública de una hermandad de Sanlúcar de Barrameda y un panel privado para que su junta gestione hermanos, cuotas y la organización de la cofradía de forma segura.',
			cliente: 'Hermandad Sacramental de Santa Ángela',
			rol: 'Diseño, desarrollo y despliegue (proyecto individual)',
			anio: '2025 - 2026',
			cifras: [
				{ valor: '30+', texto: 'páginas generadas (web pública y panel)' },
				{ valor: '−63 %', texto: 'de peso en las fotos al pasarlas a WebP' },
				{ valor: '5', texto: 'roles con permisos distintos' },
				{ valor: '17', texto: 'reglas de seguridad en la base de datos' },
			],
			reto: {
				titulo: 'El reto',
				parrafos: [
					'La hermandad necesitaba una web propia para publicar noticias, cultos y su historia, que se viera bien en el móvil y apareciera en Google.',
					'Además, la gestión interna (censo de hermanos, cuotas y organización de la procesión) se llevaba a mano. Son datos personales, así que la solución tenía que ser segura, cumplir el RGPD y poder usarla gente sin conocimientos técnicos.',
				],
			},
			solucion: [
				{
					titulo: 'Web pública rápida y fácil de mantener',
					puntos: [
						'Web estática con Astro: carga muy rápido y no necesita servidor.',
						'Sistema de noticias en el que añadir una publicación es copiar un bloque; se ordenan solas por fecha.',
						'Script propio con Sharp que genera versiones WebP de cada foto y las sirve según el tamaño de pantalla.',
						'SEO completo: sitemap, metadatos y etiquetas para redes sociales.',
					],
				},
				{
					titulo: 'Panel de gestión privado',
					puntos: [
						'Gestión de hermanos, cuotas, junta de gobierno y asignación de puestos en la procesión.',
						'Cinco roles (administración, secretaría, tesorería, diputado mayor de gobierno y solo lectura): cada uno solo puede modificar su área.',
						'Registro de auditoría: queda guardado quién cambia qué y cuándo.',
					],
				},
				{
					titulo: 'Seguridad en la base de datos, no solo en la interfaz',
					puntos: [
						'Supabase (PostgreSQL) con Row-Level Security: los permisos se comprueban en la propia base de datos, aunque alguien manipule la web.',
						'Verificación en dos pasos exigida a nivel de base de datos: sin el código del móvil no se puede leer nada.',
						'Registro cerrado (solo se entra por invitación) y datos alojados en la UE.',
					],
				},
			],
			decisiones: {
				titulo: 'Decisiones técnicas',
				puntos: [
					'Astro en vez de un framework de SPA: la web pública es contenido, así que HTML estático da mejor velocidad y SEO con menos complejidad.',
					'Supabase en vez de un backend propio: autenticación, base de datos y permisos en un solo servicio, con coste cero para una asociación.',
					'Permisos con RLS y no solo en el frontend: la regla de seguridad vive junto a los datos.',
				],
			},
			aprendido: {
				titulo: 'Qué aprendí',
				parrafos: [
					'Trabajar con un cliente real: entender sus necesidades, explicarlas sin tecnicismos y dejar documentación para que puedan publicar contenido sin depender de mí.',
				],
			},
		},
		en: {
			tipo: 'Case study',
			titulo: 'Official website and admin panel for the Hermandad de Santa Ángela',
			resumen:
				'I designed and built, end to end, the public website of a religious brotherhood in Sanlúcar de Barrameda (Spain) and a private panel where its board securely manages members, fees and the organisation of its annual procession.',
			cliente: 'Hermandad Sacramental de Santa Ángela',
			rol: 'Design, development and deployment (solo project)',
			anio: '2025 - 2026',
			cifras: [
				{ valor: '30+', texto: 'pages generated (public site and panel)' },
				{ valor: '−63%', texto: 'image weight after converting photos to WebP' },
				{ valor: '5', texto: 'user roles with different permissions' },
				{ valor: '17', texto: 'security policies in the database' },
			],
			reto: {
				titulo: 'The challenge',
				parrafos: [
					'The brotherhood needed its own website to publish news, services and its history: mobile-friendly and easy to find on Google.',
					'Its internal management (member register, fees and procession organisation) was done by hand. That is personal data, so the solution had to be secure, GDPR-compliant and usable by non-technical people.',
				],
			},
			solucion: [
				{
					titulo: 'A fast, easy-to-maintain public website',
					puntos: [
						'Static site built with Astro: very fast and no server required.',
						'News system where adding a post means copying one block; posts sort themselves by date.',
						'Custom Sharp script that generates WebP versions of every photo and serves them by screen size.',
						'Full SEO: sitemap, metadata and social sharing tags.',
					],
				},
				{
					titulo: 'Private admin panel',
					puntos: [
						'Management of members, fees, the governing board and procession positions.',
						'Five roles (admin, secretary, treasurer, procession manager and read-only): each can only edit its own area.',
						'Audit log: every change records who made it and when.',
					],
				},
				{
					titulo: 'Security enforced in the database, not just the UI',
					puntos: [
						'Supabase (PostgreSQL) with Row-Level Security: permissions are checked by the database itself, even if someone tampers with the website.',
						'Two-factor authentication enforced at database level: without the code from their phone, nobody can read anything.',
						'Invite-only sign-up and data hosted in the EU.',
					],
				},
			],
			decisiones: {
				titulo: 'Technical decisions',
				puntos: [
					'Astro instead of an SPA framework: the public site is content, so static HTML gives better speed and SEO with less complexity.',
					'Supabase instead of a custom backend: auth, database and permissions in one service, at zero cost for a non-profit.',
					'Permissions in RLS, not only in the frontend: the security rule lives next to the data.',
				],
			},
			aprendido: {
				titulo: 'What I learned',
				parrafos: [
					'Working with a real client: understanding their needs, explaining things without jargon and leaving documentation so they can publish content without depending on me.',
				],
			},
		},
		de: {
			tipo: 'Fallstudie',
			titulo: 'Offizielle Website und Verwaltungspanel der Hermandad de Santa Ángela',
			resumen:
				'Ich habe die öffentliche Website einer Bruderschaft in Sanlúcar de Barrameda (Spanien) von Grund auf konzipiert und entwickelt – dazu ein privates Panel, in dem der Vorstand Mitglieder, Beiträge und die Organisation der jährlichen Prozession sicher verwaltet.',
			cliente: 'Hermandad Sacramental de Santa Ángela',
			rol: 'Konzeption, Entwicklung und Deployment (Einzelprojekt)',
			anio: '2025 - 2026',
			cifras: [
				{ valor: '30+', texto: 'generierte Seiten (Website und Panel)' },
				{ valor: '−63 %', texto: 'Bildgewicht durch Umstellung auf WebP' },
				{ valor: '5', texto: 'Benutzerrollen mit unterschiedlichen Rechten' },
				{ valor: '17', texto: 'Sicherheitsrichtlinien in der Datenbank' },
			],
			reto: {
				titulo: 'Die Herausforderung',
				parrafos: [
					'Die Bruderschaft brauchte eine eigene Website für Neuigkeiten, Gottesdienste und ihre Geschichte – mobilfreundlich und gut bei Google auffindbar.',
					'Die interne Verwaltung (Mitgliederverzeichnis, Beiträge, Prozessionsorganisation) lief von Hand. Da es um personenbezogene Daten geht, musste die Lösung sicher, DSGVO-konform und für Laien bedienbar sein.',
				],
			},
			solucion: [
				{
					titulo: 'Schnelle, leicht pflegbare Website',
					puntos: [
						'Statische Website mit Astro: sehr schnell und ohne eigenen Server.',
						'Newssystem, bei dem ein neuer Beitrag nur ein kopierter Block ist; Beiträge sortieren sich automatisch nach Datum.',
						'Eigenes Sharp-Skript, das WebP-Versionen jedes Fotos erzeugt und je nach Bildschirmgröße ausliefert.',
						'Vollständiges SEO: Sitemap, Metadaten und Social-Media-Tags.',
					],
				},
				{
					titulo: 'Privates Verwaltungspanel',
					puntos: [
						'Verwaltung von Mitgliedern, Beiträgen, Vorstand und Positionen in der Prozession.',
						'Fünf Rollen (Admin, Sekretariat, Kasse, Prozessionsleitung und Nur-Lesen): Jede darf nur ihren eigenen Bereich bearbeiten.',
						'Audit-Log: Jede Änderung wird mit Person und Zeitpunkt protokolliert.',
					],
				},
				{
					titulo: 'Sicherheit in der Datenbank, nicht nur in der Oberfläche',
					puntos: [
						'Supabase (PostgreSQL) mit Row-Level Security: Berechtigungen prüft die Datenbank selbst – auch wenn jemand die Website manipuliert.',
						'Zwei-Faktor-Authentifizierung auf Datenbankebene erzwungen: Ohne Code vom Handy ist nichts lesbar.',
						'Registrierung nur auf Einladung, Daten in der EU gehostet.',
					],
				},
			],
			decisiones: {
				titulo: 'Technische Entscheidungen',
				puntos: [
					'Astro statt SPA-Framework: Die Website ist Inhalt – statisches HTML bringt mehr Tempo und besseres SEO bei weniger Komplexität.',
					'Supabase statt eigenem Backend: Auth, Datenbank und Berechtigungen in einem Dienst, kostenlos für einen Verein.',
					'Berechtigungen per RLS statt nur im Frontend: Die Sicherheitsregel liegt direkt bei den Daten.',
				],
			},
			aprendido: {
				titulo: 'Was ich gelernt habe',
				parrafos: [
					'Mit einem echten Kunden arbeiten: Bedürfnisse verstehen, ohne Fachjargon erklären und eine Dokumentation hinterlassen, damit Inhalte ohne mich veröffentlicht werden können.',
				],
			},
		},
	},
};

export const casos: Record<string, Caso> = { hermandad };

export const textosCaso: Record<Idioma, { volver: string; cliente: string; rol: string; anio: string; stack: string; verSitio: string; codigo: string; resultados: string; cta: string; ctaBoton: string }> = {
	es: { volver: 'Volver a proyectos', cliente: 'Cliente', rol: 'Mi papel', anio: 'Año', stack: 'Tecnologías', verSitio: 'Ver la web', codigo: 'Ver código', resultados: 'En cifras', cta: '¿Necesitas algo parecido para tu empresa o asociación?', ctaBoton: 'Hablemos' },
	en: { volver: 'Back to projects', cliente: 'Client', rol: 'My role', anio: 'Year', stack: 'Tech stack', verSitio: 'Visit the site', codigo: 'View code', resultados: 'By the numbers', cta: 'Need something similar for your company or organisation?', ctaBoton: "Let's talk" },
	de: { volver: 'Zurück zu den Projekten', cliente: 'Kunde', rol: 'Meine Rolle', anio: 'Jahr', stack: 'Technologien', verSitio: 'Website ansehen', codigo: 'Code ansehen', resultados: 'In Zahlen', cta: 'Brauchst du etwas Ähnliches für dein Unternehmen oder deinen Verein?', ctaBoton: 'Lass uns reden' },
};
