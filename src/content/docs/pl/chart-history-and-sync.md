---
title: Historia wykresów i synchronizacja (CHS v1)
description: Jak działa lokalna historia SQLite, bufor kołowy w RAM ESP32 oraz protokół Chart History Sync (CHS v1).
summary: Chart, Chart ×3 i Trend Control przechowują do 120 próbek na serię w lokalnej bazie SQLite na Androidzie. Z włączonym buforowaniem w RAM ESP32 (domyślnie WŁ. w Generatorze) mikrokontroler zapisuje do 120 próbek i synchronizuje je przez CHS v1 po ponownym połączeniu.
section: advanced
order: 9
updated: "2026-12-13"
---

## Lokalna historia SQLite na Androidzie

- Każda seria wykresu przechowuje do **120 poprawnych próbek liczbowych** w SQLite (dane pozostają po restarcie aplikacji).
- Wartości nieliczbowe, `NaN` oraz `Infinity` są pomijane.
- Oś Y skaluje się automatycznie do zakresu pomiarów (nie konfiguruje się Min/Max dla Chart).
- **Tryby osi X:** `sequential` (równe odstępy wizualne wg kolejności) oraz `realtime` (odstępy wg znaczników czasu w aplikacji).

## Automatyczne buforowanie na ESP32 (CHS v1)

Ponieważ opuszczenie dashboardu lub zablokowanie telefonu kończy aktywną sesję w standardowych wersjach, Generator oferuje opcję **Automatyczne buforowanie pomiarów na ESP32** (domyślnie WŁ. dla nowych wykresów):

- **Bufor kołowy ESP32:** Przechowuje do **120 próbek w RAM** na każdą serię, gdy telefon jest rozłączony.
- **Interwał próbkowania:** Wybierany z listy od **1 s do 1 h** (domyślnie **60 s**; `1 s` służy do testów).
- **Kanały historii:** Dedykowana **charakterystyka historii BLE** albo topiki MQTT `.../hist/cmd` i `.../hist/data` z ramkami `AS1|...` (`HELLO` / `SYNC` / `ACK`).
- **Deduplikacja:** SQLite usuwa duplikaty na podstawie `boot_id + sample_seq` i zachowuje 120 najnowszych próbek.

## Ważne ograniczenia

- Wymaga **nowo wygenerowanego firmware** z Generatora kodu AmperSense.
- **Restart ESP32 czyści niezsynchronizowaną pamięć RAM.**
- **Przepełnienie bufora** usuwa najstarszą niepotwierdzoną próbkę.
- Odzyskiwanie działa w trybie **best-effort** — nie gwarantuje braku luk w każdym scenariuszu (np. nagłe zamknięcie aplikacji przy MQTT może pozostawić krótką przerwę).
