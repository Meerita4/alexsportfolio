// =====================================================================
//  PROYECTOS DEL PORTFOLIO
//
//  Para añadir uno: copia un bloque { ... }, cambia los datos y escribe
//  su resumen y descripción en cada idioma. Pon `destacado: true` para
//  que ocupe todo el ancho. La captura va en public/images/projects/
//  (mejor .webp, unos 1200 px de ancho).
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
	/** slug del caso de estudio (src/i18n/casos.ts), si tiene página propia */
	caso?: string;
}

export const proyectos: Proyecto[] = [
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
		caso: 'hermandad',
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
	{
		titulo: 'GymApp',
		resumen: {
			es: 'Seguimiento de entrenamientos',
			en: 'Workout tracker',
			de: 'Trainings-Tracker',
		},
		descripcion: {
			es: 'Aplicación móvil para el seguimiento de entrenamientos, creación de rutinas personalizadas, monitoreo del progreso físico y estadísticas detalladas de rendimiento.',
			en: 'Mobile app to track workouts, create custom routines, monitor physical progress and view detailed performance statistics.',
			de: 'Mobile App zum Erfassen von Trainings, Erstellen eigener Routinen, Verfolgen des Fortschritts und für detaillierte Leistungsstatistiken.',
		},
		tecnologias: ['TypeScript', 'React Native', 'Expo', 'SQLite'],
		github: 'https://github.com/Meerita4/AppEjercicios',
		enDesarrollo: true,
	},
	{
		titulo: 'Portfolio',
		resumen: {
			es: 'Sitio web personal',
			en: 'Personal website',
			de: 'Persönliche Website',
		},
		descripcion: {
			es: 'Este mismo portfolio: responsive, rápido y accesible, disponible en español, inglés y alemán, con modo oscuro, imágenes optimizadas y formulario de contacto funcional.',
			en: 'This very portfolio: responsive, fast and accessible, available in Spanish, English and German, with dark mode, optimised images and a working contact form.',
			de: 'Genau dieses Portfolio: responsiv, schnell und barrierearm, auf Spanisch, Englisch und Deutsch, mit Dark Mode, optimierten Bildern und funktionierendem Kontaktformular.',
		},
		tecnologias: ['Astro', 'TypeScript', 'i18n', 'CSS3'],
		imagen: '/images/projects/portfolio.webp',
		alt: {
			es: 'Captura del portfolio personal de Alejandro',
			en: "Screenshot of Alejandro's personal portfolio",
			de: 'Screenshot von Alejandros persönlichem Portfolio',
		},
		github: 'https://github.com/Meerita4/alexsportfolio',
	},
];
