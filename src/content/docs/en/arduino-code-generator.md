---
title: ESP32 Arduino Code Generator
description: How the 4-step AmperSense Code Generator creates synchronized ESP32 Arduino sketches and dashboards.
summary: The built-in 4-step Arduino Code Generator lets you select an ESP32 model, choose BLE or MQTT, add and configure widgets (pins, ranges, RX Feedback, CHS v1 buffering), and produce a matching Arduino sketch and dashboard together.
section: advanced
order: 8
updated: "2026-12-13"
---

## 4-Step Generator Workflow

Open **Add dashboard → Create with generator** (or open existing drafts under **Settings → Help → Generator projects**):

1. **Step 1 – Project & ESP32 model:** Name the project and select your ESP32 variant so pin/radio adaptations match your board.
2. **Communication.** For BLE, enter the device name. Advanced UUID settings shows the service UUID. For MQTT, enter the broker host, port and base topic.
3. **Project widgets.** Add and save widgets. A classic Switch requires an output GPIO. Choose a buffering interval for charts and enable RX Feedback on supported controls if needed.
4. **Summary.** Review the project. For MQTT, enter Wi-Fi details or leave the fields blank and replace the placeholders later in Arduino IDE. Tap **Generate project** to create the sketch and linked dashboard.

## From sketch to connection

- Choose **Save .ino** or **Share**. The exported sketch can contain a plain-text Wi-Fi password. The sketch stored in the app database omits the Wi-Fi details you entered.
- Open the file in Arduino IDE. The generator targets Arduino-ESP32 4.0.0. Install PubSubClient for MQTT. Complete the `read_*` functions marked `TODO`. Gauge and Chart initially return `0.0`, and LED Indicator returns its on value. Replace these with actual readings.
- Upload over USB. Tap **Go to dashboard**, then **Find device** (BLE) or **Connect to broker** (MQTT).
- Regeneration updates the linked dashboard and preserves manually added widgets. Manual dashboard edits do not change the board firmware. Transfer your custom code to the new sketch and upload again.

The generator passes Timer and Schedule commands to the board code. Complete the `TODO` handlers for countdowns, cancellation, schedule parsing, storage and execution.

## Key Generator Rules

- **USER_* hooks:** Custom sensor reads or analog RGB strip drivers are placed cleanly in `USER_*` regions so generated protocol boilerplate stays readable.
- **RGB addressable pin:** Setting the optional data pin drives a single-wire addressable LED with `rgbLedWrite` (Arduino-ESP32 RMT). Leave it empty if driving an analog 3-channel RGB strip with your own PWM code.
- **BLE GATT validation:** Generator checks characteristic counts and rejects unsafe BLE packs that would exceed ESP32 GATT limits.
- **MQTT assumptions:** Generated MQTT sketches connect as a Wi-Fi station + MQTT client to your existing broker (no SoftAP and no on-board broker).
