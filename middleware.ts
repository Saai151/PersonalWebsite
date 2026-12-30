import { next } from '@vercel/edge';

type BlogMetaEntry = {
  slug: string;
  title: string;
  excerpt: string;
};

function escapeHtmlAttr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

function escapeTitleText(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

/** Swaps the content of a tag index.html already has. `content` must be escaped. */
function setMeta(html: string, attr: 'name' | 'property', key: string, content: string): string {
  return html.replace(
    new RegExp(`<meta ${attr}="${key}" content="[^"]*"`),
    () => `<meta ${attr}="${key}" content="${content}"`
  );
}

export const config = {
  matcher: '/blog/:path*',
};

export default async function middleware(request: Request) {
  const url = new URL(request.url);
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts[0] !== 'blog' || parts.length < 2) {
    return next();
  }

  const slug = decodeURIComponent(parts[1] ?? '');
  if (!slug) {
    return next();
  }

  const metaRes = await fetch(new URL('/blog-meta.json', request.url));
  if (!metaRes.ok) {
    return next();
  }

  let entries: BlogMetaEntry[];
  try {
    entries = (await metaRes.json()) as BlogMetaEntry[];
  } catch {
    return next();
  }

  const post = entries.find((p) => p.slug === slug);
  if (!post) {
    return next();
  }

  const indexRes = await fetch(new URL('/', request.url));
  if (!indexRes.ok) {
    return next();
  }

  let html = await indexRes.text();

  const pageUrl = `${url.origin}${url.pathname}`;
  const description = escapeHtmlAttr(post.excerpt.replace(/\s+/g, ' ').trim());
  const ogTitle = escapeHtmlAttr(post.title);
  const titleText = escapeTitleText(post.title);

  html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${titleText} | Saai Arora</title>`);
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'property', 'og:type', 'article');
  html = setMeta(html, 'property', 'og:title', ogTitle);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'name', 'twitter:title', ogTitle);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = html.replace(
    '</head>',
    () => `  <meta property="og:url" content="${escapeHtmlAttr(pageUrl)}" />
    <link rel="canonical" href="${escapeHtmlAttr(pageUrl)}" />
  </head>`
  );

  const headers = new Headers(indexRes.headers);
  headers.set('Content-Type', 'text/html; charset=utf-8');

  return new Response(html, {
    status: 200,
    headers,
  });
}
