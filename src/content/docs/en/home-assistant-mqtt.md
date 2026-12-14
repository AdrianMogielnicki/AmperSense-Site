---
title: "Home Assistant and AmperSense on one MQTT broker"
description: "Read the same ESP32 sensor in Home Assistant and on Android. Check topics, payloads and device status before adding controls."
summary: "Home Assistant and AmperSense can read the same ESP32 temperature through a shared MQTT broker. Keep Home Assistant for a home-wide dashboard and use AmperSense as a local Android panel. Each client needs access to the topic and must understand its payload."
section: "comparisons"
order: 18
updated: "2026-12-13"
---

## Can I reuse my existing broker?

Yes, if its connection settings are compatible. In Home Assistant, the MQTT integration connects to a broker and exposes data through entities. AmperSense lets you assign a topic directly to a widget. It does not import entities, dashboard cards or MQTT discovery messages.

## Test one sensor first

1. Check what the ESP32 actually publishes. For this example the topic is `shed/temp/state` and the payload is `19.6`.
2. Leave the existing Home Assistant subscriber in place. Follow the [manual MQTT guide](../../tutorials/free-mqtt-dashboard-android/) and give Gauge that same read topic. Set the base topic to `shed`.
3. Compare the next fresh reading on both screens. If the device sends `{"temperature":19.6}`, expose a separate numeric topic for Gauge. Keep the original topic for existing consumers.

## Why does the broker connect while my board looks offline?

The Home Assistant birth message on `homeassistant/status` describes Home Assistant. For this example the board should report its own presence on `shed/device/status`. See [MQTT presence and heartbeat](../mqtt/).

Start with a read-only widget. A Switch can replay its saved value on reconnect. Decide which client owns commands before enabling a second controller. For a single nearby board without a broker, consider [direct BLE](../bluetooth-low-energy/).

## Home Assistant references

[MQTT integration and discovery](https://www.home-assistant.io/integrations/mqtt/) · [Dashboards](https://www.home-assistant.io/dashboards/)
