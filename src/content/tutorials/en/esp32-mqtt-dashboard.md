---
title: ESP32 MQTT Dashboard with the Code Generator
description: Connect an ESP32 and AmperSense through a local MQTT broker (such as Mosquitto on LAN port 1883) with LWT presence tracking.
summary: In an AmperSense MQTT setup, both the phone and ESP32 connect independently to a separate MQTT broker (such as Mosquitto on your LAN). Use a shared Base Topic without a trailing slash, .../set for commands, .../state for readings, and {baseTopic}/device/status with retained online/offline and LWT.
protocol: "MQTT"
difficulty: "Intermediate"
hardware:
  - "Wi-Fi ESP32 board (ESP32, S2, S3, C2, C3, C5, or C6)"
  - "Local MQTT broker (e.g. Mosquitto on PC/Raspberry Pi, port 1883)"
  - "Wi-Fi LAN & Android phone"
widgets:
  - "switch"
  - "gauge"
  - "chart"
  - "terminal"
order: 3
updated: "2026-12-13"
---

## Use Case

Whole-home LAN monitoring and control—even without internet access—using a local Mosquitto broker and dense multi-widget dashboards without BLE GATT limits.

## Communication Architecture

`AmperSense (MQTT Client)` ⇄ `Mosquitto Broker (e.g. 192.168.1.10:1883)` ⇄ `ESP32 (Wi-Fi Station + MQTT Client)`

- **Base Topic example:** `ampersense/workshop` (no trailing `/`)
- **Presence topic:** `ampersense/workshop/device/status` (`online` retained every 10 s; LWT `offline` retained)
- **Write topic:** `ampersense/workshop/switch/set`
- **Read topic:** `ampersense/workshop/gauge/state`

## Step-by-Step Setup

1. **Start your MQTT broker** on your LAN (e.g. Mosquitto listening on TCP port `1883`) and note its LAN IP address (prefer an IP over `.local` mDNS).
2. **Create an MQTT Generator project:** Open **Add dashboard → Create with generator**, pick your ESP32 board, select **MQTT**, enter broker IP, port `1883`, and a clean **Base Topic** (e.g. `ampersense/workshop`).
3. **Add widgets** such as [Switch](../../widgets/switch/), [Gauge](../../widgets/gauge/), and [Chart](../../widgets/chart/).
4. On the summary screen, tap **Generate project**, then **Save .ino**. Check Wi-Fi details, implement sensor readings in `read_*` and upload in Arduino IDE with PubSubClient installed.
5. Tap **Go to dashboard → Connect to broker**. Check broker and device status separately.

## Expected Behavior

- AmperSense subscribes to `ampersense/workshop/#`.
- The ESP32 publishes `"online"` (`retain=true`) every ~10 s; if power is cut, the broker publishes LWT `"offline"`, or AmperSense marks the device offline after 45 s of silence.

## Troubleshooting

- **"Broker OK" but device offline:** Check Wi-Fi credentials in Serial Monitor, confirm Base Topic matches exactly, and ensure `{baseTopic}/device/status` is published with `retain=true`.
- Read the full [MQTT Documentation](../../docs/mqtt/).
