---
title: Częste pytania (FAQ)
description: Skrócona lista odpowiedzi na najczęstsze pytania techniczne o AmperSense i ESP32.
summary: Najważniejsze odpowiedzi dotyczące płytek ESP32, pracy bez internetu, braku chmury, autonomicznego działania firmware, dostępności na iOS i współpracy z ESPHome. Pełna lista 19 pytań znajduje się na stronie FAQ.
section: help
order: 15
updated: "2026-12-13"
---

## Najważniejsze skrócone odpowiedzi

- **Czy potrzebuję internetu lub konta w chmurze?** Konto w chmurze nie istnieje. BLE działa bez sieci, a MQTT działa z lokalnym brokerem LAN bez internetu. Internet jest potrzebny jedynie do Google Play, rozliczeń Premium (Google Play + RevenueCat) lub zewnętrznego brokera, jeśli sam go wybierzesz.
- **Czy ESP32 działa dalej po zamknięciu aplikacji?** Tak. ESP32 wykonuje wgrany program. Obsługę Timer i Schedule trzeba w nim zaimplementować. Opuszczenie dashboardu kończy aktywną sesję na telefonie.
- **Czy AmperSense jest dostępne na iOS?** AmperSense na Androida pobierzesz z Google Play. Wersja na iOS już wkrótce w App Store.
- **Czy AmperSense współpracuje z ESPHome?** Brak natywnej integracji z ESPHome Native API, ale urządzenie ESPHome z włączonym klientem MQTT i dopasowanymi topikami UTF-8 może współpracować z ręcznie skonfigurowanym dashboardem MQTT.

Wszystkie 19 pytań i odpowiedzi znajdziesz na pełnej stronie [FAQ](../../faq/).
