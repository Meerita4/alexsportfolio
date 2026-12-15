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
	es: { nombre: 'Español', corto: 'ES' },
	en: { nombre: 'English', corto: 'EN' },
	de: { nombre: 'Deutsch', corto: 'DE' },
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
		titulo: 'Alejandro Rodríguez Mera · Desarrollador Full Stack e IA',
		descripcion:
			'Portfolio de Alejandro Rodríguez Mera, desarrollador Full Stack en Sanlúcar de Barrameda (Cádiz). Webs y apps con Astro, Next.js, Flutter y Supabase, construidas con IA y revisadas a mano. Técnico Superior en DAM y máster en IA y Big Data.',
		saltar: 'Saltar al contenido',
	},
	intro: {
		orden: 'construye el portfolio de alejandro',
		generando: 'generando componentes…',
		listo: 'listo en',
		saltar: 'pulsa cualquier tecla para saltar',
	},
	nav: {
		proyectos: 'Proyectos',
		comoTrabajo: 'Cómo trabajo',
		sobreMi: 'Sobre mí',
		contacto: 'Contacto',
		abrirMenu: 'Abrir menú',
		cerrarMenu: 'Cerrar menú',
		idioma: 'Idioma',
		terminal: 'Abrir la terminal',
		pulsa: 'pulsa',
		paraTerminal: 'para la terminal',
		sonidoOn: 'Activar sonidos',
		sonidoOff: 'Desactivar sonidos',
	},
	hero: {
		estado: 'Disponible para trabajar',
		ubicacion: 'Sanlúcar de Barrameda, España',
		nombre: 'Alejandro',
		apellido: 'Rodríguez',
		descAntes: 'Desarrollador full stack. Construyo webs y apps con',
		descIA: 'IA',
		descDespues: 'y reviso cada línea antes de que llegue a producción.',
		verProyectos: 'Ver proyectos',
		contactar: 'Contactar',
		altFoto: 'Alejandro Rodríguez Mera, desarrollador full stack',
		stack: 'stack.actual',
	},
	terminal: {
		titulo: 'terminal',
		cerrar: 'esc para cerrar',
		bienvenida: 'Escribe "ayuda" para ver los comandos.',
		etiqueta: 'Escribe un comando',
		ayuda: [
			['proyectos', 'lo que he construido'],
			['formacion', 'estudios'],
			['stack', 'tecnologías'],
			['contacto', 'cómo hablar conmigo'],
			['idiomas', 'idiomas de esta web'],
			['github · linkedin', 'abre mis perfiles'],
			['sudo contratar', 'ya sabes ;)'],
			['limpiar · salir', ''],
		],
		formacion: ['Máster en Inteligencia Artificial y Big Data', 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)'],
		contacto: 'Escríbeme a alexrmera4@gmail.com o usa "sudo contratar".',
		idiomas: 'Esta web está en español, inglés y alemán: escribe "es", "en" o "de".',
		abriendo: 'Abriendo',
		sudo: '✓ Permiso concedido. Abriendo un correo para Alejandro…',
		noEncontrado: 'comando no encontrado:',
	},
	proyectos: {
		titulo: 'Proyectos',
		proyectos: 'proyectos',
		enProduccion: 'en producción',
		online: 'online',
		produccion: 'en producción',
		appMovil: 'app móvil',
		verWeb: 'Ver web',
		codigo: 'Código',
	},
	comoTrabajo: {
		titulo: 'Cómo trabajo con IA',
		intro: 'Así hice el sistema de reservas de Nicolenails. La IA me hace más rápido; las decisiones las tomo yo.',
		pasos: [
			{ etiqueta: '01 · Yo defino', titulo: 'Qué hace falta', detalle: 'Citas según la duración\ndel servicio, el horario\ny los bloqueos' },
			{ etiqueta: '02 · La IA propone', titulo: 'Un primer borrador', detalle: '+ pantallas de reserva\n+ consultas SQL' },
			{ etiqueta: '03 · Yo reviso', titulo: 'Corrijo y decido', detalle: '✓ pruebo los casos límite\n✓ seguridad por filas (RLS)' },
			{ etiqueta: '04 · En producción', titulo: 'Lo usan clientes reales', detalle: '✓ nicolenails.es' },
		],
		extra: [
			{ titulo: 'IA dentro de los productos', texto: 'Integro modelos de lenguaje y APIs de IA cuando resuelven un problema real: automatizar tareas, resumir o responder preguntas.' },
			{ titulo: 'Datos y modelos', texto: 'Por el máster en IA y Big Data sé lo que hay detrás: cómo se preparan los datos, cómo se entrena un modelo y cómo se mide si funciona.' },
		],
	},
	sobreMi: {
		titulo: 'Sobre mí',
		parrafos: [
			'Soy de Sanlúcar de Barrameda. Estudié Desarrollo de Aplicaciones Multiplataforma (DAM) y después un máster en Inteligencia Artificial y Big Data.',
			'Me gusta llevar un producto entero: del diseño a la base de datos, y de ahí a que alguien lo use cada día. Uso la IA a diario para programar, revisar y probar, y la integro en los productos cuando aporta.',
		],
		trayectoria: 'Trayectoria',
		trabajos: [
			{ fecha: '2025', puesto: 'Desarrollador Frontend (prácticas)', donde: 'Solutia' },
			{ fecha: '2024 — 2025', puesto: 'Desarrollador Full Stack', donde: 'Soro Solutions' },
		],
		formacion: 'Formación',
		estudios: [
			{ titulo: 'Máster en Inteligencia Artificial y Big Data', tipo: 'Máster' },
			{ titulo: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma', tipo: 'DAM' },
		],
		tecnologias: 'Tecnologías',
		grupos: { web: 'Web', movil: 'Backend, móvil y datos', ia: 'IA', herramientas: 'Herramientas' },
		iaLista: ['Python', 'Machine Learning', 'IA generativa', 'LLMs', 'Big Data'],
	},
	contacto: {
		titulo: '¿Hablamos?',
		subtitulo: 'Busco equipo donde construir productos de verdad. Si tienes un puesto o un proyecto, escríbeme.',
		copiar: 'Copiar email',
		copiado: 'copiado ✓',
		telefono: 'Teléfono',
		formTitulo: 'O déjame un mensaje aquí',
		nombre: 'Nombre',
		email: 'Email',
		mensaje: 'Mensaje',
		enviar: 'Enviar mensaje',
		enviando: 'Enviando…',
		ok: '¡Gracias! He recibido tu mensaje y te responderé lo antes posible.',
		error: 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme a alexrmera4@gmail.com.',
	},
	footer: {
		hecho: 'Hecho con Astro e IA · revisado por mí',
		arriba: 'Volver arriba',
	},
};

export type Textos = typeof es;

const en: Textos = {
	meta: {
		titulo: 'Alejandro Rodríguez Mera · Full Stack & AI Developer',
		descripcion:
			"Portfolio of Alejandro Rodríguez Mera, Full Stack developer based in Sanlúcar de Barrameda (Cádiz, Spain). Websites and apps with Astro, Next.js, Flutter and Supabase, built with AI and reviewed by hand. Cross-platform app development graduate with a master's in AI and Big Data.",
		saltar: 'Skip to content',
	},
	intro: {
		orden: "build alejandro's portfolio",
		generando: 'generating components…',
		listo: 'ready in',
		saltar: 'press any key to skip',
	},
	nav: {
		proyectos: 'Projects',
		comoTrabajo: 'How I work',
		sobreMi: 'About',
		contacto: 'Contact',
		abrirMenu: 'Open menu',
		cerrarMenu: 'Close menu',
		idioma: 'Language',
		terminal: 'Open the terminal',
		pulsa: 'press',
		paraTerminal: 'for the terminal',
		sonidoOn: 'Turn sounds on',
		sonidoOff: 'Turn sounds off',
	},
	hero: {
		estado: 'Open to work',
		ubicacion: 'Sanlúcar de Barrameda, Spain',
		nombre: 'Alejandro',
		apellido: 'Rodríguez',
		descAntes: 'Full stack developer. I build websites and apps with',
		descIA: 'AI',
		descDespues: 'and I review every line before it reaches production.',
		verProyectos: 'See projects',
		contactar: 'Get in touch',
		altFoto: 'Alejandro Rodríguez Mera, full stack developer',
		stack: 'stack.current',
	},
	terminal: {
		titulo: 'terminal',
		cerrar: 'esc to close',
		bienvenida: 'Type "help" to see the commands.',
		etiqueta: 'Type a command',
		ayuda: [
			['projects', "what I've built"],
			['education', 'studies'],
			['stack', 'technologies'],
			['contact', 'how to reach me'],
			['languages', 'languages of this site'],
			['github · linkedin', 'opens my profiles'],
			['sudo hire', 'you know ;)'],
			['clear · exit', ''],
		],
		formacion: ["Master's in Artificial Intelligence and Big Data", 'Higher Technician in Cross-Platform App Development (DAM)'],
		contacto: 'Write to alexrmera4@gmail.com or use "sudo hire".',
		idiomas: 'This site is in Spanish, English and German: type "es", "en" or "de".',
		abriendo: 'Opening',
		sudo: '✓ Permission granted. Opening an email to Alejandro…',
		noEncontrado: 'command not found:',
	},
	proyectos: {
		titulo: 'Projects',
		proyectos: 'projects',
		enProduccion: 'live',
		online: 'online',
		produccion: 'live',
		appMovil: 'mobile app',
		verWeb: 'Visit site',
		codigo: 'Code',
	},
	comoTrabajo: {
		titulo: 'How I work with AI',
		intro: "This is how I built the Nicolenails booking system. AI makes me faster; I'm the one who makes the decisions.",
		pasos: [
			{ etiqueta: '01 · I define', titulo: "What's needed", detalle: 'Bookings based on service\nlength, opening hours\nand blocked slots' },
			{ etiqueta: '02 · AI proposes', titulo: 'A first draft', detalle: '+ booking screens\n+ SQL queries' },
			{ etiqueta: '03 · I review', titulo: 'I fix and decide', detalle: '✓ I test the edge cases\n✓ row-level security (RLS)' },
			{ etiqueta: '04 · Live', titulo: 'Used by real customers', detalle: '✓ nicolenails.es' },
		],
		extra: [
			{ titulo: 'AI inside products', texto: 'I build language models and AI APIs into products when they solve a real problem: automating tasks, summarising or answering questions.' },
			{ titulo: 'Data and models', texto: "My master's in AI and Big Data means I know what's behind it: how data is prepared, how a model is trained and how to measure whether it works." },
		],
	},
	sobreMi: {
		titulo: 'About me',
		parrafos: [
			"I'm from Sanlúcar de Barrameda, Spain. I studied Cross-Platform App Development (DAM) and then did a master's in Artificial Intelligence and Big Data.",
			'I like owning a whole product: from design to database, and from there to someone using it every day. I use AI daily to code, review and test, and I build it into products when it adds value.',
		],
		trayectoria: 'Experience',
		trabajos: [
			{ fecha: '2025', puesto: 'Frontend Developer (internship)', donde: 'Solutia' },
			{ fecha: '2024 — 2025', puesto: 'Full Stack Developer', donde: 'Soro Solutions' },
		],
		formacion: 'Education',
		estudios: [
			{ titulo: "Master's in Artificial Intelligence and Big Data", tipo: "Master's" },
			{ titulo: 'Higher Technician in Cross-Platform App Development', tipo: 'DAM' },
		],
		tecnologias: 'Technologies',
		grupos: { web: 'Web', movil: 'Backend, mobile & data', ia: 'AI', herramientas: 'Tools' },
		iaLista: ['Python', 'Machine Learning', 'Generative AI', 'LLMs', 'Big Data'],
	},
	contacto: {
		titulo: "Let's talk",
		subtitulo: "I'm looking for a team to build real products with. If you have a role or a project, get in touch.",
		copiar: 'Copy email',
		copiado: 'copied ✓',
		telefono: 'Phone',
		formTitulo: 'Or leave me a message here',
		nombre: 'Name',
		email: 'Email',
		mensaje: 'Message',
		enviar: 'Send message',
		enviando: 'Sending…',
		ok: "Thanks! I've received your message and will reply as soon as possible.",
		error: "The message couldn't be sent. Please try again or write to alexrmera4@gmail.com.",
	},
	footer: {
		hecho: 'Built with Astro and AI · reviewed by me',
		arriba: 'Back to top',
	},
};

const de: Textos = {
	meta: {
		titulo: 'Alejandro Rodríguez Mera · Full-Stack- & KI-Entwickler',
		descripcion:
			'Portfolio von Alejandro Rodríguez Mera, Full-Stack-Entwickler aus Sanlúcar de Barrameda (Cádiz, Spanien). Websites und Apps mit Astro, Next.js, Flutter und Supabase, mit KI entwickelt und von Hand geprüft. Ausbildung in plattformübergreifender App-Entwicklung (DAM) und Master in KI und Big Data.',
		saltar: 'Zum Inhalt springen',
	},
	intro: {
		orden: 'baue das portfolio von alejandro',
		generando: 'komponenten werden erzeugt…',
		listo: 'fertig in',
		saltar: 'beliebige Taste zum Überspringen',
	},
	nav: {
		proyectos: 'Projekte',
		comoTrabajo: 'Arbeitsweise',
		sobreMi: 'Über mich',
		contacto: 'Kontakt',
		abrirMenu: 'Menü öffnen',
		cerrarMenu: 'Menü schließen',
		idioma: 'Sprache',
		terminal: 'Terminal öffnen',
		pulsa: 'drücke',
		paraTerminal: 'für das Terminal',
		sonidoOn: 'Töne einschalten',
		sonidoOff: 'Töne ausschalten',
	},
	hero: {
		estado: 'Offen für neue Stellen',
		ubicacion: 'Sanlúcar de Barrameda, Spanien',
		nombre: 'Alejandro',
		apellido: 'Rodríguez',
		descAntes: 'Full-Stack-Entwickler. Ich baue Websites und Apps mit',
		descIA: 'KI',
		descDespues: 'und prüfe jede Zeile, bevor sie live geht.',
		verProyectos: 'Projekte ansehen',
		contactar: 'Kontakt',
		altFoto: 'Alejandro Rodríguez Mera, Full-Stack-Entwickler',
		stack: 'stack.aktuell',
	},
	terminal: {
		titulo: 'terminal',
		cerrar: 'esc zum Schließen',
		bienvenida: 'Gib "hilfe" ein, um die Befehle zu sehen.',
		etiqueta: 'Befehl eingeben',
		ayuda: [
			['projekte', 'was ich gebaut habe'],
			['ausbildung', 'Ausbildung'],
			['stack', 'Technologien'],
			['kontakt', 'so erreichst du mich'],
			['sprachen', 'Sprachen dieser Website'],
			['github · linkedin', 'öffnet meine Profile'],
			['sudo einstellen', 'du weißt schon ;)'],
			['leeren · exit', ''],
		],
		formacion: ['Master in Künstlicher Intelligenz und Big Data', 'Staatlich geprüfter Techniker für plattformübergreifende App-Entwicklung (DAM)'],
		contacto: 'Schreib an alexrmera4@gmail.com oder nutze "sudo einstellen".',
		idiomas: 'Diese Website gibt es auf Spanisch, Englisch und Deutsch: gib "es", "en" oder "de" ein.',
		abriendo: 'Öffne',
		sudo: '✓ Zugriff gewährt. Eine E-Mail an Alejandro wird geöffnet…',
		noEncontrado: 'Befehl nicht gefunden:',
	},
	proyectos: {
		titulo: 'Projekte',
		proyectos: 'Projekte',
		enProduccion: 'online',
		online: 'online',
		produccion: 'online',
		appMovil: 'Mobile App',
		verWeb: 'Website',
		codigo: 'Code',
	},
	comoTrabajo: {
		titulo: 'Wie ich mit KI arbeite',
		intro: 'So habe ich das Buchungssystem von Nicolenails gebaut. KI macht mich schneller; die Entscheidungen treffe ich.',
		pasos: [
			{ etiqueta: '01 · Ich definiere', titulo: 'Was gebraucht wird', detalle: 'Termine nach Dauer\nder Leistung, Öffnungszeiten\nund Sperrzeiten' },
			{ etiqueta: '02 · KI schlägt vor', titulo: 'Ein erster Entwurf', detalle: '+ Buchungsseiten\n+ SQL-Abfragen' },
			{ etiqueta: '03 · Ich prüfe', titulo: 'Korrigieren, entscheiden', detalle: '✓ Grenzfälle getestet\n✓ Row-Level-Security (RLS)' },
			{ etiqueta: '04 · Live', titulo: 'Echte Kundschaft nutzt es', detalle: '✓ nicolenails.es' },
		],
		extra: [
			{ titulo: 'KI in Produkten', texto: 'Ich binde Sprachmodelle und KI-APIs ein, wenn sie ein echtes Problem lösen: Aufgaben automatisieren, zusammenfassen oder Fragen beantworten.' },
			{ titulo: 'Daten und Modelle', texto: 'Durch den Master in KI und Big Data weiß ich, was dahintersteckt: wie Daten aufbereitet, Modelle trainiert und Ergebnisse gemessen werden.' },
		],
	},
	sobreMi: {
		titulo: 'Über mich',
		parrafos: [
			'Ich komme aus Sanlúcar de Barrameda in Spanien. Ich habe plattformübergreifende App-Entwicklung (DAM) gelernt und danach einen Master in Künstlicher Intelligenz und Big Data gemacht.',
			'Ich betreue gern ein ganzes Produkt: vom Design bis zur Datenbank und bis es jemand jeden Tag nutzt. KI nutze ich täglich zum Programmieren, Prüfen und Testen, und ich baue sie in Produkte ein, wenn sie echten Mehrwert bringt.',
		],
		trayectoria: 'Berufserfahrung',
		trabajos: [
			{ fecha: '2025', puesto: 'Frontend-Entwickler (Praktikum)', donde: 'Solutia' },
			{ fecha: '2024 — 2025', puesto: 'Full-Stack-Entwickler', donde: 'Soro Solutions' },
		],
		formacion: 'Ausbildung',
		estudios: [
			{ titulo: 'Master in Künstlicher Intelligenz und Big Data', tipo: 'Master' },
			{ titulo: 'Techniker für plattformübergreifende App-Entwicklung', tipo: 'DAM' },
		],
		tecnologias: 'Technologien',
		grupos: { web: 'Web', movil: 'Backend, Mobile & Daten', ia: 'KI', herramientas: 'Werkzeuge' },
		iaLista: ['Python', 'Machine Learning', 'Generative KI', 'LLMs', 'Big Data'],
	},
	contacto: {
		titulo: 'Lass uns reden',
		subtitulo: 'Ich suche ein Team, mit dem ich echte Produkte baue. Wenn du eine Stelle oder ein Projekt hast, schreib mir.',
		copiar: 'E-Mail kopieren',
		copiado: 'kopiert ✓',
		telefono: 'Telefon',
		formTitulo: 'Oder schick mir hier eine Nachricht',
		nombre: 'Name',
		email: 'E-Mail',
		mensaje: 'Nachricht',
		enviar: 'Nachricht senden',
		enviando: 'Wird gesendet…',
		ok: 'Danke! Ich habe deine Nachricht erhalten und antworte so schnell wie möglich.',
		error: 'Die Nachricht konnte nicht gesendet werden. Versuch es noch einmal oder schreib an alexrmera4@gmail.com.',
	},
	footer: {
		hecho: 'Gebaut mit Astro und KI · von mir geprüft',
		arriba: 'Nach oben',
	},
};

export const textos: Record<Idioma, Textos> = { es, en, de };

export function useTextos(locale: string | undefined): Textos {
	return textos[getIdioma(locale)];
}
