---
title: Jak sterować diodą LED za pomocą ESP32 i Bluetooth
description: "Pierwszy projekt startowy BLE dla początkujących: sterowanie diodą LED przez Switch, impuls BLINK z Button i potwierdzenie na LED Indicator."
summary: "Ten projekt odpowiada wbudowanym projektom „Projekt startowy (LED BLE)” i „Impuls LED” w sekcji Pierwsze kroki. Korzystając wyłącznie z darmowych widżetów Free (Switch, Button, LED Indicator), włączysz diodę LED na ESP32 przez bezpośrednie BLE."
protocol: "BLE"
difficulty: "Początkujący"
hardware:
  - "Płytka ESP32 z obsługą BLE"
  - "Wbudowana dioda LED lub zewnętrzna LED + rezystor 220 Ω–330 Ω"
  - "Telefon Android z AmperSense (plan Free)"
widgets:
  - "switch"
  - "button"
  - "led-indicator"
order: 4
updated: "2026-12-13"
---

## Zastosowanie

Najszybszy test całego toru Arduino IDE → ESP32 → AmperSense BLE przy użyciu wyłącznie darmowych widżetów.

## Połączenia

- Podłącz anodę diody LED (dłuższa nóżka) przez rezystor **220 Ω–330 Ω** do wybranego pinu GPIO (np. `GPIO 2` na klasycznym ESP32 DevKit), a katodę do `GND`.

## Instrukcja krok po kroku

1. **Najszybsza opcja:** W aplikacji otwórz **Ustawienia → Pomoc → Pierwsze kroki → Projekt startowy (LED BLE)**.
2. **Lub użyj Generatora:** Utwórz projekt BLE i dodaj darmowe widżety: [Switch](../../widgets/switch/), [LED Indicator](../../widgets/led-indicator/) oraz opcjonalnie [Button](../../widgets/button/) z komendą `"BLINK"`.
3. Przypisz Switch do GPIO diody. Wygeneruj szkic. W funkcji `read_*` wskaźnika zwracaj `ON` lub `OFF` zgodnie ze stanem wyjścia. Jeśli chcesz też wywoływać impuls na tej samej diodzie, pozostaw GPIO przycisku puste i dodaj obsługę `BLINK` w kodzie. Wgraj szkic i wybierz **Znajdź urządzenie**.

```cpp
// Przykładowa obsługa komendy — kompletny szkic BLE wygenerujesz w aplikacji
void handleLedCommand(const String& cmd, int ledPin) {
  if (cmd == "ON") digitalWrite(ledPin, HIGH);
  else if (cmd == "OFF") digitalWrite(ledPin, LOW);
}
```

## Oczekiwane zachowanie

- Switch steruje diodą. LED Indicator zmienia kolor po odebraniu `ON` lub `OFF` z płytki.
- Po ponownym połączeniu Switch odtwarza ostatni stan, a Button (`BLINK`) nie uruchamia się samoczynnie.
