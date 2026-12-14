---
title: How to Control an ESP32 from an Android Phone
description: End-to-end guide to controlling an ESP32 microcontroller from Android using AmperSense over BLE or local MQTT.
summary: To control an ESP32 from an Android phone with AmperSense, install the app from Google Play, launch "Create with generator", choose your ESP32 board and protocol (BLE or MQTT), add control/readout widgets, upload the generated Arduino sketch in Arduino IDE, and connect from the dashboard.
protocol: "BLE & MQTT"
difficulty: "Beginner"
hardware:
  - "Any ESP32 board (ESP32, S2, S3, C2, C3, C5, C6, H2)"
  - "Android phone with AmperSense"
  - "USB data cable & PC with Arduino IDE"
widgets:
  - "switch"
  - "button"
  - "gauge"
  - "slider"
order: 1
updated: "2026-12-13"
---

## Use Case

You want a reliable Android interface to toggle ESP32 outputs, adjust parameters, and inspect sensor values—without writing a custom Android app or signing up for a third-party cloud service.

## Architecture Flow

`Android Phone (AmperSense)` ⇄ `BLE Direct` **or** `LAN MQTT Broker` ⇄ `ESP32 (Arduino Core)`

All widget commands and sensor readings travel as plain UTF-8 strings (`"ON"`, `"OFF"`, `"42"`, `"23.5"`).

## Step-by-Step Setup

1. **Install AmperSense** from [Google Play](https://play.google.com/store/apps/details?id=com.adrianmogielnicki.ampersense).
2. **Create a Generator project:** Open **Add dashboard → Create with generator**.
3. **Select your ESP32 model** (e.g. `ESP32`, `ESP32-S3`, `ESP32-C3`). Note that `ESP32-S2` supports MQTT only and `ESP32-H2` supports BLE only.
4. **Choose BLE or MQTT:** Pick **BLE** for direct short-range control with zero infrastructure, or **MQTT** if you run a local broker (e.g. Mosquitto on port `1883`).
5. **Add widgets:** Start with Free widgets such as [Switch](../../widgets/switch/) and [Gauge](../../widgets/gauge/).
6. Set the Switch GPIO. On the summary screen, tap **Generate project → Save .ino**. Implement the Gauge sensor reading, check Wi-Fi settings for MQTT and upload from Arduino IDE.
7. Tap **Go to dashboard**, then **Find device** (BLE) or **Connect to broker** (MQTT). Test the Switch.

## Expected Behavior

- Toggling Switch sends `"ON"` or `"OFF"` to the ESP32.
- If you disconnect and reconnect, Switch automatically replays its last saved state; Button does not.
- Autonomous code on the ESP32 continues running even when you leave the dashboard.

## Troubleshooting

- **BLE not found:** Check Bluetooth ON, Nearby devices / Location permissions, and ESP32 power.
- **MQTT says "Broker OK" but device offline:** Verify Base Topic matches character-for-character and ESP32 publishes `online` (`retain=true`) to `{baseTopic}/device/status`.
- See full [Troubleshooting](../../docs/troubleshooting/) and [BLE vs MQTT](../../ble-vs-mqtt/).
