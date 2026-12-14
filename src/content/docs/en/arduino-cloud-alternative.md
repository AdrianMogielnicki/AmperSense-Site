---
title: "Arduino Cloud or AmperSense for an ESP32 dashboard?"
description: "Choose between Arduino Cloud variables and local ESP32 readings over BLE or MQTT. Compare setup, sketch changes and offline chart history."
summary: "Choose Arduino Cloud for dashboards built around Cloud Variables. Choose AmperSense if your Android phone needs to read a nearby ESP32 directly, for example at a greenhouse without internet service. Both approaches require firmware that supplies actual sensor readings."
section: "comparisons"
order: 17
updated: "2026-12-13"
---

## Is Arduino IDE the same as Arduino Cloud?

Arduino IDE is the tool you can use to compile and upload a sketch. Using it to flash an AmperSense project does not require registering the board in Arduino Cloud.

With Arduino Cloud, a supported third-party ESP32 connects over Wi-Fi using a Device ID and Secret Key. Dashboard widgets link to Cloud Variables. With AmperSense, the [Arduino code generator](../arduino-code-generator/) creates a sketch and phone dashboard with matching channels. A BLE project needs no broker. An MQTT project needs a reachable broker.

## Example: a temperature chart without internet

Suppose your existing sketch updates a Cloud Variable called `temperature`. You can reuse the sensor reading code. The variable name alone does not transmit the measurement to AmperSense.

1. Choose a BLE-capable ESP32 and add Chart in the generator. Use °C as the display unit.
2. Set a five-minute buffer interval if you expect to return within ten hours. At 120 samples per series, that is the nominal capacity of the ESP32 buffer.
3. Generate the sketch. Replace the sample value in its `read_*` function with a real reading. Return a number such as `21.8` as text, then upload the sketch.

A board restart clears unsynced RAM. For a longer unattended installation, plan separate storage. See [chart sync limits](../chart-history-and-sync/) and the [offline monitoring walkthrough](../../tutorials/offline-esp32-dashboard/).

## Arduino references

[Adding an ESP32](https://docs.arduino.cc/arduino-cloud/devices/add-esp32-esp8266) · [Dashboard widgets and variables](https://docs.arduino.cc/arduino-cloud/dashboards/dashboards/)
