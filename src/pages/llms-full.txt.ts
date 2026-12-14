import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, localePath } from '../data/site';
import { WIDGETS } from '../data/widgets';
import { FAQ_ENTRIES } from '../data/faq';

export const GET: APIRoute = async ({ site }) => {
  const lines = [
    `# ${SITE.fullName} — English / Polski`,
    `${SITE.publisher.legalName} | ${SITE.app.referenceVersion} | ${SITE.docsUpdated}`,
    SITE.app.googlePlayUrl, SITE.legal.privacyUrl, SITE.legal.termsUrl,
  ];
  const docs = await getCollection('docs');
  const tutorials = await getCollection('tutorials');
  for (const locale of ['en', 'pl'] as const) {
    const url = (path: string) => new URL(localePath(locale, path), site).href;
    lines.push(locale === 'pl' ? '# Polski' : '# English');
    for (const [section, entries] of [['docs', docs], ['tutorials', tutorials]] as const) {
      for (const entry of entries.filter(e => e.id.startsWith(locale + '/')).sort((a,b) => a.data.order - b.data.order)) {
        const source = url('/' + section + '/' + entry.id.slice(3) + '/');
        const body = (entry.body || '').replace(/\]\((\.\.?\/[^)]+)\)/g,
          (_, path: string) => '](' + new URL(path, source).href + ')');
        lines.push('## ' + entry.data.title, source, entry.data.summary, body);
      }
    }
    lines.push(locale === 'pl' ? '## Widżety' : '## Widgets');
    for (const w of WIDGETS) {
      lines.push(`### ${w.name} (${w.tier} | ${w.direction})`, url('/widgets/' + w.slug),
        w.summary[locale], w.payloadExamples.join(', '), w.bleDetails[locale],
        w.mqttDetails[locale], w.reconnectBehavior[locale]);
    }
    lines.push('## FAQ', url('/faq/'));
    for (const f of FAQ_ENTRIES) lines.push('### ' + f.question[locale], f.answer[locale]);
  }
  return new Response(lines.join('\n\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
