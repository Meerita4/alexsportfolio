// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Dominio de la web: Google recibe las URLs completas de cada idioma.
	// Si cambias de dominio, cámbialo aquí.
	site: 'https://alexsportfolio.vercel.app',
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en', 'de'],
		routing: {
			prefixDefaultLocale: false, // español en "/", inglés en "/en/", alemán en "/de/"
		},
	},
});
