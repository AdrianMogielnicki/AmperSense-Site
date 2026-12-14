---
title: Installation
description: How to install AmperSense on Android from Google Play and prepare Arduino IDE for ESP32 firmware.
summary: Install AmperSense – IoT Controller on Android via Google Play (package com.adrianmogielnicki.ampersense). No user account is required. For ESP32 firmware uploads, install Arduino IDE with the Espressif Arduino Core for ESP32 package.
section: start
order: 1
updated: "2026-12-13"
---

## 1. Install AmperSense on Android

AmperSense is distributed officially for Android on Google Play:

- **Google Play:** [AmperSense – IoT Controller](https://play.google.com/store/apps/details?id=com.adrianmogielnicki.ampersense)
- **Package ID:** `com.adrianmogielnicki.ampersense`
- **Publisher:** AM Studio Labs (Adrian Mogielnicki)

No registration or cloud login is needed after installation. All dashboards, widgets, and generator projects are stored locally on your device.

AmperSense is available on Android via Google Play. The iOS version is coming soon to the App Store.

## 2. Permissions Explained

- **Bluetooth / Nearby Devices (and Location on older Android versions):** Required only when scanning and connecting to ESP32 devices over Bluetooth Low Energy (BLE).
- **Local Network / Wi-Fi:** Used when connecting to an MQTT broker on your LAN or remote host.
- **Files:** You can select a JSON backup for import, export a configuration or save a generated `.ino` sketch.

## 3. Prepare Your Computer for ESP32

To flash generated or custom sketches onto your ESP32 board:

1. Install **Arduino IDE** (2.x recommended).
2. Open **Boards Manager** and install **esp32 by Espressif Systems** (Arduino Core for ESP32).
3. Select the exact board model matching your hardware (e.g. `ESP32 Dev Module`, `ESP32S3 Dev Module`, `ESP32C3 Dev Module`).
4. For MQTT sketches, install the **PubSubClient** library via Library Manager (or match the library referenced in your generated sketch).

## Next Steps

Continue to [First Steps](../first-steps/) or jump directly to [BLE](../bluetooth-low-energy/) or [MQTT](../mqtt/).
