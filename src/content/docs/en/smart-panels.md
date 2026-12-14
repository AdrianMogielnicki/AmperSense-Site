---
title: Smart Panels
description: Technical guide to the 4 Premium Smart Panels and optional RX Feedback in AmperSense.
summary: Smart Panels are 4 Premium composite tiles—Control Gauge Compact, Setpoint Panel, Trend Control, and Multi Control—that pair live readings or charts with integrated controls and optional RX Feedback confirmation.
section: advanced
order: 11
updated: "2026-12-13"
---

## Complete Smart Panels Catalog

| Smart Panel | Components | Direction | Typical Use Case |
|---|---|---|---|
| [Control Gauge Compact](../../widgets/control-gauge-compact/) | 1 RX Gauge + 1 TX Switch | Bidirectional | Chamber temperature + heater switch |
| [Setpoint Panel](../../widgets/setpoint-panel/) | 1 RX Gauge + 1 TX Stepper | Bidirectional | Room temperature + thermostat setpoint |
| [Trend Control](../../widgets/trend-control/) | 1 RX Chart (opt. CHS) + 1 TX Switch | Bidirectional | Process trend chart + pump/enable switch |
| [Multi Control](../../widgets/multi-control/) | 4 TX Switches + 1 Master TX Slider | TX (+ opt. RX) | 4 zone switches + master PWM intensity |

## How Optional RX Feedback Works

In every Smart Panel control component (and TX Super Widgets), you can toggle **Read current device state (optional)**:

- **Without RX Feedback:** The tile sends TX commands (`.../set` or BLE `WRITE`). You know the command left the phone, but not whether hardware applied it.
- **With RX Feedback enabled:** You assign an additional read channel (`.../state` or BLE `NOTIFY`). When your ESP32 echoes the applied state back, AmperSense correlates it with your command and displays confirmation (e.g. `State matches`).
- Optional RX Feedback never replaces TX—it adds a separate verification channel.
