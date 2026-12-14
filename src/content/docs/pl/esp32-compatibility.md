---
title: Kompatybilność ESP32
description: Zweryfikowana lista rodzin płytek ESP32 obsługiwanych przez Generator kodu Arduino i dashboardy AmperSense.
summary: Generator kodu Arduino w AmperSense obsługuje bezpośrednio ESP32, ESP32-S2 (tylko MQTT), ESP32-S3, ESP32-C2, ESP32-C3, ESP32-C5, ESP32-C6, ESP32-H2 (tylko BLE) oraz inne kompatybilne płytki z Arduino Core for ESP32.
section: protocols
order: 7
updated: "2026-12-13"
---

## Obsługiwane modele ESP32 w Generatorze kodu

| Rodzina układu | BLE | MQTT (Wi-Fi) | Uwagi |
|---|---|---|---|
| **ESP32** | Tak | Tak | Klasyczny dwurdzeniowy Wi-Fi + BLE |
| **ESP32-S2** | Nie | Tak | Tylko Wi-Fi / MQTT (brak radia BLE) |
| **ESP32-S3** | Tak | Tak | Wi-Fi + BLE 5.0 |
| **ESP32-C2** | Tak | Tak | Kompaktowy RISC-V Wi-Fi + BLE |
| **ESP32-C3** | Tak | Tak | RISC-V Wi-Fi + BLE 5.0 |
| **ESP32-C5** | Tak | Tak | Dwuzakresowe Wi-Fi + BLE |
| **ESP32-C6** | Tak | Tak | Wi-Fi 6 + BLE 5.0 |
| **ESP32-H2** | Tak | Nie | Tylko BLE (brak radia Wi-Fi / MQTT) |
| **Inna kompatybilna płytka ESP32** | Tak* | Tak* | Arduino Core for ESP32 (*zależnie od radia płytki) |

Przed kompilacją i wgraniem szkicu wybierz w **Arduino IDE** ten sam model płytki co w Generatorze.

## Inne urządzenia i ESPHome

- **Dashboardy ręczne:** Ponieważ AmperSense używa standardowych charakterystyk BLE GATT oraz standardowych topików MQTT z tekstem UTF-8, możesz ręcznie połączyć inne mikrokontrolery lub węzły MQTT (w tym urządzenie **ESPHome** z włączonym klientem MQTT).
- **ESPHome Native API:** Brak natywnej integracji; do współpracy z ESPHome użyj MQTT.
