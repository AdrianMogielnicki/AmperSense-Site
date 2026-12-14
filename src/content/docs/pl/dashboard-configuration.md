---
title: Konfiguracja dashboardu
description: Jak tworzyć, porządkować, edytować i obsługiwać dashboardy BLE oraz MQTT w AmperSense.
summary: Każdy dashboard w AmperSense jest powiązany z protokołem BLE lub MQTT i może zawierać dowolny zestaw widżetów klasycznych, Super Widgets i Smart Panels. Przytrzymaj kafelek i przeciągnij go, aby zmienić kolejność bez osobnego trybu edycji.
section: configuration
order: 3
updated: "2026-12-13"
---

## Tworzenie dashboardu

### Utwórz ręcznie

1. Wybierz **Dodaj dashboard → Utwórz ręcznie**. Wpisz nazwę i wybierz BLE albo MQTT.
2. Naciśnij **Utwórz i dodaj widgety**, a następnie **Dodaj widget**. Wybierz typ, ustaw UUID charakterystyk BLE lub topiki MQTT zgodne z firmware i zapisz widżet.
3. Po dodaniu pierwszego widżetu wybierz **Znajdź urządzenie** dla BLE lub **Skonfiguruj broker** dla MQTT. W konfiguracji MQTT podaj host, port i topic bazowy zgodny z płytką. Sprawdź osobno połączenie z brokerem i obecność urządzenia.

### Utwórz z generatorem

Wybierz **Dodaj dashboard → Utwórz z generatorem**. Najpierw konfigurujesz projekt, komunikację i widżety. Dopiero **Wygeneruj projekt** tworzy szkic i powiązany dashboard. Po wgraniu szkicu wybierz **Znajdź urządzenie** lub **Połącz z brokerem**. Zobacz [instrukcję Generatora](../arduino-code-generator/).

Aplikacja obsługuje jedną aktywną sesję. Połączenie z kolejnym dashboardem rozłącza poprzedni.

## Zmiana kolejności i edycja kafelków

- **Zmiana kolejności:** Przytrzymaj dowolny kafelek na dashboardzie i przeciągnij go w nowe miejsce (nie ma osobnego trybu przestawiania).
- **Edycja widżetu:** Otwórz menu widżetu (`⋮`), aby zmienić nazwę, zakres min/max, jednostkę, tekst komendy, opcje listy Dropdown lub kanał komunikacji (topik MQTT / UUID BLE). Zatwierdź przyciskiem **Zapisz**.

## Aktywna sesja komunikacji

- Komunikacja BLE/MQTT jest aktywna, gdy masz otwarty dany dashboard.
- Opuszczenie dashboardu kończy aktywną sesję. Zminimalizowanie aplikacji lub zablokowanie ekranu może zatrzymać łączność po stronie Androida (standardowe wersje nie używają usługi Foreground Service w tle).
- Autonomiczna logika na ESP32 (timery, harmonogramy, stany wyjść i buforowanie RAM CHS v1) działa dalej niezależnie.

## Wygląd i język

W **Ustawienia → Wygląd** możesz przełączać tryb **Systemowy**, **Jasny** i **Ciemny** oraz wybrać jedną z **6 palet kolorów**. Zmiana języka w **Ustawienia → Język** działa natychmiast w całej aplikacji.
