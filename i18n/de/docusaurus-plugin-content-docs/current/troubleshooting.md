---
title: Fehlerbehebung
sidebar_position: 5
---

# Fehlerbehebung

## Ein Alarm hat nicht pünktlich geklingelt

1. Prüfe, ob der Alarm aktiviert ist und unter **Termine** zur erwarteten
   Uhrzeit erscheint.
2. Prüfe in den Android-Systemeinstellungen den Zugriff auf **Alarme und
   Erinnerungen** beziehungsweise exakte Alarme für Your Alarm. Die App
   verwendet exakte Alarme für eine zuverlässige Zeitplanung.
3. Erlaube Benachrichtigungen, damit Alarm- und Erinnerungsbenachrichtigungen
   angezeigt werden können.
4. Prüfe „Nicht stören“ sowie Ton- und Alarm-Lautstärke des Geräts.
5. Prüfe die Einstellungen des Geräteherstellers zu Akku und Hintergrund-
   aktivität, falls das System die App einschränkt.
6. Wenn der Alarmton zu hören ist, aber der Weckbildschirm nicht über dem
   Sperrbildschirm erscheint, prüfe die Android-Einstellungen für
   Vollbildbenachrichtigungen und den Sperrbildschirm.

Die genauen Einstellungsnamen unterscheiden sich je nach Android-Version und
Hersteller. Meldet Android, dass der Zugriff auf exakte Alarme fehlt, erteile
die Berechtigung in den Systemeinstellungen und kehre zur App zurück.

## Ein Feiertag wird nicht übersprungen

Prüfe, ob das Überspringen von Feiertagen für den Alarm aktiviert ist und ob
das richtige Land und die richtige Region eingestellt sind. Öffne
**Einstellungen → Regionen**, prüfe den konfigurierten Ort, aktualisiere die
Daten und versuche es erneut mit einer Internetverbindung. Für manche Länder
gibt es keine regionalen Daten.

## Eine Pause hat den Alarm nicht beeinflusst

Prüfe, ob die Pause den Alarm einschließt und das Datum innerhalb des
ausgewählten Start- und Enddatums liegt. Pausen gelten für ausgewählte
wiederkehrende Alarme, nicht automatisch für alle Alarme.

## Ton oder Streaming-Audio wird nicht abgespielt

Prüfe den ausgewählten Ton sowie Lautstärke- und Vibrationseinstellungen des
Alarms. Bei einer Streaming-Adresse kontrolliere, ob sie erreichbar ist, das
Gerät Netzwerkzugriff hat und der Server abspielbares Audio bereitstellt.
Wenn Zuverlässigkeit wichtig ist, wähle stattdessen einen System-Klingelton
oder lokale Audiodateien.

## Ein Webhook wurde nicht ausgeführt

Verwende **Testen** beim Webhook, prüfe die HTTPS-Adresse und die Methode und
kontrolliere, ob der Endpunkt die eingestellte JSON-Nutzlast oder einfache
Authentifizierung erwartet. Prüfe die Protokolle des Endpunkts auf abgelehnte
Anfragen.

## Das Problem besteht weiterhin?

Öffne **Protokoll** in der App und prüfe aktuelle Einträge. Wenn du um Hilfe
bittest, teile nur relevante Zeilen und prüfe vorher, ob sie Informationen
enthalten, die du nicht offenlegen möchtest. Gib in deinem Bericht App- und
Android-Version, Gerätemodell sowie die Schritte zur Reproduktion im
[Your Alarm App-Repository](https://github.com/YourAlarm/YourAlarmApp) an.
