---
title: Sterownik LED RGB na ESP32 z AmperSense
description: "Sterowanie adresowalną diodą WS2812 lub paskiem RGB na ESP32 za pomocą widżetu RGB (RGB:R,G,B i RGB:AUTO)."
summary: "Widżet RGB (Premium) przesyła kolory w formacie RGB:R,G,B (0–255 na kanał) lub komendę RGB:AUTO uruchamiającą cykl kolorów w firmware. Jasność w selektorze HSV modyfikuje bezpośrednio składowe R, G, B bez osobnej komendy jasności."
protocol: "BLE & MQTT"
difficulty: "Początkujący"
hardware:
  - "Płytka ESP32 (np. ESP32-S3 / ESP32-C6 z wbudowaną diodą RGB lub zewnętrzna dioda WS2812)"
  - "Telefon Android z AmperSense Premium"
widgets:
  - "rgb"
  - "switch"
order: 7
updated: "2026-12-13"
---

## Format transmisji

- **Kolor ręczny:** `RGB:255,0,0` (czerwony), `RGB:0,128,255` (niebieski). Zakres każdego kanału: `0–255`.
- **Tryb AUTO:** `RGB:AUTO` — aplikacja wysyła wyłącznie tę komendę, a płynną zmianę kolorów realizuje firmware ESP32.

## Konfiguracja w Generatorze kodu

1. Utwórz projekt BLE lub MQTT i dodaj widżet [RGB](../../widgets/rgb/) (Premium).
2. **Pojedyncza dioda adresowalna (WS2812 / RMT):** Podaj jej pin danych w Generatorze — wygenerowany szkic użyje funkcji `rgbLedWrite()` dla `RGB:R,G,B` i `RGB:AUTO`.
3. **Analogowa taśma RGB (3 kanały PWM):** Zostaw pin pusty; szkic nadal zdekoduje komendy, a sterowanie PWM dopiszesz w sekcji `USER_*`.
4. Po ponownym połączeniu aplikacja automatycznie odtwarza ostatni wybrany kolor lub tryb `RGB:AUTO`.
