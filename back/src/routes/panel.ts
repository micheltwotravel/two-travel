import type { FastifyPluginAsync } from 'fastify';
import { readFile } from 'node:fs/promises';

/** Panel interno mínimo (solicitudes, pagos pendientes, contactos). No lleva secretos: pide la ADMIN_API_KEY en el navegador. */
export const panelRoutes: FastifyPluginAsync = async (app) => {
  const dir = new URL('../../public/admin/', import.meta.url);
  const noindex = { 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-store' };
  app.get('/admin-panel', async (_req, reply) => reply.type('text/html; charset=utf-8').headers(noindex).send(await readFile(new URL('index.html', dir), 'utf8')));
  app.get('/admin-panel/admin.js', async (_req, reply) => reply.type('text/javascript; charset=utf-8').headers(noindex).send(await readFile(new URL('admin.js', dir), 'utf8')));
};
