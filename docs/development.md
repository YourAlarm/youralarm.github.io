---
title: Build from source
sidebar_position: 6
---

# Build Your Alarm from source

The Android application is maintained in the
[YourAlarm/YourAlarmApp repository](https://github.com/YourAlarm/YourAlarmApp).
This documentation website is maintained separately in
[YourAlarm/YourAlarmPages](https://github.com/YourAlarm/YourAlarmPages).

## Requirements

- Android Studio (a current version)
- JDK 21
- Android SDK Platform 37 (the app's current compile SDK)
- A device or emulator running Android 14 (API 34) or newer to run the app

## Build the Android app

```sh
git clone https://github.com/YourAlarm/YourAlarmApp.git
cd YourAlarmApp
./gradlew assembleDebug
```

The debug APK is written under `app/build/outputs/apk/debug/`. You can also
open the project in Android Studio and run it on a connected device or
emulator.

## Run Android tests

Run local unit tests with:

```sh
./gradlew test
```

Instrumented tests require a connected Android device or emulator:

```sh
./gradlew connectedCheck
```

## Contribute to this guide

The website uses Docusaurus 3 and requires Node.js 20 or newer. Follow the
English and German authoring instructions in the repository
[README](https://github.com/YourAlarm/YourAlarmPages#readme). Run
`npm run build` before submitting documentation changes.
