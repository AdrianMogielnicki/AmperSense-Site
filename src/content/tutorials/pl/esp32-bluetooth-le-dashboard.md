---
title: Poradnik dashboardu ESP32 przez Bluetooth LE (BLE)
description: Zbuduj bezpośredni dashboard BLE dla ESP32 w AmperSense bez Wi-Fi i brokera MQTT z wykorzystaniem charakterystyk WRITE i NOTIFY.
summary: Dashboard BLE łączy AmperSense bezpośrednio z ESP32 bez Wi-Fi i brokera MQTT. Widżety wysyłające zapisują komendy UTF-8 na charakterystykach WRITE, a odbierające subskrybują charakterystyki NOTIFY w serwisie GATT.
protocol: "BLE"
difficulty: "Początkujący"
hardware:
  - "Płytka ESP32 z BLE (ESP32, S3, C2, C3, C5, C6 lub H2)"
  - "Telefon z Androidem i Bluetooth"
  - "Kabel USB i Arduino IDE"
widgets:
  - "switch"
  - "gauge"
  - "led-indicator"
  - "terminal"
order: 2
updated: "2026-12-13"
---

## Zastosowanie

Praca warsztatowa, urządzenia mobilne, pomiary w terenie lub projekty na ESP32-H2, gdzie Wi-Fi i broker MQTT są zbędne lub niedostępne.

## Schemat działania

- **Service UUID:** Grupuje wszystkie kanały udostępniane przez serwer BLE GATT na ESP32.
- **Kanały TX (`WRITE`):** Switch, Button, Slider, Joystick wysyłają komendy UTF-8.
- **Kanały RX (`NOTIFY` / `READ`):** Gauge, Chart, LED Indicator, Terminal odbierają aktualizacje push.

## Instrukcja krok po kroku

1. Otwórz **Dodaj dashboard → Utwórz z generatorem**.
2. Wybierz układ ESP32 z obsługą BLE, a w kroku 2/4 wybierz **BLE**.
3. Podaj nazwę urządzenia BLE. W sekcji **Zaawansowane ustawienia UUID** możesz sprawdzić UUID usługi.
4. Dodaj [Switch](../../widgets/switch/), [Gauge](../../widgets/gauge/) oraz [LED Indicator](../../widgets/led-indicator/).
5. Wskaż GPIO przełącznika. Wybierz **Wygeneruj projekt → Zapisz .ino**. Uzupełnij odczyty Gauge i LED Indicator w funkcjach `read_*`, wgraj szkic i wybierz **Przejdź do dashboardu → Znajdź urządzenie**. Przyznaj uprawnienia i wybierz płytkę.

## Rozwiązywanie problemów

- **Połączono, ale Gauge nie pokazuje wartości:** Upewnij się, że charakterystyka ma właściwość `NOTIFY` i UUID są identyczne 1:1.
- **Generator odrzuca konfigurację BLE:** Zbyt wiele kanałów GATT — zmniejsz ich liczbę lub przełącz projekt na [MQTT](../esp32-mqtt-dashboard/).
- Zobacz [Dokumentację BLE](../../docs/bluetooth-low-energy/).
