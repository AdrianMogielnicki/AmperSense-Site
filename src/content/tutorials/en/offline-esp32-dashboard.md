---
title: "Offline ESP32 dashboard: how long can Chart record?"
description: "Choose a sampling interval for an ESP32 without internet, test BLE reconnection and calculate how much history fits in RAM."
summary: "AmperSense can read an ESP32 over Bluetooth Low Energy without a router or cloud account. While the phone is away, compatible firmware with Chart buffering enabled can keep up to 120 samples per series in board RAM. The phone does not need to stay connected."
protocol: "BLE"
difficulty: "Beginner"
hardware: ["Android phone","BLE-capable ESP32 with a sensor"]
widgets: ["chart"]
order: 12
updated: "2026-12-13"
---

## Will the buffer last overnight?

Multiply the sampling interval by 120 to estimate when a full buffer starts replacing older readings. The interval is configured in the generator for each buffered series.

| Interval | Approximate capacity |
| --- | --- |
| 1 second for testing | 2 minutes |
| 1 minute (default) | 2 hours |
| 5 minutes | 10 hours |
| 15 minutes | 30 hours |
| 1 hour | 5 days |

For an eight-hour night, five-minute sampling produces about 96 readings. It can miss brief changes between samples. If you need a reading every minute for eight hours, 480 samples exceed this buffer.

## Test recovery in a few minutes

1. Start a [BLE project](../esp32-bluetooth-le-dashboard/) with Chart. Enable automatic buffering and choose one second for the test.
2. Generate the sketch, implement the sensor read in `read_*` and upload it. Open the dashboard and verify that live measurements change.
3. Leave the dashboard for 30 seconds. Keep the ESP32 powered. Reopen the dashboard, reconnect and check for the missing readings.
4. Choose the production interval in the project, regenerate, restore your sensor code and upload again.

## What survives a restart?

The phone keeps its latest 120 stored samples per series. Restarting the ESP32 clears its unsynced RAM. A [JSON backup](../../docs/backup-and-restore/) transfers configuration without samples. For full archival history, arrange separate storage. See the [CHS protocol and recovery limits](../../docs/chart-history-and-sync/).
