---
title: "Dashboard ESP32 bez internetu: na ile wystarczy bufor?"
description: "Dobierz interwał pomiarów, przetestuj ponowne połączenie BLE i sprawdź, ile historii wykresu zmieści się w pamięci ESP32."
summary: "AmperSense odczytuje dane z ESP32 przez Bluetooth Low Energy bez routera i konta w chmurze. Gdy telefon jest poza zasięgiem, zgodny program płytki z włączonym buforowaniem wykresu może zachować w RAM do 120 próbek na serię."
protocol: "BLE"
difficulty: "Początkujący"
hardware: ["Telefon z Androidem","ESP32 z BLE i czujnikiem"]
widgets: ["chart"]
order: 12
updated: "2026-12-13"
---

## Czy bufor wystarczy na całą noc?

Pomnóż interwał pomiarów przez 120, aby oszacować, kiedy nowe próbki zaczną zastępować najstarsze. W Generatorze wybierasz interwał dla każdej buforowanej serii.

| Interwał | Przybliżona pojemność |
| --- | --- |
| 1 sekunda do testów | 2 minuty |
| 1 minuta (domyślnie) | 2 godziny |
| 5 minut | 10 godzin |
| 15 minut | 30 godzin |
| 1 godzina | 5 dni |

Przez osiem godzin przy pomiarze co pięć minut zbierzesz około 96 próbek. Krótsze wahania mogą umknąć między pomiarami. Odczyt co minutę przez osiem godzin wymagałby 480 próbek, czyli więcej, niż zmieści bufor.

## Jak przetestować odzyskiwanie pomiarów?

1. Utwórz [projekt BLE](../esp32-bluetooth-le-dashboard/) z widżetem Wykres (Chart). Włącz automatyczne buforowanie i na czas testu wybierz jedną sekundę.
2. Wygeneruj szkic, uzupełnij odczyt czujnika w `read_*` i wgraj program. Otwórz dashboard i sprawdź, czy wartości zmieniają się na żywo.
3. Wyjdź z dashboardu na 30 sekund. Zostaw płytkę pod zasilaniem. Wróć, połącz się ponownie i sprawdź, czy pojawiły się brakujące pomiary.
4. Wybierz docelowy interwał, wygeneruj szkic ponownie, przenieś kod czujnika i wgraj program.

## Co przetrwa restart?

Telefon zachowuje ostatnie 120 zapisanych próbek na serię. Restart ESP32 usuwa niezsynchronizowane dane z RAM. [Kopia JSON](../../docs/backup-and-restore/) przenosi konfigurację bez pomiarów. Pełne archiwum wymaga osobnego zapisu. Sprawdź [protokół CHS i ograniczenia odzyskiwania](../../docs/chart-history-and-sync/).
