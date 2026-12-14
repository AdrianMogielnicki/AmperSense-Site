---
title: Super Widgets
description: Przewodnik techniczny po 6 wielokanałowych Super Widgets dostępnych w AmperSense Premium.
summary: Super Widgets to 6 wielokanałowych kafelków Premium — Slider Duo, Switch ×4, Switch ×8, Dual Readout Compact, Comparative Gauge i Chart ×3 — w których każdy komponent ma niezależny topik MQTT lub UUID charakterystyki BLE.
section: advanced
order: 10
updated: "2026-12-13"
---

## Zestawienie Super Widgets

| Super Widget | Kanały | Kierunek | Główne zastosowanie |
|---|---|---|---|
| [Slider Duo](../../widgets/slider-duo/) | 2 TX (+ opc. RX) | TX | Dwa niezależne suwaki z osobnymi zakresami i jednostkami |
| [Switch ×4](../../widgets/switch-x4/) | 4 TX (+ opc. RX) | TX | Cztery niezależne przełączniki przekaźników/świateł |
| [Switch ×8](../../widgets/switch-x8/) | 8 TX (+ opc. RX) | TX | Pełnoszerokościowy panel 8 przełączników |
| [Dual Readout Compact](../../widgets/dual-readout-compact/) | 2 RX | RX | Dwa niezależne odczyty czujników (np. temp. + wilgotność) |
| [Comparative Gauge](../../widgets/comparative-gauge/) | 2 RX | RX | Koncentryczny podwójny wskaźnik z Δ = 1. − 2. przy zgodnych jednostkach |
| [Chart ×3](../../widgets/chart-x3/) | 3 RX (+ opc. CHS) | RX | Trzy niezależne serie wykresu z osobnym skalowaniem i CHS v1 |

## Niezależność kanałów

Super Widget **nie** pakuje wszystkich danych w jeden wspólny JSON. Każdy komponent wewnętrzny ma własny, odrębny topik MQTT lub UUID charakterystyki BLE:

- Zachowuj unikalność kanałów (szczególnie w `Switch ×4` i `Switch ×8`), aby uniknąć sterowania niewłaściwym wyjściem.
- W `Chart ×3` każda z 3 serii ma własny kanał live, opcjonalny kanał historii CHS v1, własny interwał i niezależną historię 120 próbek.
- W projektach BLE pamiętaj o budżecie charakterystyk GATT — Generator waliduje konfigurację automatycznie.
