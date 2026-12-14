---
title: Dashboard Configuration
description: How to create, organize, reorder, and manage BLE and MQTT dashboards in AmperSense.
summary: Each AmperSense dashboard binds to either BLE or MQTT and holds any combination of classic widgets, Super Widgets, and Smart Panels. Press and hold any tile to drag and reorder it directly on the dashboard—no separate rearrange mode is needed.
section: configuration
order: 3
updated: "2026-12-13"
---

## Creating a Dashboard

### Create manually

1. Choose **Add dashboard → Create manually**. Enter a name and choose BLE or MQTT.
2. Tap **Create and add widgets**, then **Add widget**. Select a type, match BLE characteristic UUIDs or MQTT topics to your firmware and save the widget.
3. After saving the first widget, tap **Find device** for BLE or **Configure broker** for MQTT. For MQTT, enter the host, port and base topic used by your board. Check broker connectivity and device presence separately.

### Create with generator

Choose **Add dashboard → Create with generator**. Configure the project, communication and widgets first. Tap **Generate project** to create the sketch and linked dashboard. After flashing the board, choose **Find device** or **Connect to broker**. See the [Generator guide](../arduino-code-generator/).

Only one session is active at a time. Connecting to another dashboard disconnects the previous one.

## Reordering and Editing Tiles

- **Reorder:** Press and hold any widget tile on the dashboard, then drag it to its new position. There is no separate rearrange mode.
- **Edit:** Open a widget's menu / edit icon (`⋮`) to update its name, min/max range, unit, command string, dropdown options, or communication channel (MQTT topic / BLE UUID). Tap **Save** to apply changes.

## Active Communication Sessions

AmperSense maintains live BLE or MQTT communication while you are inside an open dashboard:

- Leaving the dashboard ends the active communication session.
- Backgrounding the app or locking the screen may cause Android to stop communication (standard builds do not run a Foreground Service keep-alive).
- Autonomous firmware tasks (timers, schedules, relay outputs, and CHS v1 RAM buffering) continue running independently on the ESP32.

## Appearance & Language

In **Settings → Appearance**, switch between **System**, **Light**, and **Dark** themes and choose from **6 accent color palettes**. In **Settings → Language**, switching languages updates the entire app immediately.
