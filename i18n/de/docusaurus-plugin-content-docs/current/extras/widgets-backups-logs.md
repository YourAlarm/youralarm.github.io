---
title: Widgets, Sicherungen und Protokolle
sidebar_position: 1
---

# Widgets, Sicherungen und Protokolle

## Widgets für den Startbildschirm

Your Alarm bietet zwei Android-Widgets: einen Countdown bis zum nächsten
Alarm sowie Datum und Uhrzeit des nächsten Alarms. Füge ein Widget hinzu,
indem du den Startbildschirm gedrückt hältst, den Systembereich **Widgets**
öffnest und Your Alarm auswählst. Je nach Widget kann Android nach einer
Konfiguration fragen.

Die Widgets aktualisieren sich, wenn sich Alarme oder relevante Datums-,
Uhrzeit- und Zeitzoneneinstellungen ändern. Wenn ein Widget leer ist oder
veraltete Daten zeigt, füge es erneut hinzu und prüfe, ob mindestens ein
Alarm aktiviert ist.

## Sicherung exportieren und importieren

Verwende die Exportfunktion der App, um deine Konfiguration zu sichern, und
importiere sie auf dem Zielgerät. Während der Ersteinrichtung öffnet **Daten
importieren** eine ZIP-Sicherung. Wurde die Sicherung mit einer inkompatiblen
App-Version erstellt, prüfe den Versionshinweis, bevor du dich für den Import
entscheidest.

Bewahre Sicherungsdateien an einem sicheren Ort auf und teile sie nur mit
vertrauenswürdigen Personen oder Geräten. Eine Sicherung kann Alarm- und
weitere persönliche Einstellungen enthalten.

## Protokolle ansehen

Unter **Protokoll** kannst du aktuelle Diagnoseeinträge prüfen. In den
App-Einstellungen lassen sich Mindest-Protokollstufe und Aufbewahrungsdauer
festlegen. Verwende **Protokoll teilen** nur, wenn du die Diagnoseinformationen
an einen vertrauenswürdigen Empfänger senden möchtest, und prüfe den Inhalt
vorher.

## Smart-Home-Webhooks

Webhooks können eine Anfrage senden, wenn ein Alarm klingelt, geschlummert
wird oder ausgeschaltet wird. Gib einen Namen und eine HTTPS-Adresse ein,
wähle GET, POST oder PUT und füge bei POST oder PUT eine JSON-Nutzlast hinzu.
Eine einfache Authentifizierung ist optional. Mit **Testen** kannst du den
Endpunkt prüfen.

Webhook-Anfragen senden Informationen an den Server der eingegebenen Adresse.
Konfiguriere nur Endpunkte, die du kontrollierst oder denen du vertraust, und
schütze gespeicherte Zugangsdaten.
