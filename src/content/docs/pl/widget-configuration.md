---
title: Konfiguracja widżetów
description: Format payloadów UTF-8, jednostki UI, kanały TX/RX, opcjonalny RX Feedback oraz zachowanie po ponownym połączeniu dla wszystkich 25 widżetów.
summary: Każdy widżet AmperSense przesyła i odbiera tekst UTF-8 przez własny topik MQTT lub UUID charakterystyki BLE. Jednostki (np. °C, %) są tylko etykietami UI. Większość widżetów wysyłających odtwarza ostatni stan po ponownym połączeniu, z wyjątkami bezpieczeństwa dla Button, Text Input, Timer i Joystick.
section: configuration
order: 4
updated: "2026-12-13"
---

## Kontrakt tekstowy UTF-8

AmperSense wysyła i odbiera dane jako **tekst UTF-8 (String)**:

- Wartości liczbowe muszą zostać zamienione na tekst (np. `String(value)` → `"25"`, `"23.5"`), a nie przesyłane binarnie.
- **Jednostki są wyłącznie etykietą UI:** Ustawienie `°C`, `%` lub `V` wyświetla jednostkę w aplikacji, ale nie dopisuje jej do komend i nie może występować w payloadzie wysyłanym przez ESP32 do Gauge lub Chart.
- W widżecie **Label** opcjonalna jednostka pojawia się w osobnej linii pod wartością, co zapobiega zdublowaniu znaków jednostki.

## TX, RX i opcjonalny RX Feedback

- **TX (zapis):** Aplikacja wysłała komendę (`.../set` lub BLE `WRITE`). Samo wysłanie nie gwarantuje jeszcze, że sprzęt wykonał akcję.
- **RX (odczyt/notify):** Aplikacja odebrała stan z ESP32 (`.../state` lub BLE `NOTIFY`/`READ`).
- **Opcjonalny RX Feedback:** Dostępny w kontrolkach Super Widgets i Smart Panels („Odczyt aktualnego stanu z urządzenia (opcjonalnie)”). Gdy firmware odeśle pasujący stan na kanale zwrotnym, interfejs wyświetla potwierdzenie (np. `Stan zgodny`).

## Zachowanie po ponownym połączeniu

| Typ widżetu | Zachowanie po ponownym połączeniu |
|---|---|
| Switch, Slider, Stepper, Dropdown, RGB | Automatycznie wysyła ostatni zapisany stan. |
| Button, Text Input | **Nie** powtarza automatycznie ostatniej komendy/tekstu. |
| Timer | **Nie** nadpisuje trwającego odliczania na ESP32; wysyła dopiero po kliknięciu Send. |
| Schedule | Wysyła ponownie aktywny harmonogram; nieaktywny (z wpisami) wysyła `SCHEDULE:OFF`. |
| Joystick | Wysyła `JOYSTICK:0,0` (bezpieczna pozycja neutralna). |
| Gauge, Chart, Label, LED Indicator | Czeka na kolejny odczyt BLE notify / MQTT (Chart synchronizuje CHS v1, jeśli włączone). |
| Terminal | Nie powtarza komend; może wyświetlić linię `Reconnected`. |

Zobacz pełny [Katalog 25 widżetów](../../widgets/).
