# Two Travel — sitio nuevo (Track 2)

| Carpeta | Qué es |
|---|---|
| `back/` | API (Fastify + Postgres): reservas, pagos, catálogo, HubSpot, iCal, correos. Ver `back/README.md`. |
| `front/` | Sitio web en Next.js (App Router + Tailwind v4), con páginas armadas desde bloques del CMS. Para correrlo: `cd front && npm install && npm run dev` (http://localhost:3001; el puerto 3000 lo usa el back). Las convenciones del front están en `front/CLAUDE.md`. |

El front consume el API por HTTP (`/v1/...`). Para correr todo en local: `cd back && npm install && npm run dev` y abrir http://localhost:3000.

Nota: `back/public/site` es una copia del prototipo que el back sirve en staging (Render). Mientras el front no tenga su propio despliegue, los cambios del front se copian ahí.
