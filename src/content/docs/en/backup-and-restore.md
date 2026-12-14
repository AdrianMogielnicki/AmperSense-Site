---
title: Backup and Restore
description: How to export, import, clear dashboards, or reset AmperSense locally using JSON backups.
summary: AmperSense stores all configuration locally on your phone with no cloud sync. Use Settings → Data → Export configuration and Import configuration to back up or migrate dashboards, widgets (including Super Widget components), and Generator projects as JSON files.
section: help
order: 12
updated: "2026-12-13"
---

## Exporting Configuration (JSON)

1. Open **Settings → Data → Export configuration**.
2. Choose where to save the JSON backup file on your device or personal storage.
3. The backup includes your **dashboards**, **widgets** (including Super Widget & Smart Panel components), and **Generator projects**.

The file also includes selected preferences such as theme, palette and language. Import keeps the current settings on the receiving device.

## Import configuration (JSON)

1. Open **Settings → Data → Import configuration**.
2. Select a previously exported AmperSense JSON file.
3. Dashboards, widgets, and Generator projects from the JSON file are added to your existing setup.

## What Is NOT Included in Backups

- **Chart samples** stay on the original device.
- **Terminal** holds up to 750 lines per widget in session memory.
- **Premium entitlements** are managed by Google Play / RevenueCat rather than the JSON file.

## Clearing Data

In **Settings → Data**, two separate reset actions are available:

- **Clear dashboards:** Deletes all dashboards and widgets while **keeping your saved Generator projects**.
- **Reset app to initial state:** Deletes dashboards, widgets, Generator projects, and app settings (language preference is preserved).
