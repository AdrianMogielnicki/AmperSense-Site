import type { Locale } from './site';

export interface ChangelogRelease {
  version: string;
  channel: 'reference' | 'production' | 'planned';
  date: string;
  tag?: string;
  summary: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    version: '2.0.1+26',
    channel: 'reference',
    date: '2026-12-13',
    tag: 'v2.0.1+26',
    summary: {
      en: 'Latest verified application reference build documented on this site. Check Google Play for the exact version currently rolled out to your region and device.',
      pl: 'Najnowszy zweryfikowany punkt odniesienia aplikacji udokumentowany na tej stronie. Dokładną wersję dostępną produkcyjnie dla Twojego regionu i urządzenia sprawdzisz w Google Play.',
    },
    highlights: {
      en: [
        '15 classic widgets (5 Free: Switch, Button, Gauge, Chart, LED Indicator; 10 Premium) plus 10 Premium Super Widgets & Smart Panels.',
        'Guided 4-step Arduino Code Generator supporting ESP32, ESP32-S2, ESP32-S3, ESP32-C2, ESP32-C3, ESP32-C5, ESP32-C6, ESP32-H2, and other compatible Arduino-ESP32 boards.',
        'Chart History Sync (CHS v1) with automatic ESP32 RAM ring buffering (up to 120 samples, 1 s–1 h interval) and SQLite history on Android.',
        'Optional RX Feedback ("Read current device state") on multi-channel control components in Super Widgets and Smart Panels.',
        'JSON configuration export and import covering dashboards, widgets, Super Widget components, and Generator projects.',
        'In-app Widget Guide with PDF export and built-in First Steps starter BLE projects (LED BLE, LED pulse, DHT11/DHT22 temperature, Servo control, Potentiometer readings).',
        'System, Light, and Dark appearance modes with 6 selectable accent color palettes and instant in-app language switching.',
      ],
      pl: [
        '15 widżetów klasycznych (5 Free: Switch, Button, Gauge, Chart, LED Indicator; 10 Premium) oraz 10 widżetów Premium z kategorii Super Widgets i Smart Panels.',
        '4-etapowy Generator kodu Arduino obsługujący ESP32, ESP32-S2, ESP32-S3, ESP32-C2, ESP32-C3, ESP32-C5, ESP32-C6, ESP32-H2 oraz inne kompatybilne płytki Arduino-ESP32.',
        'Chart History Sync (CHS v1) z automatycznym buforowaniem kołowym w RAM ESP32 (do 120 próbek, interwał 1 s – 1 h) oraz historią SQLite na Androidzie.',
        'Opcjonalny RX Feedback („Odczytuj bieżący stan urządzenia”) dla wielokanałowych kontrolek w Super Widgets i Smart Panels.',
        'Eksport i import konfiguracji JSON obejmujący dashboardy, widżety, komponenty Super Widgets oraz projekty Generatora.',
        'Wbudowany Przewodnik po widżetach z eksportem do PDF oraz sekcja Pierwsze kroki z gotowymi projektami startowymi BLE (LED BLE, impuls LED, temperatura DHT11/DHT22, sterowanie serwem, odczyt potencjometru).',
        'Motywy Systemowy, Jasny i Ciemny z 6 paletami kolorów akcentowych oraz natychmiastową zmianą języka w aplikacji.',
      ],
    },
  },
  {
    version: 'Google Play Production Channel',
    channel: 'production',
    date: 'Live',
    summary: {
      en: 'Public Android releases are distributed exclusively through Google Play under package ID com.adrianmogielnicki.ampersense. Release notes for each public rollout are published on the Google Play listing.',
      pl: 'Publiczne wydania na Androida są dystrybuowane wyłącznie poprzez Google Play (identyfikator pakietu com.adrianmogielnicki.ampersense). Informacje o zmianach dla każdego publicznego wdrożenia znajdują się na karcie aplikacji w Google Play.',
    },
    highlights: {
      en: [
        'Privacy Policy and Terms of Use updated to version 1.7 (effective 29 November 2026).',
        'Free core tier maintained with BLE and MQTT support and 5 essential widgets.',
      ],
      pl: [
        'Polityka prywatności i Regulamin w aktualnej wersji 1.7 (obowiązującej od 29 listopada 2026 r.).',
        'Darmowy plan Free z obsługą BLE i MQTT oraz 5 podstawowymi widżetami.',
      ],
    },
  },
];
