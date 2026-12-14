---
title: ESP32 Relay Control from Android
description: Safely control single, 4-channel, or 8-channel relay boards from AmperSense using Switch, Switch ×4, Switch ×8, and optional RX Feedback.
summary: Control ESP32 relay channels using Switch (Free) or multi-channel Switch ×4 / Switch ×8 (Premium). Enable optional RX Feedback to compare the command with the value reported by firmware, and always use independent hardware safety protection for mains or high-current loads.
protocol: "BLE & MQTT"
difficulty: "Intermediate"
hardware:
  - "ESP32 board"
  - "Opto-isolated relay module (1, 4, or 8 channels) + dedicated 5 V power supply"
  - "Android phone with AmperSense"
widgets:
  - "switch"
  - "switch-x4"
  - "switch-x8"
  - "led-indicator"
order: 6
updated: "2026-12-13"
---

## Hardware Safety Warning

> **Important:** AmperSense is a remote control interface—it **never** replaces physical circuit breakers, thermal fuses, interlocks, or qualified electrical installation. Do not use a mobile app as the sole safety mechanism for mains AC loads, heaters, or machinery.

## AmperSense Configuration

- **1–2 relays (Free):** Add individual [Switch](../../widgets/switch/) widgets (`"ON"` / `"OFF"`).
- **4 or 8 relays (Premium):** Use [Switch ×4](../../widgets/switch-x4/) or [Switch ×8](../../widgets/switch-x8/). Each switch uses its own independent channel.
- **RX Feedback.** On Switch ×4 and ×8, enable **Read current device state (optional)** to compare the command with the board response. “State matches” alone cannot verify relay contact position.

## Step-by-Step Setup

1. Launch **Add dashboard → Create with generator**.
2. For 8-channel relay panels combined with other widgets, prefer **MQTT** to stay well clear of ESP32 BLE GATT characteristic limits.
3. Assign safe output GPIOs (avoid ESP32 strapping pins that glitch at boot).
4. Verify whether your relay module is **active-HIGH** or **active-LOW**, and initialize all relay pins to the OFF state in `setup()` before enabling outputs.
5. Keep in mind that Switch widgets replay their last saved state on reconnect—verify this matches your intended startup behavior.

## Troubleshooting

- **Wrong relay toggles:** Verify every channel in `Switch ×4` / `Switch ×8` has a distinct MQTT topic or BLE UUID.
- **Relay chatters on ESP32 boot:** Move off strapping pins (such as GPIO 0, 2, 12, 15 on classic ESP32) and drive pins inactive before setting `OUTPUT`.
