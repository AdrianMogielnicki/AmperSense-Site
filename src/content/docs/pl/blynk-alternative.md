---
title: "Alternatywa dla Blynk na ESP32 | AmperSense na Androida"
description: "Porównaj kanały Blynk i AmperSense. Sprawdź, jak przenieść sterowanie diodą i odczyt temperatury na lokalny dashboard BLE lub MQTT."
summary: "AmperSense sprawdzi się jako lokalna alternatywa dla Blynk, gdy chcesz sterować ESP32 z telefonu z Androidem. W pobliżu płytki wystarczy BLE, a w sieci domowej możesz użyć MQTT. Jeśli potrzebujesz też gotowego panelu w przeglądarce, rozważ Blynk."
section: "comparisons"
order: 16
updated: "2026-12-13"
---

## Jak zmieni się dashboard?

W Blynk dane płyną między urządzeniem a Blynk.Cloud przez kanały zwane datastreams. Widżety w przeglądarce i aplikacji mobilnej konfiguruje się osobno, ale mogą korzystać z tych samych danych. AmperSense zapisuje dashboard na telefonie. Widżet komunikuje się z charakterystyką BLE lub topikiem MQTT obsługiwanym przez program płytki.

| Zadanie | Przykład w Blynk | Przykład w AmperSense |
| --- | --- | --- |
| Sterowanie LED | Wartość na wirtualnym pinie V0 | `ON` lub `OFF` na `lab/led/set` |
| Temperatura | Wyświetlenie wartości V1 | Wskaźnik Gauge odbiera `23.5` z `lab/temp/state` |
| Drugi ekran | Osobne widoki w przeglądarce i telefonie | Przeniesienie konfiguracji JSON na drugi telefon |

## Jak przenieść istniejący projekt?

Wirtualny pin jest identyfikatorem logicznym. V0 nie określa numeru GPIO ani charakterystyki BLE. Zachowaj kopię działającego szkicu i spisz kierunek transmisji, format oraz jednostkę każdej wartości.

1. Dla lokalnego MQTT dodaj w kodzie ESP32 subskrypcję `lab/led/set` i publikowanie temperatury na `lab/temp/state`. Wysyłaj liczbę jako tekst bez jednostki.
2. Skorzystaj z [instrukcji ręcznej konfiguracji MQTT](../../tutorials/free-mqtt-dashboard-android/). Ustaw `lab` jako topic bazowy. Sprawdź wskazanie temperatury przed wysłaniem pierwszej komendy.
3. Jeśli wolisz połączenie bezpośrednie, użyj [Generatora dla BLE](../../tutorials/esp32-bluetooth-le-dashboard/) i przenieś obsługę czujnika do nowego szkicu.

AmperSense nie konwertuje automatycznie szablonów ani historii Blynk. Switch i Gauge są [dostępne bezpłatnie](../../pricing/). Eksport JSON przenosi konfigurację bez historii pomiarów i synchronizacji na żywo.

## Dokumentacja Blynk

[Kanały danych](https://docs.blynk.io/en/getting-started/template-quick-setup/set-up-datastreams) · [Wirtualne piny](https://docs.blynk.io/en/blynk-library-firmware-api/virtual-pins) · [Widżety w aplikacji i przeglądarce](https://docs.blynk.io/en/blynk.console/widgets-console/label)
