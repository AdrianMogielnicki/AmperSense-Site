---
title: Super Widgets
description: Technical overview of the 6 Premium multi-channel Super Widgets in AmperSense.
summary: Super Widgets are 6 Premium multi-channel tiles—Slider Duo, Switch ×4, Switch ×8, Dual Readout Compact, Comparative Gauge, and Chart ×3—where every internal component maintains its own independent MQTT topic or BLE characteristic UUID.
section: advanced
order: 10
updated: "2026-12-13"
---

## Complete Super Widgets Catalog

| Super Widget | Channels | Direction | Key Capability |
|---|---|---|---|
| [Slider Duo](../../widgets/slider-duo/) | 2 TX (+ opt. RX) | TX | Two independent sliders with separate ranges & units |
| [Switch ×4](../../widgets/switch-x4/) | 4 TX (+ opt. RX) | TX | Four independent relay/light switches in one compact tile |
| [Switch ×8](../../widgets/switch-x8/) | 8 TX (+ opt. RX) | TX | Full-width 8-channel relay bank |
| [Dual Readout Compact](../../widgets/dual-readout-compact/) | 2 RX | RX | Two independent sensor readouts (e.g. temp + humidity) |
| [Comparative Gauge](../../widgets/comparative-gauge/) | 2 RX | RX | Concentric dual gauge with automatic Δ = 1st − 2nd when units match |
| [Chart ×3](../../widgets/chart-x3/) | 3 RX (+ opt. CHS) | RX | Three independent chart series with mixed-unit scaling & CHS v1 |

## Channel Independence

A Super Widget is **not** a single multiplexed JSON payload. Every internal component uses its own independent MQTT topic or BLE characteristic UUID:

- Keeping channels distinct prevents accidentally driving the wrong output (for example in `Switch ×4` or `Switch ×8`).
- In `Chart ×3`, each of the 3 series has its own live RX channel, its own optional CHS v1 history channel, its own sampling interval, and its own 120-sample history.
- In BLE projects, remember that multi-channel Super Widgets consume multiple GATT characteristics; the Code Generator validates BLE capacity automatically.
