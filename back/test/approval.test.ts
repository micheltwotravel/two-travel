import { describe, it, expect, beforeAll } from 'vitest';
import { testApp, admin, inDays } from './helpers.js';
import * as sch from '../src/db/schema.js';

let t: Awaited<ReturnType<typeof testApp>>;
const lead = { name: 'Ana Pérez', email: 'ana@example.com', phone: '+573001112233' };
beforeAll(async () => {
  t = await testApp();
  await t.ctx.db.update(sch.villas).set({ bookingMode: 'request' }); // todas las villas del seed pasan a modo solicitud (terceros)
});

async function requestVilla(dates: [number, number]) {
  // villa en modo solicitud (tercero)
  const list = (await t.app.inject({ url: '/v1/villas?limit=48' })).json().items as { slug: string; instantBook: boolean }[];
  const villa = list.find((v) => !v.instantBook)!;
  expect(villa).toBeTruthy();
  const r = await t.app.inject({ method: 'POST', url: '/v1/bookings', payload: { villaSlug: villa.slug, checkIn: inDays(dates[0]), checkOut: inDays(dates[1]), guests: 2, lead } });
  expect(r.statusCode).toBe(201);
  return { ...r.json(), villa: villa.slug };
}
const pending = async (type: string) => (await t.ctx.db.query.outbox.findMany()).filter((o: any) => o.topic === type);

describe('solicitud -> aprobación -> pago', () => {
  it('aprobar retiene fechas, manda el enlace de pago y al pagar queda confirmada', async () => {
    const b = await requestVilla([50, 53]);
    expect(b.status).toBe('requested');
    expect(b.paymentClientSecret).toBeFalsy();

    const ap = await t.app.inject({ method: 'POST', url: `/v1/admin/bookings/${b.code}/approve`, headers: admin });
    expect(ap.statusCode).toBe(200);
    expect(ap.json().status).toBe('pending_payment');

    const view = (await t.app.inject({ url: `/v1/bookings/${b.code}?token=${b.accessToken}` })).json();
    expect(view.status).toBe('pending_payment');
    expect(view.paymentClientSecret).toMatch(/_secret_mock$/);

    // las fechas quedan retenidas: otra solicitud aprobada para las mismas fechas se rechaza
    const b2 = await requestVilla([51, 54]);
    const ap2 = await t.app.inject({ method: 'POST', url: `/v1/admin/bookings/${b2.code}/approve`, headers: admin });
    expect(ap2.statusCode).toBe(409);

    // el cliente paga (webhook) -> confirmada
    const intent = (await t.ctx.db.query.bookings.findFirst({ where: (x: any, { eq }: any) => eq(x.code, b.code) }))!.stripePaymentIntentId!;
    const { raw, sig } = t.signed({ id: 'evt_appr_1', type: 'payment.succeeded', intentId: intent, amountCents: view.totals.totalCents });
    await t.app.inject({ method: 'POST', url: '/v1/webhooks/payments', headers: { 'content-type': 'application/json', 'x-mock-signature': sig }, payload: raw });
    const done = (await t.app.inject({ url: `/v1/bookings/${b.code}?token=${b.accessToken}` })).json();
    expect(done.status).toBe('confirmed');
    expect((await pending('booking.approved')).length).toBeGreaterThanOrEqual(2); // email + whatsapp
  });

  it('declinar cancela la solicitud sin cobrar y avisa al cliente', async () => {
    const b = await requestVilla([70, 73]);
    const r = await t.app.inject({ method: 'POST', url: `/v1/admin/bookings/${b.code}/decline`, headers: admin, payload: { reason: 'Owner not available' } });
    expect(r.json().status).toBe('cancelled');
    expect((await pending('booking.declined')).length).toBe(1);
    // ya no se puede aprobar
    const again = await t.app.inject({ method: 'POST', url: `/v1/admin/bookings/${b.code}/approve`, headers: admin });
    expect(again.statusCode).toBe(409);
  });

  it('solo el admin puede aprobar', async () => {
    const b = await requestVilla([90, 92]);
    const r = await t.app.inject({ method: 'POST', url: `/v1/admin/bookings/${b.code}/approve` });
    expect(r.statusCode).toBe(401);
  });
});

describe('solicitud de experiencia', () => {
  it('también se aprueba y se cobra (sin bloquear villas)', async () => {
    const slug = ((await t.app.inject({ url: '/v1/experiences?limit=1' })).json().items[0]).slug;
    const r = (await t.app.inject({ method: 'POST', url: '/v1/experience-bookings', payload: { experienceSlug: slug, date: inDays(30), guests: 2, lead } })).json();
    const ap = await t.app.inject({ method: 'POST', url: `/v1/admin/bookings/${r.code}/approve`, headers: admin });
    expect(ap.statusCode).toBe(200);
    const view = (await t.app.inject({ url: `/v1/bookings/${r.code}?token=${r.accessToken}` })).json();
    expect(view.status).toBe('pending_payment');
    expect(view.paymentClientSecret).toBeTruthy();
  });
});

describe('panel interno', () => {
  it('sirve el panel sin indexar y con el JS propio (CSP del back lo permite)', async () => {
    const page = await t.app.inject({ url: '/admin-panel' });
    expect(page.statusCode).toBe(200);
    expect(page.headers['x-robots-tag']).toContain('noindex');
    expect(page.body).toContain('/admin-panel/admin.js');
    const js = await t.app.inject({ url: '/admin-panel/admin.js' });
    expect(js.headers['content-type']).toContain('javascript');
    expect(js.body).not.toMatch(/innerHTML/); // nada de HTML construido con datos de clientes
  });
});
