---
title: Pierwsze kroki
description: Jak korzystać z wbudowanych projektów startowych BLE w sekcji Pierwsze kroki i uruchomić pierwszą wymianę danych z ESP32.
summary: AmperSense zawiera wbudowaną sekcję Pierwsze kroki (Ustawienia → Pomoc → Pierwsze kroki) z 5 gotowymi darmowymi projektami BLE — LED BLE, Impuls LED, Odczyt temperatury DHT11/DHT22, Sterowanie serwem oraz Odczyt potencjometru.
section: start
order: 2
updated: "2026-12-13"
---

## Gotowe projekty startowe BLE w aplikacji

W aplikacji otwórz **Ustawienia → Pomoc → Pierwsze kroki**, aby przejść przez 5 darmowych projektów startowych niewymagających Wi-Fi ani brokera MQTT:

1. **Projekt startowy (LED BLE):** Sterowanie diodą LED za pomocą Switch i odczyt stanu — Free.
2. **Impuls LED:** Wysłanie komendy `BLINK` przyciskiem Button i podgląd statusu — Free.
3. **Odczyt temperatury (BLE):** Czujnik DHT11/DHT22 → Gauge (Free) + opcjonalny Chart.
4. **Sterowanie mechanizmem serwa:** Switch 0°/180° + wskaźnik kąta Gauge — Free.
5. **Odczyt potencjometru:** Przetwornik ADC → Gauge (Free) + opcjonalny Chart.

Każdy projekt prowadzi przez te same 5 etapów: **Opis → Elementy → Połączenia → Dashboard → Kod**.

## Tworzenie ręczne a Generator kodu

Klikając **Dodaj dashboard**, wybierasz jedną z dwóch metod:

- **Utwórz z generatorem (zalecane na start):** 4-etapowy kreator tworzy jednocześnie dopasowany szkic Arduino dla ESP32 oraz gotowy dashboard ze zgodnymi UUID lub topikami MQTT.
- **Utwórz ręcznie:** Nadajesz nazwę, wybierasz BLE lub MQTT i samodzielnie konfigurujesz kanały widżetów — idealne do istniejącego firmware.

## Kluczowa zasada danych

Wszystkie dane wymieniane między AmperSense a ESP32 to **tekst UTF-8** (`"ON"`, `"OFF"`, `"23.5"`), nigdy surowe dane binarne. Jednostki takie jak `°C` czy `%` ustawia się wyłącznie jako etykiety w UI widżetu.
