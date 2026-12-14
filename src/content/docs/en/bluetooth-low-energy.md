---
title: Bluetooth Low Energy (BLE)
description: Technical reference for ESP32 BLE GATT services, WRITE and NOTIFY characteristics, UUID matching, and Android permissions.
summary: Bluetooth Low Energy connects your Android phone directly to an ESP32 without Wi-Fi or an MQTT broker. Each widget channel maps to a BLE GATT characteristic UUID using WRITE for commands and NOTIFY/READ for telemetry.
section: protocols
order: 5
updated: "2026-12-13"
---

## How BLE Works in AmperSense

BLE establishes a direct GATT link between AmperSense (BLE Client) and your ESP32 (BLE Server):

- **Service UUID:** Identifies the GATT service exposed by your ESP32 firmware.
- **Characteristic UUID:** Identifies an individual data channel inside that service.
- **Exact matching required:** UUIDs in the dashboard must match your ESP32 sketch 1:1. Changing a UUID in firmware without updating the dashboard breaks communication.

## Characteristic Properties: WRITE vs. NOTIFY

- **WRITE:** Phone writes UTF-8 commands to the ESP32 (used by Switch, Button, Slider, Stepper, Dropdown, Timer, Schedule, RGB, Text Input, Joystick, and control components of Super Widgets / Smart Panels).
- **NOTIFY (and optionally READ):** ESP32 pushes UTF-8 readings to the phone (used by Gauge, Chart, Label, LED Indicator, Terminal RX, and optional RX Feedback). **Without `NOTIFY`, receiving widgets will not receive push updates.**

## BLE GATT Budget on Multi-Channel Dashboards

ESP32 BLE stacks have finite GATT attribute table capacity. When combining multi-channel tiles such as `Switch ×8`, `Multi Control`, or `Chart ×3` (especially with RX Feedback or CHS v1 history characteristics enabled), the **Arduino Code Generator** validates the total characteristic count and rejects unsafe BLE packs. For very large channel counts, switch the project to [MQTT](../mqtt/).

## Android Permissions & Troubleshooting

Depending on your Android version, scanning for BLE requires:

1. **Bluetooth** turned ON.
2. **Nearby devices** permission (Android 12+) or **Location** permission (older Android versions).
3. ESP32 powered stably, advertising within range, and not already connected to another BLE central device.
