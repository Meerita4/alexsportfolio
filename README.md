# Portfolio · Alejandro Rodríguez Mera

Portfolio personal de desarrollador Full Stack, hecho con [Astro](https://astro.build).

Disponible en **español** (`/`), **inglés** (`/en/`) y **alemán** (`/de/`), con modo claro/oscuro.

## Secciones

- **Inicio**: presentación y enlaces a GitHub, LinkedIn y email.
- **Sobre mí**: tecnologías y experiencia.
- **Proyectos**: se definen en `src/i18n/proyectos.ts`.
- **Contacto**: formulario que envía a Formspree sin salir de la página.

## Idiomas

- Todos los textos están en `src/i18n/ui.ts`, con un bloque por idioma (`es`, `en`, `de`).
- El selector de idioma está en la barra de navegación y recuerda la elección.
- Si el navegador del visitante está en otro idioma disponible, aparece un aviso
  discreto para cambiar (no redirige solo, para no perjudicar a Google).
- **Añadir un idioma** (p. ej. francés): añádelo a `idiomas` en `src/i18n/ui.ts` y a
  `locales` en `astro.config.mjs`, traduce su bloque de textos y de proyectos, y crea
  `src/pages/fr/index.astro` copiando `src/pages/en/index.astro`.
- Cuando tengas dominio, ponlo en `site` dentro de `astro.config.mjs` para que las
  etiquetas `hreflang` lleven la URL completa.

## Añadir un proyecto

1. Guarda una captura en `public/images/projects/` (mejor en `.webp`, unos 1200 px de ancho).
2. Añade un bloque a la lista de `src/i18n/proyectos.ts` con su resumen y descripción
   en cada idioma. Pon `destacado: true` para que ocupe todo el ancho.

## Comandos

| Comando           | Acción                                   |
| :---------------- | :--------------------------------------- |
| `npm install`     | Instala las dependencias                 |
| `npm run dev`     | Servidor local en `localhost:4321`       |
| `npm run build`   | Genera la web en `./dist/`               |
| `npm run preview` | Previsualiza la versión generada         |
