---
title: Troubleshooting
description: Symptom-by-symptom troubleshooting guide for MQTT, BLE, UUIDs, topics, and reconnect behavior in AmperSense.
summary: Use this symptom → likely cause → check list to diagnose MQTT "Broker OK" offline status, silent reads, missing BLE devices, UUID mismatches, and reconnect behavior.
section: help
order: 14
updated: "2026-12-13"
---

## MQTT: "Broker OK" but Device Offline

- **Likely cause:** The phone reached the MQTT broker, but the ESP32 is not signalling presence or Base Topic does not match.
- **Check:**
  1. Does the ESP32 publish `online` (`retain = true`) on `{baseTopic}/device/status`?
  2. Is **Base Topic** identical on phone and ESP32 (no trailing slash)?
  3. Is the ESP32 sending a heartbeat every ~10 s (or valid non-`/set` messages) within the **45 s** timeout?

## MQTT: No Data Despite Broker Connection

- **Likely cause:** Mismatched Base Topic or widget topic paths.
- **Check:** Compare Base Topic and full `.../state` and `.../set` paths character for character. AmperSense subscribes to `{baseTopic}/#` — a prefix typo blocks everything.

## MQTT: Commands Go Out, Reads Stay Silent

- **Likely cause:** Publishing to `.../set` does not prove the ESP32 is alive; telemetry requires a separate read topic.
- **Check:** Confirm the ESP32 subscribes to the write topic and publishes readings to the exact read topic configured in the receiving widget.

## BLE: Device Not Visible in Scan List

- **Likely cause:** Missing permissions, Bluetooth off, or ESP32 not advertising.
- **Check:** Turn Bluetooth ON, grant Android Nearby devices / Location permissions, verify ESP32 power and range, confirm advertising name, and restart **Find device**.

## BLE: Connected, but Widget Does Nothing

- **Likely cause:** Wrong Service/Characteristic UUID or missing `WRITE`/`NOTIFY` property in firmware.
- **Check:** Copy UUIDs 1:1 from your sketch. Ensure TX widgets use `WRITE` and RX widgets (Gauge/Chart/LED) use `NOTIFY`.

## Widget Value Never Updates

- **Likely cause:** Wrong channel, invalid payload format, or unit included in numeric payload.
- **Check:** Match payload examples (`"ON"`, `"OFF"`, `"23.5"`). Remember units are UI-only. For Label, value and unit are separate.

## After Reconnect, Widget Behaves Unexpectedly

- **Likely cause:** Expected sender state replay or receivers waiting for fresh data.
- **Check:** Sending widgets replay last state on reconnect except **Button**, **Text Input**, and **Timer**; **Joystick** resets to `JOYSTICK:0,0`; receiving widgets wait for the next notify/publish.

Need direct help? Visit the [Support Center](../../support/).
