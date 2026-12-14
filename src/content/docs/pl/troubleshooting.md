---
title: Rozwiązywanie problemów
description: Diagnostyka krok po kroku (Objaw → Przyczyna → Co sprawdzić) dla MQTT, BLE, UUID, topików i ponownego łączenia w AmperSense.
summary: Lista kontrolna do diagnozowania statusu „Broker OK” przy urządzeniu offline, braku odczytów, niewidocznych urządzeń BLE, niezgodnych UUID oraz zachowania widżetów po ponownym połączeniu.
section: help
order: 14
updated: "2026-12-13"
---

## MQTT: „Broker OK”, ale urządzenie offline

- **Prawdopodobna przyczyna:** Telefon połączył się z brokerem, ale ESP32 nie raportuje obecności lub nie zgadza się Base Topic.
- **Sprawdź:**
  1. Czy ESP32 publikuje `online` (`retain = true`) na `{baseTopic}/device/status`?
  2. Czy **Base Topic** jest identyczny na telefonie i w ESP32 (bez ukośnika na końcu)?
  3. Czy ESP32 wysyła heartbeat co ~10 s (lub poprawne wiadomości nie-`/set`) w oknie **45 s**?

## MQTT: brak danych mimo połączenia z brokerem

- **Prawdopodobna przyczyna:** Niezgodny Base Topic lub ścieżki widżetów.
- **Sprawdź:** Porównaj Base Topic oraz pełne ścieżki `.../state` i `.../set` znak po znaku. AmperSense subskrybuje `{baseTopic}/#` — jedna literówka w prefiksie blokuje wszystko.

## MQTT: komendy wychodzą, ale odczyty milczą

- **Prawdopodobna przyczyna:** Publikowanie na `.../set` nie dowodzi obecności ESP32; odczyty wymagają osobnego topiku.
- **Sprawdź:** Czy ESP32 subskrybuje topik zapisu i publikuje pomiary na dokładny topik odczytu ustawiony w widżecie?

## BLE: urządzenie niewidoczne na liście

- **Prawdopodobna przyczyna:** Brak uprawnień, wyłączony Bluetooth lub brak rozgłaszania z ESP32.
- **Sprawdź:** Włącz Bluetooth, przyznaj uprawnienia Urządzenia w pobliżu / Lokalizacja, sprawdź zasilanie i zasięg ESP32 oraz uruchom ponownie **Znajdź urządzenie**.

## BLE: połączono, ale widżet nic nie robi

- **Prawdopodobna przyczyna:** Błędny Service/Characteristic UUID lub brak właściwości `WRITE`/`NOTIFY` w firmware.
- **Sprawdź:** Skopiuj UUID 1:1 ze szkicu. Widżety TX wymagają `WRITE`, a widżety RX (Gauge/Chart/LED) wymagają `NOTIFY`.

## Wartość widżetu nigdy się nie aktualizuje

- **Prawdopodobna przyczyna:** Zły kanał, błędny format payloadu lub jednostka dopisana do liczby.
- **Sprawdź:** Dopasuj format do przykładów (`"ON"`, `"OFF"`, `"23.5"`). Jednostki są tylko w UI.

Potrzebujesz bezpośredniej pomocy? Odwiedź [Centrum wsparcia](../../support/).
