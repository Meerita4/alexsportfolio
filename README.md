# Portfolio · Alejandro Rodríguez Mera

Portfolio personal de desarrollador Full Stack, hecho con [Astro](https://astro.build).

## Secciones

- **Inicio**: presentación y enlaces a GitHub, LinkedIn y email.
- **Sobre mí**: tecnologías y experiencia.
- **Proyectos**: se definen en la lista `proyectos` de `src/components/Projects.astro`.
- **Contacto**: formulario que envía a Formspree sin salir de la página.

## Añadir un proyecto

1. Guarda una captura en `public/images/projects/` (mejor en `.webp`, unos 1200 px de ancho).
2. Añade un objeto a la lista `proyectos` en `src/components/Projects.astro`
   (`titulo`, `resumen`, `descripcion`, `tecnologias`, `imagen`, `web`, `github`).
   Pon `destacado: true` para que ocupe todo el ancho.

## Comandos

| Comando           | Acción                                   |
| :---------------- | :--------------------------------------- |
| `npm install`     | Instala las dependencias                 |
| `npm run dev`     | Servidor local en `localhost:4321`       |
| `npm run build`   | Genera la web en `./dist/`               |
| `npm run preview` | Previsualiza la versión generada         |
