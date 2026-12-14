import type { APIRoute } from 'astro';
import { withBase } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') || 'https://adrianmogielnicki.github.io';
  const sitemapUrl = new URL(withBase('/sitemap-index.xml'), origin).toString();

  const body = `# AmperSense Official Website & Documentation — robots.txt
# Search engines and answer-engine retrieval crawlers are permitted to index public product pages and documentation.

User-agent: *
Allow: /

# Search & AI search-retrieval crawlers (explicitly allowed for discovery and citation)
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

# ---------------------------------------------------------------------------
# AI Model Training Crawlers — Owner Policy Decision Required
# Review with AM Studio Labs before enabling or restricting training crawlers.
# To disallow model training while keeping search indexing active, uncomment:
#
# User-agent: GPTBot
# Disallow: /
#
# User-agent: Google-Extended
# Disallow: /
#
# User-agent: ClaudeBot
# Disallow: /
#
# User-agent: CCBot
# Disallow: /
# ---------------------------------------------------------------------------

Sitemap: ${sitemapUrl}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
