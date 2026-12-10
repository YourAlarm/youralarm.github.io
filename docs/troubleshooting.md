---
title: Troubleshooting
sidebar_position: 5
---

# Troubleshooting

## An alarm did not ring on time

1. Confirm the alarm is enabled and appears in **Events** at the expected time.
2. Check Android system settings for Your Alarm's **Alarms & reminders** or
   exact-alarm access. The app uses exact alarms for reliable timing.
3. Allow notifications so alarm and reminder notifications can be shown.
4. Check the phone's Do Not Disturb, sound, and alarm-volume settings.
5. Review the device manufacturer's battery or background-activity settings if
   the system is restricting the app.
6. If the alarm sounds but the wake-up screen does not appear over the lock
   screen, review Android's full-screen notification and lock-screen settings.

Exact setting names vary by Android version and device manufacturer. If
Android reports that exact-alarm access is missing, grant it in system
settings and return to the app.

## A holiday is not skipped

Check that the alarm has holiday skipping enabled and uses the intended country
and region. Open **Settings → Regions**, confirm the location is configured,
refresh the data, and retry with an internet connection. Some countries may
not offer region-specific data.

## A pause did not affect an alarm

Confirm the pause includes the alarm and that the occurrence date falls
between the selected start and end dates. Pauses apply to selected recurring
alarms, not every alarm automatically.

## Sound or streaming audio does not play

Check the alarm's selected sound, volume, and vibration settings. For a
streaming URL, verify the address is reachable, the device has network access,
and the server provides playable audio. If reliability matters, choose a
system ringtone or local audio instead.

## A webhook did not run

Use **Test** on the webhook, verify the HTTPS address and method, and check
whether the endpoint expects the configured JSON payload or Basic
authentication. Review the endpoint's own logs for rejected requests.

## Still stuck?

Open the app's **Log** viewer and inspect recent entries. If you ask for help,
share only the relevant log lines after checking them for information you do
not want to disclose. Report app version, Android version, device model, and
the steps that reproduce the problem in the
[Your Alarm app repository](https://github.com/YourAlarm/YourAlarmApp).
