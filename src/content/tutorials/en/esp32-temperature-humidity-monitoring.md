---
title: ESP32 Temperature and Humidity Monitoring
description: Read DHT22 or BME280 temperature and humidity on ESP32 and display live values in AmperSense using Gauge, Chart, and Dual Readout Compact.
summary: Wire a DHT22 or BME280 sensor to your ESP32, convert readings to plain UTF-8 text strings (e.g. "23.5" and "58") without appending units, and display them on Free Gauge/Chart tiles or the Premium Dual Readout Compact Super Widget.
protocol: "BLE & MQTT"
difficulty: "Beginner"
hardware:
  - "ESP32 board"
  - "DHT22 (AM2302) or BME280 sensor + 10 kΩ pull-up (if bare DHT)"
  - "Android phone with AmperSense"
widgets:
  - "gauge"
  - "chart"
  - "dual-readout-compact"
  - "chart-x3"
order: 5
updated: "2026-12-13"
---

## Use Case

Monitor room, workshop, enclosure, or storage climate from your phone over BLE or local MQTT.

## AmperSense Widget Choices

- **Free plan:** Two [Gauge](../../widgets/gauge/) widgets (`10–40 °C` and `0–100 %`) plus a [Chart](../../widgets/chart/) for temperature history.
- **Premium:** Combine both sensors in a single [Dual Readout Compact](../../widgets/dual-readout-compact/) tile, or plot temperature + humidity + pressure (BME280) together in [Chart ×3](../../widgets/chart-x3/).

## Step-by-Step Setup

1. Create a BLE or MQTT project in the **Arduino Code Generator** and add your chosen RX widgets.
2. Configure the UI unit (`°C`, `%`, `hPa`) inside each widget's settings.
3. Export the generated sketch, add your sensor library (e.g. `DHT` or `Adafruit_BME280`), and insert the sensor read in the `USER_*` section.
4. Always format numbers with `String(tempC, 1)` (e.g. `"23.5"`), **never** `"23.5 °C"` — non-numeric payloads are ignored by Gauge and Chart.

```cpp
// Illustrative sensor formatting (UTF-8 numeric string only)
float tempC = dht.readTemperature();
float humPct = dht.readHumidity();
if (!isnan(tempC) && !isnan(humPct)) {
  String tempPayload = String(tempC, 1); // "23.5"
  String humPayload  = String(humPct, 0); // "58"
  // Send via generated BLE notify or MQTT publish helper
}
```

## Troubleshooting

- **Gauge shows no update:** Check `isnan()` guard and confirm you are not appending `"°C"` to the string.
- See also the built-in **First steps → Temperature readings (BLE)** project inside AmperSense.
