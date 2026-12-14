---
title: Jak sterować ESP32 z telefonu z Androidem
description: Kompletny poradnik sterowania mikrokontrolerem ESP32 z Androida za pomocą AmperSense przez BLE lub lokalny broker MQTT.
summary: Aby sterować ESP32 z telefonu z Androidem, zainstaluj AmperSense z Google Play, uruchom „Utwórz z generatorem”, wybierz model ESP32 i protokół (BLE lub MQTT), dodaj widżety, wgraj wygenerowany szkic w Arduino IDE i połącz się z dashboardu.
protocol: "BLE & MQTT"
difficulty: "Początkujący"
hardware:
  - "Dowolna płytka ESP32 (ESP32, S2, S3, C2, C3, C5, C6, H2)"
  - "Telefon z Androidem i aplikacją AmperSense"
  - "Kabel USB z transmisją danych oraz komputer z Arduino IDE"
widgets:
  - "switch"
  - "button"
  - "gauge"
  - "slider"
order: 1
updated: "2026-12-13"
---

## Zastosowanie

Chcesz sterować wyjściami ESP32, zmieniać parametry i odczytywać czujniki prosto z telefonu — bez pisania własnej aplikacji mobilnej i bez zakładania konta w zewnętrznej chmurze.

## Schemat komunikacji

`Telefon Android (AmperSense)` ⇄ `Bezpośrednie BLE` **lub** `Lokalny broker MQTT` ⇄ `ESP32 (Arduino Core)`

Wszystkie polecenia i pomiary przesyłane są jako czytelny tekst UTF-8 (`"ON"`, `"OFF"`, `"42"`, `"23.5"`).

## Instrukcja krok po kroku

1. **Zainstaluj AmperSense** z [Google Play](https://play.google.com/store/apps/details?id=com.adrianmogielnicki.ampersense).
2. **Uruchom Generator:** Wybierz **Dodaj dashboard → Utwórz z generatorem**.
3. **Wskaż model ESP32** (np. `ESP32`, `ESP32-S3`, `ESP32-C3`). Pamiętaj, że `ESP32-S2` obsługuje tylko MQTT, a `ESP32-H2` tylko BLE.
4. **Wybierz BLE lub MQTT:** Wybierz **BLE** dla bezpośredniego połączenia z bliska bez routera, albo **MQTT**, jeśli masz lokalny broker (np. Mosquitto na porcie `1883`).
5. **Dodaj widżety:** Na start wystarczą darmowe [Switch](../../widgets/switch/) i [Gauge](../../widgets/gauge/).
6. Ustaw GPIO dla Switch. W podsumowaniu wybierz **Wygeneruj projekt → Zapisz .ino**. Dodaj odczyt czujnika dla Gauge, sprawdź dane Wi-Fi dla MQTT i wgraj szkic z Arduino IDE.
7. Wybierz **Przejdź do dashboardu**, następnie **Znajdź urządzenie** (BLE) lub **Połącz z brokerem** (MQTT). Sprawdź działanie Switch.

## Oczekiwane zachowanie

- Przełączenie Switch wysyła `"ON"` lub `"OFF"` na ESP32.
- Po ponownym połączeniu Switch odtwarza ostatni stan, natomiast Button nigdy nie wysyła komendy samoczynnie.
- Logika na ESP32 działa dalej autonomicznie po wyjściu z dashboardu.

## Rozwiązywanie problemów

- **Brak urządzenia BLE:** Sprawdź Bluetooth, uprawnienia Urządzenia w pobliżu / Lokalizacja oraz zasilanie ESP32.
- **MQTT „Broker OK”, ale urządzenie offline:** Zweryfikuj identyczny Base Topic i publikację `online` (`retain=true`) na `{baseTopic}/device/status`.
- Zobacz [Rozwiązywanie problemów](../../docs/troubleshooting/) i [BLE vs MQTT](../../ble-vs-mqtt/).
