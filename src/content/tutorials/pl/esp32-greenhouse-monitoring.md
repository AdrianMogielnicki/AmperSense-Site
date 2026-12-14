---
title: Monitorowanie szklarni i sterowanie nawadnianiem na ESP32
description: Monitoruj temperaturę, wilgotność i wilgotność gleby w szklarni, wykonując harmonogramy podlewania i wentylacji autonomicznie na ESP32.
summary: Zbuduj dashboard z pomiarami klimatu i sterowaniem wentylacją. Aby układ działał po rozłączeniu telefonu, zaimplementuj logikę regulacji i podlewania na ESP32.
protocol: "MQTT"
difficulty: "Średniozaawansowany"
hardware:
  - "Płytka ESP32 z Wi-Fi"
  - "Czujnik BME280 / DHT22 oraz czujnik wilgotności gleby"
  - "Moduł przekaźników do wentylatora i elektrozaworu + fizyczne zabezpieczenia"
  - "Lokalny broker MQTT (oraz NTP lub zegar RTC DS3231 dla Schedule)"
widgets:
  - "dual-readout-compact"
  - "trend-control"
  - "setpoint-panel"
  - "timer"
  - "schedule"
order: 10
updated: "2026-12-13"
---

## Ostrzeżenie bezpieczeństwa sprzętowego

> **Ważne:** Zawory wody, pompy i grzałki sterowane przez ESP32 muszą posiadać niezależne zabezpieczenia fizyczne (mechaniczne wyłączniki pływakowe, odpływ awaryjny, termostaty bezpieczeństwa oraz limity czasu w firmware). Nigdy nie polegaj wyłącznie na aplikacji mobilnej lub łączności bezprzewodowej.

## Rekomendowany układ dashboardu

1. **Klimat:** [Dual Readout Compact](../../widgets/dual-readout-compact/) (temperatura °C + wilgotność %) lub [Chart ×3](../../widgets/chart-x3/) z włączonym buforowaniem CHS v1 (interwał 1–15 min).
2. **Wentylacja.** [Setpoint Panel](../../widgets/setpoint-panel/) wyświetla pomiar i wysyła nastawę. Sterowanie z histerezą trzeba zaimplementować w firmware ESP32.
3. **Czasowe podlewanie:** [Timer](../../widgets/timer/) (`TIMER:5`, `TIMER:CANCEL`) lub [Schedule](../../widgets/schedule/) (`SCHEDULE:07:30|07:40|1,3,5` — wymaga synchronizacji czasu NTP lub modułu RTC DS3231).
4. **Trend wilgotności + pompa:** [Trend Control](../../widgets/trend-control/) z włączonym RX Feedback.

## Autonomia ESP32

Generator przekazuje komendy Timer i Schedule do kodu płytki. W miejscach oznaczonych `TODO` dopisz obsługę odliczania i anulowania oraz odczyt, zapis i wykonanie harmonogramu. Po połączeniu CHS v1 może odzyskać do 120 próbek na serię, jeśli włączono buforowanie i płytka zachowała dane w RAM.
