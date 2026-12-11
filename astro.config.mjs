// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Cuando tengas el dominio definitivo, ponlo aquí (p. ej. 'https://alejandrorodriguez.dev')
	// para que Google reciba las URLs completas de cada idioma.
	// site: 'https://tu-dominio.com',
	i18n: {
		defaultLocale: 'es',
		locales: ['es', 'en', 'de'],
		routing: {
			prefixDefaultLocale: false, // español en "/", inglés en "/en/", alemán en "/de/"
		},
	},
});
