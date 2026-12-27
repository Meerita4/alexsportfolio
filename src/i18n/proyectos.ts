// =====================================================================
//  PROYECTOS DEL PORTFOLIO
//
//  Para añadir uno: copia un bloque { ... }, cambia los datos y escribe
//  su resumen y descripción en cada idioma. Pon `destacado: true` para
//  que ocupe todo el ancho. La captura va en public/images/projects/
//  (mejor .webp, unos 1200 px de ancho).
//  Cada proyecto aparece solo en el escritorio (carpeta Proyectos, su
//  propia ventana y el widget "en producción") y en la versión simple.
//  `casoIA: true` enlaza su ventana con el Laboratorio IA.
// =====================================================================
import type { Idioma } from './ui';

type Traducido = Record<Idioma, string>;

export interface Proyecto {
	titulo: string;
	resumen: Traducido;
	descripcion: Traducido;
	tecnologias: string[];
	imagen?: string;
	alt?: Traducido;
	web?: string;
	github?: string;
	destacado?: boolean;
	enDesarrollo?: boolean;
	casoIA?: boolean;
}

/** Identificador para URLs y ventanas: "Hermandad de Santa Ángela" → "hermandad-de-santa-angela". */
export const slug = (p: Proyecto) =>
	p.titulo
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

export const proyectos: Proyecto[] = [
	{
		titulo: 'Dale vida a tu Excel',
		resumen: {
			es: 'Pregúntale a tus datos y mira cómo se mueven',
			en: 'Ask your data a question and watch it move',
			de: 'Stell deinen Daten eine Frage und sieh, wie sie sich bewegen',
		},
		descripcion: {
			es: 'Cada fila de una tabla es un punto. Haces una pregunta y los puntos se mueven hasta formar la respuesta: qué clientes se dan de baja, qué producto se devuelve más o qué alumnos abandonan. Lee archivos CSV de hasta 300.000 filas en el propio navegador, sin enviarlos a ningún servidor, y dibuja todos los puntos con WebGL.',
			en: 'Every row of a table is a dot. Ask a question and the dots move until they form the answer: which customers leave, which product gets returned most or which students drop out. It reads CSV files of up to 300,000 rows in the browser itself, without sending them to any server, and draws every dot with WebGL.',
			de: 'Jede Zeile einer Tabelle ist ein Punkt. Du stellst eine Frage und die Punkte bewegen sich, bis sie die Antwort bilden: welche Kunden kündigen, welches Produkt am häufigsten zurückgeschickt wird oder welche Kursteilnehmer abbrechen. Die App liest CSV-Dateien mit bis zu 300.000 Zeilen direkt im Browser, ohne sie an einen Server zu senden, und zeichnet alle Punkte mit WebGL.',
		},
		tecnologias: ['JavaScript', 'WebGL 2', 'HTML5', 'CSS3'],
		imagen: '/images/projects/dale-vida-a-tu-excel.webp',
		alt: {
			es: 'Dale vida a tu Excel: miles de puntos forman un gráfico de bajas según las visitas',
			en: 'Dale vida a tu Excel: thousands of dots form a chart of cancellations by number of visits',
			de: 'Dale vida a tu Excel: Tausende Punkte bilden ein Diagramm der Kündigungen nach Anzahl der Besuche',
		},
		web: 'https://www.alexrmera.com/excel',
		github: 'https://github.com/Meerita4/dale-vida-a-tu-excel',
	},
	{
		titulo: 'Hermandad de Santa Ángela',
		resumen: {
			es: 'Web oficial y panel de gestión',
			en: 'Official website and admin panel',
			de: 'Offizielle Website und Verwaltungspanel',
		},
		descripcion: {
			es: 'Web oficial de la Hermandad Sacramental de Santa Ángela (Sanlúcar de Barrameda): noticias, cultos, titulares e historia, con imágenes optimizadas y SEO. Incluye un panel privado de administración con Supabase para gestionar hermanos, cuotas y la organización de la cofradía, con roles de usuario, seguridad a nivel de fila (RLS) y verificación en dos pasos.',
			en: 'Official website of the Hermandad Sacramental de Santa Ángela, a religious brotherhood in Sanlúcar de Barrameda: news, services, sacred images and history, with optimised images and SEO. It includes a private Supabase admin panel to manage members, fees and procession organisation, with user roles, row-level security (RLS) and two-factor authentication.',
			de: 'Offizielle Website der Hermandad Sacramental de Santa Ángela, einer Bruderschaft in Sanlúcar de Barrameda: Neuigkeiten, Gottesdienste, Heiligenbilder und Geschichte, mit optimierten Bildern und SEO. Dazu gehört ein privates Verwaltungspanel mit Supabase für Mitglieder, Beiträge und die Organisation der Prozession – mit Benutzerrollen, Row-Level-Security (RLS) und Zwei-Faktor-Authentifizierung.',
		},
		tecnologias: ['Astro', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel'],
		imagen: '/images/projects/hermandad.webp',
		alt: {
			es: 'Página de inicio de la web de la Hermandad de Santa Ángela',
			en: 'Home page of the Hermandad de Santa Ángela website',
			de: 'Startseite der Website der Hermandad de Santa Ángela',
		},
		web: 'https://www.hermandaddesantaangela.com',
		github: 'https://github.com/Meerita4/hermandad',
		destacado: true,
	},
	{
		titulo: 'Nicolenails',
		resumen: {
			es: 'Reservas online para un salón de uñas',
			en: 'Online booking for a nail salon',
			de: 'Online-Buchung für ein Nagelstudio',
		},
		descripcion: {
			es: 'Web de reservas para Nicolenails: los clientes consultan los servicios y piden cita paso a paso (servicio, fecha, hora y datos), con la disponibilidad calculada en PostgreSQL según la duración del servicio, el horario y los bloqueos. La propietaria gestiona las citas, el calendario, los servicios, el personal y los horarios desde un panel privado protegido con Supabase Auth y seguridad a nivel de fila (RLS).',
			en: 'Booking website for Nicolenails: customers browse the services and book an appointment step by step (service, date, time and details), with availability calculated in PostgreSQL from the service length, opening hours and blocked slots. The owner manages appointments, the calendar, services, staff and opening hours from a private panel secured with Supabase Auth and row-level security (RLS).',
			de: 'Buchungswebsite für Nicolenails: Kundinnen und Kunden sehen sich die Leistungen an und buchen Schritt für Schritt einen Termin (Leistung, Datum, Uhrzeit und Daten). Die Verfügbarkeit wird in PostgreSQL anhand von Dauer, Öffnungszeiten und Sperrzeiten berechnet. Die Inhaberin verwaltet Termine, Kalender, Leistungen, Personal und Öffnungszeiten in einem privaten Panel, abgesichert mit Supabase Auth und Row-Level-Security (RLS).',
		},
		tecnologias: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel'],
		imagen: '/images/projects/nicolenails.webp',
		alt: {
			es: 'Página de inicio de la web de Nicolenails',
			en: 'Home page of the Nicolenails website',
			de: 'Startseite der Website von Nicolenails',
		},
		web: 'https://www.nicolenails.es',
		github: 'https://github.com/ALJE-Solutions/nicolenails',
		casoIA: true,
	},
	{
		titulo: 'MediControl',
		resumen: {
			es: 'Gestión inteligente de medicamentos',
			en: 'Smart medication management',
			de: 'Intelligente Medikamentenverwaltung',
		},
		descripcion: {
			es: 'Aplicación para la gestión de medicamentos que permite llevar un control de la medicación, recibir recordatorios de toma y consultar información sobre interacciones y efectos secundarios.',
			en: 'Medication management app to keep track of your medicines, get dose reminders and look up information about interactions and side effects.',
			de: 'App zur Medikamentenverwaltung: Medikation im Blick behalten, Einnahme-Erinnerungen erhalten und Informationen zu Wechselwirkungen und Nebenwirkungen abrufen.',
		},
		tecnologias: ['Dart', 'Flutter', 'Supabase'],
		imagen: '/images/projects/medicontrol.webp',
		alt: {
			es: 'MediControl - Aplicación de gestión de medicamentos',
			en: 'MediControl - Medication management app',
			de: 'MediControl - App zur Medikamentenverwaltung',
		},
		github: 'https://github.com/Meerita4/medicontrol',
	},
	{
		titulo: '541Top',
		resumen: {
			es: 'Web de entrenamiento de vela',
			en: 'Sailing coaching website',
			de: 'Website für Segeltraining',
		},
		descripcion: {
			es: 'Web dedicada al entrenamiento profesional de vela deportiva, enfocada en las clases Optimist e ILCA. Ayuda a regatistas a mejorar su rendimiento con programas de tecnificación, entrenamientos y asistencia en competiciones.',
			en: 'Website for professional competitive sailing coaching, focused on the Optimist and ILCA classes. It helps sailors improve their performance with development programmes, training sessions and support at regattas.',
			de: 'Website für professionelles Regattasegel-Training mit Schwerpunkt auf den Klassen Optimist und ILCA. Sie hilft Seglern, ihre Leistung mit Förderprogrammen, Trainings und Betreuung bei Regatten zu verbessern.',
		},
		tecnologias: ['Astro', 'TypeScript', 'Markdown', 'CSS3'],
		imagen: '/images/projects/541top.webp',
		alt: {
			es: '541Top - Sitio web de entrenamiento de vela',
			en: '541Top - Sailing coaching website',
			de: '541Top - Website für Segeltraining',
		},
		web: 'https://www.541top.com/',
		github: 'https://github.com/Meerita4/541Top',
	},
];
