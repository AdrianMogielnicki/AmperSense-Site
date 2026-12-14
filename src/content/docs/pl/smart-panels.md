---
title: Smart Panels
description: Dokumentacja techniczna 4 złożonych paneli Smart Panels oraz opcjonalnego RX Feedback w AmperSense Premium.
summary: Smart Panels to 4 złożone kafelki Premium — Control Gauge Compact, Setpoint Panel, Trend Control i Multi Control — łączące podgląd na żywo ze sterowaniem oraz opcjonalnym potwierdzeniem RX Feedback.
section: advanced
order: 11
updated: "2026-12-13"
---

## Zestawienie Smart Panels

| Smart Panel | Komponenty | Kierunek | Typowe zastosowanie |
|---|---|---|---|
| [Control Gauge Compact](../../widgets/control-gauge-compact/) | 1 Gauge RX + 1 Switch TX | Dwukierunkowy | Temperatura komory + włącznik grzałki |
| [Setpoint Panel](../../widgets/setpoint-panel/) | 1 Gauge RX + 1 Stepper TX | Dwukierunkowy | Temperatura pokoju + nastawa termostatu |
| [Trend Control](../../widgets/trend-control/) | 1 Chart RX (opc. CHS) + 1 Switch TX | Dwukierunkowy | Wykres trendu + przełącznik pompy |
| [Multi Control](../../widgets/multi-control/) | 4 Switch TX + 1 Slider główny TX | TX (+ opc. RX) | 4 strefy + główna moc PWM |

## Jak działa opcjonalny RX Feedback

W każdym elemencie sterującym Smart Panel (oraz w wysyłających Super Widgets) możesz włączyć opcję **Odczyt aktualnego stanu z urządzenia (opcjonalnie)**:

- **Bez RX Feedback:** Kafelek wysyła komendy TX (`.../set` lub BLE `WRITE`), co potwierdza jedynie opuszczenie telefonu przez wiadomość.
- **Z włączonym RX Feedback:** Dodajesz osobny kanał odczytu (`.../state` lub BLE `NOTIFY`). Gdy ESP32 odeśle potwierdzony stan, aplikacja porównuje go z komendą i pokazuje potwierdzenie (np. `Stan zgodny`).
- Opcjonalny RX Feedback nigdy nie zastępuje TX — stanowi dodatkowy kanał weryfikacji.
