---
title: How to Build a Multi-Channel ESP32 Dashboard
description: Combine Super Widgets and Smart Panels (Switch ×4/×8, Chart ×3, Multi Control, Setpoint Panel) into one dense ESP32 dashboard.
summary: Multi-channel dashboards use AmperSense Premium Super Widgets and Smart Panels to pack multiple independent TX controls and RX sensors into compact tiles—each with its own MQTT topic or BLE UUID and optional RX Feedback.
protocol: "MQTT"
difficulty: "Intermediate"
hardware:
  - "Wi-Fi ESP32 board (e.g. ESP32 or ESP32-S3)"
  - "Local MQTT broker (Mosquitto on LAN:1883)"
  - "Multiple sensors / relays / PWM loads"
widgets:
  - "multi-control"
  - "chart-x3"
  - "control-gauge-compact"
  - "setpoint-panel"
  - "dual-readout-compact"
order: 9
updated: "2026-12-13"
---

## Why Choose MQTT for Dense Multi-Channel Dashboards

Every component inside a Super Widget or Smart Panel uses its own independent channel:

- `Multi Control` = 5 TX channels (+ up to 5 optional RX Feedback channels).
- `Chart ×3` = 3 RX live channels (+ up to 3 optional CHS v1 history channels).
- `Setpoint Panel` = 1 RX + 1 TX (+ optional RX Feedback).

Using **MQTT** avoids ESP32 BLE GATT characteristic limits when combining several multi-channel tiles on one dashboard.

## Step-by-Step Setup

1. Create an **MQTT** project in the **Arduino Code Generator** with a clear Base Topic (e.g. `ampersense/lab-bench`).
2. Add your multi-channel tiles:
   - [Chart ×3](../../widgets/chart-x3/) for three independent trends (e.g. Temp °C, Humidity %, Pressure hPa).
   - [Multi Control](../../widgets/multi-control/) for 4 zone switches + 1 master PWM slider.
   - [Setpoint Panel](../../widgets/setpoint-panel/) for live temperature + target setpoint.
3. Enable RX Feedback on selected switches. A match confirms the value reported by firmware. Verifying physical operation requires an appropriate sensor.
4. Tap **Generate project** and save the sketch. Complete sensor reads, control logic and Wi-Fi settings. Upload to ESP32 and tap **Connect to broker** on the dashboard.
5. Reorder tiles on the finished dashboard by pressing and holding any tile and dragging it.

## Related Documentation

- [Super Widgets Reference](../../docs/super-widgets/)
- [Smart Panels Reference](../../docs/smart-panels/)
