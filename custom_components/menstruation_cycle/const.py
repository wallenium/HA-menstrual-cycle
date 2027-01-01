"""Constants for the menstruation gauge integration."""

from __future__ import annotations

DOMAIN = "menstruation_cycle"

# HA-Idee 1 ("weitere Ideen fuer Features?" 28.09.2026) - ein einziger,
# generischer Event-Typ statt eines pro Zustand (period_started/
# fertile_window_started/...): trigger.event.data.new_state im
# automation-Trigger deckt jeden einzelnen Fall genauso ab, ohne fuer
# jeden moeglichen Zustandsuebergang einen eigenen Event-Typ zu pflegen.
EVENT_STATE_CHANGED = f"{DOMAIN}_state_changed"
# Fired on every household product consumption; described in logbook.py.
EVENT_PRODUCT_CONSUMED = f"{DOMAIN}_product_consumed"
# Fired by add_cycle_start; described in logbook.py.
EVENT_CYCLE_START_LOGGED = f"{DOMAIN}_cycle_start_logged"
# Fired when a pill intake is newly logged (dashboard, service or notification button); described in logbook.py.
EVENT_PILL_TAKEN = f"{DOMAIN}_pill_taken"
# Fired when the first positive ovulation (LH) test of a cycle is logged; described in logbook.py.
EVENT_LH_POSITIVE = f"{DOMAIN}_lh_positive"
# Fired when the temperature rise of a cycle is newly confirmed (retrospectively); described in logbook.py.
EVENT_OVULATION_CONFIRMED = f"{DOMAIN}_ovulation_confirmed"
PLATFORMS = ["sensor"]

STORAGE_VERSION = 1
STORAGE_KEY = "menstruation_cycle.history"
STORAGE_KEY_LEGACY = "menstruation_gauge.history"

CONF_NAME = "name"
CONF_PROFILE = "profile"
CONF_FRIENDLY_NAME = "friendly_name"
CONF_ICON = "icon"
CONF_PERIOD_DURATION_DAYS = "period_duration_days"
CONF_BIRTH_DATE = "birth_date"
CONF_PREGNANCY_ENABLED = "pregnancy_enabled"
CONF_PREGNANCY_START_DATE = "pregnancy_start_date"
CONF_PREGNANCY_HIGH_RISK = "pregnancy_high_risk"
CONF_PREGNANCY_RISK_NOTES = "pregnancy_risk_notes"
CONF_POSTPARTUM_ENABLED = "postpartum_enabled"
CONF_POSTPARTUM_START_DATE = "postpartum_start_date"
CONF_POSTPARTUM_DURATION_DAYS = "postpartum_duration_days"
CONF_PRE_MENARCHE_ENABLED = "pre_menarche_enabled"
CONF_FAMILY_MENARCHE_AGE = "family_menarche_age"
CONF_MENOPAUSE_ENABLED = "menopause_enabled"
CONF_MENOPAUSE_START_DATE = "menopause_start_date"
CONF_CYCLE_LENGTH_OVERRIDE = "cycle_length_override"
CONF_NUM_PREDICTIONS = "num_predictions"
CONF_NFP_ANALYSIS_MODE = "nfp_analysis_mode"
CONF_ONBOARDING_STAGE = "onboarding_stage"
# Verknuepfung mit einer bestehenden Home-Assistant-Person (Feature-Wunsch
# 08.09.2026, "jedem Zyklusbenutzer einen Home Assistant Benutzer waehlbar
# machen, dass wir in der App das Profilbild aus Home Assistant anzeigen
# koennen"). Bewusst eine person.*-Entitaet, keine rohe Auth-User-ID: nur
# Personen tragen ein entity_picture-Attribut, das die App als Profilbild
# lesen kann - ein reiner HA-Benutzeraccount hat kein direkt per Sensor-
# Attribut auslesbares Bild. Rein optional, unabhaengig vom eigentlichen
# Zyklus-Tracking, deshalb wie CONF_NOTIFY_SERVICE ueber den Options-Flow
# gesetzt und nur in entry.options gespeichert (kein eigener Runtime-/
# Storage-Wert noetig, siehe sensor.py).
CONF_LINKED_PERSON_ENTITY_ID = "linked_person_entity_id"
# Sichtbarkeitsstufe fuer sensible Profildaten in den Sensor-Attributen
# (Feature-Wunsch 02.09.2026, "abgestufte Eltern-Sichtbarkeit" /
# M-Cycle-App-Nachtrag Abschnitt 4.35): steuert, welche Attribute
# MenstruationGaugeSensor.async_update ueberhaupt in extra_state_attributes
# schreibt, siehe sensor.py::_filter_attributes_for_visibility. Betrifft
# die Sensor-Attribute (Dashboard/Lovelace, sowie die Uebersichts-
# Ansichten der Companion-App), Entities und Ereignisse. Die lesenden
# Services (get_full_history, get_cycle_predictions, ...) liefern unterhalb
# von "full" nur noch Administratoren Daten, und auch nur Administratoren
# duerfen die Stufe per Service aendern (__init__.py::_async_require_admin).
CONF_VISIBILITY_LEVEL = "visibility_level"
CONF_SHOW_CYCLE_DASHBOARD = "show_cycle_dashboard"
CONF_DASHBOARD_DISCREET_MODE = "dashboard_discreet_mode"
CONF_DASHBOARD_WIDGETS = "dashboard_widgets"

# New canonical dashboard option keys (preferred; old keys kept for backward compat)
CONF_DASHBOARD_ENABLED = "dashboard_enabled"
# HA-Idee 5 ("weitere Ideen fuer Features?" 28.09.2026): nur waehrend
# des Setup-Flows verwendet, um ein bestehendes Profil als Vorlage zu
# waehlen - wird nirgends dauerhaft in entry.data/entry.options
# gespeichert, bekommt aber trotzdem einen CONF_-Namen wie jedes andere
# Formularfeld dieser Integration.
CONF_COPY_SETTINGS_FROM = "copy_settings_from"
# HA-Idee (weitere Ideen, 22.09.2026, "Kalender pro Person einschalten/
# ausschalten koennen. Aktuell sind sie immer aktiv"): die native
# calendar.<profil>_cycle-Entity (calendar.py, HA-Idee 3 aus der
# HA-Component-Roadmap) wurde bisher fuer jedes Profil bedingungslos
# angelegt. Gleiches Muster wie CONF_DASHBOARD_ENABLED direkt darueber -
# ein einfacher Optionen-Flow-Schalter, live aus entry.options gelesen,
# kein Runtime-Feld noetig.
CONF_CALENDAR_ENABLED = "calendar_enabled"
CONF_NOTIFICATIONS_ENABLED = "notifications_enabled"
CONF_NOTIFY_SERVICE = "notify_service"
DEFAULT_NOTIFICATIONS_ENABLED = False
# HA-9 (M-Cycle_HA-Component-Roadmap.md, 15.09.2026): CONF_NOTIFICATIONS_ENABLED
# used to be the only switch, always sending both events one fixed number of
# days ahead (period: 1 day ahead/"tomorrow", fertile window: same day/
# "today"). Now each event has its own enable-flag and lead time, while
# CONF_NOTIFICATIONS_ENABLED remains the master switch (both events still
# respect it - turning it off silences everything regardless of the two
# flags below).
CONF_NOTIFY_PERIOD_ENABLED = "notify_period_enabled"
CONF_NOTIFY_PERIOD_LEAD_DAYS = "notify_period_lead_days"
CONF_NOTIFY_FERTILE_ENABLED = "notify_fertile_enabled"
CONF_NOTIFY_FERTILE_LEAD_DAYS = "notify_fertile_lead_days"
DEFAULT_NOTIFY_PERIOD_ENABLED = True
DEFAULT_NOTIFY_FERTILE_ENABLED = True
# Matches the previous hardcoded behaviour exactly (period: 1 day ahead,
# fertile window: same day) so existing setups keep working unchanged.
DEFAULT_NOTIFY_PERIOD_LEAD_DAYS = 1
DEFAULT_NOTIFY_FERTILE_LEAD_DAYS = 0
CONF_NOTIFY_OVULATION_ENABLED = "notify_ovulation_enabled"
CONF_NOTIFY_OVULATION_LEAD_DAYS = "notify_ovulation_lead_days"
DEFAULT_NOTIFY_OVULATION_ENABLED = False
DEFAULT_NOTIFY_OVULATION_LEAD_DAYS = 0
# Uhrzeit der Benachrichtigungen: lief bislang implizit im Mitternachts-Refresh
# (00:00:05), die Meldungen kamen also nachts aufs Handy. Eigener Zeit-Trigger,
# siehe __init__.py::_register_notification_timer. Format "HH:MM:SS" (TimeSelector).
CONF_NOTIFY_TIME = "notify_time"
DEFAULT_NOTIFY_TIME = "08:00:00"
# Optionale Abend-Erinnerung: erinnert, wenn fuer heute noch weder ein
# Zyklus- noch ein Symptomeintrag existiert. Default aus, siehe
# __init__.py::_async_send_log_reminder.
CONF_NOTIFY_LOG_REMINDER_ENABLED = "notify_log_reminder_enabled"
CONF_NOTIFY_LOG_REMINDER_TIME = "notify_log_reminder_time"
DEFAULT_NOTIFY_LOG_REMINDER_ENABLED = False
DEFAULT_NOTIFY_LOG_REMINDER_TIME = "20:00:00"
# Pill reminder with a "Pill taken" action button; intake is recorded as today's contraception_method "pill", see __init__.py::_async_send_pill_reminder.
CONF_NOTIFY_PILL_ENABLED = "notify_pill_enabled"
CONF_NOTIFY_PILL_TIME = "notify_pill_time"
DEFAULT_NOTIFY_PILL_ENABLED = False
DEFAULT_NOTIFY_PILL_TIME = "09:00:00"
NOTIFY_ACTION_PILL_TAKEN_PREFIX = "MCYCLE_PILL_TAKEN_"
# "New pack started today" button on the patch/ring reminders that start a new pack; confirms the renewal for today.
NOTIFY_ACTION_RENEWED_PREFIX = "MCYCLE_RENEWED_"
# Hours after the pill reminder for a second reminder if the pill is still not logged (0 = off).
CONF_NOTIFY_PILL_FOLLOWUP_HOURS = "notify_pill_followup_hours"
DEFAULT_NOTIFY_PILL_FOLLOWUP_HOURS = 0
NOTIFY_PILL_FOLLOWUP_HOURS_MAX = 12
# Short recap notification after a new cycle start is logged, see __init__.py::_async_check_and_send_notifications.
CONF_NOTIFY_RECAP_ENABLED = "notify_recap_enabled"
DEFAULT_NOTIFY_RECAP_ENABLED = False
# Push when the period is overdue (same threshold as the repair issue, PERIOD_OVERDUE_DAYS).
CONF_NOTIFY_OVERDUE_ENABLED = "notify_overdue_enabled"
DEFAULT_NOTIFY_OVERDUE_ENABLED = False
# Push shortly before the next checkup is due (see CONF_CHECKUP_INTERVAL_MONTHS).
CONF_NOTIFY_CHECKUP_ENABLED = "notify_checkup_enabled"
DEFAULT_NOTIFY_CHECKUP_ENABLED = False
CHECKUP_NOTIFY_LEAD_DAYS = 14
# Neutral hint in the pill reminder once several intakes in a row are not logged.
CONF_NOTIFY_PILL_GAP_ENABLED = "notify_pill_gap_enabled"
DEFAULT_NOTIFY_PILL_GAP_ENABLED = False
# Pill break: a pill run of at least PILL_ACTIVE_DAYS_MIN days followed by up to CONF_PILL_PAUSE_DAYS days without an intake is treated as the pack break (no reminder), 0 = continuous use.
CONF_PILL_PAUSE_DAYS = "pill_pause_days"
# Optional first day of the pill pack you are on now (ISO date); the blister card then places today in the pack from it
# instead of guessing from the logged intakes. Later packs are assumed to follow without a gap. "" = not set.
CONF_PILL_PACK_START = "pill_pack_start"
DEFAULT_PILL_PAUSE_DAYS = 0
PILL_PAUSE_DAYS_MAX = 7
PILL_ACTIVE_DAYS_MIN = 21
# Skip the fertile-window and ovulation notifications while the current method is hormonal (the cycle is suppressed then).
CONF_NOTIFY_FERTILE_MUTE_HORMONAL = "notify_fertile_mute_hormonal"
DEFAULT_NOTIFY_FERTILE_MUTE_HORMONAL = False
# Neutral hint (emergency contraception: ask a pharmacy or doctor) when unprotected intercourse is logged for today or the last days.
CONF_NOTIFY_UNPROTECTED_HINT = "notify_unprotected_hint"
DEFAULT_NOTIFY_UNPROTECTED_HINT = False
# Days back in which a newly logged "unprotected" entry still triggers that hint (older entries are back-filling).
UNPROTECTED_HINT_MAX_DAYS = 5
# Weekly "week N" message (same weekday as the pregnancy start, trimester text on week 14 and 28) while pregnancy mode is on.
CONF_NOTIFY_PREGNANCY_UPDATES = "notify_pregnancy_updates"
DEFAULT_NOTIFY_PREGNANCY_UPDATES = False
# One neutral hint (no diagnosis) when the last 3 cycles were all shorter than CYCLE_HINT_SHORT_DAYS or all longer
# than CYCLE_HINT_LONG_DAYS, or the last cycle is CYCLE_HINT_DEVIATION_DAYS off the average of the earlier ones.
CONF_NOTIFY_CYCLE_HINT = "notify_cycle_hint"
DEFAULT_NOTIFY_CYCLE_HINT = False
# One neutral message this many days after an ovulation confirmed by the NFP analysis (a rule of thumb for when a
# pregnancy test is meaningful), for people trying to conceive. No medical advice.
CONF_NOTIFY_TEST_HINT = "notify_test_hint"
DEFAULT_NOTIFY_TEST_HINT = False
TEST_HINT_DAYS_AFTER_OVULATION = 14
CONF_NOTIFY_LH_HINT = "notify_lh_hint"
DEFAULT_NOTIFY_LH_HINT = False
CONF_NOTIFY_PATTERN_HINT = "notify_pattern_hint"
DEFAULT_NOTIFY_PATTERN_HINT = False
CONF_NOTIFY_TEMP_REMINDER = "notify_temp_reminder"
DEFAULT_NOTIFY_TEMP_REMINDER = False
CONF_NOTIFY_PERIOD_LUTEAL = "notify_period_luteal"
DEFAULT_NOTIFY_PERIOD_LUTEAL = False
LH_HINT_LEAD_DAYS = 7  # start hint this many days before the expected ovulation
LH_HINT_WINDOW_DAYS = 2  # ... and still send it up to this many days later (one missed daily run does not lose it)
TEMP_REMINDER_LOOKBACK_DAYS = 7
TEMP_REMINDER_MIN_LOGGED_DAYS = 3  # only remind people who log their temperature regularly
TEMP_REMINDER_DAYS_AFTER_OVULATION = 3
CYCLE_HINT_SHORT_DAYS = 21
# Household supplies vs. the next period: warn when a profile's period is predicted within SUPPLY_CHECK_LEAD_DAYS and a
# purchasable product's stock is below what the household typically used per period. "Per period" is read from the
# consumption log: usage days at most SUPPLY_USAGE_GAP_DAYS apart form one period; the average of the last
# SUPPLY_USAGE_MAX_PERIODS finished ones counts, but only with at least SUPPLY_USAGE_MIN_PERIODS of them.
SUPPLY_CHECK_LEAD_DAYS = 7
SUPPLY_USAGE_GAP_DAYS = 7
SUPPLY_USAGE_MIN_PERIODS = 2
SUPPLY_USAGE_MAX_PERIODS = 3
CYCLE_HINT_LONG_DAYS = 38
CYCLE_HINT_DEVIATION_DAYS = 10
# Days since the pregnancy start at which the 2nd (14+0) and 3rd (28+0) trimester begin.
PREGNANCY_TRIMESTER_START_DAYS = (98, 196)
# Extra all-day events in the cycle calendar and the ICS feed (both off by default: the feed is shared by token, e.g. with a partner).
CONF_CALENDAR_PREGNANCY_EVENTS = "calendar_pregnancy_events"
DEFAULT_CALENDAR_PREGNANCY_EVENTS = False
CONF_CALENDAR_CONTRACEPTION_EVENTS = "calendar_contraception_events"
DEFAULT_CALENDAR_CONTRACEPTION_EVENTS = False
# Real logged periods (not only predictions) as events; shown for this many days back.
CONF_CALENDAR_LOGGED_PERIODS = "calendar_logged_periods"
DEFAULT_CALENDAR_LOGGED_PERIODS = False
CONF_CALENDAR_LUTEAL_FORECAST = "calendar_luteal_forecast"
DEFAULT_CALENDAR_LUTEAL_FORECAST = False
CONF_CALENDAR_OVULATION_EVENTS = "calendar_ovulation_events"
DEFAULT_CALENDAR_OVULATION_EVENTS = False
CALENDAR_LOGGED_PERIODS_LOOKBACK_DAYS = 365
# To-do item this many days before the running pill pack ends (needs a configured pack break, see pill_pack_end).
PILL_REFILL_LEAD_DAYS = 5
# "Remind me in 1 hour" button on the pill and evening log reminders (in-memory timer).
NOTIFY_ACTION_PILL_SNOOZE_PREFIX = "MCYCLE_PILL_SNOOZE_"
NOTIFY_ACTION_LOG_SNOOZE_PREFIX = "MCYCLE_LOG_SNOOZE_"
NOTIFY_SNOOZE_SECONDS = 3600
# Aktions-Button "Periode hat begonnen" in der Perioden-Erinnerung (nur
# mobile_app-Ziele): Action-ID = Prefix + entry_id, Event siehe Home-Assistant-
# Companion-App-Doku.
NOTIFY_ACTION_PERIOD_STARTED_PREFIX = "MCYCLE_PERIOD_STARTED_"
EVENT_MOBILE_APP_NOTIFICATION_ACTION = "mobile_app_notification_action"
# Tage ueber dem vorhergesagten Periodenstart, ab denen repairs.py::
# async_check_period_overdue einen rein informativen Hinweis erzeugt.
PERIOD_OVERDUE_DAYS = 7
# Zweites, optionales Benachrichtigungsziel (z.B. Partner-Handy), bekommt nur
# Termin-Meldungen (Periode/fruchtbares Fenster/Eisprung), nie Symptome oder
# Gesundheitsdaten - siehe __init__.py::_async_check_and_send_notifications.
# Wie CONF_NOTIFY_SERVICE nur in entry.options, bewusst NICHT in den
# kopierbaren Optionen (personenbezogen wie CONF_LINKED_PERSON_ENTITY_ID).
CONF_NOTIFY_PARTNER_SERVICE = "notify_partner_service"
# Aufeinanderfolgende Blutungstage ab denen repairs.py::async_check_period_prolonged
# einen rein informativen Hinweis erzeugt (>7 Tage gilt allgemein als auffaellig lang).
PERIOD_PROLONGED_DAYS = 8
# A positive pregnancy test logged within this many days raises the informational pregnancy-mode hint
# (repairs.py::async_check_pregnancy_test_hint) unless pregnancy mode is already on.
PREGNANCY_TEST_HINT_DAYS = 14

# A logged bleeding strength starts a new period only if no period day was recorded in the days before it;
# closer to the last period it counts as intermenstrual bleeding (the shortest plausible cycle is ~21 days).
NEW_PERIOD_MIN_GAP_DAYS = 14
# Luteal phase lengths (days) outside this range are treated as a misdetected temperature rise and ignored.
LUTEAL_PHASE_PLAUSIBLE_DAYS = (5, 25)
# Days from the first positive LH test to the temperature rise outside this range are ignored (misread rise or test).
LH_TEMP_LAG_PLAUSIBLE_DAYS = (-3, 7)
# Completed cycles used for the look-back prediction accuracy.
PREDICTION_ACCURACY_CYCLES = 6
# Months since the last logged gynecologist/pap-smear appointment after which repairs.py::async_check_checkup_overdue hints at a routine checkup (0 = off).
CONF_CHECKUP_INTERVAL_MONTHS = "checkup_interval_months"
DEFAULT_CHECKUP_INTERVAL_MONTHS = 12
CHECKUP_INTERVAL_MONTHS_MAX = 60
CHECKUP_APPOINTMENT_TYPES = frozenset({"gynecologist", "pap_smear"})
NOTIFY_LEAD_DAYS_MAX = 7

# HA-Idee 1 (weitere Ideen, 15.09.2026): Basaltemperatur-Eingabe ueber den
# Service log_symptoms/add_symptom war bislang stur Celsius-only (Werte
# ausserhalb 30-45 wurden hart abgelehnt, auch wenn es sich um eine gueltige
# Fahrenheit-Ablesung handelte, z. B. 98.6). Dieses Options-Flow-Feld steuert
# NUR die Interpretation/Validierung des eingehenden basal_temp-Werts bei
# diesem einen Service-Call - gespeichert wird (wie bisher) durchgaengig in
# Celsius, damit Sensor (sensor.py::MenstruationBasalTempSensor, bereits
# device_class=temperature -> HA rechnet fuer die Anzeige ohnehin automatisch
# in die vom HA-Server konfigurierte Einheit um), Statistiken und
# NFP-Auswertung unveraendert weiterarbeiten koennen.
CONF_TEMPERATURE_UNIT = "temperature_unit"
TEMPERATURE_UNIT_CELSIUS = "celsius"
TEMPERATURE_UNIT_FAHRENHEIT = "fahrenheit"
TEMPERATURE_UNITS = [TEMPERATURE_UNIT_CELSIUS, TEMPERATURE_UNIT_FAHRENHEIT]
DEFAULT_TEMPERATURE_UNIT = TEMPERATURE_UNIT_CELSIUS

# Default widget visibility keys and their defaults (all enabled by default)
DASHBOARD_WIDGET_KEYS: list[str] = [
    "quick_log",
    "today_status",
    "upcoming_window",
    "reminders",
    "progress",
]

DEFAULT_DASHBOARD_ENABLED: bool = False
# Default true (anders als das Dashboard) - die Kalender-Entity existierte
# bislang immer, dieser Schalter soll ein bewusstes Abschalten ermoeglichen,
# nicht das bisherige Verhalten fuer alle bestehenden Installationen aendern.
DEFAULT_CALENDAR_ENABLED: bool = True
DEFAULT_DASHBOARD_DISCREET_MODE: bool = True
DEFAULT_DASHBOARD_WIDGETS: dict[str, bool] = {key: True for key in DASHBOARD_WIDGET_KEYS}

ONBOARDING_STAGE_PRE_MENARCHE = "pre_menarche"
ONBOARDING_STAGE_EARLY_MENARCHE = "early_menarche"
ONBOARDING_STAGE_ESTABLISHED_CYCLE = "established_cycle"
ONBOARDING_STAGES = [
    ONBOARDING_STAGE_PRE_MENARCHE,
    ONBOARDING_STAGE_EARLY_MENARCHE,
    ONBOARDING_STAGE_ESTABLISHED_CYCLE,
]
DEFAULT_ONBOARDING_STAGE = ONBOARDING_STAGE_ESTABLISHED_CYCLE

# Sichtbarkeitsstufen fuer CONF_VISIBILITY_LEVEL/ATTR_VISIBILITY_LEVEL, siehe
# Kommentar dort. "full" (Standard, unveraendertes bisheriges Verhalten) -
# alle Attribute wie gehabt. "status_only" - nur grobe Vorhersage-nahe Werte
# (naechste Periode/aktuelle Phase), keine Symptom-/Gesundheitsdetails.
# "private" - praktisch nichts ausser der Tatsache, dass das Profil existiert.
VISIBILITY_LEVEL_FULL = "full"
VISIBILITY_LEVEL_STATUS_ONLY = "status_only"
VISIBILITY_LEVEL_PRIVATE = "private"
VISIBILITY_LEVELS = [
    VISIBILITY_LEVEL_FULL,
    VISIBILITY_LEVEL_STATUS_ONLY,
    VISIBILITY_LEVEL_PRIVATE,
]
DEFAULT_VISIBILITY_LEVEL = VISIBILITY_LEVEL_FULL

DEFAULT_NAME = "Menstruation"
DEFAULT_PERIOD_DURATION_DAYS = 5
DEFAULT_CYCLE_LENGTH = 28
DEFAULT_NUM_PREDICTIONS = 6
MAX_NUM_PREDICTIONS = 12
CYCLE_LENGTH_OVERRIDE_MIN = 20
CYCLE_LENGTH_OVERRIDE_MAX = 38
DEFAULT_NFP_ANALYSIS_MODE = "hybrid"
NFP_ANALYSIS_MODES = ["hybrid", "strict"]

ATTR_HISTORY = "history"
ATTR_SYMPTOM_HISTORY = "symptom_history"
ATTR_PRODUCT_USAGE = "product_usage"
ATTR_GROUPED_STARTS = "grouped_starts"
ATTR_BLEEDING_BLOCKS = "bleeding_blocks"
ATTR_NEXT_PREDICTED_START = "next_predicted_start"
ATTR_PREDICTED_CYCLE_STARTS = "predicted_cycle_starts"
ATTR_AVG_CYCLE_LENGTH = "avg_cycle_length"
ATTR_FERTILE_WINDOW_START = "fertile_window_start"
ATTR_FERTILE_WINDOW_END = "fertile_window_end"
ATTR_OVULATION_DAY = "ovulation_day"
ATTR_DAYS_UNTIL_NEXT_START = "days_until_next_start"
ATTR_PERIOD_DURATION_DAYS = "period_duration_days"
ATTR_IS_PREGNANT = "is_pregnant"
ATTR_PREGNANCY_START_DATE = "pregnancy_start_date"
ATTR_WEEKS_PREGNANT = "weeks_pregnant"
ATTR_DUE_DATE = "due_date"
ATTR_PREGNANCY_DATA = "pregnancy_data"
ATTR_PREGNANCY_HIGH_RISK = "pregnancy_high_risk"
ATTR_PREGNANCY_RISK_NOTES = "pregnancy_risk_notes"
ATTR_BIRTH_DATE = "birth_date"
ATTR_AWAITING_MENARCHE = "awaiting_menarche"
ATTR_ESTIMATED_MENARCHE_DATE = "estimated_menarche_date"
ATTR_DAYS_UNTIL_MENARCHE = "days_until_menarche"
ATTR_MENARCHE_ESTIMATE_SOURCE = "menarche_estimate_source"
ATTR_MENARCHE_ESTIMATE_SIGN = "menarche_estimate_sign"
ATTR_MENARCHE_ESTIMATE_CORROBORATED = "menarche_estimate_corroborated"
ATTR_MENARCHE_ESTIMATE_ANCHOR_DATE = "menarche_estimate_anchor_date"
ATTR_AGE_AT_TRACKING = "age_at_tracking"
ATTR_FAMILY_MENARCHE_AGE = "family_menarche_age"
ATTR_PRE_MENARCHE_DATA = "pre_menarche_data"
ATTR_MENOPAUSE_DATA = "menopause_data"
ATTR_IS_POSTPARTUM = "is_postpartum"
ATTR_POSTPARTUM_DATA = "postpartum_data"
ATTR_POSTPARTUM_DURATION = "postpartum_duration"
ATTR_NFP_ANALYSIS = "nfp_analysis"
ATTR_PERIOD_FORECAST = "period_forecast"
ATTR_FERTILITY_FORECAST = "fertility_forecast"
ATTR_PREDICTION_DAY_CONFIDENCE = "prediction_day_confidence"
ATTR_ONBOARDING_STAGE = "onboarding_stage"
ATTR_ONBOARDING_STAGE_EFFECTIVE = "onboarding_stage_effective"
ATTR_LEARNING_PHASE = "learning_phase"
ATTR_PREDICTION_GATING = "prediction_gating"
ATTR_VISIBILITY_LEVEL = "visibility_level"
# Feature-Wunsch 08.09.2026 (verknuepfte Home-Assistant-Person/Profilbild),
# siehe CONF_LINKED_PERSON_ENTITY_ID oben.
ATTR_LINKED_PERSON_ENTITY_ID = "linked_person_entity_id"
ATTR_PROFILE_PICTURE = "profile_picture"
# Wettbewerbs-Recherche ("weitere ideen?", 02.10.2026, u.a. Natural Cycles/
# Oura-Wearable-Integration): optionale Verknuepfung mit einem bestehenden
# HA-Temperatursensor (z.B. ein smartes Thermometer), damit basal_temp nicht
# jeden Morgen manuell per Service eingetragen werden muss. Wie
# CONF_LINKED_PERSON_ENTITY_ID nur in entry.options gespeichert, kein
# eigener Runtime-/Storage-Wert - siehe __init__.py::
# _async_import_basal_temp_from_linked_sensor fuer die taegliche Abfrage.
CONF_BASAL_TEMP_SENSOR_ENTITY_ID = "basal_temp_sensor_entity_id"
# HA-Idee 5/6 ("weitere Ideen?", 27.09.2026): aktuelle Zyklusphase samt
# generischem Tipp sowie ein zusammenfassender Wellness-Score, siehe
# model.py::current_cycle_phase()/cycle_wellness_score() und die
# Sichtbarkeitsfilterung in sensor.py.
ATTR_CYCLE_PHASE = "cycle_phase"
ATTR_CYCLE_PHASE_TIP = "cycle_phase_tip"
ATTR_WELLNESS_SCORE = "wellness_score"

SERVICE_ADD_CYCLE_START = "add_cycle_start"
SERVICE_REMOVE_CYCLE_START = "remove_cycle_start"
SERVICE_SET_CYCLE_HISTORY = "set_cycle_history"
SERVICE_SET_PERIOD_DURATION = "set_period_duration"
SERVICE_ERASE_ALL_HISTORY = "erase_all_history"
SERVICE_EXPORT_HISTORY = "export_history"
# HA-Idee 4 (weitere Ideen, 15.09.2026): im Unterschied zu SERVICE_EXPORT_HISTORY
# (nur Zyklus-Start-Tage EINES Profils, CSV/TXT) sichert dieser Service ALLE
# Profile mit ihrem kompletten Storage-Stand (Symptome, Produktverbrauch,
# Schwangerschafts-/Menarche-/Menopause-/Sonderzyklus-Daten, ...) in einer
# einzigen JSON-Datei - fuer ein echtes Backup, nicht nur einen Teilauszug.
SERVICE_EXPORT_FULL_BACKUP = "export_full_backup"
# HA-Idee 4 (weitere Ideen, 15.09.2026, zweite Runde): expliziter
# Schema-Versions-Marker im Backup-JSON, damit ein spaeterer Strukturwechsel
# von import_full_backup erkannt und bewusst behandelt werden kann - statt
# ihn erst einzufuehren, wenn schon unversionierte Backup-Dateien im Umlauf
# sind und mehrdeutig zu interpretieren waeren.
BACKUP_FORMAT_VERSION = 1
# HA-Idee 6 (weitere Ideen, 15.09.2026): das bewusst zurueckgestellte
# Restore-Gegenstueck zu SERVICE_EXPORT_FULL_BACKUP. Nur fuer bereits
# konfigurierte Profile (kein Anlegen neuer Config-Entries per Service),
# "merge" fuellt nur leere Felder auf, "overwrite" ersetzt vollstaendig und
# verlangt eine explizite Bestaetigung, siehe __init__.py::
# _async_handle_import_full_backup.
SERVICE_IMPORT_FULL_BACKUP = "import_full_backup"
# Neue Idee (23.09.2026, "weitere Ideen die nicht auf der Roadmap
# stehen?"): reiner Lese-/Report-Service, der den Storage-Stand aller
# geladenen Profile auf Inkonsistenzen prueft (u.a. genau die Bug-Klasse,
# die am 15.09.2026 mit visibility_level real aufgetreten ist - stille
# Ruecksetzung durch eine schmale Speicher-Methode, die ein Feld beim
# Roundtrip durch async_save() nicht durchreicht). Veraendert nichts,
# siehe __init__.py::_async_handle_repair_storage.
SERVICE_REPAIR_STORAGE = "repair_storage"
SERVICE_FIELD_MODE = "mode"
SERVICE_FIELD_CONFIRM = "confirm"
IMPORT_FULL_BACKUP_MODES = ["merge", "overwrite"]
DEFAULT_IMPORT_FULL_BACKUP_MODE = "merge"
# HA-Idee 7 (weitere Ideen, 15.09.2026): im Unterschied zu
# SERVICE_SET_CYCLE_HISTORY (ersetzt die komplette Historie, verlangt saubere
# ISO-Daten, kein Parsing) ist dieser Service additiv (bestehende Daten
# bleiben erhalten) und toleriert ein paar gaengige Datumsformate aus
# Fremd-App-Exporten - fuer den Umstieg von einer anderen Tracking-App.
SERVICE_IMPORT_CYCLE_HISTORY = "import_cycle_history"
SERVICE_FIELD_DATE_FORMAT = "date_format"
IMPORT_DATE_FORMATS = ["auto", "dmy", "mdy"]
DEFAULT_IMPORT_DATE_FORMAT = "auto"
SERVICE_REFRESH_CYCLE_MODEL = "refresh_cycle_model"
SERVICE_SEND_TEST_NOTIFICATION = "send_test_notification"
SERVICE_LOG_PRODUCT_USAGE = "log_product_usage"
SERVICE_REIMPORT_BASAL_TEMP_STATS = "reimport_basal_temp_statistics"
SERVICE_MANAGE_HOUSEHOLD_INVENTORY = "manage_household_inventory"
SERVICE_ADD_SYMPTOM = "add_symptom"
SERVICE_REMOVE_SYMPTOM = "remove_symptom"
SERVICE_GET_SYMPTOM = "get_symptom"
SERVICE_GET_FULL_HISTORY = "get_full_history"
SERVICE_GET_CYCLE_PREDICTIONS = "get_cycle_predictions"
# HA-Idee 6 ("weitere Ideen?", 25.09.2026): read-only, like
# get_cycle_predictions/repair_storage above - compares the current,
# still-ongoing cycle against the recent average rather than requiring
# an external client to pull the full history and recompute that itself.
SERVICE_COMPARE_CURRENT_CYCLE = "compare_current_cycle"
# Read-only summary of the last completed cycle (length, period/pain days, top symptoms).
SERVICE_GET_LAST_CYCLE_SUMMARY = "get_last_cycle_summary"
SERVICE_CONFIRM_CONTRACEPTION_RENEWAL = "confirm_contraception_renewal"
SERVICE_CREATE_PERIODS_FROM_BLEEDING = "create_periods_from_bleeding"
# HA-Idee 4 ("weitere Ideen?", 27.09.2026): read-only, household-wide (not
# per-profile, like repair_storage/export_full_backup above) - one call
# across every currently loaded profile instead of a client having to call
# get_cycle_predictions once per profile and merge the results itself.
SERVICE_GET_HOUSEHOLD_SUMMARY = "get_household_summary"
SERVICE_SET_PREGNANCY_MODE = "set_pregnancy_mode"
SERVICE_UPDATE_PREGNANCY_DATE = "update_pregnancy_date"
SERVICE_SET_MENARCHE_MODE = "set_menarche_mode"
SERVICE_UPDATE_MENARCHE_DATE = "update_menarche_date"
SERVICE_LOG_FIRST_PERIOD = "log_first_period"
SERVICE_GET_MENARCHE_INFO = "get_menarche_info"
SERVICE_ADD_PRE_MENARCHE_SIGN = "add_pre_menarche_sign"
SERVICE_REMOVE_PRE_MENARCHE_SIGN = "remove_pre_menarche_sign"
SERVICE_SET_MENOPAUSE_MODE = "set_menopause_mode"
SERVICE_UPDATE_MENOPAUSE_DATE = "update_menopause_date"
SERVICE_SAVE_TIMER_STATE = "save_timer_state"
SERVICE_EXPORT_DOCTOR_REPORT = "export_doctor_report"
SERVICE_EXPORT_WALL_CALENDAR = "export_wall_calendar"
SERVICE_FIELD_YEAR = "year"
SERVICE_FIELD_TITLE = "title"
SERVICE_SET_PROFILE_VISIBILITY = "set_profile_visibility"
SERVICE_IMPORT_SYMPTOM_HISTORY = "import_symptom_history"
# Wunsch 01.10.2026: server-side counterpart to the dashboard panel's
# localStorage prefs cache, so widget/category settings sync across devices
# instead of being stuck to one browser.
SERVICE_GET_DASHBOARD_PREFS = "get_dashboard_prefs"
SERVICE_SAVE_DASHBOARD_PREFS = "save_dashboard_prefs"

SERVICE_FIELD_DATE = "date"
SERVICE_FIELD_DATES = "dates"
SERVICE_FIELD_ENTRIES = "entries"
SERVICE_FIELD_DAYS = "days"
SERVICE_FIELD_ERASE_ALL = "erase_all"
SERVICE_FIELD_FORMAT = "format"
SERVICE_FIELD_FILENAME = "filename"
SERVICE_FIELD_PROFILE = "profile"
SERVICE_FIELD_ENTRY_ID = "entry_id"
SERVICE_FIELD_ENTITY_ID = "entity_id"
SERVICE_FIELD_SYMPTOM_DATA = "symptom_data"
SERVICE_FIELD_PREFS = "prefs"
SERVICE_FIELD_PRODUCT = "product"
SERVICE_FIELD_QUANTITY = "quantity"
SERVICE_FIELD_ACTION = "action"
SERVICE_FIELD_IS_PREGNANT = "is_pregnant"
SERVICE_FIELD_PREGNANCY_START_DATE = "pregnancy_start_date"
SERVICE_FIELD_ESTIMATED_MENARCHE_DATE = "estimated_menarche_date"
SERVICE_FIELD_FAMILY_MENARCHE_AGE = "family_menarche_age"
SERVICE_FIELD_PRE_MENARCHE_SIGN = "pre_menarche_sign"
SERVICE_FIELD_TANNER_STAGE = "tanner_stage"
SERVICE_FIELD_IS_MENOPAUSE = "is_menopause"
SERVICE_FIELD_MENOPAUSE_START_DATE = "menopause_start_date"
SERVICE_FIELD_INVENTORY_ACTION = "inventory_action"
SERVICE_FIELD_WARNING_THRESHOLD = "warning_threshold"
SERVICE_FIELD_CRITICAL_THRESHOLD = "critical_threshold"
SERVICE_FIELD_MEMBER = "member"
SERVICE_FIELD_DAYS_BACK = "days_back"
SERVICE_FIELD_FUTURE_CYCLES = "future_cycles"
SERVICE_FIELD_PATIENT_NAME = "patient_name"
SERVICE_FIELD_PATIENT_BIRTHDATE = "patient_birthdate"
SERVICE_FIELD_LANGUAGE = "language"
SERVICE_FIELD_STYLE = "style"
# Languages the doctor report is available in.
DOCTOR_REPORT_LANGUAGES = ("de", "en", "es", "fr", "pl", "sv")
SERVICE_FIELD_VISIBILITY_LEVEL = "level"
SERVICE_FIELD_REVERT_AFTER_MINUTES = "revert_after_minutes"
# noncycle_data key: {"at": ISO time, "level": level to restore} while a temporary visibility change is pending.
NONCYCLE_VISIBILITY_REVERT = "visibility_revert"
# HA-Idee ("weitere neue Ideen", 29.09.2026): optionale HA-Area-Zuordnung
# fuer Haushaltsbestand-Verbrauchsereignisse.
SERVICE_FIELD_AREA_ID = "area_id"
SERVICE_FIELD_ENABLED = "enabled"

SIGNAL_HISTORY_UPDATED = "menstruation_cycle_history_updated"


def history_signal_applies(entry_id: str, entry_ids=None, sensors_follow: bool = False, *, sensor: bool = False) -> bool:
    """Whether an entity of ``entry_id`` should react to SIGNAL_HISTORY_UPDATED.

    Payload: ``entry_ids`` = the profiles that changed (None = all, as options saves
    send it); ``sensors_follow`` = the sender refreshes the sensor entities itself
    (blocking ``update_entity``), so sensors skip the signal instead of updating twice.
    """
    if sensor and sensors_follow:
        return False
    return entry_ids is None or entry_id in entry_ids

# ICS / iCalendar feed
# Frenck review (hacs/default#9845): the feed URL carries the secret token, so
# it is NOT published as a state attribute any more (recorder/logbook/templates
# would hand it to every user). The feed is opt-in per profile and its URL is
# only delivered to admins through a websocket command.
CONF_ICS_FEED_ENABLED = "ics_feed_enabled"
DEFAULT_ICS_FEED_ENABLED: bool = False
WS_TYPE_ICS_URL = f"{DOMAIN}/ics_url"
WS_TYPE_ICS_ROTATE = f"{DOMAIN}/rotate_ics_token"
WS_TYPE_ICS_ROTATE_PARTNER = f"{DOMAIN}/rotate_ics_partner_token"
# What the partner link of the ICS feed contains; the epoch is bumped to invalidate only that link.
CONF_ICS_PARTNER_CONTENT = "ics_partner_content"
ICS_PARTNER_CONTENT_OPTIONS = ["both", "fertile", "period"]
DEFAULT_ICS_PARTNER_CONTENT = "both"
CONF_ICS_PARTNER_EPOCH = "ics_partner_epoch"
ICS_TOKEN_KEY = "ics_token"
ICS_HORIZON_MONTHS_DEFAULT = 12
ICS_HORIZON_MONTHS_MAX = 24
# HA-Idee 6 (weitere Ideen, 15.09.2026): der ICS-Token ist ein dauerhaft
# gueltiges Bearer-Token in einer unauthentifizierten URL (Kalender-Apps
# fragen sie periodisch ab, ohne HA-Login) - je laenger es nie rotiert wurde,
# desto groesser das Risiko, dass eine laengst geteilte/alte URL noch
# funktioniert. ICS_TOKEN_CREATED_AT_KEY haelt fest, wann der aktuelle Token
# erzeugt/zuletzt rotiert wurde; ICS_TOKEN_STALE_DAYS ist die Schwelle, ab der
# repairs.py::async_check_stale_ics_token ein Repair-Issue anlegt.
ICS_TOKEN_CREATED_AT_KEY = "ics_token_created_at"
ICS_TOKEN_STALE_DAYS = 365

# Days before the computed due date at which
# repairs.py::async_check_hospital_bag_incomplete starts flagging a still-
# incomplete hospital-bag checklist (todo.py) - roughly the "pack your bag"
# guidance point (~week 36-37), not the due date itself, since packing early
# is the whole point of the reminder.
HOSPITAL_BAG_REMINDER_DAYS_BEFORE_DUE = 21

# Days after the computed due date at which
# repairs.py::async_check_pregnancy_overdue asks whether pregnancy mode should
# be ended (or postpartum started) - the week counter would otherwise keep
# growing indefinitely, as nothing else ends pregnancy mode automatically.
PREGNANCY_OVERDUE_REPAIR_DAYS = 14

# Score below which repairs.py::async_check_low_wellness_score raises a repair issue
WELLNESS_SCORE_LOW_THRESHOLD = 40

# Days without a new history/symptom entry before repairs.py::async_check_profile_inactive raises a repair issue
PROFILE_INACTIVITY_REMINDER_DAYS = 60

CYCLE_PATTERN_IRREGULARITY_THRESHOLD_DAYS = 9
# Average logged pain days per cycle above this suggests pain extending
# beyond the period itself - a pattern sometimes associated with
# endometriosis, again purely informational.
CYCLE_PATTERN_PAIN_DAYS_THRESHOLD = 8

STATE_PERIOD = "period"
STATE_FERTILE = "fertile"
STATE_PMS = "pms"
STATE_NEUTRAL = "neutral"
STATE_PREGNANT = "pregnant"
STATE_PRE_MENARCHE = "pre_menarche"
STATE_MENARCHE = "menarche"
STATE_MENOPAUSE = "menopause"
STATE_POSTPARTUM = "postpartum"
# Ueberschreibt den sonst berechneten Zustand (period/fertile/pms/...),
# solange CONF_VISIBILITY_LEVEL/ATTR_VISIBILITY_LEVEL == VISIBILITY_LEVEL_PRIVATE
# ist - sonst wuerde selbst der reine Entity-State (z. B. "period") schon
# verraten, was eigentlich verborgen bleiben soll. Siehe sensor.py::
# _filter_attributes_for_visibility.
STATE_PRIVATE = "private"

# Symptom field definitions
SYMPTOM_BLEEDING_STRENGTH = "bleeding_strength"
SYMPTOM_SPOTTING = "spotting"
SYMPTOM_DISCHARGE = "discharge"
SYMPTOM_INTERCOURSE = "intercourse"
SYMPTOM_PAIN = "pain"
# Pain strength of the day, whole number 0-10 (one value per day, optional next to the pain types).
SYMPTOM_PAIN_INTENSITY = "pain_intensity"
SYMPTOM_PAIN_INTENSITY_MAX = 10
SYMPTOM_BASAL_TEMP = "basal_temp"
SYMPTOM_HYGIENE = "hygiene"
SYMPTOM_TEST = "test"
SYMPTOM_CERVICAL_MUCUS = "cervical_mucus"
SYMPTOM_SMELL = "smell"
SYMPTOM_CLOTS = "clots"
SYMPTOM_CLOT_SIZE = "clot_size"
SYMPTOM_BLEEDING_TYPE = "bleeding_type"
SYMPTOM_CERVIX_POSITION = "cervix_position"
SYMPTOM_CERVIX_TEXTURE = "cervix_texture"
SYMPTOM_LIBIDO = "libido"
SYMPTOM_TRAINING_INTENSITY = "training_intensity"
SYMPTOM_PREGNANCY = "pregnancy_symptoms"
SYMPTOM_CONTRACEPTION_METHOD = "contraception_method"

# New symptom categories (03.09.2026, M-Cycle-App-Nachtrag Abschnitte
# 4.54-4.58, feature request inspired by the "Clue" app plus a follow-up
# request to also track nausea/digestion). All five are logged the same way
# as the existing fields above - one more key/value pair in the
# add_symptom `symptom_data` payload for a given date, validated generically
# against SYMPTOM_OPTIONS below (see _async_handle_add_symptom - no special
# per-field code needed there, list-vs-single is already handled generically).
SYMPTOM_VULVA_VAGINA = "vulva_vagina"
SYMPTOM_HOT_FLASHES = "hot_flashes"
SYMPTOM_URINARY = "urinary"
SYMPTOM_BREAST = "breast"
SYMPTOM_APPOINTMENTS = "appointments"
# Deliberately a NEW, general-purpose field, NOT reusing the existing
# SYMPTOM_PREGNANCY ("pregnancy_symptoms") "nausea" option even though the
# option name overlaps: pregnancy_symptoms is scoped to (suspected/confirmed)
# pregnancy tracking in the app's Pregnancy mode. This field is meant for
# everyday cycle tracking - noticing nausea (among other digestive symptoms)
# as a possible EARLY signal worth paying attention to (e.g. after
# unprotected sex, before any pregnancy is confirmed or even suspected), not
# as a pregnancy-mode-only symptom. Both fields can coexist independently.
SYMPTOM_DIGESTION = "digestion"
# vulva_vagina/urinary/breast/appointments/digestion are list fields
# (multiple simultaneous values per day possible, e.g. dryness AND soreness
# the same day) - see sensor.py's SYMPTOM_MULTI_VALUE_KEYS, extended to
# include these five. hot_flashes is a single intensity level per day, like
# bleeding_strength, so it is NOT in that list.

# Nachtrag (17.09.2026, "tote Checkboxen" im Menopause-Modus des Countdown-
# Timer-Cards): renderMenopauseSymptoms() dort zeigte sechs Symptom-
# Checkboxen an, von denen vier ("Nachtschweiß", "Schlafstörungen",
# "Reizbarkeit", "Gewichtszunahme") auf gar kein Backend-Feld abgebildet
# waren - Anklicken tat buchstäblich nichts, jeder Reload verlor den Stand.
# Wie schon bei urinary/appointments/digestion (03.09.2026-Nachtrag oben)
# als ein gemeinsames Listenfeld gebündelt, statt vier separate Ein-Options-
# Felder anzulegen. Die anderen beiden Checkboxen im selben Grid
# ("Hitzewallungen", "Trockenheit") nutzen weiterhin die bereits
# bestehenden Felder hot_flashes bzw. vulva_vagina:vaginal_dryness.
SYMPTOM_MENOPAUSE_EXTRA = "menopause_symptoms"

# weitere Ideen, 22.09.2026 ("Weitere Clue-Symptomkategorien: Haut, Energie,
# Schlafqualitaet" - Roadmap-Punkt 4.69): drei weitere, von der "Clue"-App
# inspirierte Kategorien, gleiches additive Muster wie die 03.09./17.09.2026-
# Batches oben. skin ist ein Listenfeld (mehrere gleichzeitige Hautzustaende
# an einem Tag sind plausibel, z.B. fettig UND Unreinheiten) - siehe
# sensor.py SYMPTOM_MULTI_VALUE_KEYS. energy_level/sleep_quality sind je ein
# einzelner Wert pro Tag (eine Graduierung, kein Mehrfachauswahl-Konzept),
# wie hot_flashes/bleeding_strength.
SYMPTOM_SKIN = "skin"
SYMPTOM_ENERGY_LEVEL = "energy_level"
SYMPTOM_SLEEP_QUALITY = "sleep_quality"

# weitere Ideen, 23.09.2026 ("Symptomkategorie 'Medikamente'" -
# Roadmap-Runde 28): Mehrfachauswahl-Listenfeld fuer haeufige
# Medikamente/Nahrungsergaenzungsmittel rund um den Zyklus - bewusst
# EIN fester Options-Katalog (wie skin/breast/etc.), NICHT die groessere,
# noch offene Idee 4.72 ("Medikamenten-/Nahrungsergaenzungsmittel-
# Tracker" mit freier Textliste + Erinnerungsfunktion) - diese Kategorie
# deckt nur die gaengigsten Faelle ab (Eisen/Folsaeure/Vitamin D/
# Magnesium/Schmerzmittel/Hormonpraeparat), 4.72 bleibt fuer freien Text
# offen auf der Roadmap. Mehrfachauswahl, da an einem Tag durchaus
# mehrere Praeparate gleichzeitig genommen werden (z.B. Folsaeure UND
# Eisen in der Schwangerschaft) - siehe sensor.py SYMPTOM_MULTI_VALUE_KEYS.
SYMPTOM_MEDICATION = "medication"

# Free-text symptom fields (03.09.2026, "Stimmungs-Schnellerfassung" /
# M-Cycle-App-Nachtrag Abschnitt 4.47): unlike every other SYMPTOM_* field
# above, these are NOT validated against a fixed SYMPTOM_OPTIONS list - a
# mood/note is inherently open text, not a picker choice. Discovered while
# implementing this: the dashboard frontend (menstruation-cycle-dashboard-
# panel.js, "Quick Log" card) already had text inputs for BOTH of these and
# even a "Pain & Mood Trend" chart widget referencing "mood", but the value
# was only ever kept in local scratch state and never actually included in
# the add_symptom service call - and even if it had been, the backend
# rejected the key outright with "Unknown symptom field '<key>'" (see
# _async_handle_add_symptom below), since neither key was ever added here.
# Both fixed together as one bug: dead-end UI plus a missing backend field.
SYMPTOM_MOOD = "mood"
SYMPTOM_NOTE = "note"
# Deliberately short for mood (a quick one-line tag, not a paragraph) and
# generous for note (a real free-text journal entry). Rejected outright
# rather than silently truncated in _async_handle_add_symptom below - a
# silent truncation would surprise whoever wrote the longer text.
SYMPTOM_MOOD_MAX_LENGTH = 100
SYMPTOM_NOTE_MAX_LENGTH = 2000

# Canonical symptom-category classification for "does this day have any
# logged value in category X" purposes (compute_symptom_correlation_insights
# in model.py, the symptom_variety badge in badges.py). Single source of
# truth - previously model.py duplicated a stale, hand-copied version of
# this list that fell out of sync with sensor.py's list as new categories
# were added over time (see the 25.09.2026 fix). mood/note are deliberately
# excluded - free text, not a fixed category. energy_level/sleep_quality/
# hot_flashes/bleeding_strength are single-value (one graduation per day);
# the rest are multi-value list fields (multiple simultaneous values per
# day are plausible, e.g. dryness AND soreness the same day).
SYMPTOM_MULTI_VALUE_KEYS = (
    SYMPTOM_PAIN,
    SYMPTOM_HYGIENE,
    SYMPTOM_TEST,
    SYMPTOM_VULVA_VAGINA,
    SYMPTOM_URINARY,
    SYMPTOM_BREAST,
    SYMPTOM_APPOINTMENTS,
    SYMPTOM_DIGESTION,
    SYMPTOM_PREGNANCY,
    SYMPTOM_MENOPAUSE_EXTRA,
    SYMPTOM_SKIN,
    SYMPTOM_MEDICATION,
)
SYMPTOM_SINGLE_VALUE_KEYS = (
    SYMPTOM_SPOTTING,
    SYMPTOM_DISCHARGE,
    SYMPTOM_INTERCOURSE,
    SYMPTOM_CERVICAL_MUCUS,
    SYMPTOM_BLEEDING_STRENGTH,
    SYMPTOM_HOT_FLASHES,
    SYMPTOM_ENERGY_LEVEL,
    SYMPTOM_SLEEP_QUALITY,
)

# Contraception methods and their properties. "none" means explicitly no
# contraception logged (distinct from never having logged anything at all).
CONTRACEPTION_METHOD_NONE = "none"
CONTRACEPTION_METHOD_PILL = "pill"
CONTRACEPTION_METHOD_HORMONAL_IUD = "hormonal_iud"
CONTRACEPTION_METHOD_COPPER_IUD = "copper_iud"
CONTRACEPTION_METHOD_IMPLANT = "implant"
CONTRACEPTION_METHOD_PATCH = "patch"
CONTRACEPTION_METHOD_RING = "ring"
CONTRACEPTION_METHOD_INJECTION = "injection"
CONTRACEPTION_METHOD_CONDOM = "condom"
# Added 16.09.2026 (M-Cycle iOS/macOS app icon parity - the app's own
# Assets.xcassets/buttons/ set includes a diaphragm icon that had no
# matching backend option here until now).
CONTRACEPTION_METHOD_DIAPHRAGM = "diaphragm"
CONTRACEPTION_METHOD_OTHER = "other"

CONTRACEPTION_METHODS = [
    CONTRACEPTION_METHOD_NONE,
    CONTRACEPTION_METHOD_PILL,
    CONTRACEPTION_METHOD_HORMONAL_IUD,
    CONTRACEPTION_METHOD_COPPER_IUD,
    CONTRACEPTION_METHOD_IMPLANT,
    CONTRACEPTION_METHOD_PATCH,
    CONTRACEPTION_METHOD_RING,
    CONTRACEPTION_METHOD_INJECTION,
    CONTRACEPTION_METHOD_CONDOM,
    CONTRACEPTION_METHOD_DIAPHRAGM,
    CONTRACEPTION_METHOD_OTHER,
]

# Hormonal methods suppress ovulation (or can), making cycle/fertility
# predictions built on the assumption of a natural cycle unreliable — the
# dashboard shows an accuracy warning while one of these is the current method.
CONTRACEPTION_HORMONAL_METHODS = frozenset({
    CONTRACEPTION_METHOD_PILL,
    CONTRACEPTION_METHOD_HORMONAL_IUD,
    CONTRACEPTION_METHOD_IMPLANT,
    CONTRACEPTION_METHOD_PATCH,
    CONTRACEPTION_METHOD_RING,
    CONTRACEPTION_METHOD_INJECTION,
})

# Methods with a fixed typical validity period, for the renewal reminder.
# Approximate, product/brand-dependent midpoint values — not medical advice,
# just a "you may want to check with your provider soon" nudge. Deliberately
# excludes pill/patch/ring/condom, which don't have a multi-month/year
# "replace this" concept in the same sense.
CONTRACEPTION_RENEWAL_MONTHS: dict[str, int] = {
    CONTRACEPTION_METHOD_HORMONAL_IUD: 60,   # ~5 years typical (varies 3-8 by product)
    CONTRACEPTION_METHOD_COPPER_IUD: 120,     # ~10 years typical (varies 5-10 by product)
    CONTRACEPTION_METHOD_IMPLANT: 36,         # 3 years
    CONTRACEPTION_METHOD_INJECTION: 3,        # 3 months
}
CONTRACEPTION_RENEWAL_REMINDER_LEAD_DAYS = 30
# Where a confirmed renewal ({"method": ..., "date": ...}) is kept (noncycle_data, so backups carry it).
NONCYCLE_CONTRACEPTION_RENEWED = "contraception_renewed"
# Cycle start (ISO) of the last cycle whose temperature rise fired EVENT_OVULATION_CONFIRMED (survives restarts).
NONCYCLE_OVULATION_CONFIRMED_CYCLE = "ovulation_confirmed_cycle"
# Patch and ring follow a fixed 28-day rhythm counted from the day a new pack/ring was started:
# patch = change on days 7, 14, remove on day 21, new patch on day 28; ring = remove on day 21, new ring on day 28.
CONTRACEPTION_RHYTHM_DAYS = 28
CONTRACEPTION_RHYTHM_EVENTS: dict[str, tuple[tuple[int, str], ...]] = {
    CONTRACEPTION_METHOD_PATCH: ((7, "patch_change"), (14, "patch_change"), (21, "patch_remove"), (28, "patch_new")),
    CONTRACEPTION_METHOD_RING: ((21, "ring_remove"), (28, "ring_insert")),
}
# Rhythm events that start a new pack: the "new pack started today" confirmation is offered on these.
CONTRACEPTION_RHYTHM_START_EVENTS = frozenset({"patch_new", "ring_insert"})

# Symptom options for reference (used in UI)
SYMPTOM_OPTIONS = {
    SYMPTOM_BLEEDING_STRENGTH: ["none", "light", "medium", "heavy", "very_heavy"],
    SYMPTOM_SPOTTING: ["red", "brown"],
    SYMPTOM_DISCHARGE: ["reddish", "brown", "white", "clear", "other"],
    SYMPTOM_INTERCOURSE: ["protected", "unprotected"],
    SYMPTOM_PAIN: ["mittelschmerz", "cramps", "tender_breasts", "headache", "migraine", "lower_back", "vulva"],
    SYMPTOM_HYGIENE: ["pad", "liner", "tampon", "cup", "period_underwear"],
    SYMPTOM_TEST: ["positive_ovulation", "negative_ovulation", "positive_pregnancy", "negative_pregnancy"],
    SYMPTOM_CERVICAL_MUCUS: ["keinen", "klebrig", "cremig", "fadenziehend", "untypisch"],
    SYMPTOM_SMELL: ["normal", "inconspicuous", "unpleasant", "fishy"],
    SYMPTOM_CLOTS: ["yes", "no"],
    SYMPTOM_CLOT_SIZE: ["small", "medium", "large"],
    SYMPTOM_BLEEDING_TYPE: ["continuous", "intermittent", "drops"],
    SYMPTOM_CERVIX_POSITION: ["cervix_high", "cervix_mid", "cervix_low"],
    SYMPTOM_CERVIX_TEXTURE: ["firm", "soft", "open"],
    SYMPTOM_LIBIDO: ["libido_low", "normal", "libido_high"],
    SYMPTOM_TRAINING_INTENSITY: ["training_light", "training_moderate", "training_intense"],
    SYMPTOM_PREGNANCY: ["nausea", "fatigue", "heartburn", "swelling", "headache", "back_pain"],
    SYMPTOM_CONTRACEPTION_METHOD: CONTRACEPTION_METHODS,
    SYMPTOM_VULVA_VAGINA: ["vaginal_dryness", "itching", "soreness"],
    SYMPTOM_HOT_FLASHES: ["none", "light", "moderate", "strong", "very_strong"],
    SYMPTOM_URINARY: ["frequent_urination", "burning", "leakage"],
    SYMPTOM_BREAST: ["ok", "nipple_discharge", "full_or_heavy", "swollen"],
    SYMPTOM_APPOINTMENTS: ["gynecologist", "pap_smear", "sti_test", "vaccination"],
    SYMPTOM_DIGESTION: ["nausea", "bloating", "constipation", "diarrhea"],
    SYMPTOM_MENOPAUSE_EXTRA: ["night_sweats", "sleep_disturbance", "irritability", "weight_gain"],
    SYMPTOM_SKIN: ["clear", "breakouts", "oily", "dry"],
    SYMPTOM_ENERGY_LEVEL: ["low", "normal", "high"],
    SYMPTOM_SLEEP_QUALITY: ["poor", "average", "good"],
    SYMPTOM_MEDICATION: ["iron", "folic_acid", "vitamin_d", "magnesium", "pain_relief", "hormone_therapy", "other"],
}

# Pre-Menarche Body Signs - Tanner Stages
PRE_MENARCHE_SIGN_PUBIC_HAIR = "pubic_hair_growth"
PRE_MENARCHE_SIGN_BREAST = "breast_development"
PRE_MENARCHE_SIGN_HEIGHT_SPURT = "height_spurt"
PRE_MENARCHE_SIGN_MOOD = "mood_changes"
PRE_MENARCHE_SIGN_ACNE = "acne"
PRE_MENARCHE_SIGN_BODY_ODOR = "body_odor"
PRE_MENARCHE_SIGN_DISCHARGE = "vaginal_discharge"

# Tanner Stages (1-5) - Medical Standard
TANNER_STAGE_1 = "stage_1"      # Pre-puberty / Vorpupertät
TANNER_STAGE_2 = "stage_2"      # Early puberty / Frühe Pubertät
TANNER_STAGE_3 = "stage_3"      # Mid puberty / Mittlere Pubertät
TANNER_STAGE_4 = "stage_4"      # Late puberty / Späte Pubertät
TANNER_STAGE_5 = "stage_5"      # Adult / Erwachsenenalter

# Pre-Menarche Sign Options
PRE_MENARCHE_SIGN_OPTIONS = {
    PRE_MENARCHE_SIGN_PUBIC_HAIR: [TANNER_STAGE_1, TANNER_STAGE_2, TANNER_STAGE_3, TANNER_STAGE_4, TANNER_STAGE_5],
    PRE_MENARCHE_SIGN_BREAST: [TANNER_STAGE_1, TANNER_STAGE_2, TANNER_STAGE_3, TANNER_STAGE_4, TANNER_STAGE_5],
    PRE_MENARCHE_SIGN_HEIGHT_SPURT: ["none", "slight", "moderate", "significant"],
    PRE_MENARCHE_SIGN_MOOD: ["stable", "mild_changes", "noticeable_changes", "significant_changes"],
    PRE_MENARCHE_SIGN_ACNE: ["none", "slight", "moderate", "severe"],
    PRE_MENARCHE_SIGN_BODY_ODOR: ["none", "slight", "moderate", "strong"],
    PRE_MENARCHE_SIGN_DISCHARGE: ["none", "clear", "white", "clear_to_white"],
}

# Default age ranges for menarche (varies by population)
DEFAULT_MENARCHE_AGE_MIN = 9
DEFAULT_MENARCHE_AGE_MAX = 16
DEFAULT_MENARCHE_AGE_TYPICAL = 12.5

# Maps each sensor's stable unique_id suffix to a function computing its
# "menstruation_"-prefixed suggested entity object_id from a profile's
# friendly_name. Shared between sensor.py (new entities) and repairs.py (the
# rename repair flow for existing entities) so both always agree on the target
# naming scheme — if they ever drifted apart, the repair flow could rename an
# entity to something that doesn't match what a fresh entity would get.
def menstruation_object_ids_for_profile(friendly_name: str) -> dict[str, str]:
    """Return {unique_id_suffix: suggested_object_id} for this integration's
    sensors, given a profile's friendly_name. Import homeassistant.util.slugify
    at the call site (kept out of const.py to avoid pulling in HA helpers here)."""
    from homeassistant.util import slugify

    slug = slugify(friendly_name)
    return {
        "_menstruation": f"menstruation_{slug}",
        "_period_products_today": f"menstruation_{slug}_products_today",
        "_basal_temp": f"menstruation_{slug}_basal_temp",
        # HA-Idee 3 (weitere Ideen, 15.09.2026): calendar.py's native calendar
        # entity, same naming scheme as everything else here.
        "_cycle_calendar": f"menstruation_{slug}_cycle",
        # Neue Idee (23.09.2026, "weitere Ideen die nicht auf der Roadmap
        # stehen?"): todo.py's Klinik-Tasche/Geburtsplan-Checkliste.
        "_hospital_bag": f"menstruation_{slug}_hospital_bag",
        # HA-Idee 6 ("weitere Ideen fuer Features?" 28.09.2026):
        # image.py's cycle-phase illustration entity.
        "_cycle_phase_image": f"menstruation_{slug}_cycle_phase",
        # HA-Idee ("weitere neue Ideen", 29.09.2026): sensor.py's dedizierte
        # naechster-Eisprung-Entity, gleiches Namensschema.
        "_next_ovulation": f"menstruation_{slug}_next_ovulation",
        # Length of the last completed cycle as a measurement sensor (long-term statistics).
        "_cycle_length": f"menstruation_{slug}_cycle_length",
        # event.py: mirrors the pill_taken / lh_positive / ovulation_confirmed bus events.
        "_cycle_events": f"menstruation_{slug}_cycle_events",
    }
