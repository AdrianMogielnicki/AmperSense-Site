export type Locale = 'en' | 'pl';

export const SITE = {
  name: 'AmperSense',
  fullName: 'AmperSense – IoT Controller',
  tagline: {
    en: 'Your ESP32. Your dashboard. Your control.',
    pl: 'Twój ESP32. Twój dashboard. Twoja kontrola.',
  },
  publisher: {
    name: 'AM Studio Labs',
    legalName: 'Adrian Mogielnicki (AM Studio Labs)',
    email: 'amstudio.labs@gmail.com',
    country: 'Poland',
  },
  app: {
    packageId: 'com.adrianmogielnicki.ampersense',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.adrianmogielnicki.ampersense',
    referenceVersion: '2.0.1+26',
    referenceTag: 'v2.0.1+26',
    referenceCommit: 'ee171796328f61cd45c363c36fa8abdafac90c94',
    platforms: ['Android'],
    protocols: ['Bluetooth Low Energy (BLE)', 'MQTT'],
    classicWidgetCount: 15,
    superWidgetCount: 6,
    smartPanelCount: 4,
    totalWidgetCount: 25,
    freeWidgetCount: 5,
  },
  legal: {
    privacyUrl: 'https://adrianmogielnicki.github.io/AmperSense/legal/privacy.html',
    termsUrl: 'https://adrianmogielnicki.github.io/AmperSense/legal/terms.html',
    version: '1.7',
    effectiveDate: '2026-11-29',
  },
  supportedBoards: [
    { name: 'ESP32', ble: true, mqtt: true, notes: { en: 'Classic dual-core Wi-Fi + BLE', pl: 'Klasyczny dwurdzeniowy Wi-Fi + BLE' } },
    { name: 'ESP32-S2', ble: false, mqtt: true, notes: { en: 'Wi-Fi / MQTT only (no BLE radio)', pl: 'Tylko Wi-Fi / MQTT (brak radia BLE)' } },
    { name: 'ESP32-S3', ble: true, mqtt: true, notes: { en: 'Wi-Fi + BLE 5.0', pl: 'Wi-Fi + BLE 5.0' } },
    { name: 'ESP32-C2', ble: true, mqtt: true, notes: { en: 'Compact RISC-V Wi-Fi + BLE', pl: 'Kompaktowy RISC-V Wi-Fi + BLE' } },
    { name: 'ESP32-C3', ble: true, mqtt: true, notes: { en: 'RISC-V Wi-Fi + BLE 5.0', pl: 'RISC-V Wi-Fi + BLE 5.0' } },
    { name: 'ESP32-C5', ble: true, mqtt: true, notes: { en: 'Dual-band Wi-Fi + BLE', pl: 'Dwuzakresowe Wi-Fi + BLE' } },
    { name: 'ESP32-C6', ble: true, mqtt: true, notes: { en: 'Wi-Fi 6 + BLE 5.0', pl: 'Wi-Fi 6 + BLE 5.0' } },
    { name: 'ESP32-H2', ble: true, mqtt: false, notes: { en: 'BLE only (no Wi-Fi / MQTT)', pl: 'Tylko BLE (brak Wi-Fi / MQTT)' } },
    { name: 'Other compatible ESP32 board', ble: true, mqtt: true, notes: { en: 'Arduino Core for ESP32 (BLE and/or Wi-Fi)', pl: 'Arduino Core dla ESP32 (BLE i/lub Wi-Fi)' } },
  ],
  docsUpdated: '2026-12-13',
} as const;

/**
 * Normalizes a path with the configured Astro BASE_URL so all internal links
 * work on both root custom domains (/) and GitHub Pages project paths (/repo/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}` || '/';
}

/**
 * Builds a locale-aware path. English lives at root (/...), Polish at /pl/...
 */
export function localePath(locale: Locale, path: string): string {
  const normalized = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  if (locale === 'pl') {
    return withBase(normalized === '/' ? '/pl/' : `/pl${normalized}`);
  }
  return withBase(normalized);
}

/**
 * Computes the alternate-language URL for the current Astro pathname.
 */
export function getAlternatePath(pathname: string, targetLocale: Locale): string {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  let rel = pathname;
  if (cleanBase && rel.startsWith(cleanBase)) {
    rel = rel.slice(cleanBase.length) || '/';
  }
  if (rel.startsWith('/pl/')) {
    rel = rel.slice(3) || '/';
  } else if (rel === '/pl') {
    rel = '/';
  }
  if (rel === '/404' || rel === '/404.html' || rel === '/404/') {
    rel = '/';
  }
  return localePath(targetLocale, rel);
}

export interface NavItem {
  label: string;
  href: string;
}

export function getMainNav(locale: Locale): NavItem[] {
  if (locale === 'pl') {
    return [
      { label: 'Funkcje', href: localePath('pl', '/features/') },
      { label: 'Widżety', href: localePath('pl', '/widgets/') },
      { label: 'Start', href: localePath('pl', '/getting-started/') },
      { label: 'Dokumentacja', href: localePath('pl', '/docs/') },
      { label: 'Poradniki', href: localePath('pl', '/tutorials/') },
      { label: 'BLE vs MQTT', href: localePath('pl', '/ble-vs-mqtt/') },
      { label: 'Cennik', href: localePath('pl', '/pricing/') },
    ];
  }
  return [
    { label: 'Features', href: localePath('en', '/features/') },
    { label: 'Widgets', href: localePath('en', '/widgets/') },
    { label: 'Getting Started', href: localePath('en', '/getting-started/') },
    { label: 'Docs', href: localePath('en', '/docs/') },
    { label: 'Tutorials', href: localePath('en', '/tutorials/') },
    { label: 'BLE vs MQTT', href: localePath('en', '/ble-vs-mqtt/') },
    { label: 'Pricing', href: localePath('en', '/pricing/') },
  ];
}

export const UI_TEXT = {
  en: {
    skipToContent: 'Skip to main content',
    getOnGooglePlay: 'Get it on Google Play',
    gettingStarted: 'Getting Started',
    readDocs: 'Read Documentation',
    exploreWidgets: 'Explore Widgets',
    freeBadge: 'Free',
    premiumBadge: 'Premium',
    classicCategory: 'Classic Widget',
    superCategory: 'Super Widget',
    smartPanelCategory: 'Smart Panel',
    searchPlaceholder: 'Search documentation...',
    menuToggle: 'Toggle navigation menu',
    onThisPage: 'On this page',
    previous: 'Previous',
    next: 'Next',
    copyCode: 'Copy',
    copied: 'Copied',
    lastUpdated: 'Documentation updated',
    publishedBy: 'Official documentation by AM Studio Labs',
    footerProduct: 'Product',
    footerResources: 'Documentation & Guides',
    footerTrust: 'Trust & Support',
    footerCopyright: 'AM Studio Labs (Adrian Mogielnicki). All rights reserved.',
  },
  pl: {
    skipToContent: 'Przejdź do głównej treści',
    getOnGooglePlay: 'Pobierz z Google Play',
    gettingStarted: 'Pierwsze kroki',
    readDocs: 'Czytaj dokumentację',
    exploreWidgets: 'Przeglądaj widżety',
    freeBadge: 'Free',
    premiumBadge: 'Premium',
    classicCategory: 'Widżet klasyczny',
    superCategory: 'Super Widget',
    smartPanelCategory: 'Smart Panel',
    searchPlaceholder: 'Szukaj w dokumentacji...',
    menuToggle: 'Otwórz lub zamknij menu nawigacji',
    onThisPage: 'Na tej stronie',
    previous: 'Poprzedni',
    next: 'Następny',
    copyCode: 'Kopiuj',
    copied: 'Skopiowano',
    lastUpdated: 'Aktualizacja dokumentacji',
    publishedBy: 'Oficjalna dokumentacja AM Studio Labs',
    footerProduct: 'Produkt',
    footerResources: 'Dokumentacja i poradniki',
    footerTrust: 'Prywatność i wsparcie',
    footerCopyright: 'AM Studio Labs (Adrian Mogielnicki). Wszelkie prawa zastrzeżone.',
  },
} as const;
