import type { Locale } from './site';
import type { ScreenshotKey } from './screenshots';

export type WidgetCategory = 'classic' | 'super' | 'smart-panel';
export type WidgetTier = 'free' | 'premium';
export type WidgetDirection = 'TX' | 'RX' | 'Bidirectional';

export interface WidgetParam {
  name: string;
  required: boolean;
  description: Record<Locale, string>;
}

export interface WidgetSpec {
  slug: string;
  name: string;
  category: WidgetCategory;
  tier: WidgetTier;
  direction: WidgetDirection;
  channels: number;
  supportsRxFeedback?: boolean;
  screenshot: ScreenshotKey;
  shortDesc: Record<Locale, string>;
  summary: Record<Locale, string>;
  useCases: Record<Locale, string[]>;
  bleDetails: Record<Locale, string>;
  mqttDetails: Record<Locale, string>;
  payloadFormat: Record<Locale, string>;
  payloadExamples: string[];
  params: WidgetParam[];
  reconnectBehavior: Record<Locale, string>;
  multiChannelNote?: Record<Locale, string>;
  setupSteps: Record<Locale, string[]>;
  esp32Snippet: string;
  snippetNote: Record<Locale, string>;
  relatedTutorials: string[];
}

export const WIDGETS: WidgetSpec[] = [
  // ========================
  // FREE CLASSIC WIDGETS (5)
  // ========================
  {
    slug: 'switch',
    name: 'Switch',
    category: 'classic',
    tier: 'free',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsFreePlan',
    shortDesc: {
      en: 'Controls a binary ON/OFF state on the microcontroller.',
      pl: 'Steruje dwustanowym przełącznikiem ON/OFF na mikrokontrolerze.',
    },
    summary: {
      en: 'Switch is a Free sending (TX) widget that toggles between ON and OFF states and transmits UTF-8 text ("ON" or "OFF") over BLE WRITE or an MQTT write topic.',
      pl: 'Switch to darmowy widżet wysyłający (TX), który przełącza stan między ON i OFF oraz przesyła tekst UTF-8 („ON” lub „OFF”) przez charakterystykę BLE WRITE lub topik zapisu MQTT.',
    },
    useCases: {
      en: ['Relay module switching', 'Ventilation fan or pump power toggle', 'LED strip or status output control', 'Enabling/disabling a firmware mode'],
      pl: ['Sterowanie modułem przekaźnika', 'Włączanie i wyłączanie wentylatora lub pompy', 'Sterowanie diodą LED lub wyjściem cyfrowym', 'Włączanie/wyłączanie trybu pracy firmware'],
    },
    bleDetails: {
      en: 'Uses a single BLE GATT characteristic with the WRITE property. The app writes UTF-8 "ON" or "OFF".',
      pl: 'Korzysta z jednej charakterystyki BLE GATT z właściwością WRITE. Aplikacja zapisuje tekst UTF-8 „ON” lub „OFF”.',
    },
    mqttDetails: {
      en: 'Publishes "ON" or "OFF" to the configured write topic (for example {baseTopic}/switch/set).',
      pl: 'Publikuje „ON” lub „OFF” na skonfigurowany topik zapisu (np. {baseTopic}/switch/set).',
    },
    payloadFormat: {
      en: 'UTF-8 text string: "ON" or "OFF". The app stores the switch state locally; the ESP32 receives the text payload.',
      pl: 'Tekst UTF-8: „ON” lub „OFF”. Aplikacja zapamiętuje stan przełącznika lokalnie; ESP32 otrzymuje komendę tekstową.',
    },
    payloadExamples: ['ON', 'OFF'],
    params: [
      { name: 'Name', required: true, description: { en: 'Tile label shown on the dashboard.', pl: 'Nazwa kafelka widoczna na dashboardzie.' } },
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic (.../set) or BLE WRITE characteristic UUID.', pl: 'Topik publikacji MQTT (.../set) lub UUID charakterystyki BLE WRITE.' } },
      { name: 'GPIO pin (Generator)', required: true, description: { en: 'Required output GPIO for a classic Switch in the Generator.', pl: 'W Generatorze klasyczny Switch wymaga wskazania wyjściowego GPIO.' } },
    ],
    reconnectBehavior: {
      en: 'After reconnecting to BLE or MQTT, AmperSense replays the last saved Switch state automatically.',
      pl: 'Po ponownym połączeniu BLE lub MQTT AmperSense automatycznie wysyła ostatni zapisany stan przełącznika.',
    },
    setupSteps: {
      en: [
        'Add a Switch widget from the Free plan catalog.',
        'Assign a unique MQTT write topic (e.g. ampersense/home/fan/set) or BLE WRITE characteristic UUID.',
        'In your ESP32 firmware, compare the incoming UTF-8 payload against "ON" and "OFF" and drive the target GPIO.',
      ],
      pl: [
        'Dodaj widżet Switch z katalogu planu Free.',
        'Przypisz unikalny topik zapisu MQTT (np. ampersense/home/fan/set) lub UUID charakterystyki BLE WRITE.',
        'W firmware ESP32 porównaj odebrany ciąg UTF-8 z „ON” i „OFF” oraz wysteruj wybrany pin GPIO.',
      ],
    },
    esp32Snippet: `// Reference handler for Switch payload (UTF-8)
void handleSwitchPayload(const String& payload, int gpioPin) {
  if (payload == "ON") {
    digitalWrite(gpioPin, HIGH);
  } else if (payload == "OFF") {
    digitalWrite(gpioPin, LOW);
  }
}`,
    snippetNote: {
      en: 'Illustrative handler snippet. Use the in-app Arduino Code Generator for a complete board-specific BLE or MQTT sketch.',
      pl: 'Przykładowy fragment obsługi komendy. Użyj wbudowanego Generatora kodu Arduino, aby uzyskać kompletny szkic BLE lub MQTT dla swojej płytki.',
    },
    relatedTutorials: ['esp32-led-bluetooth-control', 'esp32-relay-control', 'control-esp32-from-android-phone'],
  },
  {
    slug: 'button',
    name: 'Button',
    category: 'classic',
    tier: 'free',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsFreePlan',
    shortDesc: {
      en: 'Sends a one-shot text command when pressed.',
      pl: 'Wysyła jednorazową komendę tekstową po naciśnięciu.',
    },
    summary: {
      en: 'Button is a Free sending (TX) widget for momentary actions such as START, RESET, PING, or triggering a single watering pulse. Unlike Switch, it is never replayed on reconnect.',
      pl: 'Button to darmowy widżet wysyłający (TX) do akcji chwilowych, takich jak START, RESET, PING lub uruchomienie pojedynczego impulsu. W przeciwieństwie do Switcha nigdy nie powtarza komendy po ponownym połączeniu.',
    },
    useCases: {
      en: ['Triggering a one-off watering or dosing pulse', 'Sending PING or STATUS diagnostics', 'Software reboot / RESET trigger', 'Starting a calibration routine'],
      pl: ['Wyzwolenie jednorazowego podlewania lub impulsu', 'Wysłanie komendy diagnostycznej PING lub STATUS', 'Programowy restart / komenda RESET', 'Uruchomienie procedury kalibracji'],
    },
    bleDetails: {
      en: 'Writes the configured UTF-8 command string to a BLE WRITE characteristic when tapped.',
      pl: 'Zapisuje skonfigurowaną komendę UTF-8 do charakterystyki BLE WRITE po naciśnięciu przycisku.',
    },
    mqttDetails: {
      en: 'Publishes the configured command string to the write topic (e.g. {baseTopic}/button/set) on tap.',
      pl: 'Publikuje skonfigurowaną komendę na topik zapisu (np. {baseTopic}/button/set) po naciśnięciu.',
    },
    payloadFormat: {
      en: 'Any configured UTF-8 command string (e.g. "START", "RESET", "PING", "BLINK").',
      pl: 'Dowolna skonfigurowana komenda tekstowa UTF-8 (np. „START”, „RESET”, „PING”, „BLINK”).',
    },
    payloadExamples: ['START', 'RESET', 'PING', 'BLINK'],
    params: [
      { name: 'Name', required: true, description: { en: 'Tile label on the dashboard.', pl: 'Nazwa kafelka na dashboardzie.' } },
      { name: 'Command text', required: true, description: { en: 'Exact UTF-8 string sent on every tap.', pl: 'Dokładny tekst UTF-8 wysyłany przy każdym kliknięciu.' } },
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE characteristic UUID.', pl: 'Topik MQTT lub UUID charakterystyki BLE WRITE.' } },
    ],
    reconnectBehavior: {
      en: 'Does NOT replay its command after reconnect. Commands are only sent when you actively tap the button.',
      pl: 'NIE powtarza komendy po ponownym połączeniu. Polecenie jest wysyłane wyłącznie po świadomym naciśnięciu przycisku.',
    },
    setupSteps: {
      en: [
        'Add a Button widget and set the exact Command text (for example "PING" or "BLINK").',
        'Set the MQTT write topic or BLE WRITE UUID.',
        'Handle the exact command string in your ESP32 callback.',
      ],
      pl: [
        'Dodaj widżet Button i wpisz dokładny tekst komendy (np. „PING” lub „BLINK”).',
        'Skonfiguruj topik zapisu MQTT lub UUID charakterystyki BLE WRITE.',
        'Obsłuż dokładnie ten ciąg znaków w callbacku ESP32.',
      ],
    },
    esp32Snippet: `// Reference handler for Button one-shot command
void handleButtonCommand(const String& payload) {
  if (payload == "BLINK") {
    digitalWrite(LED_BUILTIN, HIGH);
    delay(200);
    digitalWrite(LED_BUILTIN, LOW);
  }
}`,
    snippetNote: {
      en: 'Illustrative snippet. Avoid blocking delay() in production MQTT/BLE loops; use millis() timers or generated sketches.',
      pl: 'Fragment poglądowy. W docelowych pętlach BLE/MQTT unikaj blokującego delay() — użyj millis() lub wygenerowanego szkicu.',
    },
    relatedTutorials: ['esp32-led-bluetooth-control', 'esp32-bluetooth-le-dashboard'],
  },
  {
    slug: 'gauge',
    name: 'Gauge',
    category: 'classic',
    tier: 'free',
    direction: 'RX',
    channels: 1,
    screenshot: 'widgetsFreePlan',
    shortDesc: {
      en: 'Displays a received numeric measurement on a radial arc.',
      pl: 'Wyświetla odebrany pomiar liczbowy na łukowym wskaźniku.',
    },
    summary: {
      en: 'Gauge is a Free receiving (RX) widget that parses UTF-8 numeric strings (such as "23.5" or "80") and renders them against a configured min–max range with an optional UI-only unit label.',
      pl: 'Gauge to darmowy widżet odbierający (RX), który parsuje tekstowe liczby UTF-8 (np. „23.5” lub „80”) i wyświetla je w skonfigurowanym zakresie min–max z opcjonalną jednostką.',
    },
    useCases: {
      en: ['Temperature readout (°C)', 'Humidity percentage (%)', 'Battery voltage (V) or ADC reading', 'Water tank level or pressure'],
      pl: ['Odczyt temperatury (°C)', 'Wilgotność względna (%)', 'Napięcie akumulatora (V) lub odczyt ADC', 'Poziom wody w zbiorniku lub ciśnienie'],
    },
    bleDetails: {
      en: 'Subscribes to a BLE GATT characteristic exposing NOTIFY (and optionally READ). Without NOTIFY, live push updates will not arrive.',
      pl: 'Subskrybuje charakterystykę BLE GATT z właściwością NOTIFY (i opcjonalnie READ). Bez NOTIFY widżet nie otrzyma aktualizacji push.',
    },
    mqttDetails: {
      en: 'Reads UTF-8 numeric values published by the ESP32 on the configured read topic (e.g. {baseTopic}/gauge/state).',
      pl: 'Odczytuje wartości liczbowe UTF-8 publikowane przez ESP32 na skonfigurowany topik odczytu (np. {baseTopic}/gauge/state).',
    },
    payloadFormat: {
      en: 'Plain UTF-8 numeric string (e.g. "23.5", "80", "0"). Non-numeric payloads are ignored and do not update the Gauge.',
      pl: 'Czysty ciąg liczbowy UTF-8 (np. „23.5”, „80”, „0”). Dane nieliczbowe są ignorowane i nie aktualizują wskaźnika.',
    },
    payloadExamples: ['23.5', '80', '0'],
    params: [
      { name: 'Min / Max', required: true, description: { en: 'Lower and upper bounds of the radial gauge arc.', pl: 'Dolna i górna granica zakresu wskaźnika.' } },
      { name: 'Unit', required: false, description: { en: 'Optional UI-only suffix (e.g. °C, %, V). Never send the unit inside the payload.', pl: 'Opcjonalna jednostka wyświetlana tylko w UI (np. °C, %, V). Nie dołączaj jej do payloadu.' } },
      { name: 'Read topic / NOTIFY UUID', required: true, description: { en: 'MQTT read topic (.../state) or BLE NOTIFY/READ characteristic UUID.', pl: 'Topik odczytu MQTT (.../state) lub UUID charakterystyki BLE NOTIFY/READ.' } },
    ],
    reconnectBehavior: {
      en: 'Receiving widget: waits for the next BLE notify or MQTT publish from the ESP32.',
      pl: 'Widżet odbierający: po ponownym połączeniu oczekuje na kolejne powiadomienie BLE NOTIFY lub publikację MQTT.',
    },
    setupSteps: {
      en: [
        'Add a Gauge widget and configure Min, Max, and an optional Unit (e.g. 10 to 40, °C).',
        'Set the MQTT read topic or BLE NOTIFY/READ characteristic UUID.',
        'Convert your sensor reading on ESP32 using String(value, 1) before publishing or notifying.',
      ],
      pl: [
        'Dodaj widżet Gauge i ustaw Min, Max oraz opcjonalną jednostkę (np. 10 do 40, °C).',
        'Ustaw topik odczytu MQTT lub UUID charakterystyki BLE NOTIFY/READ.',
        'Na ESP32 zamień pomiar na tekst przez String(value, 1) przed wysłaniem.',
      ],
    },
    esp32Snippet: `// Reference: publish numeric Gauge reading as UTF-8 text
float tempC = 23.5f;
String payload = String(tempC, 1); // "23.5" — do NOT append "°C"
// MQTT: mqtt.publish("ampersense/room/temp/state", payload.c_str());
// BLE:  pGaugeChar->setValue(payload.c_str()); pGaugeChar->notify();`,
    snippetNote: {
      en: 'Always send raw numeric text without units; configure the unit in the widget settings.',
      pl: 'Zawsze wysyłaj samą liczbę bez jednostki — jednostkę ustaw w konfiguracji widżetu.',
    },
    relatedTutorials: ['esp32-temperature-humidity-monitoring', 'esp32-bluetooth-le-dashboard', 'esp32-mqtt-dashboard'],
  },
  {
    slug: 'chart',
    name: 'Chart',
    category: 'classic',
    tier: 'free',
    direction: 'RX',
    channels: 1,
    screenshot: 'widgetsFreePlan',
    shortDesc: {
      en: 'Plots numeric measurement history over time with optional ESP32 RAM buffering (CHS v1).',
      pl: 'Rysuje historię pomiarów liczbowych w czasie z opcjonalnym buforowaniem w RAM ESP32 (CHS v1).',
    },
    summary: {
      en: 'Chart is a Free full-width panoramic receiving (RX) widget that stores up to 120 valid samples in local SQLite and supports Chart History Sync (CHS v1) to recover samples buffered in ESP32 RAM while disconnected.',
      pl: 'Chart to darmowy, pełnoszerokościowy widżet odbierający (RX), który przechowuje do 120 próbek w lokalnej bazie SQLite i obsługuje Chart History Sync (CHS v1) do odzyskiwania próbek z bufora RAM ESP32 po rozłączeniu.',
    },
    useCases: {
      en: ['Temperature or humidity trends over time', 'Greenhouse climate logging', 'Smoker / chamber thermal profile tracking', 'Battery discharge curve monitoring'],
      pl: ['Trendy temperatury i wilgotności w czasie', 'Monitorowanie klimatu w szklarni', 'Śledzenie profilu temperatury w wędzarni lub komorze', 'Obserwacja krzywej rozładowania baterii'],
    },
    bleDetails: {
      en: 'Uses a NOTIFY/READ characteristic for live samples. When CHS v1 buffering is enabled in the Generator, a dedicated BLE history characteristic handles AS1| HELLO/SYNC/ACK frames.',
      pl: 'Korzysta z charakterystyki NOTIFY/READ dla próbek na żywo. Przy włączonym buforowaniu CHS v1 Generator tworzy dedykowaną charakterystykę historii dla ramek AS1| HELLO/SYNC/ACK.',
    },
    mqttDetails: {
      en: 'Receives live samples on the read topic. With CHS v1 enabled, uses .../hist/cmd and .../hist/data topics for history synchronization.',
      pl: 'Odbiera próbki na żywo z topiku odczytu. Z włączonym CHS v1 korzysta z topików .../hist/cmd oraz .../hist/data do synchronizacji historii.',
    },
    payloadFormat: {
      en: 'UTF-8 numeric string (e.g. "12.1", "12.4", "13.0"). Non-numeric values, NaN, and Infinity are skipped. Y-axis auto-scales automatically.',
      pl: 'Liczba w UTF-8 (np. „12.1”, „12.4”, „13.0”). Wartości nieliczbowe, NaN oraz Infinity są pomijane. Oś Y skaluje się automatycznie.',
    },
    payloadExamples: ['12.1', '12.4', '13.0'],
    params: [
      { name: 'Unit', required: false, description: { en: 'Optional UI-only unit shown next to the latest value (editable after creation).', pl: 'Opcjonalna jednostka obok ostatniej wartości (edytowalna po utworzeniu).' } },
      { name: 'X-axis mode', required: false, description: { en: 'Sequential (equal spacing by sample order) or Realtime (spacing by timestamps).', pl: 'Sekwencyjny (równe odstępy wg kolejności) lub czasu rzeczywistego (wg znaczników czasu).' } },
      { name: 'ESP32 Buffering (CHS v1)', required: false, description: { en: 'Generator option (default ON for new Charts): RAM ring buffer up to 120 samples, interval 1 s–1 h (default 60 s).', pl: 'Opcja Generatora (domyślnie WŁ. dla nowych wykresów): bufor kołowy RAM do 120 próbek, interwał 1 s–1 h (domyślnie 60 s).' } },
    ],
    reconnectBehavior: {
      en: 'Stores up to 120 samples in local SQLite across app restarts. With CHS v1 firmware, recovers unsynced ESP32 RAM samples on reconnect (best-effort; ESP32 reboot clears unsynced RAM).',
      pl: 'Zachowuje do 120 próbek w lokalnej bazie SQLite między uruchomieniami aplikacji. Z firmware CHS v1 odzyskuje próbki z RAM ESP32 po ponownym połączeniu (best-effort; restart ESP32 czyści niezsynchronizowany RAM).',
    },
    setupSteps: {
      en: [
        'Add a Chart widget (Free) and set an optional unit label.',
        'For automatic offline buffering, create the project via the Arduino Code Generator with "Automatic measurement buffering on ESP32" enabled.',
        'Select a sampling interval (1 s–1 h; 60 s default; 1 s for quick testing) and flash the generated sketch.',
      ],
      pl: [
        'Dodaj widżet Chart (Free) i ustaw opcjonalną jednostkę.',
        'Aby uzyskać automatyczne buforowanie podczas nieobecności telefonu, utwórz projekt w Generatorze z włączoną opcją „Automatyczne buforowanie pomiarów na ESP32”.',
        'Wybierz interwał próbkowania (1 s – 1 h; domyślnie 60 s; 1 s do testów) i wgraj wygenerowany szkic.',
      ],
    },
    esp32Snippet: `// Live sample publish (UTF-8). For CHS v1 RAM ring buffer + AS1| frames,
// use the in-app Arduino Code Generator with buffering enabled.
float tempC = 24.7f;
String sample = String(tempC, 1); // "24.7"
// Publish to read topic or notify BLE characteristic`,
    snippetNote: {
      en: 'CHS v1 history sync requires newly generated firmware from the AmperSense Code Generator.',
      pl: 'Synchronizacja historii CHS v1 wymaga firmware wygenerowanego przez Generator kodu AmperSense.',
    },
    relatedTutorials: ['esp32-visualize-data-chart', 'esp32-temperature-humidity-monitoring', 'esp32-greenhouse-monitoring'],
  },
  {
    slug: 'led-indicator',
    name: 'LED Indicator',
    category: 'classic',
    tier: 'free',
    direction: 'RX',
    channels: 1,
    screenshot: 'widgetsFreePlan',
    shortDesc: {
      en: 'Maps incoming text statuses to colored indicator states (Green, Red, Orange, Grey).',
      pl: 'Mapuje odebrane teksty statusu na kolory diody (zielony, czerwony, pomarańczowy, szary).',
    },
    summary: {
      en: 'LED Indicator is a Free receiving (RX) widget that translates case-insensitive text payloads into clear status colors: Green (ON/1/TRUE/OK), Red (OFF/0/FALSE), Orange (ERROR/ERR/FAIL), and Grey for other values.',
      pl: 'LED Indicator to darmowy widżet odbierający (RX), który zamienia teksty statusu (bez rozróżniania wielkości liter) na kolory: zielony (ON/1/TRUE/OK), czerwony (OFF/0/FALSE), pomarańczowy (ERROR/ERR/FAIL) i szary dla pozostałych wartości.',
    },
    useCases: {
      en: ['Confirming pump or relay state', 'Sensor fault or error warning indicator', 'Door/float switch binary status', 'Firmware heartbeat or readiness indicator'],
      pl: ['Potwierdzenie stanu pompy lub przekaźnika', 'Sygnalizacja błędu czujnika (ERROR/FAIL)', 'Stan czujnika kontaktronowego lub pływakowego', 'Wskaźnik gotowości firmware'],
    },
    bleDetails: {
      en: 'Receives UTF-8 status strings from a BLE NOTIFY/READ characteristic.',
      pl: 'Odbiera teksty statusu UTF-8 z charakterystyki BLE NOTIFY/READ.',
    },
    mqttDetails: {
      en: 'Receives UTF-8 status strings published on the configured MQTT read topic.',
      pl: 'Odbiera teksty statusu UTF-8 publikowane na skonfigurowany topik odczytu MQTT.',
    },
    payloadFormat: {
      en: 'Case-insensitive UTF-8 string. Green: ON, 1, TRUE, OK. Red: OFF, 0, FALSE. Orange: ERROR, ERR, FAIL. Grey: any other text. Empty value displays "-".',
      pl: 'Tekst UTF-8 (bez rozróżniania wielkości liter). Zielony: ON, 1, TRUE, OK. Czerwony: OFF, 0, FALSE. Pomarańczowy: ERROR, ERR, FAIL. Szary: inne wartości. Pusty stan wyświetla „-”.',
    },
    payloadExamples: ['ON', 'OFF', 'ERROR', '1'],
    params: [
      { name: 'Read topic / NOTIFY UUID', required: true, description: { en: 'MQTT read topic or BLE NOTIFY/READ characteristic UUID.', pl: 'Topik odczytu MQTT lub UUID charakterystyki BLE NOTIFY/READ.' } },
      { name: 'Unit', required: false, description: { en: 'Optional UI-only label (not part of the payload).', pl: 'Opcjonalna etykieta UI (nie jest częścią payloadu).' } },
    ],
    reconnectBehavior: {
      en: 'Waits for the next BLE notify or MQTT message after reconnect.',
      pl: 'Po ponownym połączeniu czeka na kolejne powiadomienie BLE lub wiadomość MQTT.',
    },
    setupSteps: {
      en: [
        'Add an LED Indicator widget and assign its read topic or BLE NOTIFY UUID.',
        'Publish "ON", "OFF", "OK", or "ERROR" from the ESP32 whenever the monitored state changes.',
      ],
      pl: [
        'Dodaj widżet LED Indicator i przypisz topik odczytu lub UUID BLE NOTIFY.',
        'Wysyłaj „ON”, „OFF”, „OK” lub „ERROR” z ESP32 przy każdej zmianie monitorowanego stanu.',
      ],
    },
    esp32Snippet: `// Reference: report hardware status to LED Indicator
void reportPumpState(bool running, bool fault) {
  const char* state = fault ? "ERROR" : (running ? "ON" : "OFF");
  // MQTT: mqtt.publish("ampersense/garden/pump/state", state);
}`,
    snippetNote: {
      en: 'Matching is case-insensitive, so "ok", "OK", and "1" all render Green.',
      pl: 'Porównanie nie rozróżnia wielkości liter, więc „ok”, „OK” oraz „1” wyświetlą kolor zielony.',
    },
    relatedTutorials: ['esp32-led-bluetooth-control', 'esp32-relay-control'],
  },

  // ============================
  // PREMIUM CLASSIC WIDGETS (10)
  // ============================
  {
    slug: 'slider',
    name: 'Slider',
    category: 'classic',
    tier: 'premium',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsPremium1',
    shortDesc: {
      en: 'Controls an integer value smoothly within a configured min–max range.',
      pl: 'Płynnie reguluje wartość całkowitą w skonfigurowanym zakresie min–max.',
    },
    summary: {
      en: 'Slider is a Premium sending (TX) widget that transmits an integer within a configurable min–max range (default 0–100) as UTF-8 text — ideal for PWM brightness, fan speed, or servo angles.',
      pl: 'Slider to widżet wysyłający Premium (TX), który przesyła liczbę całkowitą z zakresu min–max (domyślnie 0–100) jako tekst UTF-8 — idealny do jasności PWM, prędkości wentylatora lub kąta serwa.',
    },
    useCases: {
      en: ['LED PWM dimming (0–100% or 0–255)', 'DC fan speed control', 'Servo angle positioning (0–180°)', 'Proportional valve or damper setting'],
      pl: ['Ściemnianie LED przez PWM (0–100% lub 0–255)', 'Regulacja prędkości wentylatora DC', 'Ustawianie kąta serwa (0–180°)', 'Sterowanie przepustnicą lub zaworem proporcjonalnym'],
    },
    bleDetails: {
      en: 'Writes integer UTF-8 strings (e.g. "42") to a BLE WRITE characteristic.',
      pl: 'Zapisuje całkowitoliczbowe teksty UTF-8 (np. „42”) do charakterystyki BLE WRITE.',
    },
    mqttDetails: {
      en: 'Publishes integer UTF-8 strings to the configured MQTT write topic.',
      pl: 'Publikuje całkowitoliczbowe teksty UTF-8 na skonfigurowany topik zapisu MQTT.',
    },
    payloadFormat: {
      en: 'Integer as UTF-8 string within min–max (default 0–100). Unit is UI-only.',
      pl: 'Liczba całkowita jako tekst UTF-8 w zakresie min–max (domyślnie 0–100). Jednostka dotyczy tylko UI.',
    },
    payloadExamples: ['0', '42', '100'],
    params: [
      { name: 'Min / Max', required: true, description: { en: 'Integer slider bounds (default 0–100).', pl: 'Granice zakresu suwaka (domyślnie 0–100).' } },
      { name: 'Unit', required: false, description: { en: 'Optional UI-only unit (e.g. %, °C, °).', pl: 'Opcjonalna jednostka UI (np. %, °C, °).' } },
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE UUID.', pl: 'Topik MQTT lub UUID BLE WRITE.' } },
    ],
    reconnectBehavior: {
      en: 'After reconnect, AmperSense automatically resends the last saved Slider value.',
      pl: 'Po ponownym połączeniu AmperSense automatycznie wysyła ostatnią zapisaną wartość suwaka.',
    },
    setupSteps: {
      en: [
        'Add a Slider widget (Premium) and configure Min, Max, and optional Unit.',
        'Parse payload.toInt() on the ESP32 and map it to ledcWrite() or servo.write().',
      ],
      pl: [
        'Dodaj widżet Slider (Premium) oraz ustaw Min, Max i opcjonalną jednostkę.',
        'Na ESP32 sparsuj payload.toInt() i przekaż go do ledcWrite() lub servo.write().',
      ],
    },
    esp32Snippet: `// Reference: apply Slider percentage (0..100) to 8-bit PWM
void handleSliderPayload(const String& payload, int pwmPin) {
  int pct = constrain(payload.toInt(), 0, 100);
  int duty = map(pct, 0, 100, 0, 255);
  analogWrite(pwmPin, duty);
}`,
    snippetNote: {
      en: 'Clamp received values with constrain() on the ESP32 to guard against out-of-range inputs.',
      pl: 'Zabezpieczaj odebrane wartości funkcją constrain() na ESP32 przed przekroczeniem zakresu.',
    },
    relatedTutorials: ['control-esp32-from-android-phone', 'esp32-multi-channel-dashboard'],
  },
  {
    slug: 'numeric-stepper',
    name: 'Numeric Stepper',
    category: 'classic',
    tier: 'premium',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsPremium1',
    shortDesc: {
      en: 'Adjusts an integer setpoint in precise +/− steps within min–max.',
      pl: 'Zmienia wartość całkowitą w precyzyjnych krokach +/− w zakresie min–max.',
    },
    summary: {
      en: 'Numeric Stepper (labeled Stepper in the app) is a Premium sending (TX) widget for exact incremental adjustments using minus/plus buttons.',
      pl: 'Numeric Stepper (w aplikacji jako Stepper) to widżet wysyłający Premium (TX) do precyzyjnej regulacji krok po kroku za pomocą przycisków minus/plus.',
    },
    useCases: {
      en: ['Thermostat target temperature (°C)', 'Humidity threshold adjustment', 'Counter or dosing target setting', 'Discrete step or gear selection'],
      pl: ['Nastawa temperatury termostatu (°C)', 'Regulacja progu wilgotności', 'Ustawienie licznika lub dawki', 'Wybór dyskretnych poziomów pracy'],
    },
    bleDetails: {
      en: 'Writes integer UTF-8 values (e.g. "25") to a BLE WRITE characteristic.',
      pl: 'Zapisuje liczby całkowite UTF-8 (np. „25”) do charakterystyki BLE WRITE.',
    },
    mqttDetails: {
      en: 'Publishes integer UTF-8 values to the configured MQTT write topic.',
      pl: 'Publikuje liczby całkowite UTF-8 na skonfigurowany topik zapisu MQTT.',
    },
    payloadFormat: {
      en: 'Integer UTF-8 string within min–max. Optional unit appears next to the value in the UI only.',
      pl: 'Liczba całkowita UTF-8 w zakresie min–max. Opcjonalna jednostka wyświetla się obok wartości tylko w UI.',
    },
    payloadExamples: ['0', '5', '25', '100'],
    params: [
      { name: 'Min / Max', required: true, description: { en: 'Allowed integer range.', pl: 'Dozwolony zakres liczb całkowitych.' } },
      { name: 'Unit', required: false, description: { en: 'Optional UI-only unit displayed beside the number.', pl: 'Opcjonalna jednostka UI obok wartości.' } },
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE UUID.', pl: 'Topik MQTT lub UUID BLE WRITE.' } },
    ],
    reconnectBehavior: {
      en: 'After reconnect, AmperSense replays the last saved Stepper value.',
      pl: 'Po ponownym połączeniu AmperSense wysyła ostatnią zapisaną wartość Steppera.',
    },
    setupSteps: {
      en: [
        'Add a Stepper widget and configure Min, Max, and optional Unit.',
        'On ESP32, parse payload.toInt() and store it as your target setpoint variable.',
      ],
      pl: [
        'Dodaj widżet Stepper oraz skonfiguruj Min, Max i opcjonalną jednostkę.',
        'Na ESP32 sparsuj payload.toInt() i zapisz jako zmienną wartości zadanej.',
      ],
    },
    esp32Snippet: `// Reference: update thermostat target from Numeric Stepper
int targetTempC = 22;
void handleStepperPayload(const String& payload) {
  targetTempC = constrain(payload.toInt(), 5, 40);
}`,
    snippetNote: {
      en: 'For a combined live readout and stepper in one tile, see the Setpoint Panel Smart Panel.',
      pl: 'Jeśli potrzebujesz jednocześnie podglądu aktualnej wartości i nastawy, zobacz Smart Panel Setpoint Panel.',
    },
    relatedTutorials: ['esp32-greenhouse-monitoring', 'esp32-multi-channel-dashboard'],
  },
  {
    slug: 'dropdown',
    name: 'Dropdown',
    category: 'classic',
    tier: 'premium',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsPremium1',
    shortDesc: {
      en: 'Sends the exact selected option text from a custom list.',
      pl: 'Wysyła dokładny tekst wybranej opcji z własnej listy.',
    },
    summary: {
      en: 'Dropdown is a Premium sending (TX) widget that lets you pick one option from a pipe-separated list (e.g. AUTO|MANUAL|ECO) and sends the exact option string — not a numeric index.',
      pl: 'Dropdown to widżet wysyłający Premium (TX), który pozwala wybrać jedną z opcji rozdzielonych znakiem | (np. AUTO|MANUAL|ECO) i wysyła jej dokładną nazwę, a nie indeks liczbowy.',
    },
    useCases: {
      en: ['Operating mode selection (AUTO / MANUAL / ECO)', 'Fan speed presets (Low / Medium / High)', 'Lighting scene selector', 'Measurement profile selection'],
      pl: ['Wybór trybu pracy (AUTO / MANUAL / ECO)', 'Gotowe biegi wentylatora (Low / Medium / High)', 'Wybór sceny oświetleniowej', 'Przełączanie profilu pomiarowego'],
    },
    bleDetails: {
      en: 'Writes the exact UTF-8 option text (e.g. "MANUAL") to a BLE WRITE characteristic.',
      pl: 'Zapisuje dokładny tekst opcji UTF-8 (np. „MANUAL”) do charakterystyki BLE WRITE.',
    },
    mqttDetails: {
      en: 'Publishes the exact UTF-8 option text to the configured MQTT write topic.',
      pl: 'Publikuje dokładny tekst opcji UTF-8 na skonfigurowany topik zapisu MQTT.',
    },
    payloadFormat: {
      en: 'Exact selected option string (not "0", "1", or "2"). Options field uses "|" separator; empty defaults to AUTO|MANUAL|ECO.',
      pl: 'Dokładny tekst wybranej opcji (nie „0”, „1” ani „2”). Opcje rozdziela się znakiem „|”; puste pole przyjmuje domyślnie AUTO|MANUAL|ECO.',
    },
    payloadExamples: ['AUTO', 'MANUAL', 'ECO'],
    params: [
      { name: 'Options', required: false, description: { en: 'Pipe-separated options (e.g. AUTO|MANUAL|ECO). Defaults to AUTO|MANUAL|ECO if left empty.', pl: 'Opcje rozdzielone znakiem | (np. AUTO|MANUAL|ECO). Domyślnie AUTO|MANUAL|ECO.' } },
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE UUID.', pl: 'Topik MQTT lub UUID BLE WRITE.' } },
    ],
    reconnectBehavior: {
      en: 'After reconnect, AmperSense resends the last selected option text.',
      pl: 'Po ponownym połączeniu AmperSense ponownie wysyła ostatnio wybraną opcję.',
    },
    setupSteps: {
      en: [
        'Add a Dropdown widget and enter options separated by | (for example AUTO|MANUAL|ECO).',
        'Match the exact option strings in your ESP32 firmware.',
      ],
      pl: [
        'Dodaj widżet Dropdown i wpisz opcje rozdzielone znakiem | (np. AUTO|MANUAL|ECO).',
        'Porównuj dokładne nazwy opcji w firmware ESP32.',
      ],
    },
    esp32Snippet: `// Reference: handle Dropdown mode text
void handleModeDropdown(const String& mode) {
  if (mode == "AUTO") { /* automatic control */ }
  else if (mode == "MANUAL") { /* manual override */ }
  else if (mode == "ECO") { /* low-power profile */ }
}`,
    snippetNote: {
      en: 'Remember that Dropdown sends the literal option text, never a numeric index.',
      pl: 'Pamiętaj, że Dropdown wysyła dosłowny tekst opcji, nigdy numer indeksu.',
    },
    relatedTutorials: ['esp32-greenhouse-monitoring'],
  },
  {
    slug: 'timer',
    name: 'Timer',
    category: 'classic',
    tier: 'premium',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsPremium1',
    shortDesc: {
      en: 'Starts or cancels a minute-based countdown executed autonomously on the ESP32.',
      pl: 'Uruchamia lub anuluje odliczanie minutowe wykonywane autonomicznie na ESP32.',
    },
    summary: {
      en: 'Timer is a Premium sending (TX) widget that sends TIMER:<minutes> or TIMER:CANCEL. Implement the countdown and cancellation in the ESP32 sketch. The generator leaves a TODO for this logic.',
      pl: 'Timer to widżet wysyłający Premium (TX), który wysyła TIMER:<minuty> lub TIMER:CANCEL. W szkicu ESP32 zaimplementuj odliczanie i anulowanie. Generator oznacza miejsce na tę logikę komentarzem TODO.',
    },
    useCases: {
      en: ['Timed irrigation or watering run', 'Workshop exhaust fan run-on timer', 'Temporary heater boost countdown', 'Timed UV/grow lamp cycle'],
      pl: ['Czasowe podlewanie ogrodu lub szklarni', 'Opóźnione wyłączenie wentylatora warsztatowego', 'Czasowe dogrzewanie', 'Czasowy cykl lampy doświetlającej'],
    },
    bleDetails: {
      en: 'Writes TIMER:<minutes> or TIMER:CANCEL to a BLE WRITE characteristic when you tap Send or Cancel.',
      pl: 'Zapisuje TIMER:<minuty> lub TIMER:CANCEL do charakterystyki BLE WRITE po naciśnięciu Send lub Cancel.',
    },
    mqttDetails: {
      en: 'Publishes TIMER:<minutes> or TIMER:CANCEL to the MQTT write topic on user action.',
      pl: 'Publikuje TIMER:<minuty> lub TIMER:CANCEL na topik zapisu MQTT po akcji użytkownika.',
    },
    payloadFormat: {
      en: 'TIMER:<minutes> (integer within configured minute range, default 1–120) or TIMER:CANCEL.',
      pl: 'TIMER:<minuty> (liczba całkowita w zakresie minut, domyślnie 1–120) lub TIMER:CANCEL.',
    },
    payloadExamples: ['TIMER:5', 'TIMER:30', 'TIMER:120', 'TIMER:CANCEL'],
    params: [
      { name: 'Min / Max minutes', required: true, description: { en: 'Allowed countdown duration in minutes (default 1–120).', pl: 'Dozwolony czas odliczania w minutach (domyślnie 1–120).' } },
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE UUID.', pl: 'Topik MQTT lub UUID BLE WRITE.' } },
    ],
    reconnectBehavior: {
      en: 'The microcontroller keeps its running countdown after reconnect. AmperSense does NOT overwrite it automatically — a new duration is sent only when you tap Send.',
      pl: 'Mikrokontroler utrzymuje pierwotny timer po ponownym połączeniu. AmperSense nie nadpisuje go samoczynnie — nowy czas wysyłany jest dopiero po kliknięciu Send.',
    },
    setupSteps: {
      en: [
        'Add a Timer widget and set the minute range (default 1–120).',
        'Parse "TIMER:CANCEL" and "TIMER:<minutes>" on the ESP32 using millis() to track end time autonomously.',
      ],
      pl: [
        'Dodaj widżet Timer i ustaw zakres minut (domyślnie 1–120).',
        'Parsuj „TIMER:CANCEL” oraz „TIMER:<minuty>” na ESP32, odmierzając czas autonomicznie przez millis().',
      ],
    },
    esp32Snippet: `// Reference: parse Timer widget commands
unsigned long timerEndMs = 0;
bool timerActive = false;

void handleTimerPayload(const String& payload) {
  if (payload == "TIMER:CANCEL") {
    timerActive = false;
  } else if (payload.startsWith("TIMER:")) {
    int mins = payload.substring(6).toInt();
    if (mins > 0) {
      timerEndMs = millis() + (unsigned long)mins * 60000UL;
      timerActive = true;
    }
  }
}`,
    snippetNote: {
      en: 'Always include independent hardware safety limits when controlling heaters, valves, or pumps.',
      pl: 'Przy sterowaniu grzałkami, zaworami lub pompami zawsze stosuj niezależne zabezpieczenia sprzętowe.',
    },
    relatedTutorials: ['esp32-greenhouse-monitoring', 'esp32-relay-control'],
  },
  {
    slug: 'schedule',
    name: 'Schedule',
    category: 'classic',
    tier: 'premium',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsPremium2',
    shortDesc: {
      en: 'Sends up to 8 weekly HH:MM time-window entries to run on the ESP32.',
      pl: 'Wysyła do 8 tygodniowych przedziałów czasowych HH:MM wykonywanych na ESP32.',
    },
    summary: {
      en: 'Schedule is a Premium sending (TX) widget that validates and transmits up to 8 weekly time ranges (start|end|days, where 1=Mon...7=Sun) or SCHEDULE:OFF. Implement parsing, storage and execution in the ESP32 sketch using an RTC or time synchronization.',
      pl: 'Schedule to widżet wysyłający Premium (TX), który waliduje i przesyła do 8 tygodniowych wpisów (start|end|days, gdzie 1=Pon...7=Nie) lub SCHEDULE:OFF. W szkicu ESP32 zaimplementuj odczyt, zapis i wykonanie harmonogramu z użyciem RTC lub synchronizacji czasu.',
    },
    useCases: {
      en: ['Daily grow light or aquarium lighting schedule', 'Weekday irrigation windows', 'Scheduled ventilation cycles', 'Time-of-day relay automation'],
      pl: ['Harmonogram oświetlenia akwarium lub roślin', 'Okna podlewania w wybrane dni tygodnia', 'Cykliczna wentylacja według godzin', 'Sterowanie przekaźnikiem w określonych porach dnia'],
    },
    bleDetails: {
      en: 'Writes the formatted SCHEDULE:... or SCHEDULE:OFF string to a BLE WRITE characteristic.',
      pl: 'Zapisuje sformatowany ciąg SCHEDULE:... lub SCHEDULE:OFF do charakterystyki BLE WRITE.',
    },
    mqttDetails: {
      en: 'Publishes the formatted SCHEDULE:... or SCHEDULE:OFF string to the MQTT write topic.',
      pl: 'Publikuje ciąg SCHEDULE:... lub SCHEDULE:OFF na topik zapisu MQTT.',
    },
    payloadFormat: {
      en: 'SCHEDULE:HH:MM|HH:MM|days[;...] (max 8 entries, end must be later than start — no midnight wrap) or SCHEDULE:OFF. Days use 1=Mon through 7=Sun.',
      pl: 'SCHEDULE:HH:MM|HH:MM|dni[;...] (maks. 8 wpisów, koniec musi być późniejszy niż początek — bez przejścia przez północ) lub SCHEDULE:OFF. Dni: 1=Pon ... 7=Nie.',
    },
    payloadExamples: [
      'SCHEDULE:07:30|09:45|1,2,3,4,5',
      'SCHEDULE:07:30|09:45|1,2,3;18:00|22:00|6,7',
      'SCHEDULE:OFF',
    ],
    params: [
      { name: 'Schedule entries', required: true, description: { en: 'Up to 8 time windows (HH:MM start, HH:MM end, weekdays 1–7).', pl: 'Do 8 przedziałów czasowych (start HH:MM, koniec HH:MM, dni 1–7).' } },
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE UUID.', pl: 'Topik MQTT lub UUID BLE WRITE.' } },
    ],
    reconnectBehavior: {
      en: 'After reconnect, an active Schedule is resent automatically; an inactive Schedule that has entries sends SCHEDULE:OFF.',
      pl: 'Po ponownym połączeniu aktywny harmonogram jest wysyłany ponownie; nieaktywny (z wpisami) wysyła SCHEDULE:OFF.',
    },
    setupSteps: {
      en: [
        'Add a Schedule widget and configure up to 8 non-wrapping daily windows.',
        'Ensure your ESP32 has a reliable clock source (NTP over Wi-Fi or an external RTC module such as DS3231).',
        'Tap Save and Send to validate, enable, and transmit the schedule.',
      ],
      pl: [
        'Dodaj widżet Schedule i skonfiguruj do 8 przedziałów (bez przekraczania północy).',
        'Zapewnij ESP32 źródło czasu (NTP przez Wi-Fi lub zewnętrzny moduł RTC, np. DS3231).',
        'Kliknij Zapisz i wyślij, aby zwalidować, włączyć i przesłać harmonogram.',
      ],
    },
    esp32Snippet: `// Reference: check Schedule prefix (use NTP or DS3231 RTC on ESP32)
void handleSchedulePayload(const String& payload) {
  if (payload == "SCHEDULE:OFF") {
    // Disable schedule execution
  } else if (payload.startsWith("SCHEDULE:")) {
    String body = payload.substring(9); // Parse ';'-separated start|end|days entries
  }
}`,
    snippetNote: {
      en: 'Schedule runs autonomously on the ESP32 and requires RTC or NTP time synchronization.',
      pl: 'Harmonogram działa autonomicznie na ESP32 i wymaga modułu RTC lub synchronizacji czasu NTP.',
    },
    relatedTutorials: ['esp32-greenhouse-monitoring'],
  },
  {
    slug: 'rgb',
    name: 'RGB',
    category: 'classic',
    tier: 'premium',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsPremium2',
    shortDesc: {
      en: 'Controls RGB LED color via RGB:R,G,B (0–255) or triggers firmware AUTO cycling.',
      pl: 'Steruje kolorem LED RGB w formacie RGB:R,G,B (0–255) lub trybem RGB:AUTO.',
    },
    summary: {
      en: 'RGB is a Premium sending (TX) widget with an HSV color picker that always transmits RGB:R,G,B (0–255 per channel) — brightness adjusts RGB channel values directly rather than using a separate brightness protocol — plus an AUTO mode (RGB:AUTO).',
      pl: 'RGB to widżet wysyłający Premium (TX) z selektorem HSV, który zawsze wysyła RGB:R,G,B (0–255 na kanał) — jasność modyfikuje bezpośrednio składowe R,G,B bez osobnej komendy jasności — oraz tryb AUTO (RGB:AUTO).',
    },
    useCases: {
      en: ['Onboard WS2812 / addressable LED control on ESP32-S3/C6', 'Ambient desk or enclosure status lighting', 'Color-coded visual alerts', 'Firmware-driven color cycling (AUTO)'],
      pl: ['Sterowanie wbudowaną diodą WS2812 / adresowalną na ESP32-S3/C6', 'Oświetlenie ambientowe biurka lub obudowy', 'Kolorowe sygnalizatory stanu', 'Płynna zmiana kolorów realizowana w firmware (AUTO)'],
    },
    bleDetails: {
      en: 'Writes "RGB:R,G,B" or "RGB:AUTO" to a BLE WRITE characteristic.',
      pl: 'Zapisuje „RGB:R,G,B” lub „RGB:AUTO” do charakterystyki BLE WRITE.',
    },
    mqttDetails: {
      en: 'Publishes "RGB:R,G,B" or "RGB:AUTO" to the MQTT write topic.',
      pl: 'Publikuje „RGB:R,G,B” lub „RGB:AUTO” na topik zapisu MQTT.',
    },
    payloadFormat: {
      en: 'RGB:R,G,B (integers 0–255) for manual color, or RGB:AUTO (firmware cycles colors itself). No separate brightness wire command.',
      pl: 'RGB:R,G,B (liczby 0–255) dla koloru ręcznego lub RGB:AUTO (firmware sam zmienia kolory). Brak osobnej komendy jasności.',
    },
    payloadExamples: ['RGB:255,0,0', 'RGB:0,128,255', 'RGB:AUTO'],
    params: [
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE UUID.', pl: 'Topik MQTT lub UUID BLE WRITE.' } },
      { name: 'Addressable LED data pin (Generator)', required: false, description: { en: 'Optional single-wire addressable LED GPIO driven with rgbLedWrite (Arduino-ESP32 RMT). Analog RGB strips require custom USER_* driver code.', pl: 'Opcjonalny pin danych pojedynczej diody adresowalnej (rgbLedWrite / RMT). Analogowe taśmy RGB wymagają własnego sterownika w USER_*.' } },
    ],
    reconnectBehavior: {
      en: 'After reconnect, AmperSense resends the last RGB state (color or RGB:AUTO).',
      pl: 'Po ponownym połączeniu AmperSense wysyła ostatni stan RGB (kolor lub RGB:AUTO).',
    },
    setupSteps: {
      en: [
        'Add an RGB widget (Premium) and assign its write topic or BLE WRITE UUID.',
        'In the Code Generator, optionally set the addressable LED data pin for rgbLedWrite(), or leave empty to wire a custom LED strip in USER_*.',
      ],
      pl: [
        'Dodaj widżet RGB (Premium) i przypisz topik zapisu lub UUID BLE WRITE.',
        'W Generatorze możesz podać pin pojedynczej diody adresowalnej (rgbLedWrite) lub zostawić puste, aby obsłużyć własną taśmę LED w sekcji USER_*.',
      ],
    },
    esp32Snippet: `// Reference: parse RGB:R,G,B or RGB:AUTO
void handleRgbPayload(const String& payload, int ledPin) {
  if (payload == "RGB:AUTO") {
    // Enable your firmware color-cycle state
    return;
  }
  if (payload.startsWith("RGB:")) {
    int r = 0, g = 0, b = 0;
    if (sscanf(payload.c_str() + 4, "%d,%d,%d", &r, &g, &b) == 3) {
      rgbLedWrite(ledPin, constrain(r, 0, 255), constrain(g, 0, 255), constrain(b, 0, 255));
    }
  }
}`,
    snippetNote: {
      en: 'Generator rgbLedWrite() targets a single-wire addressable LED; analog 3-channel RGB strips require your own PWM driver.',
      pl: 'Funkcja rgbLedWrite() w Generatorze obsługuje jednoprzewodową diodę adresowalną; analogowe taśmy RGB wymagają własnego sterowania 3 kanałami PWM.',
    },
    relatedTutorials: ['esp32-rgb-led-controller'],
  },
  {
    slug: 'text-input',
    name: 'Text Input',
    category: 'classic',
    tier: 'premium',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsPremium2',
    shortDesc: {
      en: 'Sends arbitrary UTF-8 text (up to 64 characters) without a prefix.',
      pl: 'Wysyła dowolny tekst UTF-8 (do 64 znaków) bez prefiksu.',
    },
    summary: {
      en: 'Text Input is a Premium sending (TX) widget for transmitting short UTF-8 strings (up to 64 characters, no prefix) to an ESP32 — for example OLED/LCD messages, room labels, or custom parameter strings.',
      pl: 'Text Input to widżet wysyłający Premium (TX) do przesyłania krótkich tekstów UTF-8 (do 64 znaków, bez prefiksu) na ESP32 — np. komunikatów na wyświetlacz OLED/LCD lub własnych parametrów.',
    },
    useCases: {
      en: ['Sending messages to an OLED or LCD screen', 'Updating a device display name or zone label', 'Sending custom text commands or numeric parameters'],
      pl: ['Wyświetlanie tekstu na ekranie OLED lub LCD', 'Zmiana etykiety strefy lub komunikatu', 'Wysyłanie własnych komend tekstowych lub parametrów'],
    },
    bleDetails: {
      en: 'Writes the typed UTF-8 string (max 64 chars) to a BLE WRITE characteristic when you tap Send.',
      pl: 'Zapisuje wpisany ciąg UTF-8 (maks. 64 znaki) do charakterystyki BLE WRITE po kliknięciu Send.',
    },
    mqttDetails: {
      en: 'Publishes the typed UTF-8 string (max 64 chars) to the MQTT write topic on Send.',
      pl: 'Publikuje wpisany ciąg UTF-8 (maks. 64 znaki) na topik zapisu MQTT po kliknięciu Send.',
    },
    payloadFormat: {
      en: 'Raw UTF-8 text typed in the field (no prefix). Length limit: 64 characters.',
      pl: 'Surowy tekst UTF-8 wpisany w polu (bez prefiksu). Limit długości: 64 znaki.',
    },
    payloadExamples: ['HELLO', 'AUTO MODE', '25.5', 'livingroom'],
    params: [
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE UUID.', pl: 'Topik MQTT lub UUID BLE WRITE.' } },
    ],
    reconnectBehavior: {
      en: 'Does NOT resend the last text after reconnect (same safety rule as Button), even though the field may still display the last typed value.',
      pl: 'NIE wysyła ponownie ostatniego tekstu po ponownym połączeniu (tak jak Button), nawet jeśli pole nadal pokazuje ostatnią wartość.',
    },
    setupSteps: {
      en: [
        'Add a Text Input widget and assign its write topic or BLE WRITE UUID.',
        'Read the incoming UTF-8 string on your ESP32 (up to 64 chars) and render or parse it.',
      ],
      pl: [
        'Dodaj widżet Text Input i przypisz topik zapisu lub UUID BLE WRITE.',
        'Odbierz ciąg UTF-8 na ESP32 (do 64 znaków) i wyświetl go lub sparsuj.',
      ],
    },
    esp32Snippet: `// Reference: print Text Input message to Serial or OLED display
void handleTextInput(const String& text) {
  Serial.println("Display text: " + text);
}`,
    snippetNote: {
      en: 'Sanitize or length-check text before rendering on fixed-width LCD/OLED displays.',
      pl: 'Sprawdzaj długość i znaki przed wyświetleniem na małych ekranach LCD/OLED.',
    },
    relatedTutorials: ['control-esp32-from-android-phone'],
  },
  {
    slug: 'joystick',
    name: 'Joystick',
    category: 'classic',
    tier: 'premium',
    direction: 'TX',
    channels: 1,
    screenshot: 'widgetsPremium2',
    shortDesc: {
      en: 'Two-axis X/Y controller sending JOYSTICK:<x>,<y> in the −100…100 range.',
      pl: 'Dwuoosiowy kontroler X/Y wysyłający JOYSTICK:<x>,<y> w zakresie −100…100.',
    },
    summary: {
      en: 'Joystick is a Premium sending (TX) widget that streams throttled (~50 ms / ~20 updates/s) X and Y coordinates from −100 to 100 as JOYSTICK:<x>,<y>, automatically centering to JOYSTICK:0,0 on release and on reconnect for safety.',
      pl: 'Joystick to widżet wysyłający Premium (TX), który przesyła współrzędne X i Y od −100 do 100 w formacie JOYSTICK:<x>,<y> z ograniczeniem ~50 ms (~20 aktualizacji/s) i automatycznym zerowaniem do JOYSTICK:0,0 po puszczeniu oraz po ponownym połączeniu.',
    },
    useCases: {
      en: ['Two-wheel robot or rover steering', 'Pan-tilt servo gimbal control', 'Manual stepper stage positioning'],
      pl: ['Sterowanie dwukołowym robotem lub łazikiem', 'Sterowanie głowicą pan-tilt z dwoma serwami', 'Ręczne pozycjonowanie napędu X/Y'],
    },
    bleDetails: {
      en: 'Writes JOYSTICK:<x>,<y> to a BLE WRITE characteristic (throttled ~50 ms; no send when X/Y unchanged).',
      pl: 'Zapisuje JOYSTICK:<x>,<y> do charakterystyki BLE WRITE (ograniczenie ~50 ms; brak wysyłki bez zmiany X/Y).',
    },
    mqttDetails: {
      en: 'Publishes JOYSTICK:<x>,<y> to the MQTT write topic (throttled ~50 ms).',
      pl: 'Publikuje JOYSTICK:<x>,<y> na topik zapisu MQTT (ograniczenie ~50 ms).',
    },
    payloadFormat: {
      en: 'JOYSTICK:<x>,<y> where x and y are integers in −100…100. Sends JOYSTICK:0,0 on stick release.',
      pl: 'JOYSTICK:<x>,<y>, gdzie x i y to liczby całkowite z zakresu −100…100. Po puszczeniu wysyła JOYSTICK:0,0.',
    },
    payloadExamples: ['JOYSTICK:0,0', 'JOYSTICK:75,20', 'JOYSTICK:-100,0', 'JOYSTICK:40,-85'],
    params: [
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'MQTT publish topic or BLE WRITE UUID.', pl: 'Topik MQTT lub UUID BLE WRITE.' } },
    ],
    reconnectBehavior: {
      en: 'After reconnect, AmperSense sends JOYSTICK:0,0 as a safety neutral command.',
      pl: 'Po ponownym połączeniu AmperSense wysyła JOYSTICK:0,0 jako bezpieczny stan neutralny.',
    },
    setupSteps: {
      en: [
        'Add a Joystick widget and assign its write topic or BLE WRITE UUID.',
        'Parse X and Y integers from JOYSTICK:<x>,<y> and implement a failsafe stop timeout on the ESP32 if connection drops.',
      ],
      pl: [
        'Dodaj widżet Joystick i przypisz topik zapisu lub UUID BLE WRITE.',
        'Parsuj wartości X i Y z JOYSTICK:<x>,<y> oraz dodaj na ESP32 własny watchdog zatrzymujący silniki przy utracie połączenia.',
      ],
    },
    esp32Snippet: `// Reference: parse JOYSTICK:<x>,<y> (-100..100)
void handleJoystickPayload(const String& payload) {
  if (payload.startsWith("JOYSTICK:")) {
    int x = 0, y = 0;
    if (sscanf(payload.c_str() + 9, "%d,%d", &x, &y) == 2) {
      x = constrain(x, -100, 100);
      y = constrain(y, -100, 100);
      // Drive motors or pan/tilt servos
    }
  }
}`,
    snippetNote: {
      en: 'Always implement a hardware/firmware disconnect timeout on mobile robots — do not rely solely on JOYSTICK:0,0.',
      pl: 'W robotach mobilnych zawsze wdrażaj sprzętowy/programowy timeout utraty łączności — nie polegaj wyłącznie na JOYSTICK:0,0.',
    },
    relatedTutorials: ['esp32-bluetooth-le-dashboard'],
  },
  {
    slug: 'label',
    name: 'Label',
    category: 'classic',
    tier: 'premium',
    direction: 'RX',
    channels: 1,
    screenshot: 'widgetsPremium1',
    shortDesc: {
      en: 'Displays any received text or numeric string, scrolling longer text automatically.',
      pl: 'Wyświetla dowolny odebrany tekst lub liczbę, przewijając dłuższe napisy.',
    },
    summary: {
      en: 'Label is a Premium receiving (RX) widget that displays arbitrary text or numbers from the ESP32. Optional units render on a separate line below the value, and BLE:/MQTT: prefixes are stripped automatically.',
      pl: 'Label to widżet odbierający Premium (RX) wyświetlający dowolny tekst lub liczbę z ESP32. Opcjonalna jednostka pojawia się w osobnej linii pod wartością, a prefiksy BLE: i MQTT: są automatycznie usuwane.',
    },
    useCases: {
      en: ['Firmware status strings ("OK", "online", "HEATING")', 'Compact numeric telemetry without a gauge arc', 'Scrolling diagnostic summaries (e.g. "room temperature 24.5")', 'IP address or Wi-Fi RSSI display'],
      pl: ['Statusy tekstowe firmware („OK”, „online”, „GRZANIE”)', 'Kompaktowe odczyty liczbowe bez tarczy', 'Przewijane podsumowania diagnostyczne', 'Wyświetlanie adresu IP lub siły sygnału Wi-Fi'],
    },
    bleDetails: {
      en: 'Receives UTF-8 text from a BLE NOTIFY/READ characteristic.',
      pl: 'Odbiera tekst UTF-8 z charakterystyki BLE NOTIFY/READ.',
    },
    mqttDetails: {
      en: 'Receives UTF-8 text published on the configured MQTT read topic.',
      pl: 'Odbiera tekst UTF-8 publikowany na skonfigurowany topik odczytu MQTT.',
    },
    payloadFormat: {
      en: 'Any UTF-8 text or number. Leading "BLE:" and "MQTT:" prefixes are stripped. Optional unit appears on a separate line so it does not duplicate.',
      pl: 'Dowolny tekst UTF-8 lub liczba. Prefiksy „BLE:” i „MQTT:” są usuwane. Opcjonalna jednostka wyświetla się w osobnej linii.',
    },
    payloadExamples: ['OK', '23.1', 'online', 'room temperature 24.5'],
    params: [
      { name: 'Read topic / NOTIFY UUID', required: true, description: { en: 'MQTT read topic or BLE NOTIFY/READ UUID.', pl: 'Topik odczytu MQTT lub UUID BLE NOTIFY/READ.' } },
      { name: 'Unit', required: false, description: { en: 'Optional UI-only unit rendered on a separate line below the value.', pl: 'Opcjonalna jednostka UI wyświetlana w osobnej linii pod wartością.' } },
    ],
    reconnectBehavior: {
      en: 'Waits for the next BLE notify or MQTT message.',
      pl: 'Po ponownym połączeniu czeka na kolejną wiadomość BLE lub MQTT.',
    },
    setupSteps: {
      en: [
        'Add a Label widget and configure its read topic or BLE NOTIFY UUID.',
        'Send status text or formatted values from the ESP32; long strings scroll automatically.',
      ],
      pl: [
        'Dodaj widżet Label i skonfiguruj topik odczytu lub UUID BLE NOTIFY.',
        'Wysyłaj teksty statusu lub wartości z ESP32; dłuższe napisy przewijają się automatycznie.',
      ],
    },
    esp32Snippet: `// Reference: publish status string to Label
String statusMsg = "room temperature " + String(24.5f, 1);
// MQTT: mqtt.publish("ampersense/room/info/state", statusMsg.c_str());`,
    snippetNote: {
      en: 'Keep value text and unit separate to avoid displaying duplicate units (e.g. "24.5 °C" + unit "°C").',
      pl: 'Nie wpisuj jednostki w tekście wartości, jeśli ustawiłeś ją już w polu Unit widżetu.',
    },
    relatedTutorials: ['esp32-temperature-humidity-monitoring'],
  },
  {
    slug: 'terminal',
    name: 'Terminal',
    category: 'classic',
    tier: 'premium',
    direction: 'Bidirectional',
    channels: 2,
    screenshot: 'widgetsPremium3',
    shortDesc: {
      en: 'Bidirectional text console that receives logs and sends commands in one tile.',
      pl: 'Dwukierunkowa konsola tekstowa odbierająca logi i wysyłająca komendy w jednym kafelku.',
    },
    summary: {
      en: 'Terminal is the classic Premium bidirectional widget: it pairs a read channel for incoming ESP32 logs with a write channel for outgoing text commands, retaining up to 750 lines for the active session.',
      pl: 'Terminal to klasyczny dwukierunkowy widżet Premium: łączy kanał odczytu dla logów z ESP32 z kanałem zapisu dla komend tekstowych, przechowując do 750 linii w trakcie aktywnej sesji.',
    },
    useCases: {
      en: ['Live firmware debugging without a USB cable', 'Sending interactive CLI commands (STATUS, HELP, CALIBRATE)', 'Monitoring sensor errors (e.g. "ERROR: DHT")'],
      pl: ['Podgląd logów firmware bez kabla USB', 'Wysyłanie interaktywnych komend (STATUS, HELP, CALIBRATE)', 'Obserwacja komunikatów błędów (np. „ERROR: DHT”)'],
    },
    bleDetails: {
      en: 'Requires two separate BLE characteristics: one WRITE UUID for commands out and one NOTIFY UUID for logs in.',
      pl: 'Wymaga dwóch osobnych charakterystyk BLE: jednego UUID WRITE dla komend i jednego UUID NOTIFY dla logów.',
    },
    mqttDetails: {
      en: 'Requires two separate MQTT topics: a write topic (.../set) for outgoing commands and a read topic (.../state) for incoming logs.',
      pl: 'Wymaga dwóch osobnych topików MQTT: topiku zapisu (.../set) dla komend i topiku odczytu (.../state) dla logów.',
    },
    payloadFormat: {
      en: 'Plain UTF-8 lines in both directions. Session history holds up to 750 lines (not written to SQLite or JSON backup; no CHS sync).',
      pl: 'Zwykłe linie tekstu UTF-8 w obu kierunkach. Historia sesji mieści do 750 linii (nie jest zapisywana w SQLite ani kopii zapasowej; brak CHS).',
    },
    payloadExamples: ['System started', 'STATUS', 'DEVICE_OK', 'ERROR: DHT'],
    params: [
      { name: 'Write topic / WRITE UUID', required: true, description: { en: 'Channel for outgoing commands from phone to ESP32.', pl: 'Kanał dla komend wysyłanych z telefonu do ESP32.' } },
      { name: 'Read topic / NOTIFY UUID', required: true, description: { en: 'Channel for incoming log lines from ESP32 to phone.', pl: 'Kanał dla linii logów odbieranych z ESP32.' } },
    ],
    reconnectBehavior: {
      en: 'Commands are NOT replayed on reconnect; a "Reconnected" line may appear. Leaving the dashboard ends the session and clears the 750-line buffer. "Clear terminal" clears local history only.',
      pl: 'Komendy NIE są powtarzane po ponownym połączeniu; może pojawić się linia „Reconnected”. Opuszczenie dashboardu kończy sesję. „Wyczyść terminal” czyści tylko lokalną historię.',
    },
    multiChannelNote: {
      en: 'Terminal uses two independent channels (one TX write channel and one RX read channel). Never point both to the same MQTT topic or you will echo your own commands.',
      pl: 'Terminal używa dwóch niezależnych kanałów (jednego TX i jednego RX). Nie ustawiaj obu na ten sam topik MQTT, aby uniknąć echa własnych komend.',
    },
    setupSteps: {
      en: [
        'Add a Terminal widget (Premium) and configure separate Write and Read topics/UUIDs.',
        'Subscribe to the write channel on ESP32 to handle commands, and publish log strings to the read channel.',
      ],
      pl: [
        'Dodaj widżet Terminal (Premium) i ustaw osobne kanały Write oraz Read (topiki lub UUID).',
        'Na ESP32 subskrybuj kanał zapisu dla komend i publikuj linie logów na kanał odczytu.',
      ],
    },
    esp32Snippet: `// Reference: bidirectional Terminal handler
void handleTerminalCmd(const String& cmd) {
  if (cmd == "STATUS") {
    // Publish response on the Terminal READ channel:
    // sendTerminalLog("DEVICE_OK uptime=" + String(millis() / 1000) + "s");
  }
}`,
    snippetNote: {
      en: 'Terminal logs are session-only (max 750 lines) and are never saved in SQLite or JSON backups.',
      pl: 'Logi Terminala działają wyłącznie w ramach aktywnej sesji (maks. 750 linii) i nie trafiają do SQLite ani eksportu JSON.',
    },
    relatedTutorials: ['esp32-mqtt-dashboard', 'esp32-bluetooth-le-dashboard'],
  },

  // ==========================
  // PREMIUM SUPER WIDGETS (6)
  // ==========================
  {
    slug: 'slider-duo',
    name: 'Slider Duo',
    category: 'super',
    tier: 'premium',
    direction: 'TX',
    channels: 2,
    supportsRxFeedback: true,
    screenshot: 'widgetsSuper2',
    shortDesc: {
      en: 'Two independent TX sliders with separate ranges, units, and optional RX Feedback.',
      pl: 'Dwa niezależne suwaki TX z osobnymi zakresami, jednostkami i opcjonalnym RX Feedback.',
    },
    summary: {
      en: 'Slider Duo is a Premium Super Widget combining two independent Slider components (slider_1, slider_2) in one tile, each with its own min/max, unit, write channel, and optional RX Feedback channel.',
      pl: 'Slider Duo to Super Widget Premium łączący dwa niezależne suwaki (slider_1, slider_2) w jednym kafelku — każdy z własnym zakresem min/max, jednostką, kanałem zapisu oraz opcjonalnym kanałem RX Feedback.',
    },
    useCases: {
      en: ['Dual PWM dimmer (warm + cool white LED channels)', 'Ventilation intake + exhaust fan speed', 'Dual motor or pump duty cycle control'],
      pl: ['Podwójny ściemniacz PWM (ciepła + zimna biel LED)', 'Niezależna prędkość wentylatora nawiewu i wywiewu', 'Dwa kanały PWM dla pomp lub napędów'],
    },
    bleDetails: {
      en: 'Two separate BLE WRITE characteristics (one per slider), plus optional NOTIFY characteristics if RX Feedback is enabled.',
      pl: 'Dwie osobne charakterystyki BLE WRITE (po jednej na suwak) oraz opcjonalne charakterystyki NOTIFY przy włączonym RX Feedback.',
    },
    mqttDetails: {
      en: 'Two separate MQTT write topics (.../set), plus optional read topics (.../state) if RX Feedback is enabled.',
      pl: 'Dwa osobne topiki zapisu MQTT (.../set) oraz opcjonalne topiki odczytu (.../state) przy włączonym RX Feedback.',
    },
    payloadFormat: {
      en: 'Integer UTF-8 strings per channel (e.g. slider_1: "40", slider_2: "75").',
      pl: 'Liczby całkowite UTF-8 na każdym kanale (np. slider_1: „40”, slider_2: „75”).',
    },
    payloadExamples: ['slider_1: 40', 'slider_2: 75'],
    params: [
      { name: 'slider_1 / slider_2 Min, Max, Unit', required: true, description: { en: 'Independent range and optional UI unit for each slider.', pl: 'Niezależny zakres i opcjonalna jednostka dla każdego suwaka.' } },
      { name: 'Read current device state (RX Feedback)', required: false, description: { en: 'Optional per-slider RX channel showing confirmed state when firmware echoes the applied value.', pl: 'Opcjonalny kanał RX dla każdego suwaka pokazujący potwierdzony stan odesłany przez firmware.' } },
    ],
    reconnectBehavior: {
      en: 'Each TX slider replays its last saved value on reconnect; optional RX Feedback waits for firmware state echoes.',
      pl: 'Każdy suwak TX wysyła ostatnią zapisaną wartość po ponownym połączeniu; opcjonalny RX Feedback oczekuje na potwierdzenie z firmware.',
    },
    multiChannelNote: {
      en: 'Both sliders are completely independent channels. The Code Generator automatically allocates two distinct write channels (and two read channels if RX Feedback is enabled).',
      pl: 'Oba suwaki są w pełni niezależnymi kanałami. Generator kodu automatycznie przydziela dwa osobne kanały zapisu (oraz dwa kanały odczytu, jeśli włączysz RX Feedback).',
    },
    setupSteps: {
      en: [
        'Add Slider Duo from Super Widgets (Premium).',
        'Configure separate ranges, units, and channels for slider_1 and slider_2.',
        'Enable "Read current device state" if your ESP32 echoes confirmed PWM values back.',
      ],
      pl: [
        'Dodaj Slider Duo z sekcji Super Widgets (Premium).',
        'Skonfiguruj osobne zakresy, jednostki i kanały dla slider_1 i slider_2.',
        'Włącz „Read current device state”, jeśli Twój ESP32 odsyła potwierdzone wartości PWM.',
      ],
    },
    esp32Snippet: `// Reference: independent PWM channels for Slider Duo
void handleSlider1(const String& v) { analogWrite(PIN_FAN_1, map(constrain(v.toInt(), 0, 100), 0, 100, 0, 255)); }
void handleSlider2(const String& v) { analogWrite(PIN_FAN_2, map(constrain(v.toInt(), 0, 100), 0, 100, 0, 255)); }`,
    snippetNote: {
      en: 'Use the Code Generator to scaffold all write and optional RX Feedback channels automatically.',
      pl: 'Użyj Generatora kodu, aby automatycznie wygenerować oba kanały zapisu i opcjonalny RX Feedback.',
    },
    relatedTutorials: ['esp32-multi-channel-dashboard'],
  },
  {
    slug: 'switch-x4',
    name: 'Switch ×4',
    category: 'super',
    tier: 'premium',
    direction: 'TX',
    channels: 4,
    supportsRxFeedback: true,
    screenshot: 'widgetsSuper2',
    shortDesc: {
      en: 'Four independent TX switches packed into one compact tile.',
      pl: 'Cztery niezależne przełączniki TX w jednym kompaktowym kafelku.',
    },
    summary: {
      en: 'Switch ×4 is a Premium Super Widget holding four independent ON/OFF Switch components (switch_1 through switch_4), each with its own write channel and optional RX Feedback.',
      pl: 'Switch ×4 to Super Widget Premium zawierający cztery niezależne przełączniki ON/OFF (switch_1 do switch_4), każdy z własnym kanałem zapisu i opcjonalnym RX Feedback.',
    },
    useCases: {
      en: ['4-channel relay board control', 'Four lighting zones in one compact tile', 'Multi-zone irrigation solenoids'],
      pl: ['Sterowanie 4-kanałowym modułem przekaźników', 'Cztery strefy oświetlenia w jednym kafelku', 'Cztery elektrozawory nawadniania'],
    },
    bleDetails: {
      en: 'Four distinct BLE WRITE characteristics (plus optional NOTIFY characteristics for RX Feedback).',
      pl: 'Cztery osobne charakterystyki BLE WRITE (oraz opcjonalne charakterystyki NOTIFY dla RX Feedback).',
    },
    mqttDetails: {
      en: 'Four distinct MQTT write topics (.../set), plus optional read topics (.../state) for RX Feedback.',
      pl: 'Cztery osobne topiki zapisu MQTT (.../set) oraz opcjonalne topiki odczytu (.../state) dla RX Feedback.',
    },
    payloadFormat: {
      en: '"ON" or "OFF" independently per switch channel.',
      pl: '„ON” lub „OFF” niezależnie na każdym z czterech kanałów.',
    },
    payloadExamples: ['switch_1: ON', 'switch_3: OFF'],
    params: [
      { name: 'switch_1…switch_4 channels', required: true, description: { en: 'Unique MQTT topic or BLE WRITE UUID per switch. Keep every channel distinct to avoid driving the wrong load.', pl: 'Unikalny topik MQTT lub UUID BLE WRITE dla każdego przełącznika. Nie duplikuj kanałów.' } },
      { name: 'Read current device state (optional)', required: false, description: { en: 'Optional per-switch RX Feedback channel.', pl: 'Opcjonalny kanał RX Feedback dla każdego przełącznika.' } },
    ],
    reconnectBehavior: {
      en: 'Each switch component replays its last saved ON/OFF state on reconnect.',
      pl: 'Każdy z czterech przełączników wysyła swój ostatni stan ON/OFF po ponownym połączeniu.',
    },
    multiChannelNote: {
      en: 'All four switches are independent channels. Assigning a duplicate UUID or topic will drive the wrong output — double-check channel uniqueness or let the Generator assign them.',
      pl: 'Wszystkie cztery przełączniki mają w pełni niezależne kanały. Błędny lub powielony UUID/topik wysteruje niewłaściwe wyjście — użyj Generatora lub dokładnie sprawdź kanały.',
    },
    setupSteps: {
      en: [
        'Add Switch ×4 from Super Widgets (Premium).',
        'Assign distinct GPIO pins / MQTT topics / BLE UUIDs to switch_1 through switch_4.',
        'Optionally enable RX Feedback if your firmware reports confirmed relay state.',
      ],
      pl: [
        'Dodaj Switch ×4 z sekcji Super Widgets (Premium).',
        'Przypisz unikalne piny GPIO / topiki MQTT / UUID BLE dla switch_1 do switch_4.',
        'Opcjonalnie włącz RX Feedback, jeśli firmware odsyła potwierdzony stan przekaźników.',
      ],
    },
    esp32Snippet: `// Reference: 4-channel relay bank handler
const int RELAY_PINS[4] = {16, 17, 18, 19};
void setRelay(int idx, const String& payload) {
  if (idx >= 0 && idx < 4) {
    digitalWrite(RELAY_PINS[idx], payload == "ON" ? HIGH : LOW);
  }
}`,
    snippetNote: {
      en: 'Verify whether your relay board is active-HIGH or active-LOW before energizing mains loads.',
      pl: 'Przed podłączeniem obciążenia sprawdź, czy Twój moduł przekaźników jest wyzwalany stanem HIGH czy LOW.',
    },
    relatedTutorials: ['esp32-relay-control', 'esp32-multi-channel-dashboard'],
  },
  {
    slug: 'switch-x8',
    name: 'Switch ×8',
    category: 'super',
    tier: 'premium',
    direction: 'TX',
    channels: 8,
    supportsRxFeedback: true,
    screenshot: 'widgetsSuper2',
    shortDesc: {
      en: 'Eight independent TX switches in a full-width multi-relay panel.',
      pl: 'Osiem niezależnych przełączników TX w pełnoszerokościowym panelu przekaźników.',
    },
    summary: {
      en: 'Switch ×8 is a Premium Super Widget providing eight independent ON/OFF switch channels (switch_1 through switch_8) with optional RX Feedback per switch — designed for 8-channel relay panels.',
      pl: 'Switch ×8 to Super Widget Premium oferujący osiem niezależnych kanałów przełączników ON/OFF (switch_1 do switch_8) z opcjonalnym RX Feedback na każdy kanał — zaprojektowany pod 8-kanałowe panele przekaźników.',
    },
    useCases: {
      en: ['8-channel relay panel control', 'Workshop power distribution bench', 'Multi-zone greenhouse valves and fans'],
      pl: ['Sterowanie 8-kanałowym modułem przekaźników', 'Warsztatowa listwa sterowania obwodami', 'Wielostrefowe zawory i wentylatory'],
    },
    bleDetails: {
      en: 'Eight separate BLE WRITE characteristics (plus optional NOTIFY characteristics). Note: BLE GATT characteristic budgets matter when combining many channels — the Generator validates and rejects unsafe BLE packs.',
      pl: 'Osiem osobnych charakterystyk BLE WRITE (oraz opcjonalne NOTIFY). Uwaga: budżet charakterystyk BLE GATT ma znaczenie — Generator waliduje i odrzuca zbyt duże konfiguracje BLE.',
    },
    mqttDetails: {
      en: 'Eight independent MQTT write topics (.../set), plus optional read topics (.../state). MQTT has no GATT characteristic count limit.',
      pl: 'Osiem niezależnych topików zapisu MQTT (.../set) oraz opcjonalne topiki odczytu (.../state). MQTT nie ma limitu charakterystyk GATT.',
    },
    payloadFormat: {
      en: '"ON" or "OFF" independently per channel (switch_1 through switch_8).',
      pl: '„ON” lub „OFF” niezależnie na każdym z ośmiu kanałów (switch_1 do switch_8).',
    },
    payloadExamples: ['switch_1: ON', 'switch_8: OFF'],
    params: [
      { name: 'switch_1…switch_8 channels', required: true, description: { en: 'Eight unique write channels (and optional RX Feedback channels).', pl: 'Osiem unikalnych kanałów zapisu (i opcjonalnych kanałów RX Feedback).' } },
    ],
    reconnectBehavior: {
      en: 'Each switch replays its last saved state on reconnect.',
      pl: 'Każdy przełącznik wysyła swój ostatni stan po ponownym połączeniu.',
    },
    multiChannelNote: {
      en: 'Switch ×8 uses 8 independent TX channels (up to 16 channels if RX Feedback is enabled on all 8). For large dashboards with many channels, MQTT avoids ESP32 BLE GATT table limits.',
      pl: 'Switch ×8 wykorzystuje 8 niezależnych kanałów TX (do 16 kanałów z włączonym RX Feedback na wszystkich). W rozbudowanych projektach MQTT pozwala uniknąć limitów tablicy BLE GATT w ESP32.',
    },
    setupSteps: {
      en: [
        'Add Switch ×8 from Super Widgets (Premium).',
        'Prefer MQTT if you also combine other multi-channel widgets on the same dashboard, or validate BLE GATT capacity in the Code Generator.',
      ],
      pl: [
        'Dodaj Switch ×8 z sekcji Super Widgets (Premium).',
        'Rozważ MQTT przy łączeniu z innymi widżetami wielokanałowymi, albo sprawdź walidację budżetu BLE GATT w Generatorze kodu.',
      ],
    },
    esp32Snippet: `// Reference: 8-channel switch bank (prefer MQTT for large channel counts)
const int BANK_PINS[8] = {4, 5, 13, 14, 16, 17, 18, 19};
void handleBankSwitch(int ch, const String& payload) {
  if (ch >= 0 && ch < 8) {
    digitalWrite(BANK_PINS[ch], payload == "ON" ? HIGH : LOW);
  }
}`,
    snippetNote: {
      en: 'Avoid strapping pins on your specific ESP32 variant when assigning 8 output GPIOs.',
      pl: 'Przy przydzielaniu 8 pinów GPIO unikaj pinów strappingowych dla konkretnego wariantu ESP32.',
    },
    relatedTutorials: ['esp32-relay-control', 'esp32-multi-channel-dashboard'],
  },
  {
    slug: 'dual-readout-compact',
    name: 'Dual Readout Compact',
    category: 'super',
    tier: 'premium',
    direction: 'RX',
    channels: 2,
    screenshot: 'widgetsSuper1',
    shortDesc: {
      en: 'Two independent numeric sensor readouts in one compact tile.',
      pl: 'Dwa niezależne odczyty liczbowe czujników w jednym kompaktowym kafelku.',
    },
    summary: {
      en: 'Dual Readout Compact is a Premium Super Widget that combines two Gauge-style RX channels (ch_1, ch_2) — such as Temperature and Humidity — with separate min/max/unit and separate MQTT topics or BLE UUIDs.',
      pl: 'Dual Readout Compact to Super Widget Premium łączący dwa kanały pomiarowe RX (ch_1, ch_2) — np. temperaturę i wilgotność — z osobnym min/max/jednostką oraz osobnymi topikami MQTT lub UUID BLE.',
    },
    useCases: {
      en: ['Climate tile: temperature + humidity (DHT22 / BME280)', 'Power tile: voltage + current', 'Tank tile: level + water temperature'],
      pl: ['Kafelek klimatyczny: temperatura + wilgotność (DHT22 / BME280)', 'Zasilanie: napięcie + prąd', 'Zbiornik: poziom + temperatura wody'],
    },
    bleDetails: {
      en: 'Two independent BLE NOTIFY/READ characteristics. No TX channels.',
      pl: 'Dwie niezależne charakterystyki BLE NOTIFY/READ. Brak kanałów TX.',
    },
    mqttDetails: {
      en: 'Two independent MQTT read topics (.../state). No TX channels.',
      pl: 'Dwa niezależne topiki odczytu MQTT (.../state). Brak kanałów TX.',
    },
    payloadFormat: {
      en: 'Plain UTF-8 numeric strings per channel (e.g. ch_1: "21.4", ch_2: "58").',
      pl: 'Czyste liczby UTF-8 na każdym kanale (np. ch_1: „21.4”, ch_2: „58”).',
    },
    payloadExamples: ['ch_1: 21.4', 'ch_2: 58'],
    params: [
      { name: 'ch_1 / ch_2 Min, Max, Unit', required: true, description: { en: 'Independent scale and UI unit per readout bar.', pl: 'Niezależna skala i jednostka UI dla każdego odczytu.' } },
      { name: 'ch_1 / ch_2 Read channels', required: true, description: { en: 'Two separate read topics or BLE NOTIFY UUIDs.', pl: 'Dwa osobne topiki odczytu lub UUID BLE NOTIFY.' } },
    ],
    reconnectBehavior: {
      en: 'Both RX channels wait for the next BLE notify or MQTT publish.',
      pl: 'Oba kanały RX oczekują na kolejne powiadomienie BLE lub publikację MQTT.',
    },
    multiChannelNote: {
      en: 'Each readout has its own independent RX channel, range, and unit. The Generator assigns both read channels automatically.',
      pl: 'Każdy odczyt ma w pełni niezależny kanał RX, zakres i jednostkę. Generator przydziela oba kanały automatycznie.',
    },
    setupSteps: {
      en: [
        'Add Dual Readout Compact from Super Widgets (Premium).',
        'Set ch_1 (e.g. Temperature, °C) and ch_2 (e.g. Humidity, %) with separate channels.',
      ],
      pl: [
        'Dodaj Dual Readout Compact z sekcji Super Widgets (Premium).',
        'Skonfiguruj ch_1 (np. Temperatura, °C) i ch_2 (np. Wilgotność, %) z osobnymi kanałami.',
      ],
    },
    esp32Snippet: `// Reference: publish two independent readings for Dual Readout Compact
String t = String(21.4f, 1);
String h = String(58.0f, 0);
// Publish t to ch_1 read topic and h to ch_2 read topic`,
    snippetNote: {
      en: 'No TX channel is used — this tile is purely for compact dual telemetry.',
      pl: 'Widżet nie posiada kanałów TX — służy wyłącznie do kompaktowej telemetrii dwukanałowej.',
    },
    relatedTutorials: ['esp32-temperature-humidity-monitoring', 'esp32-multi-channel-dashboard'],
  },
  {
    slug: 'comparative-gauge',
    name: 'Comparative Gauge',
    category: 'super',
    tier: 'premium',
    direction: 'RX',
    channels: 2,
    screenshot: 'widgetsSuper1',
    shortDesc: {
      en: 'Concentric dual gauge displaying two RX measurements and Δ = 1st − 2nd when units match.',
      pl: 'Koncentryczny podwójny wskaźnik prezentujący dwa pomiary RX oraz różnicę Δ = 1. − 2. przy zgodnych jednostkach.',
    },
    summary: {
      en: 'Comparative Gauge is a Premium Super Widget that displays two independent RX measurements as concentric arcs and automatically computes Δ (1st − 2nd) when both channels share the same unit.',
      pl: 'Comparative Gauge to Super Widget Premium wyświetlający dwa niezależne pomiary RX jako koncentryczne łuki oraz automatycznie wyliczający różnicę Δ (1. − 2.), gdy oba kanały mają tę samą jednostkę.',
    },
    useCases: {
      en: ['Measured temperature vs target setpoint', 'Supply vs return coolant/heating temperature', 'Indoor vs outdoor climate comparison', 'Smoker grate vs meat probe delta'],
      pl: ['Temperatura zmierzona vs temperatura zadana', 'Temperatura zasilania vs powrotu instalacji', 'Porównanie temperatury wewnątrz i na zewnątrz', 'Różnica dwóch sond temperaturowych'],
    },
    bleDetails: {
      en: 'Two independent BLE NOTIFY/READ characteristics.',
      pl: 'Dwie niezależne charakterystyki BLE NOTIFY/READ.',
    },
    mqttDetails: {
      en: 'Two independent MQTT read topics (.../state).',
      pl: 'Dwa niezależne topiki odczytu MQTT (.../state).',
    },
    payloadFormat: {
      en: 'Plain UTF-8 numeric strings on both channels (e.g. ch_1: "72.5", ch_2: "68.0").',
      pl: 'Czyste liczby UTF-8 na obu kanałach (np. ch_1: „72.5”, ch_2: „68.0”).',
    },
    payloadExamples: ['target: 72.5', 'actual: 68.0'],
    params: [
      { name: 'ch_1 / ch_2 Min, Max, Unit', required: true, description: { en: 'Match both units (e.g. °C and °C) to display the Δ difference readout.', pl: 'Ustaw tę samą jednostkę na obu kanałach (np. °C i °C), aby wyświetlić różnicę Δ.' } },
    ],
    reconnectBehavior: {
      en: 'Both RX channels wait for fresh BLE notify or MQTT messages.',
      pl: 'Oba kanały RX oczekują na nowe dane BLE lub MQTT.',
    },
    multiChannelNote: {
      en: 'Uses the same underlying dual-channel RX model as Dual Readout Compact with concentric visual presentation (gauge_duo is an internal storage compatibility alias, not a separate catalog tile).',
      pl: 'Korzysta z tego samego dwukanałowego modelu RX co Dual Readout Compact w prezentacji koncentrycznej (gauge_duo to wyłącznie alias zgodności zapisu, nie osobny kafelek w katalogu).',
    },
    setupSteps: {
      en: [
        'Add Comparative Gauge from Super Widgets (Premium).',
        'Configure matching units on ch_1 and ch_2 to enable the automatic Δ = 1st − 2nd indicator.',
      ],
      pl: [
        'Dodaj Comparative Gauge z sekcji Super Widgets (Premium).',
        'Ustaw zgodne jednostki na ch_1 i ch_2, aby włączyć automatyczne wyświetlanie Δ = 1. − 2.',
      ],
    },
    esp32Snippet: `// Reference: publish two comparable readings
// ch_1 (measured): "27.5", ch_2 (target): "27.0" -> displays Δ +0.5°C`,
    snippetNote: {
      en: 'Both channels are RX-only; to control a setpoint from the same tile, use Setpoint Panel.',
      pl: 'Oba kanały są wyłącznie odbiorcze (RX); aby również sterować nastawą w jednym kafelku, użyj Setpoint Panel.',
    },
    relatedTutorials: ['esp32-temperature-humidity-monitoring', 'esp32-multi-channel-dashboard'],
  },
  {
    slug: 'chart-x3',
    name: 'Chart ×3',
    category: 'super',
    tier: 'premium',
    direction: 'RX',
    channels: 3,
    screenshot: 'widgetsSuper1',
    shortDesc: {
      en: 'Three independent chart series in one tile with per-series CHS v1 sync and fullscreen view.',
      pl: 'Trzy niezależne serie wykresu w jednym kafelku z synchronizacją CHS v1 i widokiem pełnoekranowym.',
    },
    summary: {
      en: 'Chart ×3 is a Premium Super Widget combining three independent Chart series (series_1, series_2, series_3) with mixed-unit independent scaling, per-series CHS v1 RAM buffering, and 120 SQLite samples per series.',
      pl: 'Chart ×3 to Super Widget Premium łączący trzy niezależne serie wykresu (series_1, series_2, series_3) z niezależnym skalowaniem różnych jednostek, osobnym buforowaniem CHS v1 i historią 120 próbek SQLite na każdą serię.',
    },
    useCases: {
      en: ['Temperature + Humidity + Barometric Pressure weather strip', 'Three-zone thermal monitoring', 'Voltage + Current + Power trend view'],
      pl: ['Stacja pogodowa: temperatura + wilgotność + ciśnienie', 'Monitorowanie temperatur w trzech strefach', 'Trend napięcia, prądu i mocy'],
    },
    bleDetails: {
      en: 'Three separate live BLE NOTIFY characteristics plus optional per-series BLE history characteristics for CHS v1.',
      pl: 'Trzy osobne charakterystyki BLE NOTIFY dla danych na żywo oraz opcjonalne charakterystyki historii BLE dla CHS v1.',
    },
    mqttDetails: {
      en: 'Three separate MQTT live read topics plus optional per-series .../hist/cmd and .../hist/data topics for CHS v1.',
      pl: 'Trzy osobne topiki odczytu MQTT oraz opcjonalne topiki .../hist/cmd i .../hist/data dla każdej serii CHS v1.',
    },
    payloadFormat: {
      en: 'Plain UTF-8 numeric strings per series (e.g. series_1: "22.5", series_2: "58", series_3: "1014").',
      pl: 'Czyste liczby UTF-8 dla każdej serii (np. series_1: „22.5”, series_2: „58”, series_3: „1014”).',
    },
    payloadExamples: ['series_1: 22.5', 'series_2: 58', 'series_3: 1014'],
    params: [
      { name: 'Per-series buffering (CHS v1)', required: false, description: { en: 'Toggle ESP32 RAM ring buffering (up to 120 samples) and sampling interval (1 s–1 h, default 60 s) independently per series.', pl: 'Niezależne włączenie buforowania RAM na ESP32 (do 120 próbek) i interwału (1 s – 1 h, domyślnie 60 s) dla każdej serii.' } },
      { name: 'Per-series Unit', required: false, description: { en: 'Mixed units (e.g. °C, %, hPa) are scaled independently on the chart.', pl: 'Różne jednostki (np. °C, %, hPa) są skalowane niezależnie.' } },
    ],
    reconnectBehavior: {
      en: 'Each series keeps up to 120 samples in local SQLite and syncs independently via CHS v1 when enabled in generated firmware.',
      pl: 'Każda seria przechowuje do 120 próbek w SQLite i synchronizuje się niezależnie przez CHS v1 przy wygenerowanym firmware.',
    },
    multiChannelNote: {
      en: 'Chart ×3 contains three independent Chart components — not one shared history. Each series has its own live channel, optional CHS history channel, and sampling interval.',
      pl: 'Chart ×3 to trzy w pełni niezależne komponenty wykresu — nie jedna wspólna historia. Każda seria ma własny kanał live, opcjonalny kanał historii CHS i interwał próbkowania.',
    },
    setupSteps: {
      en: [
        'Add Chart ×3 from Super Widgets (Premium).',
        'Configure units, channels, and optional ESP32 RAM buffering interval for series_1, series_2, and series_3.',
        'Tap the expand icon on the tile to inspect trends in fullscreen view.',
      ],
      pl: [
        'Dodaj Chart ×3 z sekcji Super Widgets (Premium).',
        'Skonfiguruj jednostki, kanały oraz opcjonalny interwał buforowania RAM ESP32 dla series_1, series_2 i series_3.',
        'Kliknij ikonę powiększenia na kafelku, aby analizować wykres na pełnym ekranie.',
      ],
    },
    esp32Snippet: `// Reference: three independent BME280 readings for Chart x3
// series_1 (temp): "22.5" | series_2 (humidity): "58.0" | series_3 (pressure): "1013.7"
// Use the Code Generator for full per-series CHS v1 RAM ring buffering.`,
    snippetNote: {
      en: 'Each series maintains its own 120-sample ring buffer when CHS v1 is enabled in the Code Generator.',
      pl: 'Każda seria posiada własny 120-próbkowy bufor kołowy przy włączonym CHS v1 w Generatorze.',
    },
    relatedTutorials: ['esp32-visualize-data-chart', 'esp32-multi-channel-dashboard'],
  },

  // =========================
  // PREMIUM SMART PANELS (4)
  // =========================
  {
    slug: 'multi-control',
    name: 'Multi Control',
    category: 'smart-panel',
    tier: 'premium',
    direction: 'TX',
    channels: 5,
    supportsRxFeedback: true,
    screenshot: 'widgetsSuper3Premium',
    shortDesc: {
      en: 'Four independent TX switches paired with a master TX slider in one panel.',
      pl: 'Cztery niezależne przełączniki TX oraz główny suwak TX w jednym panelu.',
    },
    summary: {
      en: 'Multi Control is a Premium Smart Panel combining four Switches (switch_1…switch_4) and one master Slider (slider_1) — five independent TX channels with optional RX Feedback per control.',
      pl: 'Multi Control to Smart Panel Premium łączący cztery przełączniki (switch_1…switch_4) oraz jeden główny suwak (slider_1) — pięć niezależnych kanałów TX z opcjonalnym RX Feedback dla każdej kontrolki.',
    },
    useCases: {
      en: ['4 lighting zones + master PWM dimmer', '4 fan/ventilation zones + master speed', '4 solenoid zones + master pump speed'],
      pl: ['4 strefy oświetlenia + główny ściemniacz PWM', '4 strefy wentylacji + główna prędkość', '4 sekcje nawadniania + regulacja wydajności pompy'],
    },
    bleDetails: {
      en: 'Five separate BLE WRITE characteristics (4 switches + 1 slider), plus optional NOTIFY characteristics per control for RX Feedback.',
      pl: 'Pięć osobnych charakterystyk BLE WRITE (4 przełączniki + 1 suwak) oraz opcjonalne charakterystyki NOTIFY dla RX Feedback.',
    },
    mqttDetails: {
      en: 'Five separate MQTT write topics (.../set), plus optional read topics (.../state) when RX Feedback is enabled.',
      pl: 'Pięć osobnych topików zapisu MQTT (.../set) oraz opcjonalne topiki odczytu (.../state) dla RX Feedback.',
    },
    payloadFormat: {
      en: 'Switches send "ON"/"OFF" (or custom ON/OFF values in Generator); master Slider sends integer UTF-8 within min–max.',
      pl: 'Przełączniki wysyłają „ON”/„OFF”; suwak główny wysyła wartość liczbową UTF-8 w zakresie min–max.',
    },
    payloadExamples: ['switch_2: ON', 'slider: 55'],
    params: [
      { name: 'switch_1…switch_4', required: true, description: { en: 'Four independent switch channels (optional GPIO pin & RX Feedback in Generator).', pl: 'Cztery niezależne kanały przełączników (opcjonalny pin GPIO i RX Feedback w Generatorze).' } },
      { name: 'slider_1', required: true, description: { en: 'Master slider channel with PWM pin, Minimum, Maximum, Step, Unit, and optional RX Feedback.', pl: 'Kanał suwaka głównego z pinem PWM, Minimum, Maximum, Step, Unit i opcjonalnym RX Feedback.' } },
    ],
    reconnectBehavior: {
      en: 'Each TX component replays its last saved value on reconnect; optional RX Feedback reflects device-confirmed state.',
      pl: 'Każdy komponent TX odtwarza ostatni stan po ponownym połączeniu; opcjonalny RX Feedback pokazuje stan potwierdzony przez urządzenie.',
    },
    multiChannelNote: {
      en: 'Multi Control exposes 5 independent TX channels (and up to 5 optional RX Feedback channels). Configure each component channel and range separately.',
      pl: 'Multi Control udostępnia 5 niezależnych kanałów TX (oraz do 5 opcjonalnych kanałów RX Feedback). Każdy element konfiguruje się osobno.',
    },
    setupSteps: {
      en: [
        'Add Multi Control from Super Widgets / Smart Panels (Premium).',
        'Configure switch_1 through switch_4 and slider_1 ranges/pins.',
        'Enable "Read current device state" on any control where your ESP32 echoes confirmed hardware state.',
      ],
      pl: [
        'Dodaj Multi Control z sekcji Super Widgets / Smart Panels (Premium).',
        'Skonfiguruj switch_1 do switch_4 oraz zakresy/piny dla slider_1.',
        'Włącz „Read current device state” dla kontrolek, dla których ESP32 odsyła potwierdzony stan.',
      ],
    },
    esp32Snippet: `// Reference: Multi Control — 4 zone relays + 1 master PWM output
// Wire each switch_1..4 channel to its relay GPIO and slider_1 to PWM duty.`,
    snippetNote: {
      en: 'See the Multi Control configuration screenshots on the Features and Code Generator docs.',
      pl: 'Zobacz zrzuty ekranu konfiguracji Multi Control w dokumentacji Generatora kodu.',
    },
    relatedTutorials: ['esp32-multi-channel-dashboard', 'esp32-relay-control'],
  },
  {
    slug: 'control-gauge-compact',
    name: 'Control Gauge Compact',
    category: 'smart-panel',
    tier: 'premium',
    direction: 'Bidirectional',
    channels: 2,
    supportsRxFeedback: true,
    screenshot: 'widgetsSuper1',
    shortDesc: {
      en: 'Live RX gauge readout paired with a TX control switch in one compact tile.',
      pl: 'Wskaźnik pomiarowy RX połączony z przełącznikiem TX w jednym kompaktowym kafelku.',
    },
    summary: {
      en: 'Control Gauge Compact is a Premium bidirectional Smart Panel pairing a live Gauge (RX) with a control Switch (TX) and optional Switch RX Feedback to compare the requested and reported states.',
      pl: 'Control Gauge Compact to dwukierunkowy Smart Panel Premium łączący wskaźnik Gauge (RX) z przełącznikiem Switch (TX) oraz opcjonalnym RX Feedback porównującym stan zadany z raportowanym.',
    },
    useCases: {
      en: ['Chamber temperature gauge + heater switch', 'Room temperature + ventilation fan switch', 'Water level gauge + fill pump switch'],
      pl: ['Temperatura komory + przełącznik grzałki', 'Temperatura pomieszczenia + przełącznik wentylacji', 'Poziom wody + przełącznik pompy'],
    },
    bleDetails: {
      en: 'One BLE NOTIFY/READ characteristic for the Gauge plus one BLE WRITE characteristic for the Switch (and optional NOTIFY for Switch RX Feedback).',
      pl: 'Jedna charakterystyka BLE NOTIFY/READ dla wskaźnika Gauge oraz jedna BLE WRITE dla przełącznika (i opcjonalna NOTIFY dla RX Feedback).',
    },
    mqttDetails: {
      en: 'One MQTT read topic for the Gauge plus one MQTT write topic for the Switch (and optional read topic for Switch RX Feedback).',
      pl: 'Jeden topik odczytu MQTT dla Gauge oraz jeden topik zapisu MQTT dla przełącznika (i opcjonalny topik odczytu dla RX Feedback).',
    },
    payloadFormat: {
      en: 'Gauge RX: numeric UTF-8 (e.g. "68.4"). Switch TX: "ON" / "OFF". Optional Switch RX Feedback echoes "ON" / "OFF".',
      pl: 'Gauge RX: liczba UTF-8 (np. „68.4”). Switch TX: „ON” / „OFF”. Opcjonalny RX Feedback odsyła „ON” / „OFF”.',
    },
    payloadExamples: ['Gauge: 68.4', 'Switch TX: ON', 'Switch TX: OFF'],
    params: [
      { name: 'Gauge Min, Max, Unit, RX channel', required: true, description: { en: 'Live measurement configuration.', pl: 'Konfiguracja pomiaru na żywo.' } },
      { name: 'Switch TX channel + optional RX Feedback', required: true, description: { en: 'Control channel; optional RX Feedback shows "State matches" when firmware confirms.', pl: 'Kanał sterujący; opcjonalny RX Feedback pokazuje „Stan zgodny” po potwierdzeniu z firmware.' } },
    ],
    reconnectBehavior: {
      en: 'Switch replays its last TX state; Gauge and optional Switch RX Feedback wait for firmware updates.',
      pl: 'Przełącznik wysyła ostatni stan TX; Gauge i opcjonalny RX Feedback czekają na dane z firmware.',
    },
    multiChannelNote: {
      en: 'Two primary components = two independent channels (Gauge read + Switch write). Enabling Switch RX Feedback adds a confirmation read channel without replacing TX.',
      pl: 'Dwa główne komponenty = dwa niezależne kanały (odczyt Gauge + zapis Switch). Włączenie RX Feedback dodaje kanał potwierdzenia bez zastępowania TX.',
    },
    setupSteps: {
      en: [
        'Add Control Gauge Compact from Super Widgets (Premium).',
        'Configure the Gauge RX range/unit and the Switch TX channel.',
        'Enable RX Feedback when you want confirmation beyond "command left the phone".',
      ],
      pl: [
        'Dodaj Control Gauge Compact z sekcji Super Widgets (Premium).',
        'Skonfiguruj zakres/jednostkę Gauge RX oraz kanał Switch TX.',
        'RX Feedback porównuje komendę z odczytem. Fizyczne działanie urządzenia wymaga osobnego pomiaru.',
      ],
    },
    esp32Snippet: `// Reference: echo confirmed Switch state for RX Feedback
void handleHeaterSwitch(const String& cmd) {
  bool on = (cmd == "ON");
  digitalWrite(HEATER_RELAY_PIN, on ? HIGH : LOW);
  // Echo confirmed state on Switch RX Feedback channel:
  // publishFeedback(on ? "ON" : "OFF");
}`,
    snippetNote: {
      en: 'Generator expands both Gauge and Switch components into sketch stubs and unique UUIDs/topics.',
      pl: 'Generator rozkłada oba komponenty (Gauge i Switch) na osobne fragmenty kodu oraz unikalne UUID/topiki.',
    },
    relatedTutorials: ['esp32-greenhouse-monitoring', 'esp32-multi-channel-dashboard'],
  },
  {
    slug: 'setpoint-panel',
    name: 'Setpoint Panel',
    category: 'smart-panel',
    tier: 'premium',
    direction: 'Bidirectional',
    channels: 2,
    supportsRxFeedback: true,
    screenshot: 'widgetsSuper2',
    shortDesc: {
      en: 'Live RX sensor reading paired with a TX numeric stepper setpoint.',
      pl: 'Bieżący pomiar RX połączony z nastawą krokową TX (Numeric Stepper).',
    },
    summary: {
      en: 'Setpoint Panel is a Premium bidirectional Smart Panel pairing a live process readout (RX) with a Numeric Stepper setpoint (TX) and optional RX Feedback so firmware can confirm the accepted target.',
      pl: 'Setpoint Panel to dwukierunkowy Smart Panel Premium łączący odczyt bieżący procesu (RX) z krokową nastawą wartości zadanej (TX) oraz opcjonalnym RX Feedback potwierdzającym przyjętą nastawę.',
    },
    useCases: {
      en: ['Room thermostat: measured temperature + target temperature', 'Greenhouse humidity control: live %RH + target %RH', 'Incubator or fermentation chamber setpoint'],
      pl: ['Termostat pokojowy: temperatura zmierzona + temperatura zadana', 'Kontrola wilgotności w szklarni: bieżąca %RH + cel %RH', 'Nastawa komory fermentacyjnej lub inkubatora'],
    },
    bleDetails: {
      en: 'One BLE NOTIFY/READ characteristic for live readout plus one BLE WRITE characteristic for setpoint (and optional NOTIFY for RX Feedback).',
      pl: 'Jedna charakterystyka BLE NOTIFY/READ dla odczytu oraz jedna BLE WRITE dla nastawy (i opcjonalna NOTIFY dla RX Feedback).',
    },
    mqttDetails: {
      en: 'One MQTT read topic for live readout plus one MQTT write topic for setpoint (and optional read topic for RX Feedback).',
      pl: 'Jeden topik odczytu MQTT dla pomiaru oraz jeden topik zapisu MQTT dla nastawy (i opcjonalny topik odczytu dla RX Feedback).',
    },
    payloadFormat: {
      en: 'Readout RX: numeric UTF-8 (e.g. "21.0"). Setpoint TX: numeric UTF-8 (e.g. "22.5" or "27").',
      pl: 'Odczyt RX: liczba UTF-8 (np. „21.0”). Nastawa TX: liczba UTF-8 (np. „22.5” lub „27”).',
    },
    payloadExamples: ['readout: 21.0', 'setpoint TX: 22.5'],
    params: [
      { name: 'Readout RX channel & unit', required: true, description: { en: 'Live process measurement channel.', pl: 'Kanał bieżącego pomiaru procesu.' } },
      { name: 'Setpoint TX min/max/step & optional RX Feedback', required: true, description: { en: 'Software setpoint command; no physical GPIO is required unless you wire actuators in USER_*.', pl: 'Programowa komenda nastawy; nie wymaga fizycznego GPIO, dopóki sam nie podłączysz aktuatora w USER_*.' } },
    ],
    reconnectBehavior: {
      en: 'Setpoint TX replays last saved value; live readout and optional RX Feedback wait for ESP32 updates.',
      pl: 'Nastawa TX wysyła ostatnią zapisaną wartość; odczyt bieżący i opcjonalny RX Feedback czekają na dane z ESP32.',
    },
    multiChannelNote: {
      en: 'Two independent channels: process readout (RX) + target setpoint (TX), plus optional setpoint RX Feedback.',
      pl: 'Dwa niezależne kanały: odczyt procesu (RX) + nastawa docelowa (TX) oraz opcjonalny RX Feedback dla nastawy.',
    },
    setupSteps: {
      en: [
        'Add Setpoint Panel from Super Widgets (Premium).',
        'Set the live readout channel and the stepper min/max/unit.',
        'In your ESP32 control loop, compare measured value against setpoint with hysteresis and optionally echo the accepted setpoint back.',
      ],
      pl: [
        'Dodaj Setpoint Panel z sekcji Super Widgets (Premium).',
        'Skonfiguruj kanał odczytu oraz min/max/jednostkę nastawy.',
        'W pętli sterującej ESP32 porównuj pomiar z nastawą (z histerezą) i opcjonalnie odsyłaj zaakceptowaną nastawę jako RX Feedback.',
      ],
    },
    esp32Snippet: `// Reference: hysteresis thermostat driven by Setpoint Panel
float setpointC = 22.0f;
void handleSetpoint(const String& payload) {
  setpointC = constrain(payload.toFloat(), 5.0f, 35.0f);
  // Optional RX Feedback: echo String(setpointC, 1)
}`,
    snippetNote: {
      en: 'The setpoint is a software value on the ESP32 — always add independent thermal cutouts on heating equipment.',
      pl: 'Nastawa jest wartością programową na ESP32 — w urządzeniach grzewczych zawsze stosuj niezależne zabezpieczenia termiczne.',
    },
    relatedTutorials: ['esp32-greenhouse-monitoring', 'esp32-multi-channel-dashboard'],
  },
  {
    slug: 'trend-control',
    name: 'Trend Control',
    category: 'smart-panel',
    tier: 'premium',
    direction: 'Bidirectional',
    channels: 2,
    supportsRxFeedback: true,
    screenshot: 'widgetsSuper3Premium',
    shortDesc: {
      en: 'Live + CHS v1 trend chart paired with an integrated TX control switch.',
      pl: 'Wykres trendu (live + CHS v1) połączony ze zintegrowanym przełącznikiem TX.',
    },
    summary: {
      en: 'Trend Control is a Premium bidirectional Smart Panel combining one Chart series (RX, with optional CHS v1 ESP32 RAM buffering) and an independent control Switch (TX, with optional RX Feedback).',
      pl: 'Trend Control to dwukierunkowy Smart Panel Premium łączący jedną serię wykresu Chart (RX, z opcjonalnym buforowaniem CHS v1 w RAM ESP32) oraz niezależny przełącznik sterujący (TX, z opcjonalnym RX Feedback).',
    },
    useCases: {
      en: ['Temperature trend + pump/heater enable switch', 'Soil moisture trend + irrigation switch', 'Battery voltage trend + load disconnect switch'],
      pl: ['Trend temperatury + włącznik pompy lub grzałki', 'Trend wilgotności gleby + przełącznik nawadniania', 'Trend napięcia baterii + przełącznik obciążenia'],
    },
    bleDetails: {
      en: 'Live Chart NOTIFY characteristic (+ optional CHS v1 history characteristic) plus independent Switch WRITE characteristic (+ optional RX Feedback NOTIFY).',
      pl: 'Charakterystyka BLE NOTIFY dla wykresu (+ opcjonalna charakterystyka historii CHS v1) oraz niezależna charakterystyka WRITE dla przełącznika (+ opcjonalna NOTIFY dla RX Feedback).',
    },
    mqttDetails: {
      en: 'Live Chart read topic (+ optional .../hist/cmd and .../hist/data for CHS v1) plus independent Switch write topic (+ optional RX Feedback read topic).',
      pl: 'Topik odczytu wykresu (+ opcjonalne .../hist/cmd i .../hist/data dla CHS v1) oraz niezależny topik zapisu przełącznika (+ opcjonalny topik RX Feedback).',
    },
    payloadFormat: {
      en: 'Chart RX: numeric UTF-8 (e.g. "24.1"). Switch TX: "ON" / "OFF".',
      pl: 'Chart RX: liczba UTF-8 (np. „24.1”). Switch TX: „ON” / „OFF”.',
    },
    payloadExamples: ['chart: 24.1', 'switch: ON'],
    params: [
      { name: 'Chart series + CHS v1 buffering', required: true, description: { en: 'Same 120-sample SQLite + optional ESP32 RAM ring buffer behavior as classic Chart.', pl: 'Takie samo działanie jak w klasycznym Chart: 120 próbek w SQLite + opcjonalny bufor RAM ESP32.' } },
      { name: 'Switch TX channel + optional RX Feedback', required: true, description: { en: 'Independent ON/OFF control channel.', pl: 'Niezależny kanał sterowania ON/OFF.' } },
    ],
    reconnectBehavior: {
      en: 'Chart recovers buffered samples via CHS v1 if enabled; Switch replays its last saved TX state.',
      pl: 'Wykres odzyskuje zbuforowane próbki przez CHS v1 (jeśli włączone); przełącznik wysyła ostatni stan TX.',
    },
    multiChannelNote: {
      en: 'The Chart channel and Switch channel are completely independent. Enabling RX Feedback on the Switch is optional.',
      pl: 'Kanał wykresu i kanał przełącznika są całkowicie niezależne. Włączenie RX Feedback na przełączniku jest opcjonalne.',
    },
    setupSteps: {
      en: [
        'Add Trend Control from Super Widgets (Premium).',
        'Configure the Chart unit and optional CHS v1 sampling interval (1 s–1 h, default 60 s).',
        'Configure the Switch channel and optional RX Feedback.',
      ],
      pl: [
        'Dodaj Trend Control z sekcji Super Widgets (Premium).',
        'Skonfiguruj jednostkę wykresu oraz opcjonalny interwał CHS v1 (1 s – 1 h, domyślnie 60 s).',
        'Skonfiguruj kanał przełącznika i opcjonalny RX Feedback.',
      ],
    },
    esp32Snippet: `// Reference: Trend Control pairs live Chart samples (e.g. "24.1")
// with an independent Switch channel ("ON"/"OFF"). Generate full CHS v1 code in-app.`,
    snippetNote: {
      en: 'Use the in-app Arduino Code Generator to wire CHS v1 buffering and the Switch channel together.',
      pl: 'Użyj Generatora kodu w aplikacji, aby od razu połączyć buforowanie CHS v1 i kanał przełącznika.',
    },
    relatedTutorials: ['esp32-visualize-data-chart', 'esp32-greenhouse-monitoring'],
  },
];

export function getWidgetBySlug(slug: string): WidgetSpec | undefined {
  return WIDGETS.find((w) => w.slug === slug);
}

export function getWidgetsByCategory(category: WidgetCategory): WidgetSpec[] {
  return WIDGETS.filter((w) => w.category === category);
}
