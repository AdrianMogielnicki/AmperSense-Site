---
title: ESP32 RGB LED Controller
description: "Control an addressable WS2812 / RGB LED on ESP32 using the AmperSense RGB widget (RGB:R,G,B and RGB:AUTO)."
summary: "The Premium RGB widget sends UTF-8 color strings formatted as RGB:R,G,B (0–255 per channel) or RGB:AUTO for firmware color cycling. Brightness in the HSV color picker adjusts R, G, and B directly with no separate brightness protocol."
protocol: "BLE & MQTT"
difficulty: "Beginner"
hardware:
  - "ESP32 board (e.g. ESP32-S3 / ESP32-C6 with onboard addressable RGB LED, or external WS2812)"
  - "Android phone with AmperSense Premium"
widgets:
  - "rgb"
  - "switch"
order: 7
updated: "2026-12-13"
---

## Use Case

Adjust ambient desk lighting, enclosure status LEDs, or single-wire addressable LEDs directly from an HSV color wheel on Android.

## Wire Protocol

- **Manual color:** `RGB:255,0,0` (Red), `RGB:0,128,255` (Blue). Each channel is `0–255`.
- **AUTO mode:** `RGB:AUTO` — the app sends only `RGB:AUTO`, and your ESP32 firmware runs the color-cycling animation autonomously.
- **No separate brightness command:** Moving brightness in the app picker scales the `R,G,B` channel values directly.

## Step-by-Step Setup

1. Create a BLE or MQTT project in the **Arduino Code Generator** and add the [RGB](../../widgets/rgb/) widget (Premium).
2. **Single-wire addressable LED (WS2812 / onboard NeoPixel):** Enter the GPIO data pin in the Generator. The generated sketch drives it using `rgbLedWrite()` (Arduino-ESP32 RMT) for both `RGB:R,G,B` and `RGB:AUTO`.
3. **Analog 3-channel RGB strip (MOSFETs + PWM):** Leave the optional data pin empty. The sketch still decodes `RGB:R,G,B` and `RGB:AUTO`, leaving PWM output wiring to your `USER_*` code.
4. Upload the sketch in Arduino IDE, connect in AmperSense, and test both **Color** and **Auto** modes.

## Expected Behavior

- Picking a color updates the LED immediately; reconnecting replays the last saved state (color or `RGB:AUTO`).
