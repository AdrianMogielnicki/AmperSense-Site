---
title: How to Visualize ESP32 Data on a Chart
description: Plot ESP32 sensor trends in AmperSense using Chart, Chart ×3, local SQLite history, and ESP32 RAM buffering (CHS v1).
summary: AmperSense Chart (Free) and Chart ×3 / Trend Control (Premium) plot up to 120 samples per series in local SQLite. Enabling "Automatic measurement buffering on ESP32" in the Code Generator adds a 120-sample RAM ring buffer and Chart History Sync (CHS v1) so missed readings recover on reconnect.
protocol: "BLE & MQTT"
difficulty: "Intermediate"
hardware:
  - "ESP32 board"
  - "Any numeric sensor (e.g. DHT22, BME280, DS18B20, or ADC potentiometer)"
  - "Android phone with AmperSense"
widgets:
  - "chart"
  - "chart-x3"
  - "trend-control"
order: 8
updated: "2026-12-13"
---

## Use Case

Track temperature, humidity, pressure, voltage, or moisture trends over time—even when your phone is locked or away from the dashboard.

## How Chart History Sync (CHS v1) Works

1. While you view the dashboard, live UTF-8 numbers (`"24.7"`) plot immediately and save into local Android SQLite (newest **120 samples** per series).
2. When you leave the dashboard or lock the screen, standard builds end the active session.
3. With **Automatic measurement buffering on ESP32** enabled in the Code Generator (default ON for new Charts), the ESP32 samples at your chosen interval (**1 s–1 h**, default **60 s**) into a **120-sample RAM ring buffer**.
4. When AmperSense reconnects, it exchanges `AS1|...` `HELLO` / `SYNC` / `ACK` frames over the dedicated BLE history characteristic or MQTT `.../hist/cmd` + `.../hist/data` topics, deduplicating by `boot_id + sample_seq`.

## Step-by-Step Setup

1. Open **Add dashboard → Create with generator**.
2. Add [Chart](../../widgets/chart/) (Free) or [Chart ×3](../../widgets/chart-x3/) (Premium).
3. Keep **Automatic measurement buffering on ESP32** turned ON and pick a sampling interval (use `1 s` only for quick bench tests; `1 min` or `5 min` for real monitoring).
4. Export and flash the generated sketch—CHS v1 requires newly generated firmware.

## Expected Limitations

- Restarting the ESP32 clears unsynced RAM.
- Overflow drops the oldest unacknowledged sample.
- Recovery is best-effort. Switch between `sequential` and `realtime` X-axis modes inside the Chart view as needed.
- Read the full [Chart History & Sync (CHS v1) Reference](../../docs/chart-history-and-sync/).
