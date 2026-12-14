---
title: "Home Assistant i AmperSense na jednym brokerze MQTT"
description: "Wyświetl ten sam pomiar z ESP32 w Home Assistant i na Androidzie. Sprawdź topiki, format danych i status płytki przed dodaniem sterowania."
summary: "Home Assistant i AmperSense mogą odczytywać temperaturę z jednego ESP32 przez wspólny broker MQTT. Home Assistant może nadal obsługiwać cały dom, a AmperSense posłuży jako lokalny panel na telefonie. Oba programy muszą mieć dostęp do topiku i rozumieć format danych."
section: "comparisons"
order: 18
updated: "2026-12-13"
---

## Czy mogę użyć obecnego brokera?

Tak, jeśli jego ustawienia połączenia są zgodne z aplikacją. W Home Assistant integracja MQTT łączy się z brokerem i udostępnia dane przez encje. W AmperSense przypisujesz topik bezpośrednio do widżetu. Aplikacja nie importuje encji, kart ani komunikatów automatycznego wykrywania MQTT.

## Zacznij od jednego czujnika

1. Sprawdź, co wysyła ESP32. W tym przykładzie topik to `shed/temp/state`, a treść wiadomości to `19.6`.
2. Pozostaw działającą subskrypcję Home Assistant. Zgodnie z [poradnikiem ręcznej konfiguracji MQTT](../../tutorials/free-mqtt-dashboard-android/) przypisz ten sam topik do odczytu we wskaźniku Gauge. Ustaw `shed` jako topic bazowy.
3. Porównaj kolejny świeży pomiar na obu ekranach. Jeśli płytka wysyła `{"temperature":19.6}`, dodaj dla Gauge osobny topik z samą liczbą. Zachowaj dotychczasowy format dla pozostałych odbiorców.

## Dlaczego broker działa, ale płytka jest offline?

Komunikat na `homeassistant/status` dotyczy Home Assistant. W tym przykładzie płytka powinna zgłaszać swoją obecność na `shed/device/status`. Zobacz [zasady wykrywania urządzeń MQTT](../mqtt/).

Zacznij od samego odczytu. Przełącznik może ponownie wysłać zapamiętaną wartość po odzyskaniu połączenia. Przed dodaniem sterowania ustal, który program ma wysyłać komendy. Przy jednej płytce w pobliżu możesz też wybrać [bezpośrednie BLE](../bluetooth-low-energy/).

## Dokumentacja Home Assistant

[Integracja MQTT i wykrywanie urządzeń](https://www.home-assistant.io/integrations/mqtt/) · [Dashboardy](https://www.home-assistant.io/dashboards/)
