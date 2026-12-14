---
title: Sterowanie przekaźnikami ESP32 z Androida
description: Bezpieczna konfiguracja 1-, 4- i 8-kanałowych modułów przekaźników w AmperSense z użyciem Switch, Switch ×4, Switch ×8 i RX Feedback.
summary: Steruj przekaźnikami na ESP32 za pomocą widżetu Switch (Free) lub wielokanałowych Switch ×4 i Switch ×8 (Premium). Włącz opcjonalny RX Feedback do porównania komendy z wartością zgłoszoną przez ESP32 i zawsze stosuj niezależne zabezpieczenia sprzętowe dla obciążeń sieciowych.
protocol: "BLE & MQTT"
difficulty: "Średniozaawansowany"
hardware:
  - "Płytka ESP32"
  - "Moduł przekaźników z optoizolacją (1, 4 lub 8 kanałów) + osobne zasilanie 5 V"
  - "Telefon Android z AmperSense"
widgets:
  - "switch"
  - "switch-x4"
  - "switch-x8"
  - "led-indicator"
order: 6
updated: "2026-12-13"
---

## Ostrzeżenie bezpieczeństwa sprzętowego

> **Ważne:** AmperSense jest wyłącznie interfejsem sterowania — **nigdy** nie zastępuje wyłączników nadprądowych, bezpieczników termicznych, blokad mechanicznych ani prawidłowej instalacji elektrycznej. Nie opieraj bezpieczeństwa urządzeń sieciowych 230 V lub grzałek na aplikacji mobilnej.

## Konfiguracja w AmperSense

- **1–2 przekaźniki (Free):** Pojedyncze widżety [Switch](../../widgets/switch/) (`"ON"` / `"OFF"`).
- **4 lub 8 przekaźników (Premium):** [Switch ×4](../../widgets/switch-x4/) albo [Switch ×8](../../widgets/switch-x8/), gdzie każdy przełącznik ma odrębny kanał.
- **RX Feedback.** W Switch ×4 i ×8 opcja **Odczyt aktualnego stanu z urządzenia (opcjonalnie)** pozwala porównać polecenie z odpowiedzią płytki. „Stan zgodny” nie gwarantuje zmiany położenia styków.

## Wskazówki wdrożeniowe

- Dla 8-kanałowego panelu w rozbudowanym projekcie wybierz **MQTT**, aby uniknąć limitu charakterystyk BLE GATT.
- Unikaj pinów strappingowych ESP32 (np. GPIO 0, 2, 12, 15 w klasycznym ESP32) i sprawdź, czy moduł jest wyzwalany stanem HIGH czy LOW.
- Pamiętaj, że widżety Switch wysyłają ostatni stan po ponownym połączeniu.
