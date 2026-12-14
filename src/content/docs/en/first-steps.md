---
title: First Steps
description: Learn how to use the built-in First Steps starter projects and verify your first ESP32 exchange.
summary: AmperSense includes a built-in First Steps guide (Settings → Help → First steps) with 5 ready-made Free BLE starter projects—LED BLE, LED pulse, DHT11/DHT22 Temperature readings, Servo mechanism control, and Potentiometer readings—each structured as Description → Parts → Wiring → Dashboard → Code.
section: start
order: 2
updated: "2026-12-13"
---

## Built-In Starter BLE Projects

Inside the app, open **Settings → Help → First steps** to access five ready-made Free projects that verify your ESP32 setup without needing Wi-Fi or an MQTT broker:

1. **Starter project (LED BLE):** Control an LED with a Switch and read its state — Free.
2. **LED pulse:** Send a `BLINK` command with a Button and watch status — Free.
3. **Temperature readings (BLE):** Wire a DHT11 or DHT22 sensor to a Gauge (Free) + optional Chart.
4. **Servo mechanism control:** Toggle 0°/180° with a Switch and observe angle on a Gauge — Free.
5. **Potentiometer readings:** Read analog ADC values on a Gauge (Free) + optional Chart.

Every starter guide follows the same five-step flow: **Description → Parts → Wiring → Dashboard → Code**.

## Manual vs. Generator Workflow

When creating your own project from the dashboard list (**Add dashboard**), you have two options:

- **Create with generator (recommended for new projects):** Guided 4-step wizard that builds a matching ESP32 Arduino sketch and pre-wired dashboard with synchronized UUIDs or MQTT topics.
- **Create manually:** Name your dashboard, pick BLE or MQTT, and configure each widget's UUID or topic yourself—useful when connecting to existing firmware or a custom MQTT broker hierarchy.

## Verify Your First Exchange

Regardless of protocol, remember the core data rule of AmperSense: **all payloads are UTF-8 text strings** (`"ON"`, `"OFF"`, `"23.5"`), never raw binary floats or integers. Units like `°C` or `%` are configured in widget settings as UI-only labels.
