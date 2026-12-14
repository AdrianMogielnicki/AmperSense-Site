---
title: ESP32 Greenhouse Monitoring & Irrigation Control
description: Monitor greenhouse temperature, humidity, and soil moisture while managing ventilation and watering schedules autonomously on ESP32.
summary: Build a dashboard for climate monitoring and ventilation control. Implement regulation and watering logic on the ESP32 so it can operate when the phone disconnects.
protocol: "MQTT"
difficulty: "Intermediate"
hardware:
  - "ESP32 board with Wi-Fi"
  - "Temperature/humidity sensor (BME280 or DHT22) + soil moisture sensor"
  - "Relay module for fan / irrigation solenoid valve + independent hardware limits"
  - "Local MQTT broker on LAN (optional NTP or DS3231 RTC for Schedule)"
widgets:
  - "dual-readout-compact"
  - "trend-control"
  - "setpoint-panel"
  - "timer"
  - "schedule"
order: 10
updated: "2026-12-13"
---

## Hardware Safety Warning

> **Important:** Water valves, pumps, and heaters controlled by microcontrollers must include independent physical safeguards (mechanical float shutoffs, overflow drains, thermal cutouts, and firmware max-runtime limits). Never rely solely on a phone app or wireless link to shut off water or heating.

## Recommended Dashboard Architecture

1. **Climate overview:** [Dual Readout Compact](../../widgets/dual-readout-compact/) (Temperature °C + Humidity %) or [Chart ×3](../../widgets/chart-x3/) with CHS v1 buffering (1–15 min interval) so you can review overnight trends when you reopen the app.
2. **Ventilation.** [Setpoint Panel](../../widgets/setpoint-panel/) shows the measurement and sends a target value. Implement fan control and hysteresis in the ESP32 firmware.
3. **Timed watering:** [Timer](../../widgets/timer/) (`TIMER:5`, `TIMER:CANCEL`) or [Schedule](../../widgets/schedule/) (`SCHEDULE:07:30|07:40|1,3,5`). Both run autonomously on the ESP32—Schedule requires NTP time sync or an external RTC (e.g. DS3231).
4. **Manual pump override + trend:** [Trend Control](../../widgets/trend-control/) pairing soil moisture trend with an independent pump switch (with RX Feedback enabled).

## Why Autonomous ESP32 Logic Matters

The generator passes Timer and Schedule commands to the board code. Complete the `TODO` handlers for countdowns, cancellation, schedule parsing, storage and execution. On reconnect, CHS v1 can recover up to 120 samples per series if buffering was enabled and the board retained the samples in RAM.
