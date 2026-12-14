---
title: MQTT
description: Technical specification for MQTT broker setup, Base Topic, .../set vs .../state paths, and ESP32 presence (/device/status + LWT).
summary: In AmperSense, the MQTT broker is a separate relay server (such as Mosquitto on LAN port 1883). AmperSense subscribes to {Base Topic}/# and tracks ESP32 presence independently from broker connectivity using {Base Topic}/device/status with retained "online"/"offline", LWT, a 10 s heartbeat, and a 45 s app timeout.
section: protocols
order: 6
updated: "2026-12-13"
---

## Broker, Host, and Port

An MQTT broker is a separate relay server—**the broker is not the ESP32**. Both AmperSense and the ESP32 connect to the broker independently:

- Enter the broker **host** (IP address such as `192.168.1.10` or hostname such as `broker.lan`) and **port** (default `1883` for plain MQTT).
- Prefer a static **IP address** if `.local` / mDNS hostnames are unreliable on your LAN.
- The broker can run locally on a PC, mini-PC, or Raspberry Pi with **no internet access**.

> Generated MQTT sketches configure the ESP32 as a **Wi-Fi client (station) + MQTT client**. They do not create an ESP32 SoftAP hotspot and do not run an on-board MQTT broker.

## Base Topic & Channel Paths

**Base Topic** is the shared prefix for all dashboard channels (example: `ampersense/manual-test`).

- **Never end Base Topic with a trailing slash (`/`)** — AmperSense and generated firmware append sub-paths automatically.
- AmperSense subscribes to `{Base Topic}/#`. A single-character typo in Base Topic causes complete silence even when you see **Broker OK**.
- **Write topic (`.../set`):** App publishes commands to the ESP32 (e.g. `ampersense/manual-test/switch/set`).
- **Read topic (`.../state`):** ESP32 publishes readings to the app (e.g. `ampersense/manual-test/gauge/state`).

## Device Presence Contract (Status / Heartbeat / LWT)

Being connected to the broker (`Broker OK`) does **not** prove the ESP32 is online. AmperSense tracks ESP32 presence using this exact contract:

- **Status topic:** `{baseTopic}/device/status`
- **Online payload:** `online` (`retain = true`)
- **Offline payload:** `offline` (`retain = true`, configured as MQTT Last Will and Testament)
- **Heartbeat in generated firmware:** publish `online` every **10 seconds**
- **App timeout:** **45 seconds** without fresh presence proof → marked offline
- **Additional refresh:** valid incoming messages on non-`/set` topics also refresh activity (echoes of your own `/set` commands do not count).

```cpp
// Minimal MQTT presence example (PubSubClient) — not a complete firmware.
// Topic must match dashboard Base Topic + /device/status
const char* STATUS_TOPIC = "ampersense/manual-test/device/status";

void publishOnline() {
  // retain=true so AmperSense sees the latest status after reconnect
  mqtt.publish(STATUS_TOPIC, "online", true);
}

// On connect: set LWT to "offline" (retain=true), then publish "online".
// mqtt.connect(clientId, STATUS_TOPIC, 0, true, "offline");
// publishOnline();
// Every ~10 s while connected: publishOnline();
```
