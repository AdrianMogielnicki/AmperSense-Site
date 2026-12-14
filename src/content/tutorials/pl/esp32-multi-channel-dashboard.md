---
title: Jak zbudować wielokanałowy dashboard ESP32
description: Łączenie Super Widgets i Smart Panels (Switch ×4/×8, Chart ×3, Multi Control, Setpoint Panel) w jeden spójny dashboard ESP32.
summary: Wielokanałowe dashboardy wykorzystują kafelki Premium Super Widgets i Smart Panels, aby zmieścić wiele niezależnych kanałów TX i RX na jednym ekranie — każdy z własnym topikiem MQTT lub UUID BLE i opcjonalnym RX Feedback.
protocol: "MQTT"
difficulty: "Średniozaawansowany"
hardware:
  - "Płytka ESP32 z Wi-Fi (np. ESP32 lub ESP32-S3)"
  - "Lokalny broker MQTT (Mosquitto LAN:1883)"
  - "Zestaw czujników / przekaźników / wyjść PWM"
widgets:
  - "multi-control"
  - "chart-x3"
  - "control-gauge-compact"
  - "setpoint-panel"
  - "dual-readout-compact"
order: 9
updated: "2026-12-13"
---

## Dlaczego MQTT w rozbudowanych projektach

Każdy element wewnątrz Super Widgetu lub Smart Panelu zajmuje osobny kanał:

- `Multi Control` = 5 kanałów TX (+ do 5 opcjonalnych kanałów RX Feedback).
- `Chart ×3` = 3 kanały RX live (+ do 3 opcjonalnych kanałów historii CHS v1).
- `Setpoint Panel` = 1 RX + 1 TX (+ opcjonalny RX Feedback).

Wybierając **MQTT**, unikasz ograniczeń liczby charakterystyk BLE GATT na ESP32.

## Instrukcja krok po kroku

1. Utwórz projekt **MQTT** w **Generatorze kodu Arduino** z czytelnym Base Topic (np. `ampersense/lab-bench`).
2. Dodaj kafelki wielokanałowe: [Chart ×3](../../widgets/chart-x3/), [Multi Control](../../widgets/multi-control/) oraz [Setpoint Panel](../../widgets/setpoint-panel/).
3. Włącz RX Feedback dla wybranych przełączników. Zgodność potwierdza wartość zwróconą przez firmware. Do sprawdzenia fizycznego działania potrzebny jest odpowiedni pomiar.
4. Wybierz **Wygeneruj projekt** i zapisz szkic. Uzupełnij odczyty, logikę sterowania i dane Wi-Fi. Wgraj szkic na ESP32 i wybierz **Połącz z brokerem** na dashboardzie.
5. Ułóż kafelki na gotowym dashboardzie poprzez przytrzymanie i przeciągnięcie.

## Powiązana dokumentacja

- [Super Widgets](../../docs/super-widgets/)
- [Smart Panels](../../docs/smart-panels/)
