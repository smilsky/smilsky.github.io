import { defineMiddleware } from 'astro:middleware';
import { setExternalLinks } from './lib/external-links';

export const onRequest = defineMiddleware(async ({ url }, next) => {
  const response = await next();
  if (!response.body || !response.headers.get('content-type')?.startsWith('text/html')) {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(setExternalLinks(await response.text(), url), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
