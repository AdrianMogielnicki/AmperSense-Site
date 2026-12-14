---
title: "Darmowy dashboard MQTT na Androidzie dla ESP32"
description: "Podłącz istniejący topik temperatury do wskaźnika w AmperSense bez generowania nowego programu. Przetestuj odczyt jedną wiadomością."
summary: "Jeśli ESP32 wysyła już pomiary jako liczby w formie tekstu, wybierz ręczny dashboard MQTT. Plan Free zawiera wskaźnik, wykres i do czterech aktywnych dashboardów. Broker zapewniasz we własnym zakresie. W sieci lokalnej może działać bez internetu."
protocol: "MQTT"
difficulty: "Początkujący"
hardware: ["Telefon z Androidem","ESP32 publikujące pomiary i lokalny broker MQTT"]
widgets: ["gauge"]
order: 11
updated: "2026-12-13"
---

## Jakie dane wpisać?

Załóżmy, że płytka publikuje temperaturę co minutę. Zastąp poniższe przykłady danymi z własnej sieci.

| Pole | Przykład |
| --- | --- |
| Adres brokera w sieci lokalnej | `192.168.1.20` |
| Port TCP dla zwykłego MQTT | `1883` |
| Topic bazowy | `lab` |
| Topik odczytu wskaźnika | `lab/temp/state` |
| Zakres i jednostka | od 0 do 50 °C |
| Wiadomość testowa | `23.5` |

## Konfiguracja telefonu

1. Wybierz **Dodaj dashboard → Utwórz ręcznie**. Wpisz nazwę Laboratorium, wybierz MQTT i naciśnij **Utwórz i dodaj widgety**.
2. Naciśnij **Dodaj widget**, wybierz Wskaźnik (Gauge), ustaw zakres, jednostkę i pełny topik odczytu. Zapisz widżet.
3. Wybierz **Skonfiguruj broker**. Podaj adres brokera, port i topic bazowy. Użyj adresu osiągalnego z telefonu. Wpisanie `localhost` wskazuje sam telefon.
4. Zostaw dashboard otwarty. Wyślij `23.5` na testowy topik albo poczekaj na następny pomiar. Wskaźnik powinien pokazać wartość z ustawioną jednostką.

## Co zrobić, gdy wskaźnik jest pusty?

Porównaj całą ścieżkę topiku wraz z wielkością liter. Wyślij wartość z kropką dziesiętną, bez jednostki. Zapamiętana wiadomość może być stara, więc porównaj dwa kolejne odczyty. Samo połączenie z brokerem nie potwierdza obecności płytki. Zobacz [diagnostykę MQTT](../../docs/troubleshooting/).

Dla pustej płytki skorzystaj z [poradnika MQTT z Generatorem](../esp32-mqtt-dashboard/). Jeśli masz instalację domową, sprawdź [współpracę z Home Assistant przez MQTT](../../docs/home-assistant-mqtt/).
