---
title: Aus dem Quellcode bauen
sidebar_position: 6
---

# Your Alarm aus dem Quellcode bauen

Die Android-App wird im Repository
[YourAlarm/YourAlarmApp](https://github.com/YourAlarm/YourAlarmApp) entwickelt.
Diese Dokumentationswebsite wird separat unter
[YourAlarm/YourAlarmPages](https://github.com/YourAlarm/YourAlarmPages)
gepflegt.

## Voraussetzungen

- Android Studio (eine aktuelle Version)
- JDK 21
- Android SDK Platform 37 (das aktuelle Compile-SDK der App)
- Ein Gerät oder Emulator mit Android 14 (API 34) oder neuer zum Ausführen

## Android-App bauen

```sh
git clone https://github.com/YourAlarm/YourAlarmApp.git
cd YourAlarmApp
./gradlew assembleDebug
```

Die Debug-APK wird unter `app/build/outputs/apk/debug/` abgelegt. Du kannst
das Projekt auch in Android Studio öffnen und auf einem angeschlossenen Gerät
oder Emulator ausführen.

## Android-Tests ausführen

Lokale Unit-Tests:

```sh
./gradlew test
```

Instrumentierte Tests benötigen ein verbundenes Android-Gerät oder einen
Emulator:

```sh
./gradlew connectedCheck
```

## Zu dieser Anleitung beitragen

Die Website verwendet Docusaurus 3 und benötigt Node.js 20 oder neuer.
Befolge die Hinweise zum Schreiben auf Deutsch und Englisch in der
[README-Datei](https://github.com/YourAlarm/YourAlarmPages#readme). Führe vor
Änderungen an der Dokumentation `npm run build` aus.
