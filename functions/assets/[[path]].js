// Cloudflare Pages ignora "Range" y manda el video entero.
// Safari (iPhone y Mac) pide los videos por partes: aquí se le responde así.
export async function onRequestGet({ request, env, next }) {
  if (!new URL(request.url).pathname.endsWith('.mp4')) return next();

  const headers = new Headers(request.headers);
  headers.delete('range');
  headers.delete('if-range');
  const full = await env.ASSETS.fetch(new Request(request.url, { headers }));
  const out = new Headers(full.headers);
  out.set('accept-ranges', 'bytes');

  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range') || '');
  if (full.status !== 200 || !range || (!range[1] && !range[2]))
    return new Response(full.body, { status: full.status, headers: out });

  const data = await full.arrayBuffer(), size = data.byteLength;
  const start = range[1] ? +range[1] : Math.max(0, size - +range[2]);
  const end = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1;
  if (start > end) {
    out.set('content-range', `bytes */${size}`);
    out.delete('content-length');
    return new Response(null, { status: 416, headers: out });
  }
  out.set('content-range', `bytes ${start}-${end}/${size}`);
  out.set('content-length', String(end - start + 1));
  return new Response(data.slice(start, end + 1), { status: 206, headers: out });
}
