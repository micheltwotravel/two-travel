# Front — Two Travel (sitio nuevo)

Hoy contiene el **prototipo** (HTML/JS sin build) del Figma "Two Travel Website 2.0". Es el punto de partida; aquí se construirá el front definitivo.

- Habla con el API de `../back` por HTTP (`/v1/...`). En desarrollo el back sirve esta carpeta en `http://localhost:3000/`.
- Cuando el front pase a su propio framework (Next.js/Astro) y su propio despliegue, el back dejará de servir esta carpeta y solo habrá que agregar la URL del front en `CORS_ORIGINS` del back.
