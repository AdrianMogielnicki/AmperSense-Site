---
title: "Free MQTT dashboard on Android for an existing ESP32"
description: "Connect an existing temperature topic to a Gauge in AmperSense without generating new firmware. Check the reading with a test message."
summary: "Use a manual MQTT dashboard if the ESP32 already publishes plain numeric readings. The Free plan includes Gauge, Chart and up to four active dashboards. You provide the broker. A local broker can work without internet access."
protocol: "MQTT"
difficulty: "Beginner"
hardware: ["Android phone","ESP32 publishing readings and a local MQTT broker"]
widgets: ["gauge"]
order: 11
updated: "2026-12-13"
---

## What should I enter?

Suppose a board publishes a temperature every minute. Replace these examples with your own values.

| Field | Example |
| --- | --- |
| Broker address on your LAN | `192.168.1.20` |
| TCP port for plain MQTT | `1883` |
| Base topic | `lab` |
| Gauge read topic | `lab/temp/state` |
| Display range and unit | 0 to 50 °C |
| Test message | `23.5` |

## Set up the phone

1. Tap **Add dashboard → Create manually**. Name it Lab, choose MQTT and tap **Create and add widgets**.
2. Tap **Add widget**, select Gauge and set its range, unit and full read topic. Save it.
3. Tap **Configure broker**. Enter the broker address, port and base topic. Use the broker address reachable from the phone. On the phone, `localhost` points to the phone itself.
4. Keep the dashboard open. Publish `23.5` on your test topic or wait for the next measurement. Check that Gauge shows the value with the unit you set.

## What if the Gauge stays blank?

Check capitalization and compare the entire topic path. Send a decimal point and omit the unit. A retained value may be old, so compare two fresh readings. A broker connection alone does not establish board presence. See [MQTT diagnostics](../../docs/troubleshooting/).

For a blank board, use the [generator-based ESP32 MQTT tutorial](../esp32-mqtt-dashboard/) instead. To reuse an existing home setup, see [Home Assistant and MQTT](../../docs/home-assistant-mqtt/).
