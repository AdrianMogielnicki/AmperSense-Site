---
title: Dashboard MQTT dla ESP32 z Generatorem kodu
description: Połącz ESP32 i AmperSense przez lokalny broker MQTT (np. Mosquitto w sieci LAN na porcie 1883) z obecnością LWT.
summary: W konfiguracji MQTT telefon i ESP32 łączą się niezależnie z osobnym brokerem MQTT (np. Mosquitto w sieci LAN). Używaj wspólnego Base Topic bez ukośnika na końcu, .../set do komend, .../state do pomiarów oraz {baseTopic}/device/status z retained online/offline i LWT.
protocol: "MQTT"
difficulty: "Średniozaawansowany"
hardware:
  - "Płytka ESP32 z Wi-Fi (ESP32, S2, S3, C2, C3, C5 lub C6)"
  - "Lokalny broker MQTT (np. Mosquitto na PC/Raspberry Pi, port 1883)"
  - "Sieć Wi-Fi LAN i telefon z Androidem"
widgets:
  - "switch"
  - "gauge"
  - "chart"
  - "terminal"
order: 3
updated: "2026-12-13"
---

## Zastosowanie

Sterowanie i monitorowanie w całej sieci domowej LAN (nawet całkowicie bez internetu) oraz budowanie rozbudowanych dashboardów bez ograniczeń tablicy BLE GATT.

## Architektura komunikacji

`AmperSense (Klient MQTT)` ⇄ `Broker Mosquitto (np. 192.168.1.10:1883)` ⇄ `ESP32 (Klient Wi-Fi + MQTT)`

- **Przykład Base Topic:** `ampersense/workshop` (bez ukośnika `/` na końcu)
- **Status obecności:** `ampersense/workshop/device/status` (`online` retained co 10 s; LWT `offline` retained)
- **Zapis:** `ampersense/workshop/switch/set`
- **Odczyt:** `ampersense/workshop/gauge/state`

## Instrukcja krok po kroku

1. Uruchom broker MQTT w sieci LAN (port `1883`) i zapisz jego adres IP (preferuj IP zamiast nazw `.local`).
2. W AmperSense wybierz **Dodaj dashboard → Utwórz z generatorem**, wskaż model ESP32, wybierz **MQTT**, wpisz IP brokera, port i Base Topic.
3. Dodaj widżety, np. [Switch](../../widgets/switch/), [Gauge](../../widgets/gauge/) i [Chart](../../widgets/chart/).
4. W podsumowaniu wybierz **Wygeneruj projekt** i **Zapisz .ino**. Sprawdź dane Wi-Fi, uzupełnij odczyty czujników w `read_*` i wgraj szkic w Arduino IDE z biblioteką PubSubClient.
5. Wybierz **Przejdź do dashboardu → Połącz z brokerem**. Sprawdź osobno status brokera i urządzenia.

## Rozwiązywanie problemów

- **„Broker OK”, ale urządzenie offline:** Sprawdź logi Wi-Fi w Serial Monitorze, zgodność Base Topic oraz publikację `online` (`retain=true`) na `{baseTopic}/device/status` (timeout: 45 s).
- Przeczytaj pełną [Dokumentację MQTT](../../docs/mqtt/).
