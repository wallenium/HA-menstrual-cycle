# HA Menstruation Cycle

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://hacs.xyz/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
![Version](https://img.shields.io/badge/version-1.11.0-blue.svg)


HA Menstruation Cycle is a Home Assistant custom integration for tracking cycle history, showing cycle phases, and powering Lovelace dashboards with interactive menstrual-cycle cards.

It combines a Home Assistant integration, per-profile sensors, local data storage, and a frontend card set so households can keep the setup inside Home Assistant instead of spreading data across separate tools. The project supports multiple profiles, visual dashboards, product usage tracking, symptom logging, and export workflows.

## Why use it?

- HACS-ready Home Assistant integration with UI-based setup
- Multiple profiles for shared households
- Interactive cards for cycle entry, calendar views, history, heatmaps, timers, and statistics
- Services for history management, symptom logging, exports, inventory workflows, and automations
- Automatic frontend resource registration when installed through the integration
- Local-first storage inside Home Assistant

## Entities

Each profile creates these entities (`<name>` is the slugified profile name):

| Entity | Purpose |
|--------|---------|
| `sensor.menstruation_<name>` | Main cycle status (period, fertile, PMS, neutral, pregnant, ...) with all cycle data as attributes. Shows a state-based icon unless you set your own icon. |
| `sensor.menstruation_<name>_next_ovulation` | Date of the next predicted ovulation. |
| `sensor.menstruation_<name>_cycle_length` | Length of the last completed cycle in days, with Home Assistant long-term statistics so you can chart it over months. |
| `sensor.menstruation_<name>_products_today` | Period products used today (usage statistics). |
| `sensor.menstruation_<name>_basal_temp` | Basal body temperature, when a temperature sensor is linked. |
| `calendar.menstruation_<name>_cycle` | Predicted period, fertile window and ovulation (plus the routine check-up) as a native calendar. Can be switched off per profile in the options. Five more options (off by default) add the pregnancy due date, contraception dates (renewal due, end of the pill pack, next patch/ring steps), your logged periods of the last 12 months, the period date from your own luteal phase (as long as it lies ahead) and the ovulation day your own logs show for each cycle of the last 12 months (temperature rise, otherwise the day after the first positive LH test); these also go into the calendar feed (ICS, opt-in, see below) and show only at visibility "Full" in the calendar. |
| `image.menstruation_<name>_cycle_phase` | Illustration of the current phase, for picture cards and wall tablets. |
| `todo.menstruation_<name>_hospital_bag` | Editable hospital-bag checklist, only available during a pregnancy. Pre-filled in the Home Assistant language (German, English, Spanish, French, Polish, Swedish; English otherwise). |
| `event.menstruation_<name>_cycle_events` | Fires `pill_taken`, `lh_positive` and `ovulation_confirmed` with the `date` (the same moments as the events of the same names on the event bus). Pick it as a trigger in the automation editor instead of typing event names. Only available at visibility "Full". |

Entities follow the profile's visibility level (the read services that return a profile's data - symptoms, full history, predictions, cycle comparison, last-cycle summary, menarche info, doctor report - answer only administrators below "Full"): at "Private" nothing is shown, at "Status only" only period events remain in the calendar. At "Status only" and "Private" the sensors for basal temperature and product use, the pregnancy to-do list and the detailed data-quality attributes are hidden as well. Cycle events (state change, period start, pill intake, product usage) also appear as readable entries in the Home Assistant logbook (pill intake and product use only for profiles with visibility "Full"), and repair issues point out things like an old calendar feed (ICS) token an unreachable notify target, or pregnancy mode still being on 14 days after the due date.

## Quick Start

1. Open HACS and add the custom repository `git: /wallenium/HA-menstrual-cycle`.
2. Install **Menstruation Cycle**, then add the integration under **Settings → Devices & Services**.
3. Create a profile with a friendly name, restart Home Assistant, and add `custom:menstruation-gauge-card` to a dashboard.
4. Optional but recommended: import or recreate the daily refresh automation from [`/examples/daily_recalculate_days_until_next_start.yaml`](./examples/daily_recalculate_days_until_next_start.yaml).

For manual installation, extra cards, service examples, and troubleshooting, use the wiki pages below.

### Migration note

`custom:menstruation-cycle-card` has been removed. Update existing Lovelace YAML dashboards to use `custom:menstruation-gauge-card` instead.

## Screenshot

<img width="1016" height="431" alt="HA Menstruation Cycle dashboard" src="https://github.com/user-attachments/assets/6c516de7-4b1e-4c1c-aa3d-2e9d753a8987" />

The dashboard panel in the standard look (light and dark), the cycle comparison with the measured ovulation, and the teen design on a phone. The screenshots show invented demo data (`tools/real_ha/screenshots.py` regenerates them).

<p>
<img width="49%" alt="Dashboard panel, light" src="https://raw.githubusercontent.com/wallenium/HA-menstrual-cycle/main/docs/screenshots/panel-light.png" />
<img width="49%" alt="Dashboard panel, dark" src="https://raw.githubusercontent.com/wallenium/HA-menstrual-cycle/main/docs/screenshots/panel-dark.png" />
</p>
<p>
<img width="49%" alt="Cycle comparison with temperature curve and phase band" src="https://raw.githubusercontent.com/wallenium/HA-menstrual-cycle/main/docs/screenshots/cycle-compare.png" />
<img width="30%" alt="Teen design on a phone" src="https://raw.githubusercontent.com/wallenium/HA-menstrual-cycle/main/docs/screenshots/panel-teen-mobile.png" />
</p>

## 📚 Full documentation

**Start here:** [Documentation Hub](https://github.com/wallenium/HA-menstrual-cycle/wiki)

Detailed guides:
- [Installation](https://github.com/wallenium/HA-menstrual-cycle/wiki/Installation)
- [Cards & Configuration](https://github.com/wallenium/HA-menstrual-cycle/wiki/Cards-Documentation)
- [Services & Automations](https://github.com/wallenium/HA-menstrual-cycle/wiki/Services-&-Automations)
- [FAQ & Troubleshooting](https://github.com/wallenium/HA-menstrual-cycle/wiki/FAQ-&-Troubleshooting)
- [Developer Guide](https://github.com/wallenium/HA-menstrual-cycle/wiki/Developer-Guide)

## Notifications

The integration can notify you itself (**Configure → Notifications**), no automation needed. Switch on **Enable notifications** and pick a notify target such as `mobile_app_myphone`; with no target, a persistent notification in the HA UI is used. All settings are per profile.

| Notification | Sent when | Option | Default |
|---|---|---|---|
| Period reminder | a set number of days before the predicted start | Notify before period starts (+ days ahead) | on, 1 day |
| Fertile window | a set number of days before the window starts | Notify when fertile window starts (+ days ahead) | on, same day |
| Ovulation | a set number of days before the estimated ovulation | Notify when ovulation is estimated (+ days ahead) | off |
| Cycle recap | a new cycle start was logged (length and period duration of the finished cycle, compared with the average, plus pain days) | Recap after each cycle | off |
| Period overdue | the period is 7 days past its predicted start and not logged (only with reliable predictions) | Notify when the period is overdue | off |
| Checkup | 14 days before the next checkup is due, or once if already overdue | Notify before a checkup is due (+ checkup interval, 0 = off) | off, 12 months |
| Log reminder | nothing was logged for today yet | Evening reminder to log (+ time) | off, 20:00 |
| Pill reminder | today's pill is not logged yet, plus an optional follow-up after 1-12 hours | Pill reminder (+ time, follow-up) | off, 09:00 |
| Pill hint | 2 or more days in a row without a logged pill (neutral hint to check the leaflet) | Hint when pill intakes are missing | off |
| Patch / ring | on each step of the usual 28-day rhythm (patch: change on days 7 and 14, remove on day 21, new patch on day 28; ring: remove on day 21, new ring on day 28), sent with the pill reminder time | Pill reminder (also covers patch and ring) | off |
| Pregnancy week | pregnancy mode is on: one short, neutral message per week on the weekday of the pregnancy start (current week, calculated due date and, from week 4, a size comparison such as "about the size of a fig"), with a trimester note when the 2nd or 3rd trimester begins (no medical advice) | Weekly pregnancy message | off |
| Unusual cycle length | with a new period start: the last three cycles were all shorter than 21 or all longer than 38 days, or the last cycle was 10+ days off your average; one neutral hint to mention it at the next check-up (no diagnosis; a streak is announced once) | Hint for an unusual cycle length | off |
| Pregnancy test timing | 14 days after an ovulation confirmed by your temperature and mucus/cervix logs (for people trying to conceive): one neutral message that a test is meaningful from about now; a rule of thumb, no medical advice; skipped while the fertility notifications are muted for hormonal contraception | Pregnancy test timing hint | off |
| Ovulation test start | 7 days before the expected ovulation (window of 3 days), once per cycle: one neutral message that now is a good time to start ovulation (LH) tests; not sent once a positive LH test or a confirmed ovulation moved the estimate; skipped while the fertility notifications are muted for hormonal contraception | Hint to start ovulation tests | off |
| Recurring symptom | up to 2 days before a symptom you logged yourself (headache, migraine, cramps, tender breasts, lower back pain, bloating, breakouts, low energy, poor sleep) usually shows up: one neutral message per symptom and cycle, sent only to your own notification target (never the partner). Needs at least four logged cycles and the symptom at about the same cycle days (±1 day) in at least 60 % of the last six (at least 3). Plain counting of your own entries, no medical advice or diagnosis | Heads-up for recurring symptoms | off |
| Basal temperature | At the notification time from the start of the fertile window until 3 days after the expected ovulation, as long as no temperature rise is confirmed: reminds you to measure and log your temperature; only if you logged it on at least 3 of the last 7 days and not yet today | Basal temperature reminder | off |
| Period from luteal phase | Switches the "Period reminder" to the date from your own luteal phase length (needs a confirmed ovulation in the running cycle and learned luteal phases); otherwise the calendar date stays; the overdue hint and repair notice use the same date | Period reminder from the luteal phase | off |
| Unprotected intercourse | unprotected intercourse was logged for today or one of the last 5 days: one neutral hint to ask a pharmacy or doctor about emergency contraception (no dosing or medical advice; not during pregnancy or menopause) | Hint after unprotected intercourse | off |
| Badges | a new progress badge was unlocked | part of the date reminders | with notifications |

Date reminders, the recap, overdue and checkup notifications are sent at **Notification time** (default 08:00).

- **Pill pack break:** set **Pill break (days per pack)** (for example 7 for a 21+7 pack) so no reminder is sent during the break. It also lets the integration add "order a new pill pack" to the shopping list a few days before the pack ends.
- **Buttons** (mobile app targets only): *Period started*, *Pill taken*, *Started today* (on the patch and ring reminders that start a new pack) and *Remind me in 1 hour*. A snooze survives a Home Assistant restart.
- **Bleeding without a period:** `menstruation_cycle.repair_storage` reports logged bleeding that never became a period; `menstruation_cycle.create_periods_from_bleeding` adds those days (bleeding within 14 days after a period day counts as bleeding outside the period and is not turned into a period). The doctor report lists such bleeding in its own neutral section.
- **Contraception renewal:** the renewal reminder for an IUD, implant or injection counts from the first day the method was logged. After a renewal (or a new patch, ring or pill pack) call `menstruation_cycle.confirm_contraception_renewal` or use the button in the dashboard; the period, the patch/ring rhythm or the pill blister then counts from that day. The pill card asks this itself when you log today's pill after missed days and no pack start is known.
- **Hormonal methods:** *No fertility notifications on hormonal contraception* skips the fertile-window and ovulation messages while the current method is hormonal. The sensor state and the dashboard stay unchanged.
- **Partner target:** an optional second notify target that only receives the date reminders (period; fertile window and ovulation only at visibility level "Full"), never health details. Nothing is sent for private profiles.
- **Check your setup:** call the service `menstruation_cycle.send_test_notification` (Developer tools → Actions). If the target does not exist or fails, a repair issue appears under **Settings → Repairs** and disappears again after the next successful delivery.

## Calendar feed (ICS)

Each profile can serve its predictions (period, fertile window, ovulation, optional extra events) as a calendar feed that Google/Apple/Outlook calendars can subscribe to. It is **off by default**; switch on "Public ICS calendar feed" in the profile's options.

- **Anyone who knows the URL can read the feed without logging in to Home Assistant.** Calendar apps cannot log in, so the URL itself is the secret. Share it only deliberately and only with people who may see these predictions. If your Home Assistant is reachable from the internet, so is the feed.
- The URL is not shown in any entity attribute. Administrators find it as the "Subscribe to calendar" link in the Cycle Dashboard; other users never get it.
- Profiles with visibility "Private" are never served. Turning the option off makes the URL answer 404 immediately.
- **Partner link (reduced feed):** next to the feed link, administrators get "Copy partner link". That URL only contains the predicted periods and the fertile window (the option "Partner link content" can narrow it to just one of the two) - no ovulation day, checkup, contraception or pregnancy dates, logged periods, reminders or source/confidence notes (only the "rough estimate" note on the fertile window while the data is thin) - so a partner can subscribe without seeing the rest. It works whenever the feed is switched on and is derived from the main token (nothing extra is stored). "New partner link" renews only the partner link and leaves the calendar feed URL valid; renewing the main token (or switching the feed off and on) renews both.
- **Last fetched:** the dashboard shows when the feed and the partner link were last fetched (since the last restart of Home Assistant), so a link that is used unexpectedly - or never - is noticeable. The feed is served with an ETag, so calendar apps that revalidate get a short "not modified" answer.
- **Invalidate a URL at any time:** click "New feed URL" next to the "Subscribe to calendar" link in the Cycle Dashboard (administrators only). The old URL stops working immediately, and calendars subscribed to it must subscribe again with the new one. Turning the feed off also makes the URL answer 404, and **every time the feed is switched on again a new token is created**, so a URL from an earlier time (including one that older versions showed in the `ics_url` attribute) never works again. The repair issue about an old token (shown once it is a year old) does the same.

## Who can see what (visibility and permissions)

Each profile has a visibility level (options, or the service `set_profile_visibility`). Home Assistant shows entity states, attributes, the logbook and events to every user, so the level decides what the integration puts there. Services are checked separately by user role.

| Where | Full | Status only | Private |
|---|---|---|---|
| Sensor state and attributes | everything | forecast values (next start, days until, predicted starts, average cycle length, period duration, cycle phase and tip) plus the identity attributes below | state "private" and identity attributes only: profile name, onboarding stage, learning-phase flag, forecast confidence |
| Basal temperature, product use and next ovulation sensors, hospital-bag to-do list | available | unavailable | unavailable |
| Calendar entity | period, fertile window, ovulation, opt-in dates | period events only | nothing |
| Cycle-phase image | shown | shown | unavailable |
| Events and logbook (pill taken, LH positive, ovulation confirmed, product use) | fired | not fired | not fired |
| Household overview (`get_household_summary`) | all fields | status only | listed as private, no cycle data |
| Read services (`get_symptom`, `get_full_history`, `get_cycle_predictions`, `compare_current_cycle`, `get_last_cycle_summary`, `get_menarche_info`, `export_doctor_report`, `export_wall_calendar`) | every user | administrators and automations only | administrators and automations only |
| Calendar feed (ICS) and partner link | when switched on | when switched on | never served |

Always restricted to administrators (and automations), whatever the level: `set_profile_visibility`, `erase_all_history`, `import_full_backup`, `repair_storage`, the feed URL and its renewal in the dashboard, and the options of the integration. Logging periods, symptoms and products stays open to every user. The feed URLs are secret links that need no login: anyone who has one can read what that feed contains, so share them deliberately (see below).

Nothing the integration logs contains health data, diagnostics only report counts, and exported files (doctor report, wall calendar, history, backup) are written readable by the Home Assistant user only, outside the web-served `www` folder. Exports are created owner-only from the start and never written through a symlink; they stay in the export folder until you delete them (erasing history does not remove files already exported; removing a profile deletes that profile's exports with the default name, but not files you named yourself or the full backup). The stored data of a removed profile (cycle history, symptoms, product usage, timer state, dashboard settings) stays until you answer a notice in Settings > Repairs: save a backup file and delete everything, delete everything, delete everything except the cycle history, or keep it (the backup file lands in the export folder and can be restored with `import_full_backup` after you create the profile again). Closing the notice changes nothing; creating a profile with the same name again uses the stored data again. States and long-term statistics in the recorder are not touched by this and leave with the recorder purge.

## Blueprints

Ready-made automations for the common cases. Click **Import** to add one to Home Assistant (or paste the file URL under **Settings → Automations & Scenes → Blueprints → Import Blueprint**).

| Blueprint | What it does | |
|---|---|---|
| Basal temperature reminder | Daily reminder at a fixed time to log the basal body temperature. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fbasal_temp_reminder.yaml) |
| Contraception renewal in calendar | Calendar event ahead of an IUD, implant or injection renewal. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fcontraception_renewal_calendar.yaml) |
| Light during the fertile window | Sets lights to a colour while the fertile window is active. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Ffertile_window_light.yaml) |
| Scene on heavy bleeding | Activates a scene when heavy or very heavy bleeding is logged. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fheavy_bleeding_scene.yaml) |
| Weekly household digest | One combined weekly overview across all profiles. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fhousehold_weekly_digest.yaml) |
| Irregularity alert | Notifies when the cycle regularity drops below a threshold. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Firregularity_alert.yaml) |
| Action on positive ovulation test | Runs your own action when the first positive LH test of a cycle is logged. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Flh_positive_action.yaml) |
| Action on confirmed temperature rise | Runs your own action when the temperature rise of a cycle is newly confirmed. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fovulation_confirmed_action.yaml) |
| Notify on period start | Notification the moment a period is confirmed. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fnotify_period_start.yaml) |
| Ovulation confirmed | Notification once the NFP analysis confirms a temperature rise. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fovulation_confirmed.yaml) |
| Period as calendar block | Multi-day calendar event from the actual start to the predicted end. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fperiod_calendar_block.yaml) |
| Pill not taken escalation | Runs your own actions when today's pill is still not logged at a chosen time. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fpill_not_taken_escalation.yaml) |
| Pill pack ending soon | Runs your own actions a few days before the last active pill of the pack. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fpill_pack_ending.yaml) |
| Light during PMS | Sets lights to a colour while the PMS phase is active. | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fpms_light.yaml) |
| Action on cycle state | Runs any action when a profile enters a chosen state (period, fertile, ...). | [Import](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fgithub.com%2Fwallenium%2FHA-menstrual-cycle%2Fblob%2Fmain%2Fblueprints%2Fautomation%2Fmenstruation_cycle%2Fprofile_state_action.yaml) |

For your own automations the integration also fires the events `menstruation_cycle_cycle_start_logged`, `menstruation_cycle_pill_taken` and `menstruation_cycle_lh_positive` (the first positive ovulation test of a cycle), `menstruation_cycle_ovulation_confirmed` (the temperature rise is newly confirmed, once per cycle; date = day of the rise; not repeated after a restart) (all three with the data `entry_id`, `profile`, `friendly_name`, `date`; only fired at visibility "Full", because the logbook is readable by every user), `menstruation_cycle_product_consumed` and `menstruation_cycle_state_changed`.

## Disclaimer summary

This project is a convenience and visualization tool. It is **not** a medical device and must not be used as a reliable standalone method for contraception, conception planning, diagnosis, or safety-critical decisions.

Before using it in a shared household or for sensitive automations:
- treat predictions as approximations
- use automations only with explicit agreement from the affected people
- keep health, privacy, and backup considerations in mind

Read the full disclaimer in [`Disclaimer`](https://github.com/wallenium/HA-menstrual-cycle/wiki/DISCLAIMER).

## Onboarding stages and confidence gating

The integration now supports stage-aware onboarding and forecast confidence gating:

- **pre_menarche** – educational mode before the first period. Deterministic period/ovulation predictions are suppressed.
- **early_menarche** – learning phase after the first period when history is sparse/irregular. Forecasts are shown as broader possible windows with low confidence by default.
- **established_cycle** – standard cycle forecasting. If data quality is still too low, read-only display logic can temporarily downgrade to learning-phase behavior.

### How predictions differ by stage

- **Pre-menarche:** no precise cycle-day claims; emphasis is on neutral tracking/supportive messaging.
- **Early menarche:** low-data users get uncertainty-aware windows (for example “possible period window”) and ovulation-day precision is withheld until data quality thresholds are met.
- **Established cycle:** prior behavior is retained unless confidence gates detect insufficient quality (too few valid cycles, high variability, or too few recent logs).

### Confidence/data-quality gates

High-precision outputs are only shown when all required checks pass:

- minimum valid cycle count
- acceptable cycle variability bounds
- sufficient recent log activity

Otherwise the integration degrades to low-confidence window output and suppresses precise ovulation claims.

### Switching stage later

You can change the onboarding stage at any time in **Settings → Devices & Services → Menstruation Cycle → Configure** (`onboarding_stage` option).

## Printable wall calendar

`menstruation_cycle.export_wall_calendar` writes a one-page year calendar (HTML, A3 landscape for printing, or "Print to PDF" in the browser) to the export folder `/config/menstruation_cycle_exports/`, next to the doctor report, and returns it as `html` as well. Logged period days are solid red, expected periods outlined, estimated fertile days and ovulation green, and days with a logged everyday symptom (pain, digestion, skin, energy, sleep, mood, breasts, urinary, vulva/vagina, hot flashes) get a small dot. Fields: `year` (default: this year), `language` (de, en, es, fr, sv; default: the Home Assistant language) and `title` (default: profile name and year); the profile is chosen like in the other services.

```yaml
action: menstruation_cycle.export_wall_calendar
data:
  entity_id: sensor.menstruation_anna
  year: 2027
```

Expected periods, fertile days and ovulation are projected from today on, so the days before today only show what was logged (past cycles have no stored fertile window). The fertile days are estimates and no contraception method; with few logged cycles the calendar says so.

## Pill blister card

`custom:menstruation-pill-card` shows your pill pack as a 28-day blister: taken pills are filled, pause days are gray, days without a logged pill are outlined, and today's pill is highlighted - tap it to log today's intake (the same entry as "Pill taken" in the notification). It reads the `pill_pack` attribute of the cycle sensor, which only exists while the current contraception method is the pill and the profile visibility is "Full". The dashboard panel shows the same blister as the widget "Pill pack" (hidden for profiles without a pill; reorder or hide it in the edit mode). Optionally set **Start of the current pill pack** (first day of the pack you are on; later packs are assumed to follow without a gap) so the blister is right even if you began logging mid-pack; without it the position is estimated from your logged intakes. The same date also drives the "pill pack ends" calendar event and the shopping-list reminder, so they work without logged intakes and stay correct for later packs. The card shows a check mark on taken days and an exclamation mark on days without a logged pill, with a legend below (hide it with `show_legend: false`); if saving a tap fails, an error message appears. It has a visual editor for entity, title and legend. The pack break length comes from the option "Pill break (days per pack)" (0 = continuous use, 28 pills).

```yaml
type: custom:menstruation-pill-card
entity: sensor.menstruation_anna   # the cycle sensor of the profile
title: Pill pack                   # optional
```

The pack is assumed to start with the last unbroken run of logged intakes, so a profile that began logging in the middle of a pack sees a shifted blister until the next pack.

## Young Girls Support

The `custom:menstruation-support-card` provides age-appropriate, practical education and low-anxiety support for pre-/early-menarche users. It has **no effect on forecast logic** — it is a UI-only card.

### Included content modules

| Module | Description |
|--------|-------------|
| 🗓️ School-day helper reminders | Configurable, discreet reminder presets: kit check, drink water, comfort check-in, rest cue |
| 📖 Glossary | Plain-language definitions for *cycle*, *ovulation*, and *spotting*, with optional "learn more" expansion |
| 🔵 Cycle phases graphic | Abstract SVG donut chart of period / follicular / ovulation / luteal phases with legend and ARIA description |
| 🧼 Hygiene how-to cards | Step-by-step guides for washing period underwear and using a period cup (basics) |
| 💛 Reassurance cards | Short "Is this normal?" cards covering irregular timing, flow variation, and spotting, each with a gentle escalation prompt |
| 🎒 Packing list | What belongs in the bag (`show_kit_list`): tick items off; the ticks are kept in this browser only |
| 🏫 School situations | Short tips for a leak, no product at hand, cramps in class, changing during the day and who to tell (`show_school_scenarios`) |

### Journey timeline (dashboard panel)

In the pre-menarche stage the sign checklist of the dashboard panel is followed by "Your journey so far": the signs you logged with a date, oldest first, each with "x months ago", ending with an open "First period" step. It shows no predicted date (the estimate above stays the only one) and one general sentence about the average time between the start of breast development and the first period. It is built from the signs already logged; nothing new is stored.

### First period welcome (dashboard panel)

Once exactly one period start is logged (at most 60 days ago), the dashboard panel shows a card "Your first period is logged" above the widgets: what to do next, that irregular periods are normal at the start, the packing list, who to talk to, and a note on contraception. "Got it" hides it for that profile in this browser. Under the visibility levels "Status only" and "Private" the card is not shown on purpose: it would reveal that a first period was logged.

### Visibility

- Shown **by default** in `pre_menarche` and `early_menarche` modes.
- Hidden by default in `established_cycle` mode; set the internal `_showInEstablished` flag or use a conditional card to display it when desired.

### Reminder configuration

Reminders are rendered as a settings panel inside the card. Each preset can be toggled on/off and assigned a preferred time. School-day-only reminders are labelled accordingly. Quiet hours can be enabled to suppress reminders between configurable start and end times.

> **Note:** The card renders reminder previews only. To send actual notifications, connect the reminder state to a Home Assistant automation using the notification service of your choice.

### Educational content scope and disclaimers

All content is for **educational purposes only** and must not be used as medical advice. Each content module includes a visible disclaimer. Users are encouraged to follow the instructions provided with their hygiene products and to consult a clinician for medical questions.

### Localization

All user-facing strings in the Young Girls Support card use i18n keys (`ygs_*`). Translations are provided for English (🇬🇧), German (🇩🇪), Swedish (🇸🇪), French (🇫🇷), Spanish (🇪🇸), and Polish (🇵🇱). To add or improve a translation, edit the corresponding file in `custom_components/menstruation_cycle/www/translations/`.

### Accessibility

- The cycle phases SVG includes `role="img"`, `aria-label`, and a hidden `<desc>` element for screen readers.
- Non-colour-only meaning: every phase has a text label in the legend alongside its colour dot.
- Toggle controls use visible focus styles.
- Reduced-motion: any future animations must respect `prefers-reduced-motion`; the current SVG graphic is static.

## Cycle Dashboard (optional sidebar page)

The integration now includes an optional **Cycle Dashboard** sidebar page for a fast daily workflow.

### Enable / disable

1. Open **Settings → Devices & Services → Menstruation Cycle → Configure**.
2. Enable **Show Cycle Dashboard in sidebar**.
3. (Optional) Set **Prefer Cycle Dashboard as start page** as a preference flag for setups that support default-page behavior.

If the sidebar toggle is disabled, existing cards and views continue to work unchanged.

### Dashboard customization

- Use **Edit dashboard** to:
  - show/hide cards
  - reorder cards (up/down)
  - toggle discreet mode
  - optionally set display name/pronouns for the My Info mini-card
- Preferences are stored per user and profile.

### Mode presets

- **Young mode** (`pre_menarche` / `early_menarche`): simpler default layout with discreet mode enabled.
- **General mode** (`established_cycle`): richer default layout with more insight cards.
- Users can reset back to mode defaults at any time from Edit mode.

### Privacy / discreet behavior

- Discreet mode uses more neutral wording in overview content.
- Sensitive cards can be hidden individually.
- My Info card is optional and can stay hidden.

## Translations

| Language | Status |
|----------|--------|
| 🇬🇧 English | ✅ 100% |
| 🇩🇪 German | ✅ 100% |
| 🇸🇪 Swedish | ✅ Complete – native review welcome |
| 🇫🇷 French | ✅ Complete – native review welcome |
| 🇪🇸 Spanish | ✅ Complete – native review welcome |
| 🇵🇱 Polish | ✅ Complete – native review welcome |

Swedish, French, Spanish and Polish are fully translated but not yet reviewed by native speakers, so corrections are very welcome. See [Translation Section](https://github.com/wallenium/HA-menstrual-cycle/wiki/Translation-&-l18n) for instructions on how to contribute a translation.

## Contributing and feedback

Feedback, ideas, bug reports, edge cases, and pull requests are welcome. If you want to improve documentation, add cards, refine services, or help with testing, please open an issue or PR.

Tests: `python3 -m unittest discover -s tests` runs the unit tests with Home Assistant replaced by stubs. `bash tools/real_ha/run.sh [HA_VERSION]` (needs [uv](https://docs.astral.sh/uv/)) runs the integration in a real Home Assistant core instead, for example `bash tools/real_ha/run.sh 2026.3.4` for the minimum supported version (a Home Assistant release newer than the newest test plugin runs with the newest plugin plus a small patch applied by the script). It calls every service once, loads data from older installs, writes long-term statistics into a real recorder, walks the options page, fires the notification times with a frozen clock (also on the days the clock changes and in other time zones), restarts the profile in the middle of a snooze or a temporary visibility change, breaks the notify services on purpose, fetches the calendar feed over real HTTP the way a calendar app or a stranger would, reads states, calendar and events as an ordinary user, downloads the diagnostics, writes a full backup (including the timer and the household inventory), wipes the profile and restores it in both modes, loads all translations through Home Assistant, calls every service as an ordinary user and as an administrator, loads five years of daily entries and checks who may read what; `bash tools/real_ha/run.sh VERSION test_notifications.py` runs a single file; `bash tools/real_ha/upgrade_from_tag.sh [TAG]` lets the previous release create data and loads it with the current code. All of it runs on GitHub (workflow "Real Home Assistant", on every push and weekly); `bash tools/real_ha/browser.sh` additionally opens the dashboard panel and all cards in Chromium (needs Playwright) against data from that real core, including a check that private values do not show below visibility "Full".

AI was used to help draft parts of the code and English wording, while the project idea and implementation direction remain human-authored.
