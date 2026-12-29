/* DocLAB · passaggio per i file degli archivi liberi
   RAZZIA lo usa solo quando un archivio non permette la lettura diretta dal browser.
   Accetta soltanto gli archivi elencati, solo in lettura, solo audio, video o JSON. */
const OK = [/(^|\.)archive\.org$/, /(^|\.)freesound\.org$/, /(^|\.)jamendo\.com$/, /^upload\.wikimedia\.org$/, /^commons\.wikimedia\.org$/, /^images-(api|assets)\.nasa\.gov$/, /^api\.openverse\.org$/];
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Range', 'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges' };
const no = (s, t) => new Response(t, { status: s, headers: { ...CORS, 'Content-Type': 'text/plain; charset=utf-8' } });
const good = u => u.protocol === 'https:' && !u.port && !u.username && OK.some(r => r.test(u.hostname));

export async function onRequest({ request }) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (request.method !== 'GET' && request.method !== 'HEAD') return no(405, 'Solo lettura');
  let u;
  try { u = new URL(new URL(request.url).searchParams.get('u')); } catch (e) { return no(400, 'Indirizzo mancante'); }
  const range = request.headers.get('Range');
  for (let i = 0; i < 5; i++) {
    if (!good(u)) return no(403, 'Archivio non ammesso');
    const r = await fetch(u.href, { method: request.method, redirect: 'manual', headers: { ...(range ? { Range: range } : {}), 'User-Agent': 'DocLAB-RAZZIA/1.0 (https://doclab.alessandro-temi.com)' } });
    if (r.status >= 300 && r.status < 400 && r.headers.get('Location')) { u = new URL(r.headers.get('Location'), u); if (u.protocol === 'http:') u.protocol = 'https:'; continue; }
    const t = r.headers.get('Content-Type') || '';
    if (r.ok && !/^(audio|video)\/|json|ogg|octet-stream/i.test(t)) return no(415, 'Non è un file audio o video');
    const h = new Headers(CORS);
    for (const k of ['Content-Type', 'Content-Length', 'Content-Range', 'Accept-Ranges', 'ETag', 'Last-Modified']) if (r.headers.get(k)) h.set(k, r.headers.get(k));
    h.set('Cache-Control', 'public, max-age=86400'); h.set('X-Content-Type-Options', 'nosniff');
    return new Response(r.body, { status: r.status, headers: h });
  }
  return no(508, 'Troppi rimandi');
}
