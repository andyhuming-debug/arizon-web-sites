import type { APIRoute } from 'astro';
import { currentSite } from '../config/sites';

export const GET: APIRoute = () => {
  const body = `User-agent: *
Allow: /
Disallow: /leads-admin
Disallow: /sales-admin
Disallow: /admin

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Baiduspider
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${currentSite.url}/sitemap-index.xml
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
