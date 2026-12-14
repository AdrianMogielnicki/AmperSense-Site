---
title: Jak wizualizować dane ESP32 na wykresie (Chart i CHS v1)
description: Rysowanie trendów z czujników ESP32 w AmperSense z lokalną historią SQLite oraz buforowaniem kołowym RAM ESP32 (CHS v1).
summary: Widżet Chart (Free) oraz Chart ×3 i Trend Control (Premium) zapisują do 120 próbek na serię w SQLite. Opcja „Automatyczne buforowanie pomiarów na ESP32” w Generatorze dodaje 120-próbkowy bufor kołowy w RAM i synchronizację Chart History Sync (CHS v1) po ponownym połączeniu.
protocol: "BLE & MQTT"
difficulty: "Średniozaawansowany"
hardware:
  - "Płytka ESP32"
  - "Dowolny czujnik liczbowy (np. DHT22, BME280, DS18B20, potencjometr ADC)"
  - "Telefon Android z AmperSense"
widgets:
  - "chart"
  - "chart-x3"
  - "trend-control"
order: 8
updated: "2026-12-13"
---

## Jak działa Chart History Sync (CHS v1)

1. Gdy dashboard jest otwarty, liczby UTF-8 (`"24.7"`) są rysowane na żywo i zapisywane w lokalnej bazie SQLite (maks. **120 próbek** na serię).
2. Gdy opuścisz dashboard lub zablokujesz ekran, aktywna sesja w standardowej wersji aplikacji kończy się.
3. Przy włączonej opcji **Automatyczne buforowanie pomiarów na ESP32** w Generatorze (domyślnie WŁ. dla nowych wykresów) ESP32 zapisuje pomiary w buforze kołowym **RAM (do 120 próbek)** co wybrany interwał (**1 s – 1 h**, domyślnie **60 s**).
4. Po ponownym połączeniu AmperSense pobiera brakujące próbki ramkami `AS1|...` (`HELLO`/`SYNC`/`ACK`) przez kanał historii BLE lub topiki MQTT `.../hist/cmd` i `.../hist/data`, deduplikując je po `boot_id + sample_seq`.

## Ważne ograniczenia

- Wymaga nowo wygenerowanego szkicu z Generatora kodu AmperSense.
- Restart ESP32 czyści niezsynchronizowaną pamięć RAM; przepełnienie nadpisuje najstarszą próbkę; odzyskiwanie działa w trybie best-effort.
- Zobacz pełną dokumentację [Historia wykresów i synchronizacja (CHS v1)](../../docs/chart-history-and-sync/).
