---
title: "Arduino Cloud czy AmperSense do ESP32?"
description: "Porównaj zmienne Arduino Cloud z lokalnym odczytem ESP32 przez BLE i MQTT. Zobacz, jak przygotować wykres temperatury bez internetu."
summary: "Arduino Cloud pozwala tworzyć panele powiązane ze zmiennymi w chmurze. AmperSense przyda się, gdy telefon z Androidem ma odczytywać dane bezpośrednio z ESP32, na przykład w szklarni bez internetu. W obu przypadkach odczyt czujnika realizuje program płytki."
section: "comparisons"
order: 17
updated: "2026-12-13"
---

## Czy korzystanie z Arduino IDE wymaga Arduino Cloud?

Arduino IDE służy do kompilowania i wgrywania szkicu. Aby wgrać projekt AmperSense, nie musisz rejestrować płytki w Arduino Cloud.

W Arduino Cloud obsługiwana płytka ESP32 innego producenta łączy się przez Wi-Fi z użyciem Device ID i Secret Key. Widżety korzystają ze zmiennych Cloud Variables. W AmperSense [generator kodu Arduino](../arduino-code-generator/) tworzy szkic i dashboard z pasującymi kanałami. Przy BLE telefon łączy się bezpośrednio. Dla MQTT potrzebujesz dostępnego brokera.

## Przykład wykresu temperatury bez internetu

Załóżmy, że Twój szkic aktualizuje zmienną chmurową `temperature`. Możesz wykorzystać kod odczytu czujnika. Sama nazwa zmiennej nie wystarczy do przesłania pomiaru do AmperSense.

1. W Generatorze wybierz ESP32 z BLE i dodaj Wykres (Chart). Ustaw °C jako jednostkę wyświetlaną w aplikacji.
2. Jeśli wracasz co kilka godzin, wybierz przed generowaniem interwał pięciu minut. Przy 120 próbkach na serię bufor mieści wtedy około dziesięciu godzin pomiarów.
3. Wygeneruj szkic. W funkcji `read_*` zastąp przykładową wartość pomiarem. Zwróć liczbę jako tekst, np. `21.8`, i wgraj szkic.

Restart płytki usuwa niezsynchronizowane próbki z RAM. Przy dłuższych przerwach zaplanuj dodatkowy zapis danych. Zobacz [ograniczenia synchronizacji](../chart-history-and-sync/) i [poradnik monitorowania offline](../../tutorials/offline-esp32-dashboard/).

## Dokumentacja Arduino

[Dodawanie ESP32](https://docs.arduino.cc/arduino-cloud/devices/add-esp32-esp8266) · [Widżety i zmienne](https://docs.arduino.cc/arduino-cloud/dashboards/dashboards/)
