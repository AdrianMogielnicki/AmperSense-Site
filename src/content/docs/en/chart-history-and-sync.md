---
title: Chart History and Synchronization (CHS v1)
description: How local SQLite chart history, ESP32 RAM ring buffering, and Chart History Sync (CHS v1) work in AmperSense.
summary: Chart, Chart ×3, and Trend Control store up to 120 valid samples per series in local SQLite on Android. With "Automatic measurement buffering on ESP32" enabled in the Code Generator (default ON for new Charts), the ESP32 keeps a 120-sample RAM ring buffer and syncs missed readings via CHS v1 on reconnect.
section: advanced
order: 9
updated: "2026-12-13"
---

## Local SQLite History on Android

- Every Chart series stores up to **120 valid numeric samples** in local SQLite storage (preserved across app restarts).
- Non-numeric values, `NaN`, and `Infinity` are skipped automatically.
- The Y-axis auto-scales to received measurements (no Min/Max configuration required).
- **X-axis modes:** `sequential` (equal visual spacing by sample order) and `realtime` (spacing from sample timestamps in the app).

## Automatic Measurement Buffering on ESP32 (CHS v1)

Because leaving the dashboard or locking the phone ends the active session in standard builds, AmperSense offers **Automatic measurement buffering on ESP32** (default ON for new Charts created via the Code Generator):

- **ESP32 ring buffer:** Stores up to **120 samples in RAM** per series while the phone is away.
- **Sampling interval:** Fixed selectable list from **1 s to 1 h** (default **60 s**; `1 s` is intended for testing).
- **Transport channels:** Dedicated **BLE history characteristic**, or MQTT `.../hist/cmd` and `.../hist/data` topics using `AS1|...` `HELLO` / `SYNC` / `ACK` frames.
- **Deduplication:** App SQLite deduplicates incoming samples by `boot_id + sample_seq` and keeps the newest 120 samples per series.
- **Timestamps:** Synced CHS samples use measure time anchored at sync; live samples use receive time.

## Important Limitations

- Requires **newly generated firmware** from the AmperSense Code Generator (older sketches or manual firmwares without CHS v1 store only live samples received during an active session).
- **Restarting the ESP32 clears unsynced RAM.**
- **Overflow** drops the oldest unacknowledged sample.
- Recovery is **best-effort** — not guaranteed lossless in every scenario (for example, a sudden MQTT app close can leave a short gap).
