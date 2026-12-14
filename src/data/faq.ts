import type { Locale } from './site';

export interface FaqEntry {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'what-is-ampersense',
    question: {
      en: 'What is AmperSense?',
      pl: 'Czym jest AmperSense?',
    },
    answer: {
      en: 'AmperSense – IoT Controller is an Android application published by AM Studio Labs for creating custom IoT dashboards, monitoring sensor data, and controlling ESP32 microcontrollers over Bluetooth Low Energy (BLE) and MQTT. It includes 15 classic widgets, 10 Premium Super Widgets and Smart Panels, and a built-in Arduino code generator for ESP32.',
      pl: 'AmperSense – IoT Controller to aplikacja na system Android wydawana przez AM Studio Labs, służąca do tworzenia własnych dashboardów IoT, monitorowania danych z czujników oraz sterowania mikrokontrolerami ESP32 przez Bluetooth Low Energy (BLE) i MQTT. Zawiera 15 widżetów klasycznych, 10 zaawansowanych widżetów Premium (Super Widgets i Smart Panels) oraz wbudowany generator kodu Arduino dla ESP32.',
    },
  },
  {
    id: 'how-does-ampersense-work',
    question: {
      en: 'How does AmperSense work?',
      pl: 'Jak działa AmperSense?',
    },
    answer: {
      en: 'Each widget on a dashboard maps to a communication channel: a BLE GATT characteristic UUID (WRITE for commands, NOTIFY/READ for telemetry) or an MQTT topic (.../set for commands, .../state for readings). All payloads are UTF-8 text strings such as "ON", "OFF", "23.5", or "RGB:255,0,0". You can configure channels manually or use the guided Arduino Code Generator to produce a matching ESP32 sketch and dashboard together.',
      pl: 'Każdy widżet na dashboardzie odpowiada kanałowi komunikacji: charakterystyce BLE GATT o określonym UUID (WRITE dla poleceń, NOTIFY/READ dla odczytów) lub topikowi MQTT (.../set dla komend, .../state dla pomiarów). Wszystkie dane przesyłane są jako tekst UTF-8, np. "ON", "OFF", "23.5" lub "RGB:255,0,0". Kanały możesz skonfigurować ręcznie albo użyć wbudowanego Generatora kodu Arduino, który tworzy jednocześnie szkic ESP32 i dopasowany dashboard.',
    },
  },
  {
    id: 'control-esp32-from-phone',
    question: {
      en: 'How do I control an ESP32 from my phone?',
      pl: 'Jak sterować ESP32 z telefonu?',
    },
    answer: {
      en: 'Install AmperSense from Google Play, tap Add dashboard, choose "Create with generator", select your ESP32 board model and protocol (BLE or MQTT), add widgets such as Switch or Gauge, export the generated Arduino sketch, upload it to your ESP32 in Arduino IDE, and connect from the dashboard.',
      pl: 'Zainstaluj AmperSense z Google Play, wybierz dodawanie dashboardu i opcję „Utwórz z generatorem”, wskaż model płytki ESP32 oraz protokół (BLE lub MQTT), dodaj widżety (np. Switch lub Gauge), wyeksportuj wygenerowany szkic Arduino, wgraj go na ESP32 w Arduino IDE i połącz się z poziomu dashboardu.',
    },
  },
  {
    id: 'support-ble',
    question: {
      en: 'Does AmperSense support Bluetooth Low Energy (BLE)?',
      pl: 'Czy AmperSense obsługuje Bluetooth Low Energy (BLE)?',
    },
    answer: {
      en: 'Yes. BLE connects your Android phone directly to the ESP32 without Wi-Fi, a router, or an MQTT broker. Sending widgets use WRITE characteristics and receiving widgets use NOTIFY/READ characteristics inside a GATT service.',
      pl: 'Tak. BLE łączy telefon z Androidem bezpośrednio z mikrokontrolerem ESP32 bez Wi-Fi, routera ani brokera MQTT. Widżety wysyłające korzystają z charakterystyk WRITE, a odbierające z NOTIFY/READ w obrębie serwisu GATT.',
    },
  },
  {
    id: 'support-mqtt',
    question: {
      en: 'Does AmperSense support MQTT?',
      pl: 'Czy AmperSense obsługuje MQTT?',
    },
    answer: {
      en: 'Yes. AmperSense connects as an MQTT client to a broker you specify (for example a local Mosquitto broker on your LAN on port 1883). AmperSense subscribes to {Base Topic}/# and tracks ESP32 presence separately from the broker connection using {Base Topic}/device/status (retained "online"/"offline" with Last Will and Testament).',
      pl: 'Tak. AmperSense łączy się jako klient MQTT z wybranym przez Ciebie brokerem (np. lokalnym brokerem Mosquitto w sieci LAN na porcie 1883). Aplikacja subskrybuje {Base Topic}/# i śledzi obecność ESP32 niezależnie od samego połączenia z brokerem przez topik {Base Topic}/device/status (retained "online"/"offline" z LWT).',
    },
  },
  {
    id: 'use-without-internet',
    question: {
      en: 'Can I use AmperSense without the internet?',
      pl: 'Czy mogę używać AmperSense bez dostępu do internetu?',
    },
    answer: {
      en: 'Yes for device control and monitoring. BLE works directly between your phone and ESP32 with no network at all, and MQTT works over a local LAN broker without internet access. Internet access is only needed for Google Play installation, Premium subscription purchase/verification via Google Play and RevenueCat, or if you choose a remote MQTT broker.',
      pl: 'Tak — w zakresie sterowania i monitorowania urządzeń. BLE działa bezpośrednio między telefonem a ESP32 bez żadnej sieci, a MQTT działa z lokalnym brokerem w sieci LAN bez internetu. Połączenie z internetem jest potrzebne wyłącznie do pobrania aplikacji z Google Play, zakupu lub weryfikacji subskrypcji Premium (Google Play / RevenueCat) albo gdy sam wybierzesz zdalny broker MQTT.',
    },
  },
  {
    id: 'need-cloud-account',
    question: {
      en: 'Do I need a cloud account?',
      pl: 'Czy muszę zakładać konto w chmurze?',
    },
    answer: {
      en: 'No. AmperSense does not require user registration or a cloud account. Dashboards, widgets, generator projects, and settings are stored locally on your device. There is no AM Studio Labs cloud server storing your dashboards.',
      pl: 'Nie. AmperSense nie wymaga rejestracji ani konta w chmurze. Dashboardy, widżety, projekty Generatora i ustawienia są przechowywane lokalnie na Twoim urządzeniu. AM Studio Labs nie utrzymuje chmury przechowującej Twoje dashboardy.',
    },
  },
  {
    id: 'supported-esp32-boards',
    question: {
      en: 'Which ESP32 boards are supported?',
      pl: 'Jakie płytki ESP32 są obsługiwane?',
    },
    answer: {
      en: 'The Arduino Code Generator directly supports ESP32, ESP32-S2 (MQTT only, no BLE), ESP32-S3, ESP32-C2, ESP32-C3, ESP32-C5, ESP32-C6, ESP32-H2 (BLE only, no Wi-Fi/MQTT), and other compatible ESP32 boards using Arduino Core for ESP32. Any other BLE or MQTT microcontroller that speaks UTF-8 text payloads can also be wired to a manual dashboard.',
      pl: 'Generator kodu Arduino obsługuje bezpośrednio: ESP32, ESP32-S2 (tylko MQTT, bez BLE), ESP32-S3, ESP32-C2, ESP32-C3, ESP32-C5, ESP32-C6, ESP32-H2 (tylko BLE, bez Wi-Fi/MQTT) oraz inne kompatybilne płytki z Arduino Core dla ESP32. W trybie ręcznym możesz też podłączyć inne mikrokontrolery BLE lub MQTT wysyłające dane w formacie UTF-8.',
    },
  },
  {
    id: 'custom-iot-dashboard',
    question: {
      en: 'Can I create my own IoT dashboard?',
      pl: 'Czy mogę stworzyć własny dashboard IoT?',
    },
    answer: {
      en: 'Yes. You can create dashboards manually (choosing BLE or MQTT and configuring each widget channel) or with the guided Code Generator. On a dashboard, press and hold any tile and drag it to reorder widgets, and edit names, ranges, units, commands, and channels anytime.',
      pl: 'Tak. Możesz tworzyć dashboardy ręcznie (wybierając BLE lub MQTT i konfigurując kanały widżetów) lub z użyciem kreatora Generatora kodu. Na gotowym dashboardzie możesz przytrzymać kafelek i przeciągnąć go, aby zmienić kolejność widżetów, a także w dowolnym momencie edytować nazwy, zakresy, jednostki, komendy i kanały.',
    },
  },
  {
    id: 'generate-arduino-code',
    question: {
      en: 'Can AmperSense generate Arduino code?',
      pl: 'Czy AmperSense potrafi wygenerować kod Arduino?',
    },
    answer: {
      en: 'Yes. The built-in 4-step Arduino Code Generator lets you select your ESP32 model, choose BLE or MQTT, configure widgets and GPIO/PWM pins or Chart History Sync intervals, and generate a matching Arduino sketch alongside a pre-wired dashboard with matching UUIDs or MQTT topics.',
      pl: 'Tak. Wbudowany 4-etapowy Generator kodu Arduino pozwala wybrać model ESP32, protokół BLE lub MQTT, dodać widżety wraz z pinami GPIO/PWM czy interwałami buforowania wykresów, a następnie wygenerować szkic Arduino i dopasowany dashboard ze zgodnymi UUID lub topikami MQTT.',
    },
  },
  {
    id: 'monitor-temp-humidity',
    question: {
      en: 'Can I monitor temperature and humidity?',
      pl: 'Czy mogę monitorować temperaturę i wilgotność?',
    },
    answer: {
      en: 'Yes. You can display temperature and humidity using Free widgets such as Gauge and Chart, or Premium widgets such as Label, Dual Readout Compact (two readings in one tile), Comparative Gauge, or Chart ×3. The in-app First Steps section even includes a ready-made DHT11/DHT22 temperature readings BLE starter guide.',
      pl: 'Tak. Temperaturę i wilgotność możesz wyświetlać za pomocą darmowych widżetów Gauge i Chart albo widżetów Premium takich jak Label, Dual Readout Compact (dwa odczyty w jednym kafelku), Comparative Gauge czy Chart ×3. Sekcja „Pierwsze kroki” w aplikacji zawiera także gotowy projekt startowy dla czujnika DHT11/DHT22 przez BLE.',
    },
  },
  {
    id: 'esp32-after-closing-app',
    question: {
      en: 'Does the ESP32 continue working after I close the app?',
      pl: 'Czy ESP32 działa dalej po zamknięciu aplikacji?',
    },
    answer: {
      en: 'Yes. The generator leaves Timer and Schedule handling for you to implement. Once uploaded, firmware logic such as timers, schedules, relay states, or sensor sampling continues running on the ESP32 itself. However, leaving the dashboard or backgrounding/locking the phone ends the active communication session in standard builds (no Foreground Service keep-alive). If Chart History Sync (CHS v1) is enabled in generated firmware, the ESP32 buffers up to 120 samples in RAM while the phone is disconnected and syncs them when you reconnect.',
      pl: 'Tak. Obsługę Timer i Schedule trzeba dopisać w szkicu. Autonomiczna logika wgrana na ESP32 (np. timery, harmonogramy, stany przekaźników czy zbieranie próbek) działa dalej niezależnie na mikrokontrolerze. Opuszczenie dashboardu lub uśpienie telefonu kończy jednak aktywną sesję komunikacji w standardowych wersjach aplikacji (brak usługi Foreground Service w tle). Jeśli w wygenerowanym firmware włączono Chart History Sync (CHS v1), ESP32 buforuje do 120 próbek w pamięci RAM i synchronizuje je po ponownym połączeniu.',
    },
  },
  {
    id: 'chart-history-work',
    question: {
      en: 'How does chart history work?',
      pl: 'Jak działa historia wykresów?',
    },
    answer: {
      en: 'AmperSense stores up to 120 valid numeric samples per Chart series in local SQLite storage on the phone (preserved across app restarts). With "Automatic measurement buffering on ESP32" enabled in the Code Generator (default ON for new Charts), the ESP32 maintains a RAM ring buffer (up to 120 samples, interval 1 s to 1 h, default 60 s) and uses the Chart History Sync (CHS v1) protocol to recover missed samples on reconnect. Restarting the ESP32 clears unsynced RAM, and recovery is best-effort.',
      pl: 'AmperSense zapisuje do 120 poprawnych próbek liczbowych na serię wykresu w lokalnej bazie SQLite na telefonie (dane pozostają po restarcie aplikacji). Przy włączonej opcji „Automatyczne buforowanie pomiarów na ESP32” w Generatorze (domyślnie włączonej dla nowych wykresów) mikrokontroler prowadzi bufor kołowy w RAM (do 120 próbek, interwał 1 s – 1 h, domyślnie 60 s) i używa protokołu Chart History Sync (CHS v1) do odzyskania próbek po ponownym połączeniu. Restart ESP32 czyści niezsynchronizowaną pamięć RAM, a odzyskiwanie działa w trybie best-effort.',
    },
  },
  {
    id: 'what-are-super-widgets',
    question: {
      en: 'What are Super Widgets?',
      pl: 'Czym są Super Widgets?',
    },
    answer: {
      en: 'Super Widgets are Premium multi-channel tiles that pack multiple independent controls or readouts into a single compact tile while keeping separate MQTT topics or BLE characteristic UUIDs for every component. They include Slider Duo, Switch ×4, Switch ×8, Dual Readout Compact, Comparative Gauge, and Chart ×3.',
      pl: 'Super Widgets to wielokanałowe kafelki Premium, które łączą kilka niezależnych kontrolek lub odczytów w jednym kompaktowym kafelku, zachowując osobne topiki MQTT lub UUID charakterystyk BLE dla każdego komponentu. Obejmują: Slider Duo, Switch ×4, Switch ×8, Dual Readout Compact, Comparative Gauge oraz Chart ×3.',
    },
  },
  {
    id: 'what-are-smart-panels',
    question: {
      en: 'What are Smart Panels?',
      pl: 'Czym są Smart Panels?',
    },
    answer: {
      en: 'Smart Panels are Premium composite tiles designed for paired monitoring and control in one place: Control Gauge Compact (Gauge + Switch), Setpoint Panel (Gauge + Numeric Stepper), Trend Control (Chart with optional CHS + Switch), and Multi Control (4 Switches + 1 master Slider). Control components support optional RX Feedback when firmware echoes confirmed hardware state.',
      pl: 'Smart Panels to złożone kafelki Premium zaprojektowane do wspólnego monitorowania i sterowania w jednym miejscu: Control Gauge Compact (Gauge + Switch), Setpoint Panel (Gauge + Numeric Stepper), Trend Control (Chart z opcjonalnym CHS + Switch) oraz Multi Control (4 przełączniki + suwak główny). Elementy sterujące wspierają opcjonalny RX Feedback, gdy firmware odsyła potwierdzony stan sprzętu.',
    },
  },
  {
    id: 'free-vs-premium',
    question: {
      en: 'What is the difference between Free and Premium?',
      pl: 'Jaka jest różnica między wersją Free a Premium?',
    },
    answer: {
      en: 'Free allows up to 4 active dashboards, excluding DEMO. Premium removes this limit. Free includes 5 core widget types (Switch, Button, Gauge, Chart, and LED Indicator), BLE and MQTT connectivity, and starter workflows so you can build working ESP32 dashboards without paying. Premium unlocks the remaining 10 classic widgets (Slider, Stepper, Dropdown, Timer, Schedule, RGB, Text Input, Joystick, Label, Terminal) plus all 10 Super Widgets and Smart Panels. Current pricing and subscription terms are shown directly in Google Play.',
      pl: 'W planie Free możesz mieć do 4 aktywnych dashboardów. DEMO nie wlicza się do limitu. Premium znosi ten limit. Plan Free obejmuje 5 podstawowych typów widżetów (Switch, Button, Gauge, Chart oraz LED Indicator), łączność BLE i MQTT oraz podstawowe funkcje pozwalające budować działające dashboardy ESP32 bez opłat. Plan Premium odblokowuje pozostałe 10 widżetów klasycznych (Slider, Stepper, Dropdown, Timer, Schedule, RGB, Text Input, Joystick, Label, Terminal) oraz wszystkie 10 Super Widgets i Smart Panels. Aktualne ceny i warunki subskrypcji są widoczne bezpośrednio w Google Play.',
    },
  },
  {
    id: 'backup-dashboards',
    question: {
      en: 'How do I back up my dashboards?',
      pl: 'Jak wykonać kopię zapasową dashboardów?',
    },
    answer: {
      en: 'Open Settings → Data → Export configuration to save your dashboards, widgets (including Super Widget components), and generator projects to a local JSON file. To restore or move to another device, use Settings → Data → Import configuration. Note that Terminal session history (up to 750 lines) is session-only and not included in backups.',
      pl: 'Otwórz Ustawienia → Dane → Eksportuj konfigurację, aby zapisać dashboardy, widżety (w tym komponenty Super Widgets) oraz projekty Generatora do lokalnego pliku JSON. Aby przywrócić dane lub przenieść je na inne urządzenie, użyj opcji Ustawienia → Dane → Importuj konfigurację. Historia sesji Terminala (do 750 linii) dotyczy tylko bieżącej sesji i nie jest zapisywana w kopii zapasowej.',
    },
  },
  {
    id: 'available-for-ios',
    question: {
      en: 'Is AmperSense available for iOS?',
      pl: 'Czy AmperSense jest dostępne na iOS?',
    },
    answer: {
      en: 'AmperSense is available on Android via Google Play. The iOS version is coming soon to the App Store.',
      pl: 'AmperSense na Androida pobierzesz z Google Play. Wersja na iOS już wkrótce w App Store.',
    },
  },
  {
    id: 'compatible-with-esphome',
    question: {
      en: 'Is AmperSense compatible with ESPHome?',
      pl: 'Czy AmperSense jest kompatybilne z ESPHome?',
    },
    answer: {
      en: 'AmperSense does not have a dedicated ESPHome Native API integration, and the built-in Code Generator produces Arduino-ESP32 sketches. However, because ESPHome supports MQTT, an ESPHome device configured to publish and subscribe to matching UTF-8 MQTT topics can interoperate with a manual AmperSense MQTT dashboard.',
      pl: 'AmperSense nie posiada dedykowanej integracji z ESPHome Native API, a wbudowany Generator kodu tworzy szkice Arduino-ESP32. Ponieważ jednak ESPHome obsługuje MQTT, urządzenie ESPHome skonfigurowane do publikowania i subskrybowania odpowiednich topików MQTT w formacie UTF-8 może współpracować z ręcznie skonfigurowanym dashboardem MQTT w AmperSense.',
    },
  },
];
