---
title: How to Control an LED Using ESP32 and Bluetooth
description: Classic beginner BLE project to toggle an ESP32 LED with Switch, send BLINK pulses with Button, and read state on LED Indicator.
summary: This starter BLE project mirrors the built-in "Starter project (LED BLE)" and "LED pulse" guides in AmperSense First Steps. Using only Free widgets (Switch, Button, LED Indicator), you toggle an ESP32 LED and confirm its state over direct Bluetooth Low Energy.
protocol: "BLE"
difficulty: "Beginner"
hardware:
  - "BLE-capable ESP32 board"
  - "Built-in LED or external LED + 220 Ω–330 Ω resistor"
  - "Android phone with AmperSense (Free plan)"
widgets:
  - "switch"
  - "button"
  - "led-indicator"
order: 4
updated: "2026-12-13"
---

## Use Case

Verify your complete Arduino IDE + ESP32 + AmperSense BLE pipeline in minutes using only Free widgets and an LED.

## Wiring

- Connect the LED anode (long leg) through a **220 Ω–330 Ω current-limiting resistor** to your chosen GPIO pin (for example `GPIO 2` on classic ESP32 DevKit boards), and the cathode (short leg) to `GND`.

## Step-by-Step Setup

1. **Fastest option:** Open **Settings → Help → First steps → Starter project (LED BLE)** inside AmperSense to follow the built-in wiring and code guide.
2. **Or use the Code Generator:** Create a new BLE project, add:
   - [Switch](../../widgets/switch/) (Free) mapped to your LED GPIO pin (`"ON"` / `"OFF"`).
   - [LED Indicator](../../widgets/led-indicator/) (Free) to display `"ON"` (Green) or `"OFF"` (Red) reported back by the ESP32.
   - Optionally [Button](../../widgets/button/) (Free) with command `"BLINK"` for a one-shot flash.
3. Set the Switch GPIO to the LED pin. Generate the sketch. In the indicator’s `read_*` function, return `ON` or `OFF` based on the output state. To pulse that same LED, leave the Button GPIO blank and implement `BLINK` in its handler. Upload the sketch and tap **Find device**.

## Reference Payload Handler

```cpp
// Illustrative handler — generate the complete BLE GATT sketch in-app
void handleLedCommand(const String& cmd, int ledPin) {
  if (cmd == "ON") digitalWrite(ledPin, HIGH);
  else if (cmd == "OFF") digitalWrite(ledPin, LOW);
}
```

## Expected Behavior

- Switch controls the LED. LED Indicator changes color when the board reports `ON` or `OFF`.
- Reconnecting replays Switch state, while Button (`BLINK`) never fires spontaneously on reconnect.
