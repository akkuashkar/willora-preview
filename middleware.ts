export const config = {
  runtime: 'nodejs',
  matcher: [
    '/',
    '/about',
    '/about/',
    '/services',
    '/services/',
    '/work',
    '/work/',
    '/approach',
    '/approach/',
    '/contact',
    '/contact/',
  ],
};

export default async function middleware(request: Request) {
  const url = new URL(request.url);
  const path = url.pathname === '/' ? '/' : url.pathname.replace(/\/+$/, '');
  const tag = `<meta property="og:url" content="${url.origin}${path}" />`;
  const response = await fetch(new URL('/index.html', url.origin));
  const html = await response.text();
  const body = html.includes('property="og:url"')
    ? html.replace(/<meta property="og:url"[^>]*>/, tag)
    : html.replace('</title>', `</title>\n${tag}`);
  return new Response(body, {
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}
