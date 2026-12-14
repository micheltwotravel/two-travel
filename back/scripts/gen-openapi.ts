/**
 * Genera openapi.json de los endpoints PÚBLICOS (los que usa el front).
 * - Cuerpos de petición: desde los esquemas zod reales (no se pueden desincronizar).
 * - Respuestas: se infieren llamando de verdad al API con datos del seed.
 * Uso: npm run openapi   →   back/openapi.json  (el front: npx openapi-typescript ../back/openapi.json -o lib/api-types.ts)
 */
import { writeFileSync } from 'node:fs';
import { z } from 'zod';
import { buildApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';
import { seed } from '../src/db/seed.js';
import { MockProvider } from '../src/providers/payments.js';
import { addDays, today } from '../src/lib/dates.js';
import { quoteBody, bookingBody } from '../src/routes/bookings.js';
import { leadBody } from '../src/routes/content.js';

type J = Record<string, unknown>;
/** JSON Schema a partir de un valor real. Arrays: se unifican los elementos. */
function infer(v: unknown): J {
  if (v === null) return { nullable: true };
  if (Array.isArray(v)) return { type: 'array', items: v.length ? v.map(infer).reduce(merge) : {} };
  if (typeof v === 'object') {
    const props = Object.fromEntries(Object.entries(v as J).map(([k, x]) => [k, infer(x)]));
    return { type: 'object', properties: props, required: Object.keys(props).filter((k) => !(props[k] as J).nullable) };
  }
  if (typeof v === 'number') return { type: Number.isInteger(v) ? 'integer' : 'number' };
  return { type: typeof v };
}
function merge(a: J, b: J): J {
  if (a.type === 'object' && b.type === 'object') {
    const pa = a.properties as J, pb = b.properties as J;
    const keys = new Set([...Object.keys(pa), ...Object.keys(pb)]);
    const props: J = {}; const req: string[] = [];
    for (const k of keys) {
      props[k] = k in pa && k in pb ? merge(pa[k] as J, pb[k] as J) : (k in pa ? pa[k] : pb[k]);
      if (k in pa && k in pb && (a.required as string[]).includes(k) && (b.required as string[]).includes(k)) req.push(k);
    }
    return { type: 'object', properties: props, required: req };
  }
  if (a.type === 'array' && b.type === 'array') return { type: 'array', items: merge(a.items as J, b.items as J) };
  if (a.nullable && !b.nullable) return { ...b, nullable: true };
  if (b.nullable && !a.nullable) return { ...a, nullable: true };
  return a;
}

const cfg = loadConfig({ NODE_ENV: 'test', ADMIN_API_KEY: 'x'.repeat(24), MOCK_PAYMENT_WEBHOOK_SECRET: 'whsec' } as NodeJS.ProcessEnv);
const built = await buildApp({ cfg, payments: new MockProvider('whsec') });
await built.handle.migrate();
await seed(built.ctx.db);
const app = built.app;
const call = async (method: 'GET' | 'POST', url: string, payload?: object) => {
  const r = await app.inject({ method, url, ...(payload ? { payload } : {}) });
  return { status: r.statusCode, body: r.headers['content-type']?.toString().includes('json') ? r.json() : null };
};

const ci = addDays(today(), 40), co = addDays(today(), 44);
const villas = (await call('GET', '/v1/villas?limit=2')).body;
const villaSlug: string = villas.items[0].slug;
const exps = (await call('GET', '/v1/experiences?limit=2')).body;
const expSlug: string = exps.items[0].slug;
const lead = { name: 'Ana Pérez', email: 'ana@example.com' };
const booking = (await call('POST', '/v1/bookings', { villaSlug, checkIn: ci, checkOut: co, guests: 2, lead })).body;
const token: string = booking.accessToken;
// los extras solo se agregan a reservas confirmadas o en solicitud: usamos una solicitud de experiencia
const trip = (await call('POST', '/v1/experience-bookings', { experienceSlug: expSlug, date: addDays(today(), 20), guests: 2, lead })).body;

const q = z.toJSONSchema;
const bodyOf = (s: z.ZodType) => {
  const { $schema: _omit, ...schema } = q(s, { unrepresentable: 'any', io: 'input' }) as J;
  return { required: true, content: { 'application/json': { schema } } };
};
const param = (name: string, where: 'path' | 'query', schema: J = { type: 'string' }, required = where === 'path') => ({ name, in: where, required, schema });

type Spec = { method: 'GET' | 'POST'; path: string; url: string; summary: string; body?: object; schema?: z.ZodType; params?: J[]; status?: number };
const specs: Spec[] = [
  { method: 'GET', path: '/v1/destinations', url: '/v1/destinations', summary: 'Destinos' },
  { method: 'GET', path: '/v1/villas', url: '/v1/villas?limit=2', summary: 'Listado de villas (filtros: destination, checkIn, checkOut, guests, pool, oceanView, minBedrooms, instantBook, sort, limit, offset)' },
  { method: 'GET', path: '/v1/villas/{slug}', url: `/v1/villas/${villaSlug}`, summary: 'Detalle de villa', params: [param('slug', 'path')] },
  { method: 'GET', path: '/v1/villas/{slug}/availability', url: `/v1/villas/${villaSlug}/availability?from=${ci}&to=${addDays(today(), 100)}`, summary: 'Disponibilidad (rangos bloqueados) entre from y to', params: [param('slug', 'path'), param('from', 'query', { type: 'string', format: 'date' }, true), param('to', 'query', { type: 'string', format: 'date' }, true)] },
  { method: 'GET', path: '/v1/experiences', url: '/v1/experiences?limit=2', summary: 'Experiencias, barcos y servicios (kind, destination, limit ≤48, offset)' },
  { method: 'GET', path: '/v1/experiences/{slug}', url: `/v1/experiences/${expSlug}`, summary: 'Detalle de experiencia', params: [param('slug', 'path')] },
  { method: 'POST', path: '/v1/experiences/{slug}/quote', url: `/v1/experiences/${expSlug}/quote`, summary: 'Cotización de una experiencia suelta', body: { guests: 2, format: 'private' }, params: [param('slug', 'path')] },
  { method: 'POST', path: '/v1/quotes', url: '/v1/quotes', summary: 'Cotización de villa + extras (panel Price details)', schema: quoteBody, body: { villaSlug, checkIn: addDays(today(), 80), checkOut: addDays(today(), 83), guests: 2 } },
  { method: 'POST', path: '/v1/bookings', url: '/v1/bookings', summary: 'Crear reserva (devuelve token y datos de pago)', schema: bookingBody, body: { villaSlug, checkIn: addDays(today(), 60), checkOut: addDays(today(), 63), guests: 2, lead }, status: 201 },
  { method: 'POST', path: '/v1/experience-bookings', url: '/v1/experience-bookings', summary: 'Solicitar una experiencia/servicio (crea el viaje)', body: { experienceSlug: expSlug, date: addDays(today(), 30), guests: 2, lead }, status: 201 },
  { method: 'GET', path: '/v1/bookings/{code}', url: `/v1/bookings/${booking.code}?token=${token}`, summary: 'Ver reserva (requiere ?token=)', params: [param('code', 'path'), param('token', 'query', { type: 'string' }, true)] },
  { method: 'POST', path: '/v1/bookings/{code}/items', url: `/v1/bookings/${trip.code}/items?token=${trip.accessToken}`, summary: 'Agregar un extra a una reserva existente', body: { experienceSlug: expSlug, date: addDays(today(), 61), guests: 2 }, params: [param('code', 'path'), param('token', 'query', { type: 'string' }, true)], status: 201 },
  { method: 'POST', path: '/v1/bookings/{code}/cancel', url: `/v1/bookings/${trip.code}/cancel?token=${trip.accessToken}`, summary: 'Cancelar reserva', params: [param('code', 'path'), param('token', 'query', { type: 'string' }, true)] },
  { method: 'POST', path: '/v1/leads', url: '/v1/leads', summary: 'Formulario "Plan your trip" / Luna / concierge', schema: leadBody, body: { source: 'plan_your_trip', ...lead, message: 'Hola' }, status: 201 },
  { method: 'GET', path: '/v1/pages', url: '/v1/pages', summary: 'Páginas publicadas (journal)' },
  { method: 'GET', path: '/v1/redirects', url: '/v1/redirects', summary: 'Redirecciones 301 (migración WordPress)' },
  { method: 'GET', path: '/v1/sitemap', url: '/v1/sitemap', summary: 'URLs para el sitemap' },
];

const paths: Record<string, J> = {};
const failed: string[] = [];
for (const s of specs) {
  const r = await call(s.method, s.url, s.body);
  if (r.status >= 300) { failed.push(`${s.method} ${s.url} → ${r.status} ${JSON.stringify(r.body)?.slice(0, 120)}`); continue; }
  paths[s.path] ??= {};
  (paths[s.path] as J)[s.method.toLowerCase()] = {
    summary: s.summary,
    ...(s.params ? { parameters: s.params } : {}),
    ...(s.body ? { requestBody: s.schema ? bodyOf(s.schema) : { required: true, content: { 'application/json': { schema: infer(s.body) } } } } : {}),
    responses: {
      [String(r.status)]: { description: 'OK', content: { 'application/json': { schema: infer(r.body) } } },
      '400': { description: 'Datos inválidos { error: { code, message } }' }, '404': { description: 'No encontrado' }, '429': { description: 'Demasiadas peticiones' },
    },
  };
}
if (failed.length) { console.error('Fallaron:\n' + failed.join('\n')); process.exit(1); }

writeFileSync(new URL('../openapi.json', import.meta.url), JSON.stringify({
  openapi: '3.0.3',
  info: { title: 'Two Travel API', version: '0.1.0', description: 'Endpoints públicos que consume el front. Dinero en centavos de USD (`...Cents`) salvo `fromPriceUsd` (USD enteros). Generado con `npm run openapi`; no editar a mano.' },
  servers: [{ url: 'http://localhost:3000' }],
  paths,
}, null, 2));
console.log(`openapi.json: ${Object.keys(paths).length} rutas`);
process.exit(0);
