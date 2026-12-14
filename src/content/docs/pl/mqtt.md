---
title: MQTT
description: "Dokumentacja techniczna MQTT w AmperSense: broker, Base Topic, ścieżki .../set i .../state oraz detekcja obecności ESP32 (/device/status i LWT)."
summary: "Broker MQTT to osobny serwer pośredniczący (np. Mosquitto na porcie 1883 w sieci LAN). AmperSense subskrybuje {Base Topic}/# i śledzi obecność ESP32 oddzielnie od połączenia z brokerem poprzez {Base Topic}/device/status (retain \"online\"/\"offline\", LWT, heartbeat co 10 s, timeout 45 s)."
section: protocols
order: 6
updated: "2026-12-13"
---

## Broker, host i port

Broker MQTT jest osobnym serwerem pośredniczącym — **broker ≠ ESP32**. Aplikacja i ESP32 łączą się z nim niezależnie:

- Wpisz **host** (adres IP, np. `192.168.1.10`, lub nazwę hosta, np. `broker.lan`) oraz **port** (domyślnie `1883` dla zwykłego MQTT).
- Jeśli nazwy `.local` / mDNS działają niestabilnie w Twojej sieci, używaj stałego **adresu IP brokera**.
- Broker może działać w sieci lokalnej (np. na komputerze lub Raspberry Pi) **całkowicie bez internetu**.

> Wygenerowane szkice MQTT konfigurują ESP32 jako **klienta Wi-Fi (station) + klienta MQTT**. Nie tworzą punktu dostępowego SoftAP ani wbudowanego brokera na ESP32.

## Base Topic i ścieżki zapisu/odczytu

**Base Topic** to wspólny prefiks wszystkich kanałów dashboardu (np. `ampersense/manual-test`).

- **Nie kończ Base Topic ukośnikiem (`/`)** — aplikacja i firmware dopisują ścieżki automatycznie.
- AmperSense subskrybuje `{Base Topic}/#`. Literówka w Base Topic powoduje brak komunikacji nawet przy statusie **Broker OK**.
- **Topik zapisu (`.../set`):** Aplikacja wysyła komendy do ESP32 (np. `ampersense/manual-test/switch/set`).
- **Topik odczytu (`.../state`):** ESP32 publikuje odczyty do aplikacji (np. `ampersense/manual-test/gauge/state`).

## Obecność urządzenia (Status / Heartbeat / LWT)

Status „Broker OK” oznacza jedynie połączenie telefonu z brokerem. Obecność ESP32 działa według następującego kontraktu:

- **Topik statusu:** `{baseTopic}/device/status`
- **Payload online:** `online` (`retain = true`)
- **Payload offline:** `offline` (`retain = true`, ustawiony jako Last Will and Testament — LWT)
- **Heartbeat w wygenerowanym firmware:** publikacja `online` co **10 sekund**
- **Timeout w aplikacji:** **45 sekund** bez świeżego dowodu obecności → status offline
- **Dodatkowe odświeżanie:** poprawne wiadomości na topikach niekończących się na `/set` również odświeżają aktywność urządzenia (echo własnych komend `/set` nie liczy się jako obecność ESP32).

```cpp
// Minimalny przykład obecności MQTT (PubSubClient) — nie jest pełnym firmware.
// Topik musi odpowiadać Base Topic dashboardu + /device/status
const char* STATUS_TOPIC = "ampersense/manual-test/device/status";

void publishOnline() {
  // retain=true, aby AmperSense widziało ostatni status po ponownym połączeniu
  mqtt.publish(STATUS_TOPIC, "online", true);
}

// Przy łączeniu: ustaw LWT na "offline" (retain=true), potem wyślij "online".
// mqtt.connect(clientId, STATUS_TOPIC, 0, true, "offline");
// publishOnline();
// Co ~10 s w trakcie połączenia: publishOnline();
```
