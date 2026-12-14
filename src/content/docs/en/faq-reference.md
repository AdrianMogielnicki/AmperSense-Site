---
title: Frequently Asked Questions
description: Quick reference to the most frequently asked technical questions about AmperSense and ESP32.
summary: Quick answers on supported ESP32 boards, offline usage, cloud requirements, autonomous firmware execution, iOS availability, and ESPHome interoperability. See the full FAQ page for all 19 questions.
section: help
order: 15
updated: "2026-12-13"
---

## Key Quick Answers

- **Do I need an internet connection or cloud account?** No cloud account is needed. BLE works directly without Wi-Fi, and MQTT works with a local LAN broker without internet. Internet is only needed for Google Play, Premium billing (Google Play + RevenueCat), or an external broker if you choose one.
- **Does the ESP32 keep running after I close the app?** Yes. The ESP32 runs the uploaded program. Implement Timer and Schedule handling in that program. Leaving the dashboard ends the phone's active communication session.
- **Is AmperSense available for iOS?** AmperSense is available on Android via Google Play. The iOS version is coming soon to the App Store.
- **Does AmperSense work with ESPHome?** There is no ESPHome Native API integration, but an ESPHome device publishing/subscribing to matching UTF-8 MQTT topics can work with a manual AmperSense MQTT dashboard.

For all 19 verified questions and structured answers, visit the [complete FAQ page](../../faq/).
