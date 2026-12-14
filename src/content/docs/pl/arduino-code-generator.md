---
title: Generator kodu Arduino dla ESP32
description: Jak 4-etapowy Generator kodu AmperSense tworzy spójny szkic Arduino ESP32 oraz gotowy dashboard.
summary: Wbudowany 4-etapowy Generator kodu Arduino pozwala wybrać model ESP32, protokół BLE lub MQTT, skonfigurować widżety (piny, zakresy, RX Feedback, buforowanie CHS v1) i wygenerować pasujący szkic oraz dashboard.
section: advanced
order: 8
updated: "2026-12-13"
---

## 4 etapy pracy z Generatorem

Otwórz **Dodaj dashboard → Utwórz z generatorem** (lub wróć do zapisanych szkiców przez **Ustawienia → Pomoc → Projekty Generatora**):

1. **Krok 1 – Projekt i model ESP32:** Nadaj nazwę i wskaż układ ESP32, aby kod został dopasowany do sprzętu.
2. **Komunikacja.** Dla BLE podaj nazwę urządzenia. W zaawansowanych ustawieniach możesz sprawdzić Service UUID. Dla MQTT podaj adres brokera, port i topic bazowy.
3. **Widżety projektu.** Dodaj i zapisz widżety. Klasyczny Switch wymaga GPIO. Dla wykresu ustaw interwał buforowania, a dla obsługiwanych kontrolek możesz włączyć RX Feedback.
4. **Podsumowanie.** Sprawdź projekt. Dla MQTT wpisz dane Wi-Fi lub pozostaw pola puste i zastąp przykładowe wartości w Arduino IDE. Wybierz **Wygeneruj projekt**, aby utworzyć szkic i powiązany dashboard.

## Od szkicu do połączenia

- Wybierz **Zapisz .ino** lub **Udostępnij**. Wyeksportowany plik może zawierać hasło Wi-Fi w otwartym tekście. Kopia szkicu w bazie aplikacji nie zawiera wpisanych danych Wi-Fi.
- Otwórz plik w Arduino IDE. Generator jest przeznaczony dla pakietu Arduino-ESP32 4.0.0. Dla MQTT zainstaluj PubSubClient. Uzupełnij funkcje `read_*` oznaczone `TODO`. Domyślne wartości Gauge i Chart to `0.0`, a LED Indicator zwraca wartość włączenia. Zastąp je odczytami ze sprzętu.
- Wgraj program przez USB. Wybierz **Przejdź do dashboardu** i **Znajdź urządzenie** (BLE) lub **Połącz z brokerem** (MQTT).
- Ponowne generowanie aktualizuje powiązany dashboard i zachowuje dodane ręcznie widżety. Ręczna zmiana dashboardu nie aktualizuje programu płytki. Przenieś własne poprawki do nowego szkicu i ponownie go wgraj.

Generator przekazuje komendy Timer i Schedule do kodu płytki. W miejscach oznaczonych `TODO` dopisz obsługę odliczania i anulowania oraz odczyt, zapis i wykonanie harmonogramu.

## Najważniejsze zasady Generatora

- **Sekcje `USER_*`:** Własny odczyt czujników lub sterowanie analogową taśmą RGB dopisujesz w wyznaczonych miejscach `USER_*`.
- **Pin diody RGB:** Podanie opcjonalnego pinu danych steruje jednoprzewodową diodą adresowalną przez `rgbLedWrite` (Arduino-ESP32 RMT). Dla analogowej taśmy 3-kanałowej zostaw pin pusty i dodaj sterownik PWM w `USER_*`.
- **Walidacja BLE GATT:** Generator sprawdza liczbę charakterystyk i odrzuca konfiguracje przekraczające bezpieczny budżet GATT.
- **Założenia MQTT:** Szkic łączy się jako klient Wi-Fi i klient MQTT do istniejącego brokera (bez SoftAP i bez wbudowanego brokera).
