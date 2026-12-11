# Two Travel — sitio nuevo (Track 2)

| Carpeta | Qué es |
|---|---|
| `back/` | API (Fastify + Postgres): reservas, pagos, catálogo, HubSpot, iCal, correos. Ver `back/README.md`. |
| `front/` | Sitio web (hoy el prototipo del Figma "Two Travel Website 2.0"; aquí irá el front definitivo). |

El front consume el API por HTTP (`/v1/...`). Para correr todo en local: `cd back && npm install && npm run dev` y abrir http://localhost:3000.

Nota: `back/public/site` es una copia del prototipo que el back sirve en staging (Render). Mientras el front no tenga su propio despliegue, los cambios del front se copian ahí.
