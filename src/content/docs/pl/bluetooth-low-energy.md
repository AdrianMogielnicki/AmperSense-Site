---
title: Bluetooth Low Energy (BLE)
description: "Dokumentacja techniczna BLE GATT dla ESP32: Service UUID, Characteristic UUID, właściwości WRITE i NOTIFY oraz uprawnienia Androida."
summary: Bluetooth Low Energy łączy telefon z Androidem bezpośrednio z ESP32 bez Wi-Fi i brokera MQTT. Każdy kanał widżetu odpowiada charakterystyce BLE GATT (WRITE dla komend, NOTIFY/READ dla pomiarów).
section: protocols
order: 5
updated: "2026-12-13"
---

## Jak działa BLE w AmperSense

BLE ustanawia bezpośrednie połączenie GATT między AmperSense (klient BLE) a ESP32 (serwer BLE):

- **Service UUID:** Identyfikuje główny serwis GATT na mikrokontrolerze.
- **Characteristic UUID:** Identyfikuje konkretny kanał danych w ramach tego serwisu.
- **Zgodność 1:1:** UUID w dashboardzie muszą dokładnie odpowiadać UUID w szkicu ESP32. Zmiana UUID w kodzie bez aktualizacji dashboardu przerywa komunikację.

## Właściwości WRITE oraz NOTIFY

- **WRITE:** Telefon zapisuje komendę UTF-8 do charakterystyki (Switch, Button, Slider, Stepper, Dropdown, Timer, Schedule, RGB, Text Input, Joystick i kontrolki w Super Widgets / Smart Panels).
- **NOTIFY (i opcjonalnie READ):** ESP32 wysyła powiadomienie z nową wartością UTF-8 (Gauge, Chart, Label, LED Indicator, odbiór Terminala oraz RX Feedback). **Bez właściwości `NOTIFY` widżety odbierające nie otrzymają aktualizacji na żywo.**

## Budżet charakterystyk BLE GATT

Stos BLE w ESP32 ma ograniczony budżet charakterystyk GATT. Przy łączeniu wielu wielokanałowych kafelków (`Switch ×8`, `Multi Control`, `Chart ×3` z RX Feedback lub historią CHS v1) **Generator kodu Arduino** waliduje konfigurację i odrzuca zbyt duże pakiety BLE. Dla bardzo dużej liczby kanałów wybierz [MQTT](../mqtt/).

## Uprawnienia Androida

W zależności od wersji Androida skanowanie BLE wymaga:

1. Włączonego modułu **Bluetooth**.
2. Uprawnień **Urządzenia w pobliżu** (Android 12+) lub **Lokalizacja** (starsze wersje).
3. Stabilnego zasilania ESP32 i aktywnego rozgłaszania (advertising) w zasięgu telefonu.
