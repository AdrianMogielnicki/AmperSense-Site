---
title: Instalacja
description: Jak zainstalować AmperSense na Androidzie z Google Play oraz przygotować Arduino IDE dla ESP32.
summary: Zainstaluj AmperSense – IoT Controller na systemie Android z Google Play (pakiet com.adrianmogielnicki.ampersense). Konto użytkownika nie jest wymagane. Do wgrywania firmware ESP32 zainstaluj Arduino IDE oraz pakiet Arduino Core for ESP32 firmy Espressif.
section: start
order: 1
updated: "2026-12-13"
---

## 1. Instalacja AmperSense na Androidzie

AmperSense jest oficjalnie dystrybuowane na system Android w sklepie Google Play:

- **Google Play:** [AmperSense – IoT Controller](https://play.google.com/store/apps/details?id=com.adrianmogielnicki.ampersense)
- **Identyfikator pakietu:** `com.adrianmogielnicki.ampersense`
- **Wydawca:** AM Studio Labs (Adrian Mogielnicki)

Po instalacji nie musisz zakładać konta ani logować się do żadnej chmury. Dashboardy, widżety i projekty Generatora zapisywane są lokalnie na telefonie.

AmperSense na Androida pobierzesz z Google Play. Wersja na iOS już wkrótce w App Store.

## 2. Uprawnienia aplikacji

- **Bluetooth / Urządzenia w pobliżu (oraz Lokalizacja na starszym Androidzie):** Wymagane wyłącznie do skanowania i łączenia z ESP32 przez Bluetooth Low Energy (BLE).
- **Sieć lokalna / Wi-Fi:** Używane przy połączeniu z brokerem MQTT w sieci LAN lub zdalnym.
- **Pliki:** Możesz wybrać plik kopii JSON do importu, wyeksportować konfigurację lub zapisać szkic `.ino`.

## 3. Przygotowanie komputera do programowania ESP32

1. Zainstaluj **Arduino IDE** (zalecana wersja 2.x).
2. W **Menedżerze płytek (Boards Manager)** zainstaluj pakiet **esp32 by Espressif Systems** (Arduino Core for ESP32).
3. Wybierz dokładny model swojej płytki (np. `ESP32 Dev Module`, `ESP32S3 Dev Module`, `ESP32C3 Dev Module`).
4. Dla projektów MQTT zainstaluj bibliotekę **PubSubClient** z Menedżera bibliotek.

## Kolejne kroki

Przejdź do sekcji [Pierwsze kroki](../first-steps/) lub bezpośrednio do dokumentacji [BLE](../bluetooth-low-energy/) albo [MQTT](../mqtt/).
