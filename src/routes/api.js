export async function handleApi(request, env) {
  const url = new URL(request.url);
  if (url.pathname === '/api/health' && request.method === 'GET') {
    return Response.json({ service: 'Shift API', status: 'ok', version: '0.1.0' });
  }
  return Response.json({ error: 'API route not implemented', path: url.pathname }, { status: 404 });
}
