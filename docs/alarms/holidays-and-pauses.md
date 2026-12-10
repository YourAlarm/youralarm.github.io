---
title: Pauses and holidays
sidebar_position: 2
---

# Pauses and holidays

You can skip alarms automatically for selected holidays, or pause recurring
alarms over a date range.

## Configure holiday locations

1. Open **Settings → Regions** (or add a location during first-run setup).
2. Add the country and, when available, the region that should be used for
   holiday checks.
3. In an alarm's holiday options, choose that location and enable skipping
   public holidays, school holidays, or both.

Holiday data is retrieved online from
[OpenHolidaysAPI](https://www.openholidaysapi.org/) and
[Nager.Date](https://date.nager.at/). Support varies by country and holiday
type. The locations you configure determine which calendar is checked. You
can preview available dates and refresh region data from **Regions**. An
internet connection is needed to retrieve or refresh this information.

## Bridge-day reminders

A bridge day is a workday between a holiday and a weekend or another holiday.
When enabled for an alarm, the app can remind you the evening before that the
alarm is due, with an action to disable that occurrence. Review the reminder
time and notification permission in settings.

## Pause selected recurring alarms

1. Open **Pauses** and tap **Add pause**.
2. Select a start and end date.
3. Choose one or more recurring alarms to include.
4. Save the pause.

The date range applies to the selected alarms, including both boundary dates.
You can edit or delete a pause later. Pauses do not delete alarms; their
regular schedule resumes after the range ends.

## Privacy note

Holiday checks use network services. Webhooks and streaming audio also connect
to URLs you configure. The project does not provide a published privacy policy
in the app repository, so review the app's permissions and only configure
services you trust.
