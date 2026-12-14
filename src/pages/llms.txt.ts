import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, localePath, withBase } from '../data/site';
import { WIDGETS } from '../data/widgets';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') || 'https://adrianmogielnicki.github.io';
  const abs = (p: string) => new URL(p, origin).toString();

  const enDocs = (await getCollection('docs'))
    .filter((e) => e.id.startsWith('en/'))
    .sort((a, b) => a.data.order - b.data.order);
  const enTutorials = (await getCollection('tutorials'))
    .filter((e) => e.id.startsWith('en/'))
    .sort((a, b) => a.data.order - b.data.order);

  const plArticles = [...await getCollection('docs'), ...await getCollection('tutorials')]
    .filter(e => e.id.startsWith('pl/'))
    .sort((a,b) => a.data.order - b.data.order);
  const lines: string[] = [
    `# ${SITE.fullName}`,
    '',
    `> Official product website and technical documentation for ${SITE.fullName}, published by ${SITE.publisher.legalName}.`,
    '',
    `AmperSense is an offline-first Android application for creating custom IoT dashboards, monitoring sensor data, and controlling ESP32 microcontrollers over Bluetooth Low Energy (BLE) and MQTT. It includes 15 classic widgets (5 Free, 10 Premium), 10 Premium Super Widgets and Smart Panels, and a 4-step Arduino Code Generator for ESP32.`,
    '',
    '## Key Facts',
    `- Publisher: ${SITE.publisher.legalName}`,
    `- Contact: ${SITE.publisher.email}`,
    `- Platform: Android (Google Play: ${SITE.app.googlePlayUrl})`,
    `- Package ID: ${SITE.app.packageId}`,
    `- Documented reference build: ${SITE.app.referenceVersion} (tag ${SITE.app.referenceTag})`,
    `- Protocols: Bluetooth Low Energy (BLE GATT WRITE/NOTIFY) and MQTT (UTF-8 text payloads)`,
    `- Supported ESP32 boards in Code Generator: ESP32, ESP32-S2 (MQTT only), ESP32-S3, ESP32-C2, ESP32-C3, ESP32-C5, ESP32-C6, ESP32-H2 (BLE only), and other Arduino Core for ESP32 boards`,
    `- Free allows four active dashboards plus DEMO. Premium removes the dashboard limit. Only one communication session is active at a time.`,
    `- Privacy model: Local-first configuration, no AmperSense cloud, no user account, no ads. Premium billing and restoration use Google Play and RevenueCat.`,
    `- Known limitations: Standard builds do not run a Foreground Service keep-alive (no 24/7 background monitoring or push notifications). ESP32 firmware must implement Timer and Schedule handling. Optional CHS v1 RAM buffering holds up to 120 samples per series. AmperSense is available on Android via Google Play. The iOS version is coming soon to the App Store.`,
    '',
    '## Core Pages (English & Polish)',
    `- Home: ${abs(localePath('en', '/'))} (PL: ${abs(localePath('pl', '/'))})`,
    `- Features: ${abs(localePath('en', '/features/'))}`,
    `- Getting Started: ${abs(localePath('en', '/getting-started/'))}`,
    `- BLE vs MQTT: ${abs(localePath('en', '/ble-vs-mqtt/'))}`,
    `- Widget Catalog (25 widgets): ${abs(localePath('en', '/widgets/'))}`,
    `- Pricing (Free vs Premium): ${abs(localePath('en', '/pricing/'))}`,
    `- Privacy & Local Connectivity: ${abs(localePath('en', '/privacy-local-connectivity/'))}`,
    `- FAQ: ${abs(localePath('en', '/faq/'))}`,
    `- Support & Troubleshooting: ${abs(localePath('en', '/support/'))}`,
    `- Changelog: ${abs(localePath('en', '/changelog/'))}`,
    '',
    '## Documentation',
    ...enDocs.map((d) => {
      const slug = d.id.replace('en/', '');
      return `- [${d.data.title}](${abs(localePath('en', `/docs/${slug}/`))}): ${d.data.description}`;
    }),
    '',
    '## Widgets (25 Verified Types)',
    ...WIDGETS.map(
      (w) =>
        `- [${w.name}](${abs(localePath('en', `/widgets/${w.slug}/`))}) (${w.tier === 'free' ? 'Free' : 'Premium'}, ${w.direction}, ${w.channels} ch): ${w.shortDesc.en}`
    ),
    '',
    '## ESP32 Tutorials',
    ...enTutorials.map((t) => {
      const slug = t.id.replace('en/', '');
      return `- [${t.data.title}](${abs(localePath('en', `/tutorials/${slug}/`))}) [${t.data.protocol}]: ${t.data.description}`;
    }),
    '',
    '## Polska wersja strony',
    ...[['Funkcje','features'], ['Pierwsze kroki','getting-started'], ['BLE i MQTT','ble-vs-mqtt'],
        ['Cennik','pricing'], ['FAQ','faq'], ['Pomoc','support'], ['Prywatność','privacy-local-connectivity'],
        ['Historia zmian','changelog']].map(([label, slug]) => `- [${label}](${abs(localePath('pl', slug))})`),
    '',
    '## Dokumentacja i poradniki po polsku',
    ...plArticles.map(e => `- [${e.data.title}](${abs(localePath('pl', e.collection + '/' + e.id.slice(3)))}): ${e.data.description}`),
    '',
    '## Widżety',
    ...WIDGETS.map(w => `- [${w.name}](${abs(localePath('pl', '/widgets/' + w.slug))}): ${w.shortDesc.pl}`),
    '',
    '## Official External & Legal Links',
    `- Google Play: ${SITE.app.googlePlayUrl}`,
    `- Privacy Policy (v${SITE.legal.version}): ${SITE.legal.privacyUrl}`,
    `- Terms of Use (v${SITE.legal.version}): ${SITE.legal.termsUrl}`,
    `- Full plain-text documentation bundle: ${abs(withBase('/llms-full.txt'))}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
