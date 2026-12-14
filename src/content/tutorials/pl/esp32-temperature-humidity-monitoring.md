---
title: Monitorowanie temperatury i wilgotności na ESP32
description: Odczyt czujnika DHT22 lub BME280 na ESP32 i prezentacja pomiarów w AmperSense na widżetach Gauge, Chart i Dual Readout Compact.
summary: Podłącz czujnik DHT22 lub BME280 do ESP32, zamień odczyty na czysty tekst liczbowy UTF-8 (np. „23.5” i „58”) bez dopisywania jednostek i wyświetl je w darmowych widżetach Gauge/Chart lub w kafelku Premium Dual Readout Compact.
protocol: "BLE & MQTT"
difficulty: "Początkujący"
hardware:
  - "Płytka ESP32"
  - "Czujnik DHT22 (AM2302) lub BME280"
  - "Telefon z Androidem i AmperSense"
widgets:
  - "gauge"
  - "chart"
  - "dual-readout-compact"
  - "chart-x3"
order: 5
updated: "2026-12-13"
---

## Dobór widżetów w AmperSense

- **Plan Free:** Dwa widżety [Gauge](../../widgets/gauge/) (`10–40 °C` oraz `0–100 %`) i wykres [Chart](../../widgets/chart/).
- **Plan Premium:** Oba pomiary w jednym kafelku [Dual Readout Compact](../../widgets/dual-readout-compact/) albo trzy serie (temperatura + wilgotność + ciśnienie BME280) w [Chart ×3](../../widgets/chart-x3/).

## Instrukcja krok po kroku

1. Utwórz projekt BLE lub MQTT w **Generatorze kodu Arduino** i dodaj wybrane widżety RX.
2. Ustaw jednostki (`°C`, `%`, `hPa`) w konfiguracji widżetów w aplikacji.
3. W wygenerowanym szkicu dopisz bibliotekę czujnika w sekcji `USER_*` i wysyłaj czyste liczby `String(tempC, 1)` — **nigdy** nie dołączaj znaku `"°C"` do payloadu.

```cpp
// Przykładowe formatowanie danych UTF-8 (sama liczba bez jednostki)
float tempC = dht.readTemperature();
float humPct = dht.readHumidity();
if (!isnan(tempC) && !isnan(humPct)) {
  String tempPayload = String(tempC, 1); // "23.5"
  String humPayload  = String(humPct, 0); // "58"
}
```

## Diagnostyka

- **Gauge nie aktualizuje się:** Sprawdź warunek `!isnan(...)` i upewnij się, że nie wysyłasz jednostki w tekście.
- W aplikacji dostępny jest również wbudowany projekt **Pierwsze kroki → Temperature readings (BLE)**.
