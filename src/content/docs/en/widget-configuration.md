---
title: Widget Configuration
description: UTF-8 payload format, units, TX vs RX channels, optional RX Feedback, and reconnect behavior across all 25 widgets.
summary: Every AmperSense widget exchanges UTF-8 text over its own MQTT topic or BLE characteristic UUID. Units (such as °C or %) are UI-only labels and are never appended to payloads. Most sending widgets replay their last state on reconnect, with Button, Text Input, Timer, and Joystick following specialized safety rules.
section: configuration
order: 4
updated: "2026-12-13"
---

## UTF-8 Text Payload Contract

AmperSense sends and receives all widget values as **UTF-8 text strings**:

- Numeric values must be converted to text before sending (e.g. `String(value)` → `"25"`, `"23.5"`), never raw binary bytes.
- **Units are UI-only:** Setting `°C`, `%`, or `V` displays the unit in the app interface—it is never appended to outgoing commands and must NOT be included inside incoming numeric payloads for Gauge or Chart.
- For **Label**, the optional unit is rendered on a separate line below the value so you avoid duplicate units.

## TX, RX, and Optional RX Feedback

- **TX (write):** The app sent a command (`.../set` or BLE `WRITE`). Sending a command confirms the message left the phone, not that the hardware physically acted on it.
- **RX (read/notify):** The app received a state string from the ESP32 (`.../state` or BLE `NOTIFY`/`READ`).
- **Optional RX Feedback:** Available on control components inside Super Widgets and Smart Panels ("Read current device state"). When firmware echoes a matching value on the feedback channel after a command, the UI displays correlated confirmation (e.g. `State matches`).

## Reconnect Behavior Summary

| Widget Type | Behavior After Reconnect |
|---|---|
| Switch, Slider, Stepper, Dropdown, RGB | Replays last saved state automatically. |
| Button, Text Input | **Does not** replay automatically. |
| Timer | **Does not** overwrite running ESP32 countdown; sends only when you tap Send. |
| Schedule | Resends active schedule; inactive schedule with entries sends `SCHEDULE:OFF`. |
| Joystick | Sends `JOYSTICK:0,0` (safety center). |
| Gauge, Chart, Label, LED Indicator | Waits for next BLE notify / MQTT publish (Chart syncs CHS v1 if enabled). |
| Terminal | Does not replay commands; may show a `Reconnected` line. |

Browse the complete [25-Widget Catalog](../../widgets/) for per-widget specifications.
