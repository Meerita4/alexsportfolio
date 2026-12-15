// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// Dominio de la web: Google recibe las URLs completas de cada idioma.
	// Si cambias de dominio, cámbialo aquí.
	site: 'https://www.alexrmera.com',
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en', 'de'],
		routing: {
			prefixDefaultLocale: false, // español en "/", inglés en "/en/", alemán en "/de/"
		},
	},
	// sitemap-index.xml: el mapa de la web para Google, con las tres versiones de idioma enlazadas.
	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'es',
				locales: { es: 'es', en: 'en', de: 'de' },
			},
		}),
	],
});
