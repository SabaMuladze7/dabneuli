// Cloudflare Pages Function: dabneuli.pages.dev/api/eval
// Forwards an open answer to the AI scoring Worker from the server side, so the page
// can call its own address and needs no cross-site permission.
const WORKER = 'https://dabneuli-ai.sabamuladze7.workers.dev/';

export async function onRequestPost({ request }) {
  const body = await request.text();
  if (body.length > 5000) return new Response('{"error":"too large"}', { status: 413, headers: { 'Content-Type': 'application/json' } });
  try {
    const r = await fetch(WORKER, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Origin': 'https://sabamuladze7.github.io' },
      body,
    });
    return new Response(await r.text(), { status: r.status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  } catch (e) {
    return new Response('{"error":"proxy failed"}', { status: 502, headers: { 'Content-Type': 'application/json' } });
  }
}
