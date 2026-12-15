// =====================================================================
//  TEXTOS DE LA WEB EN CADA IDIOMA
//
//  Para cambiar un texto: búscalo aquí y edítalo en los tres idiomas.
//  Para añadir un idioma nuevo (p. ej. francés):
//    1. Añádelo a `idiomas` y a `locales` en astro.config.mjs.
//    2. Copia el bloque `en` de `textos` (y de los proyectos en
//       src/i18n/proyectos.ts) y tradúcelo.
//    3. Crea src/pages/<idioma>/index.astro (copia src/pages/en/index.astro).
// =====================================================================

export const idiomas = {
	es: { nombre: 'Español', corto: 'ES', bandera: '🇪🇸' },
	en: { nombre: 'English', corto: 'EN', bandera: '🇬🇧' },
	de: { nombre: 'Deutsch', corto: 'DE', bandera: '🇩🇪' },
} as const;

export type Idioma = keyof typeof idiomas;
export const idiomaPorDefecto: Idioma = 'es';

/** Idioma de la página actual a partir de Astro.currentLocale. */
export function getIdioma(locale: string | undefined): Idioma {
	return locale && locale in idiomas ? (locale as Idioma) : idiomaPorDefecto;
}

/** Ruta de la página de inicio en cada idioma: "/", "/en/", "/de/". */
export function rutaIdioma(idioma: Idioma): string {
	return idioma === idiomaPorDefecto ? '/' : `/${idioma}/`;
}

const es = {
	meta: {
		titulo: 'Alejandro Rodríguez Mera · Desarrollador Full Stack',
		descripcion:
			'Portfolio de Alejandro Rodríguez Mera, desarrollador Full Stack en Sanlúcar de Barrameda (Cádiz). Webs y aplicaciones con Astro, React, Flutter y Supabase, con IA integrada en el desarrollo. Técnico en DAM y máster en IA y Big Data.',
		saltar: 'Saltar al contenido',
	},
	nav: {
		inicio: 'Inicio',
		sobreMi: 'Sobre mí',
		proyectos: 'Proyectos',
		contacto: 'Contacto',
		abrirMenu: 'Abrir menú',
		idioma: 'Idioma',
		temaOscuro: 'Activar modo oscuro',
		temaClaro: 'Activar modo claro',
	},
	hero: {
		hola: 'Hola, soy',
		rol: 'Desarrollador Full Stack & IA',
		construyo: 'Construyo',
		rotativas: ['webs con IA', 'apps multiplataforma', 'paneles de gestión', 'productos que se usan de verdad'],
		descripcion: 'Del diseño a la base de datos, me encargo del producto completo. Y con la IA como herramienta de cada día, lo entrego antes y mejor.',
		verProyectos: 'Ver mis proyectos',
		contactar: 'Contactar',
		altFoto: 'Alejandro Rodríguez Mera, desarrollador Full Stack',
		siguiente: 'Ir a la siguiente sección',
		terminal: {
			titulo: 'alejandro@portfolio: ~',
			lineas: [
				{ cmd: 'whoami', out: ['Alejandro Rodríguez Mera · Full Stack + IA'] },
				{ cmd: 'cat formacion.txt', out: ['Máster en Inteligencia Artificial y Big Data', 'Técnico Superior en DAM'] },
				{ cmd: 'ls stack/', out: ['TypeScript  React  Astro  Next.js  Flutter  Supabase  Python'] },
				{ cmd: './contratar.sh', out: ['✓ Abierto a nuevas oportunidades'] },
			],
		},
	},
	empresas: {
		etiqueta: 'Para empresas',
		titulo: 'Mi perfil en 30 segundos',
		webs: 'webs publicadas y en uso',
		trabajos: 'empresas en las que he trabajado',
		master: 'Máster en IA y Big Data',
		dam: 'Técnico Superior en DAM',
		puntos: ['Full Stack: web, móvil y base de datos', 'IA aplicada al desarrollo y a los productos', 'Sanlúcar de Barrameda (Cádiz)'],
	},
	stack: 'Tecnologías con las que trabajo',
	sobreMi: {
		titulo: 'Sobre mí',
		quienSoy: 'Quién soy',
		parrafos: [
			'Soy un desarrollador Full Stack apasionado por la tecnología y la creación de soluciones digitales innovadoras. Con experiencia en el desarrollo tanto frontend como backend, me especializo en crear aplicaciones web modernas, escalables y centradas en el usuario.',
			'Trabajo con inteligencia artificial a diario: la uso para diseñar, programar, revisar y probar código, y la integro en las aplicaciones cuando aporta valor real. Me formé en Desarrollo de Aplicaciones Multiplataforma (DAM) y después hice un máster en Inteligencia Artificial y Big Data, así que entiendo tanto el desarrollo de software como los modelos y los datos que hay detrás.',
			'Mi enfoque se basa en escribir código limpio, seguir las mejores prácticas y mantenerme actualizado con las últimas tendencias tecnológicas. Disfruto trabajando en equipo y enfrentando nuevos desafíos que me permitan crecer profesionalmente.',
		],
		tecnologias: 'Tecnologías y herramientas',
		herramientas: 'Herramientas',
		iaDatos: 'IA y datos',
		formacion: 'Formación',
		estudios: [
			'Máster en Inteligencia Artificial y Big Data',
			'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
		],
		ia: {
			titulo: 'Cómo trabajo con IA',
			intro: 'La IA forma parte de mi forma de trabajar de principio a fin. No la uso para ir más rápido a costa de la calidad, sino para dedicar más tiempo a lo que importa.',
			puntos: [
				{
					titulo: 'Desarrollo asistido por IA',
					texto: 'Uso asistentes de IA para planificar, programar, revisar y probar código. Reviso todo lo que generan y las decisiones de arquitectura las tomo yo.',
				},
				{
					titulo: 'IA dentro de los productos',
					texto: 'Integro modelos de lenguaje y APIs de IA en webs y apps cuando resuelven un problema real del cliente: automatizar tareas, resumir información o responder preguntas.',
				},
				{
					titulo: 'Datos y modelos',
					texto: 'Gracias al máster en IA y Big Data entiendo lo que hay detrás: cómo se preparan los datos, cómo se entrena un modelo y cómo se mide si funciona de verdad.',
				},
			],
		},
		experiencia: 'Experiencia',
		trabajos: [
			{
				fecha: '2025',
				puesto: 'Desarrollador Frontend en Solutia (prácticas)',
				texto: 'Creación de interfaces de usuario intuitivas y responsivas, colaborando estrechamente con los equipos de diseño y backend para entregar productos de alta calidad.',
			},
			{
				fecha: '2024 - 2025',
				puesto: 'Desarrollador Full Stack en Soro Solutions',
				texto: 'Encargado de diseñar, desarrollar y mantener aplicaciones web completas, asegurando una experiencia de usuario fluida y eficiente.',
			},
		],
	},
	proyectos: {
		titulo: 'Mis proyectos',
		subtitulo: 'Una selección de trabajos que demuestran mis habilidades y experiencia en desarrollo web y aplicaciones multiplataforma',
		destacado: 'Destacado',
		enDesarrollo: 'En desarrollo',
		verSitio: 'Ver sitio',
		codigo: 'Código',
		tecnologias: 'Tecnologías',
		verTodos: 'Ver todos los proyectos en GitHub',
		enProduccion: 'En producción',
	},
	contacto: {
		titulo: 'Hablemos',
		subtitulo: '¿Tienes un proyecto en mente? Me encantaría escuchar tus ideas y colaborar contigo.',
		info: 'Información de contacto',
		email: 'Email',
		telefono: 'Teléfono',
		ubicacion: 'Ubicación',
		sigueme: 'Sígueme en',
		formTitulo: 'Envíame un mensaje',
		nombre: 'Nombre',
		asunto: 'Asunto',
		mensaje: 'Mensaje',
		enviar: 'Enviar mensaje',
		enviando: 'Enviando…',
		ok: '¡Gracias! He recibido tu mensaje y te responderé lo antes posible.',
		error: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme a alexrmera4@gmail.com.',
	},
	footer: {
		descripcion: 'Desarrollador Full Stack apasionado por crear experiencias digitales con tecnologías modernas y diseño centrado en el usuario.',
		enlaces: 'Enlaces rápidos',
		servicios: 'Servicios',
		listaServicios: ['Desarrollo web', 'Desarrollo multiplataforma', 'Aplicaciones móviles', 'Diseño UI/UX'],
		contacto: 'Contacto',
		derechos: 'Todos los derechos reservados.',
		hecho: 'Hecho con Astro',
		arriba: 'Volver arriba',
	},
};

export type Textos = typeof es;

const en: Textos = {
	meta: {
		titulo: 'Alejandro Rodríguez Mera · Full Stack Developer',
		descripcion:
			"Portfolio of Alejandro Rodríguez Mera, Full Stack developer based in Sanlúcar de Barrameda (Cádiz, Spain). Websites and apps built with Astro, React, Flutter and Supabase, with AI built into the development process. Cross-platform app development graduate with a master's in AI and Big Data.",
		saltar: 'Skip to content',
	},
	nav: {
		inicio: 'Home',
		sobreMi: 'About',
		proyectos: 'Projects',
		contacto: 'Contact',
		abrirMenu: 'Open menu',
		idioma: 'Language',
		temaOscuro: 'Switch to dark mode',
		temaClaro: 'Switch to light mode',
	},
	hero: {
		hola: "Hi, I'm",
		rol: 'Full Stack & AI Developer',
		construyo: 'I build',
		rotativas: ['AI-powered websites', 'cross-platform apps', 'admin dashboards', 'products people actually use'],
		descripcion: 'From design to database, I take care of the whole product. And with AI as an everyday tool, I deliver it faster and better.',
		verProyectos: 'See my projects',
		contactar: 'Get in touch',
		altFoto: 'Alejandro Rodríguez Mera, Full Stack developer',
		siguiente: 'Go to the next section',
		terminal: {
			titulo: 'alejandro@portfolio: ~',
			lineas: [
				{ cmd: 'whoami', out: ['Alejandro Rodríguez Mera · Full Stack + AI'] },
				{ cmd: 'cat education.txt', out: ["Master's in Artificial Intelligence and Big Data", 'Higher Technician in Cross-Platform App Development (DAM)'] },
				{ cmd: 'ls stack/', out: ['TypeScript  React  Astro  Next.js  Flutter  Supabase  Python'] },
				{ cmd: './hire.sh', out: ['✓ Open to new opportunities'] },
			],
		},
	},
	empresas: {
		etiqueta: 'For companies',
		titulo: 'My profile in 30 seconds',
		webs: 'websites live and in use',
		trabajos: "companies I've worked for",
		master: "Master's in AI and Big Data",
		dam: 'Higher Technician in DAM',
		puntos: ['Full Stack: web, mobile and databases', 'AI applied to development and products', 'Sanlúcar de Barrameda (Cádiz, Spain)'],
	},
	stack: 'Technologies I work with',
	sobreMi: {
		titulo: 'About me',
		quienSoy: 'Who I am',
		parrafos: [
			"I'm a Full Stack developer passionate about technology and building innovative digital solutions. With experience in both frontend and backend development, I specialise in modern, scalable, user-centred web applications.",
			'I work with artificial intelligence every day: I use it to design, write, review and test code, and I build it into applications where it adds real value. I trained in Cross-Platform Application Development (DAM) and then completed a master\'s degree in Artificial Intelligence and Big Data, so I understand both software development and the models and data behind it.',
			'My approach is based on writing clean code, following best practices and keeping up with the latest technology trends. I enjoy working in a team and taking on new challenges that help me grow professionally.',
		],
		tecnologias: 'Technologies and tools',
		herramientas: 'Tools',
		iaDatos: 'AI and data',
		formacion: 'Education',
		estudios: [
			"Master's degree in Artificial Intelligence and Big Data",
			'Higher Technician in Cross-Platform Application Development (DAM)',
		],
		ia: {
			titulo: 'How I work with AI',
			intro: "AI is part of how I work from start to finish. I don't use it to go faster at the expense of quality, but to spend more time on what matters.",
			puntos: [
				{
					titulo: 'AI-assisted development',
					texto: 'I use AI assistants to plan, write, review and test code. I review everything they produce, and I make the architecture decisions myself.',
				},
				{
					titulo: 'AI inside products',
					texto: "I build language models and AI APIs into websites and apps when they solve a real problem for the client: automating tasks, summarising information or answering questions.",
				},
				{
					titulo: 'Data and models',
					texto: "My master's in AI and Big Data means I understand what's behind it: how data is prepared, how a model is trained and how to measure whether it really works.",
				},
			],
		},
		experiencia: 'Experience',
		trabajos: [
			{
				fecha: '2025',
				puesto: 'Frontend Developer at Solutia (internship)',
				texto: 'Built intuitive, responsive user interfaces, working closely with the design and backend teams to deliver high-quality products.',
			},
			{
				fecha: '2024 - 2025',
				puesto: 'Full Stack Developer at Soro Solutions',
				texto: 'Responsible for designing, developing and maintaining complete web applications, ensuring a smooth and efficient user experience.',
			},
		],
	},
	proyectos: {
		titulo: 'My projects',
		subtitulo: 'A selection of work that shows my skills and experience in web development and cross-platform apps',
		destacado: 'Featured',
		enDesarrollo: 'In progress',
		verSitio: 'Visit site',
		codigo: 'Code',
		tecnologias: 'Technologies',
		verTodos: 'See all projects on GitHub',
		enProduccion: 'Live',
	},
	contacto: {
		titulo: "Let's talk",
		subtitulo: "Have a project in mind? I'd love to hear your ideas and work with you.",
		info: 'Contact information',
		email: 'Email',
		telefono: 'Phone',
		ubicacion: 'Location',
		sigueme: 'Follow me',
		formTitulo: 'Send me a message',
		nombre: 'Name',
		asunto: 'Subject',
		mensaje: 'Message',
		enviar: 'Send message',
		enviando: 'Sending…',
		ok: "Thank you! I've received your message and will get back to you as soon as possible.",
		error: 'The message could not be sent. Please try again or email me at alexrmera4@gmail.com.',
	},
	footer: {
		descripcion: 'Full Stack developer passionate about building digital experiences with modern technologies and user-centred design.',
		enlaces: 'Quick links',
		servicios: 'Services',
		listaServicios: ['Web development', 'Cross-platform development', 'Mobile apps', 'UI/UX design'],
		contacto: 'Contact',
		derechos: 'All rights reserved.',
		hecho: 'Built with Astro',
		arriba: 'Back to top',
	},
};

const de: Textos = {
	meta: {
		titulo: 'Alejandro Rodríguez Mera · Full-Stack-Entwickler',
		descripcion:
			'Portfolio von Alejandro Rodríguez Mera, Full-Stack-Entwickler aus Sanlúcar de Barrameda (Cádiz, Spanien). Websites und Apps mit Astro, React, Flutter und Supabase, mit KI als festem Teil der Entwicklung. Ausbildung in Anwendungsentwicklung (DAM) und Master in KI und Big Data.',
		saltar: 'Zum Inhalt springen',
	},
	nav: {
		inicio: 'Start',
		sobreMi: 'Über mich',
		proyectos: 'Projekte',
		contacto: 'Kontakt',
		abrirMenu: 'Menü öffnen',
		idioma: 'Sprache',
		temaOscuro: 'Dunklen Modus aktivieren',
		temaClaro: 'Hellen Modus aktivieren',
	},
	hero: {
		hola: 'Hallo, ich bin',
		rol: 'Full-Stack- & KI-Entwickler',
		construyo: 'Ich baue',
		rotativas: ['Websites mit KI', 'plattformübergreifende Apps', 'Verwaltungspanels', 'Produkte, die genutzt werden'],
		descripcion: 'Vom Design bis zur Datenbank kümmere ich mich um das ganze Produkt. Und mit KI als tägliches Werkzeug liefere ich schneller und besser.',
		verProyectos: 'Meine Projekte',
		contactar: 'Kontakt aufnehmen',
		altFoto: 'Alejandro Rodríguez Mera, Full-Stack-Entwickler',
		siguiente: 'Zum nächsten Abschnitt',
		terminal: {
			titulo: 'alejandro@portfolio: ~',
			lineas: [
				{ cmd: 'whoami', out: ['Alejandro Rodríguez Mera · Full Stack + KI'] },
				{ cmd: 'cat ausbildung.txt', out: ['Master in Künstlicher Intelligenz und Big Data', 'Ausbildung in Anwendungsentwicklung (DAM)'] },
				{ cmd: 'ls stack/', out: ['TypeScript  React  Astro  Next.js  Flutter  Supabase  Python'] },
				{ cmd: './einstellen.sh', out: ['✓ Offen für neue Möglichkeiten'] },
			],
		},
	},
	empresas: {
		etiqueta: 'Für Unternehmen',
		titulo: 'Mein Profil in 30 Sekunden',
		webs: 'Websites online und im Einsatz',
		trabajos: 'Unternehmen, für die ich gearbeitet habe',
		master: 'Master in KI und Big Data',
		dam: 'Ausbildung in Anwendungsentwicklung (DAM)',
		puntos: ['Full Stack: Web, Mobile und Datenbanken', 'KI in Entwicklung und Produkten', 'Sanlúcar de Barrameda (Cádiz, Spanien)'],
	},
	stack: 'Technologien, mit denen ich arbeite',
	sobreMi: {
		titulo: 'Über mich',
		quienSoy: 'Wer ich bin',
		parrafos: [
			'Ich bin Full-Stack-Entwickler mit Leidenschaft für Technologie und innovative digitale Lösungen. Mit Erfahrung im Frontend wie im Backend bin ich auf moderne, skalierbare und nutzerzentrierte Webanwendungen spezialisiert.',
			'Ich arbeite täglich mit künstlicher Intelligenz: Ich nutze sie, um Code zu entwerfen, zu schreiben, zu prüfen und zu testen, und integriere sie in Anwendungen, wo sie echten Mehrwert bringt. Nach meiner Ausbildung in plattformübergreifender Anwendungsentwicklung (DAM) habe ich einen Master in Künstlicher Intelligenz und Big Data abgeschlossen – ich verstehe also sowohl die Softwareentwicklung als auch die Modelle und Daten dahinter.',
			'Mein Ansatz: sauberer Code, bewährte Methoden und ein Blick auf die neuesten Technologietrends. Ich arbeite gerne im Team und stelle mich neuen Herausforderungen, die mich beruflich weiterbringen.',
		],
		tecnologias: 'Technologien und Tools',
		herramientas: 'Tools',
		iaDatos: 'KI und Daten',
		formacion: 'Ausbildung',
		estudios: [
			'Master in Künstlicher Intelligenz und Big Data',
			'Staatlich anerkannte Ausbildung in plattformübergreifender Anwendungsentwicklung (DAM)',
		],
		ia: {
			titulo: 'Wie ich mit KI arbeite',
			intro: 'KI ist von Anfang bis Ende Teil meiner Arbeitsweise. Ich nutze sie nicht, um auf Kosten der Qualität schneller zu sein, sondern um mehr Zeit für das Wesentliche zu haben.',
			puntos: [
				{
					titulo: 'KI-gestützte Entwicklung',
					texto: 'Ich nutze KI-Assistenten, um Code zu planen, zu schreiben, zu prüfen und zu testen. Ich prüfe alles, was sie erzeugen, und treffe die Architekturentscheidungen selbst.',
				},
				{
					titulo: 'KI in Produkten',
					texto: 'Ich integriere Sprachmodelle und KI-APIs in Websites und Apps, wenn sie ein echtes Problem lösen: Aufgaben automatisieren, Informationen zusammenfassen oder Fragen beantworten.',
				},
				{
					titulo: 'Daten und Modelle',
					texto: 'Dank meines Masters in KI und Big Data verstehe ich, was dahintersteckt: wie Daten aufbereitet werden, wie ein Modell trainiert wird und wie man misst, ob es wirklich funktioniert.',
				},
			],
		},
		experiencia: 'Berufserfahrung',
		trabajos: [
			{
				fecha: '2025',
				puesto: 'Frontend-Entwickler bei Solutia (Praktikum)',
				texto: 'Entwicklung intuitiver, responsiver Benutzeroberflächen in enger Zusammenarbeit mit Design- und Backend-Teams, um hochwertige Produkte zu liefern.',
			},
			{
				fecha: '2024 - 2025',
				puesto: 'Full-Stack-Entwickler bei Soro Solutions',
				texto: 'Verantwortlich für Konzeption, Entwicklung und Wartung kompletter Webanwendungen mit einem flüssigen und effizienten Nutzererlebnis.',
			},
		],
	},
	proyectos: {
		titulo: 'Meine Projekte',
		subtitulo: 'Eine Auswahl an Arbeiten, die meine Fähigkeiten und Erfahrung in Webentwicklung und plattformübergreifenden Apps zeigen',
		destacado: 'Highlight',
		enDesarrollo: 'In Entwicklung',
		verSitio: 'Website ansehen',
		codigo: 'Code',
		tecnologias: 'Technologien',
		verTodos: 'Alle Projekte auf GitHub',
		enProduccion: 'Online',
	},
	contacto: {
		titulo: 'Lass uns reden',
		subtitulo: 'Du hast ein Projekt im Kopf? Ich freue mich auf deine Ideen und eine Zusammenarbeit.',
		info: 'Kontaktdaten',
		email: 'E-Mail',
		telefono: 'Telefon',
		ubicacion: 'Standort',
		sigueme: 'Folge mir',
		formTitulo: 'Schreib mir eine Nachricht',
		nombre: 'Name',
		asunto: 'Betreff',
		mensaje: 'Nachricht',
		enviar: 'Nachricht senden',
		enviando: 'Wird gesendet…',
		ok: 'Danke! Ich habe deine Nachricht erhalten und melde mich so bald wie möglich.',
		error: 'Die Nachricht konnte nicht gesendet werden. Bitte versuche es erneut oder schreib mir an alexrmera4@gmail.com.',
	},
	footer: {
		descripcion: 'Full-Stack-Entwickler mit Leidenschaft für digitale Erlebnisse mit modernen Technologien und nutzerzentriertem Design.',
		enlaces: 'Schnellzugriff',
		servicios: 'Leistungen',
		listaServicios: ['Webentwicklung', 'Plattformübergreifende Entwicklung', 'Mobile Apps', 'UI/UX-Design'],
		contacto: 'Kontakt',
		derechos: 'Alle Rechte vorbehalten.',
		hecho: 'Erstellt mit Astro',
		arriba: 'Nach oben',
	},
};

export const textos: Record<Idioma, Textos> = { es, en, de };

/** Textos de la página actual. Uso: const t = useTextos(Astro.currentLocale); */
export function useTextos(locale: string | undefined): Textos {
	return textos[getIdioma(locale)];
}
