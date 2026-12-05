export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.pathname.startsWith('/api/')) {
    const origin = context.request.headers.get('Origin');
    if (origin && origin !== url.origin) return new Response('Origin refusée', {status:403});
  }
  return context.next();
}
