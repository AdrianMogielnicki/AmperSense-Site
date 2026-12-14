---
title: Kopia zapasowa i przywracanie
description: Jak eksportować, importować, czyścić dashboardy lub resetować AmperSense za pomocą lokalnych plików JSON.
summary: AmperSense przechowuje konfigurację wyłącznie lokalnie bez synchronizacji w chmurze. Użyj Ustawienia → Dane → Eksportuj / Importuj konfigurację, aby zapisać lub przenieść dashboardy, widżety (w tym komponenty Super Widgets) i projekty Generatora jako plik JSON.
section: help
order: 12
updated: "2026-12-13"
---

## Eksport konfiguracji (JSON)

1. Otwórz **Ustawienia → Dane → Eksportuj konfigurację**.
2. Zapisz wygenerowany plik JSON w wybranej lokalizacji na telefonie lub własnym nośniku.
3. Kopia obejmuje **dashboardy**, **widżety** (w tym komponenty Super Widgets i Smart Panels) oraz **projekty Generatora**.

Plik zawiera również wybrane preferencje, m.in. motyw, paletę i język. Import zachowuje bieżące ustawienia telefonu.

## Import konfiguracji (JSON)

1. Otwórz **Ustawienia → Dane → Importuj konfigurację**.
2. Wskaż wcześniej zapisany plik JSON.
3. Dashboardy, widżety i projekty z pliku zostaną dodane do obecnej konfiguracji aplikacji.

## Czego NIE obejmuje kopia JSON

- **Próbki wykresów** pozostają na telefonie.
- **Terminal** przechowuje do 750 linii na widżet w pamięci sesji.
- **Uprawnienia Premium** są zarządzane przez Google Play i RevenueCat, a nie przez plik kopii.

## Czyszczenie danych

W sekcji **Ustawienia → Dane** dostępne są dwie osobne opcje:

- **Wyczyść dashboardy:** Usuwa wszystkie dashboardy i widżety, **zachowując projekty Generatora**.
- **Przywróć aplikację do stanu początkowego:** Usuwa dashboardy, widżety, projekty Generatora i ustawienia (preferencja języka zostaje zachowana).
