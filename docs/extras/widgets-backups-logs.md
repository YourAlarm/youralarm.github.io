---
title: Widgets, backups, and logs
sidebar_position: 1
---

# Widgets, backups, and logs

## Home-screen widgets

Your Alarm includes two Android home-screen widgets: a countdown to the next
alarm and the date and time of the next alarm. Add a widget by long-pressing
your home screen, opening the system's **Widgets** picker, and choosing Your
Alarm. Depending on the widget, Android may ask you to configure it.

The widgets update when alarms or relevant date, time, and time-zone settings
change. If a widget is blank or stale, remove and add it again, and check that
at least one alarm is enabled.

## Export and import a backup

Use the app's backup export option to save your configuration, then use its
import option on the destination device. During first-run setup, **Import
data** opens a ZIP backup. If the backup was made by an incompatible app
version, review the version warning before choosing whether to continue.

Keep backup files in a secure place and share them only with people or devices
you trust. A backup may contain alarm configuration and other personal
settings.

## View logs

Open **Log** from the app to inspect recent diagnostic entries. The app settings
include a minimum log level and a retention period. Use **Share log** only when
you intend to send diagnostic information to a recipient you trust; inspect
the contents before sharing.

## Smart-home webhooks

Webhooks can send a request when an alarm rings, is snoozed, or is dismissed.
Configure a name and HTTPS URL, select GET, POST, or PUT, and add a JSON
payload for POST or PUT. Basic authentication is optional. Use **Test** to
check a configured endpoint.

Webhook requests send information to the server at the URL you enter. Only
configure endpoints you control or trust, and protect any credentials you
store in the app.
