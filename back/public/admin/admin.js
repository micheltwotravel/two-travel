// Panel mínimo: todo se pinta con textContent (nada de HTML con datos de clientes).
const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null)); return n; };
const usd = (c) => '$' + (c / 100).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const KEY = 'tt_admin_key';
const api = async (path, opts = {}) => {
  const r = await fetch('/v1/admin' + path, { ...opts, headers: { authorization: 'Bearer ' + sessionStorage.getItem(KEY), 'content-type': 'application/json' } });
  const body = r.status === 204 ? null : await r.json().catch(() => null);
  if (r.status === 401) { sessionStorage.removeItem(KEY); show(); throw new Error('Clave inválida'); }
  if (!r.ok) throw new Error(body?.error?.message ?? 'Error ' + r.status);
  return body;
};
const say = (t, err) => { const m = $('#msg'); m.textContent = t; m.className = err ? 'err' : ''; };
const act = async (fn, okMsg) => { try { await fn(); say(okMsg); await render(); } catch (e) { say(e.message, true); } };

const TABS = [['requested', 'Solicitudes'], ['pending_payment', 'Esperando pago'], ['confirmed', 'Confirmadas'], ['leads', 'Contactos']];
let tab = 'requested';

const table = (heads, rows) => el('table', {}, el('thead', {}, el('tr', {}, ...heads.map((h) => el('th', { textContent: h })))), el('tbody', {}, ...rows));
const btn = (label, cls, fn) => el('button', { className: 'btn ' + cls, textContent: label, onclick: fn });

async function render() {
  $('#tabs').replaceChildren(...TABS.map(([k, l]) => el('button', { className: k === tab ? 'on' : '', textContent: l, onclick: () => { tab = k; say(''); render(); } })));
  const v = $('#view'); v.replaceChildren(el('p', { className: 'muted', textContent: 'Cargando…' }));
  if (tab === 'leads') {
    const { items } = await api('/leads?limit=100');
    v.replaceChildren(table(['Fecha', 'Nombre', 'Contacto', 'Origen', 'Mensaje', 'Estado'], items.map((l) => el('tr', {},
      el('td', { textContent: new Date(l.createdAt).toLocaleString() }), el('td', { textContent: l.name ?? '' }),
      el('td', { textContent: [l.email, l.phone].filter(Boolean).join(' · ') }), el('td', { textContent: l.source }), el('td', { textContent: (l.message ?? '').slice(0, 140) }),
      el('td', {}, ...['new', 'contacted', 'won', 'lost'].map((st) => el('button', { className: 'btn' + (l.status === st ? ' ok' : ''), textContent: st, style: 'margin:0 3px 3px 0', onclick: () => act(() => api('/leads/' + l.id, { method: 'PATCH', body: JSON.stringify({ status: st }) }), 'Contacto actualizado') }))))))); 
    return;
  }
  const { items } = await api('/bookings?limit=100&status=' + tab);
  if (!items.length) { v.replaceChildren(el('p', { className: 'muted', textContent: 'Nada por aquí.' })); return; }
  v.replaceChildren(table(['Código', 'Cliente', 'Fechas', 'Huéspedes', 'Total', 'Acciones'], items.map((b) => el('tr', {},
    el('td', { textContent: b.code }), el('td', { textContent: b.leadName + ' · ' + b.leadEmail + (b.leadPhone ? ' · ' + b.leadPhone : '') }),
    el('td', { textContent: b.checkIn ? b.checkIn + ' → ' + b.checkOut : '—' }), el('td', { textContent: String(b.guests) }), el('td', { textContent: usd(b.totalCents) }),
    el('td', {}, ...(tab === 'requested' ? [
      btn('Aprobar y pedir pago', 'ok', () => confirm('¿Aprobar ' + b.code + '? Se retienen las fechas y se le envía el enlace de pago al cliente.') && act(() => api('/bookings/' + b.code + '/approve', { method: 'POST' }), 'Aprobada: el cliente recibirá el enlace de pago')),
      btn('Declinar', 'no', () => { const reason = prompt('Motivo (opcional, no se muestra al cliente):') ; if (reason !== null) act(() => api('/bookings/' + b.code + '/decline', { method: 'POST', body: JSON.stringify({ reason: reason || undefined }) }), 'Declinada: se avisó al cliente'); }),
    ] : tab === 'pending_payment' ? [el('span', { className: 'muted', textContent: 'Vence ' + (b.expiresAt ? new Date(b.expiresAt).toLocaleString() : '—') })] : []))))));
}

function show() {
  const authed = !!sessionStorage.getItem(KEY);
  $('#login').hidden = authed; $('#app').hidden = !authed;
  if (authed) render().catch((e) => say(e.message, true));
}
$('#go').onclick = () => { const k = $('#key').value.trim(); if (!k) return; sessionStorage.setItem(KEY, k); $('#key').value = ''; $('#lerr').textContent = ''; show(); };
$('#key').onkeydown = (e) => { if (e.key === 'Enter') $('#go').click(); };
$('#out').onclick = () => { sessionStorage.removeItem(KEY); show(); };
show();
