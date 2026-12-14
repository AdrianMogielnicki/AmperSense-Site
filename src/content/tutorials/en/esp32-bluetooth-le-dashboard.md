---
title: ESP32 Bluetooth LE Dashboard Tutorial
description: Build a direct, router-free ESP32 BLE dashboard in AmperSense using GATT WRITE and NOTIFY characteristics.
summary: A BLE dashboard connects AmperSense directly to an ESP32 without Wi-Fi or an MQTT broker. Sending widgets write UTF-8 commands to WRITE characteristics, while receiving widgets subscribe to NOTIFY characteristics inside your GATT service.
protocol: "BLE"
difficulty: "Beginner"
hardware:
  - "BLE-capable ESP32 (ESP32, S3, C2, C3, C5, C6, or H2)"
  - "Android phone with Bluetooth"
  - "USB cable & Arduino IDE"
widgets:
  - "switch"
  - "gauge"
  - "led-indicator"
  - "terminal"
order: 2
updated: "2026-12-13"
---

## Use Case

Direct benchtop diagnostics, portable tools, field sensors, or ESP32-H2 devices where Wi-Fi and an MQTT broker are unavailable or unnecessary.

## Communication Flow

- **Service UUID:** Groups all channels exposed by the ESP32 BLE GATT server.
- **TX channels (`WRITE`):** Switch, Button, Slider, Joystick write UTF-8 commands.
- **RX channels (`NOTIFY` / `READ`):** Gauge, Chart, LED Indicator, Terminal RX receive push updates.

## Step-by-Step Setup

1. Open **Add dashboard → Create with generator**.
2. Pick your BLE-capable ESP32 variant and select **BLE** in Step 2 of 4.
3. Enter the BLE device name. You can check the service UUID under **Advanced UUID settings**.
4. Add a [Switch](../../widgets/switch/), a [Gauge](../../widgets/gauge/), and an [LED Indicator](../../widgets/led-indicator/).
5. Set the Switch GPIO. Choose **Generate project → Save .ino**. Implement the Gauge and LED Indicator readings in `read_*` and upload the sketch in Arduino IDE.
6. In AmperSense, open the dashboard, tap **Find device**, grant Bluetooth / Nearby devices permissions, and select your ESP32.

## Expected Behavior

- Switch toggles write `"ON"` / `"OFF"` immediately.
- Gauge and LED Indicator update whenever the ESP32 calls `notify()` with UTF-8 strings (e.g. `"24.5"`, `"OK"`).

## Troubleshooting

- **Connected, but Gauge never updates:** Confirm the firmware characteristic exposes the `NOTIFY` property and UUIDs match 1:1.
- **Generator rejects BLE pack:** Multi-channel Super Widgets consume multiple GATT characteristics; reduce channel count or switch to [MQTT](../esp32-mqtt-dashboard/).
- Read the [BLE Technical Reference](../../docs/bluetooth-low-energy/).
