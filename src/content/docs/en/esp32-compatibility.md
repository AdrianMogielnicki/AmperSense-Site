---
title: ESP32 Compatibility
description: Verified list of ESP32 board families supported by the AmperSense Arduino Code Generator and manual dashboards.
summary: The AmperSense Arduino Code Generator directly supports ESP32, ESP32-S2 (MQTT only), ESP32-S3, ESP32-C2, ESP32-C3, ESP32-C5, ESP32-C6, ESP32-H2 (BLE only), and other compatible Arduino Core for ESP32 boards.
section: protocols
order: 7
updated: "2026-12-13"
---

## Supported ESP32 Models in Code Generator

| Board Family | BLE | MQTT (Wi-Fi) | Notes |
|---|---|---|---|
| **ESP32** | Yes | Yes | Classic dual-core Wi-Fi + BLE |
| **ESP32-S2** | No | Yes | Wi-Fi / MQTT only (no BLE radio in hardware) |
| **ESP32-S3** | Yes | Yes | Wi-Fi + BLE 5.0 |
| **ESP32-C2** | Yes | Yes | Compact RISC-V Wi-Fi + BLE |
| **ESP32-C3** | Yes | Yes | RISC-V Wi-Fi + BLE 5.0 |
| **ESP32-C5** | Yes | Yes | Dual-band Wi-Fi + BLE |
| **ESP32-C6** | Yes | Yes | Wi-Fi 6 + BLE 5.0 |
| **ESP32-H2** | Yes | No | BLE only (no Wi-Fi / MQTT radio in hardware) |
| **Other compatible ESP32 board** | Yes* | Yes* | Arduino Core for ESP32 (*depends on board radio) |

Always select the exact same board family in **Arduino IDE** before compiling and uploading a generated sketch.

## Non-ESP32 & ESPHome Devices

- **Manual dashboards:** Because AmperSense communicates using standard BLE GATT characteristics and standard MQTT topics with UTF-8 strings, you can manually connect other microcontrollers or MQTT publishers (including an **ESPHome** node configured with MQTT) as long as topics/UUIDs and UTF-8 payloads match.
- **ESPHome Native API:** Not natively supported; use MQTT if integrating with ESPHome.
