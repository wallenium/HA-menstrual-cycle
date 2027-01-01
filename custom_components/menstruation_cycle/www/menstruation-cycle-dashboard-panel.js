(() => {
  const PANEL_FALLBACK_EN = {
    save: 'Save',
    saving: 'Saving…',
    cancel: 'Cancel',
    none: 'None',
    unknown: 'Unknown',
    friendly_name: 'Friendly Name',
    onboarding_stage: 'Onboarding stage',
    cycle_day: 'Cycle Day',
    days_until_menarche: 'Days until menarche',
    dashboard_days_until_next: 'Days until next period',
    bleeding_strength: 'Bleeding',
    bleeding_none: 'None',
    bleeding_light: 'Light',
    bleeding_medium: 'Medium',
    bleeding_heavy: 'Heavy',
    pain: 'Pain',
    mood: 'Mood',
    notes: 'Notes',
    opt_cramps: 'Cramps',
    opt_headache: 'Headache',
    opt_lower_back: 'Lower Back',
    period_forecast_window: 'Window',
    period_forecast_confidence: 'Confidence',
    symptom_saved: 'Saved',
    symptom_save_error: 'Save failed',
    progress_empty_state: 'No progress',
    progress_section_title: 'Progress',
    ygs_rem_kit_check: 'Kit',
    ygs_rem_drink_water: 'Water',
    ygs_rem_rest_cue: 'Rest',
    dashboard_page_title: 'Cycle Dashboard',
    dashboard_entity_picker_aria: 'Select profile',
    dashboard_edit_mode: 'Edit dashboard',
    dashboard_done: 'Done',
    dashboard_discreet_mode: 'Discreet mode',
    dashboard_reset_preset: 'Reset to mode preset',
    dashboard_widget_quick_log: 'Quick Log',
    dashboard_widget_today_status: 'Today Status',
    dashboard_widget_upcoming_window: 'Upcoming Window',
    dashboard_widget_gauge_card: 'Gauge',
    dashboard_widget_calendar_card: 'Calendar',
    dashboard_widget_statistics_card: 'Statistics',
    dashboard_widget_cycle_history: 'Cycle History',
    dashboard_widget_pregnancy_prediction: 'Pregnancy Prediction',
    dashboard_not_enough_data: 'Not enough data yet.',
    dashboard_prediction_disclaimer: 'Estimation only — not medical advice.',
    dashboard_cycle_history_avg: 'Average',
    dashboard_cycle_history_length: 'Length (days)',
    dashboard_cycle_history_outlier: 'Outlier',
    dashboard_fertility_window: 'Fertile window',
    dashboard_fertility_ovulation: 'Est. ovulation',
    dashboard_fertility_confidence: 'Confidence',
    dashboard_today: 'Today',
    dashboard_widget_reminders: 'Reminders Summary',
    dashboard_widget_progress: 'Progress & Badges',
    dashboard_widget_my_info: 'My Info',
    dashboard_no_entity_selected: 'No profile selected.',
    dashboard_component_unavailable: 'Card component not loaded.',
    dashboard_label_state: 'State',
    dashboard_neutral_state: 'Current status',
    dashboard_discreet_note: 'Discreet mode note',
    dashboard_quick_log_note: 'Quick log note',
    dashboard_reminders_hint: 'Reminder hint',
    dashboard_not_set: 'Not set',
    dashboard_pronouns: 'Pronouns',
    dashboard_quick_log_no_changes: 'No changes',
    dashboard_saved: 'Dashboard layout saved.',
    dashboard_empty_state: 'All widgets are hidden.',
    dashboard_empty_state_hint: 'Open edit mode to show widgets or reset to defaults.',
    dashboard_widget_order_label: 'Widget order and visibility',
    dashboard_toggle_widget_aria: 'Toggle {widget} widget visibility',
    dashboard_move_up_aria: 'Move {widget} widget up',
    dashboard_move_down_aria: 'Move {widget} widget down',
    dashboard_drag_to_reorder: 'Drag to reorder',
    dashboard_last_updated: 'Last updated',
    dashboard_sensor_unavailable: 'Sensor currently unavailable',
    dashboard_sensor_unavailable_hint: 'The entity currently reports "unavailable" — this can happen briefly after a restart or while the integration is reloading. It usually resolves itself within a few seconds.',
    dashboard_discreet_quick_on_aria: 'Turn on discreet mode',
    dashboard_discreet_quick_off_aria: 'Turn off discreet mode',
    dashboard_next_period: 'Next period',
    dashboard_expected: 'expected',
    dashboard_in_days_prefix: 'in',
    dashboard_days_ago_prefix: 'ago',
    dashboard_ovulation_temp_confirmed: 'Temperature rise confirmed',
    dashboard_ovulation_calendar_based: 'calculated using the calendar method',
    dashboard_cycle_variability: 'Cycle variability',
    dashboard_regularity_high: 'very regular',
    dashboard_regularity_medium: 'regular',
    dashboard_regularity_low: 'irregular',
    dashboard_based_on_cycles: 'based on {n} cycles',
    dashboard_widget_cycle_phase_overview: 'Cycle Phase Overview',
    dashboard_save_aria: 'Save dashboard layout',
    dashboard_cancel_aria: 'Cancel dashboard edits',
    dashboard_reset_aria: 'Reset dashboard to mode defaults',
    dashboard_widget_phase_donut: 'Phase Distribution',
    dashboard_widget_basal_temp: 'Basal Temperature',
    dashboard_widget_symptom_heatmap: 'Symptom Heat Grid',
    dashboard_widget_anomaly_insights: 'Anomaly Insights',
    dashboard_widget_pain_mood_trend: 'Pain & Mood Trend',
    dashboard_widget_year_overview: 'Year Overview',
    dashboard_phase_donut_title: 'Typical phase distribution',
    dashboard_basal_temp_unit: '°C',
    dashboard_basal_temp_no_data: 'No temperature data recorded.',
    dashboard_temperature_rise: 'Temperature rise',
    dashboard_contraception_accuracy_warning: 'Hormonal contraception can suppress ovulation — cycle and fertility predictions are unreliable while active.',
    dashboard_contraception_renewal_due: 'Contraception method may need renewal soon',
    dashboard_contraception_pill_streak: 'Pill streak: {days} days in a row (last logged: {date})',
    dashboard_log_today: 'Log today',
    dashboard_cancel: 'Cancel',
    dashboard_save: 'Save',
    dashboard_close: 'Close',
    dashboard_quick_log_saved: 'Saved.',
    dashboard_quick_log_failed: 'Could not save.',
    dashboard_quick_log_loading: 'Loading, please try again in a moment…',
    pain_intensity_label: 'Pain strength (0–10)',
    dashboard_widget_chat_assistant: 'Cycle Q&A',
    dashboard_chat_fab_label: 'Cycle Q&A',
    dashboard_chat_medical_disclaimer: 'Not medical advice. For health concerns, please consult a doctor.',
    dashboard_chat_pregnant_today_yes: 'Today likely falls within your estimated fertile window.',
    dashboard_chat_pregnant_today_no: 'Today likely falls outside your estimated fertile window.',
    dashboard_widget_long_term_trend: 'Long-Term Trend',
    dashboard_trend_stable: 'Stable over the tracked period.',
    dashboard_trend_lengthening: 'Trending longer over the tracked period.',
    dashboard_trend_shortening: 'Trending shorter over the tracked period.',
    dashboard_chat_intro: 'Ask a simple question about your cycle. Runs entirely locally, no external AI.',
    dashboard_chat_placeholder: 'Type a question…',
    dashboard_chat_send: 'Ask',
    dashboard_chat_q_next_period: 'When is my next period?',
    dashboard_chat_q_cycle_length: 'How long is my cycle on average?',
    dashboard_chat_q_fertile: 'When is my fertile window?',
    dashboard_chat_q_phase: 'What phase am I in right now?',
    dashboard_chat_no_data: "I don't have enough data for that right now.",
    dashboard_chat_period_today: 'Your period is expected today.',
    dashboard_chat_period_overdue: 'Your period was expected on {date}.',
    dashboard_chat_period_in_days: 'Expected in {days} days, on {date}.',
    dashboard_chat_cycle_length: '{days} days on average.',
    dashboard_chat_fertile_window: 'Expected from {start} to {end}.',
    dashboard_chat_ovulation: 'Expected on {date}.',
    dashboard_chat_current_phase: "You're currently in the {phase} phase.",
    dashboard_chat_fallback: 'I couldn\u2019t match that. Try asking "What can you answer?" for an overview.',
    dashboard_chat_error: 'Something went wrong there. Feel free to try again.',
    dashboard_chat_q_help: 'What else can you answer?',
    dashboard_chat_help: "Here are some things I can help with:\n\n📅 Period: next/last, why late, duration, comparison to last one\n🔄 Cycle: length, cycle day, regularity, shortest/longest\n🌸 Fertility: window, ovulation, temperature curve, mucus/cervix interpretation\n📋 Symptoms: search for headaches, cramps, discharge, spotting, and more\n🤰 Life stages: pregnancy, menopause, postpartum, pre-menarche, contraception\n📖 General: term explanations, informational questions\n\nJust ask away — if something's unclear, I'll say so rather than guess.",
    dashboard_chat_far_future_caveat: '(The further out this is, the less certain this estimate is.)',
    dashboard_chat_period_in_range_yes: 'Yes, your period is expected to fall in that range, starting around {date}.',
    dashboard_chat_period_in_range_no: 'Not based on the current estimate — no period is expected in that range.',
    dashboard_chat_fertility_disclaimer: 'This is only a rough indication based on the estimated fertile window, not a reliable statement about actual risk — and not a substitute for contraception or medical guidance.',
    dashboard_chat_fertility_in_window: 'That day fell within your estimated fertile window.',
    dashboard_chat_fertility_outside_window: 'That day fell outside your estimated fertile window.',
    dashboard_chat_stock_enough: 'Should be enough — current stock: {stock}, typical usage per cycle: about {avg}.',
    dashboard_chat_stock_low: 'Might be tight — stock: {stock}, typical usage per cycle: about {avg}. Might be worth buying more {product}.',
    dashboard_chat_cycle_day: 'Today is cycle day {day}.',
    dashboard_chat_regularity: 'Your cycles are about {pct}% regular.',
    dashboard_chat_period_duration: 'Usually about {days} days.',
    dashboard_chat_last_period: 'Your last period started on {date}.',
    dashboard_chat_nfp_confirmed: 'Yes, confirmed on {date}.',
    dashboard_chat_nfp_not_confirmed: "Not yet — there's no confirmed temperature rise for this cycle so far.",
    dashboard_chat_badges: 'Your recent badges: {list}.',
    dashboard_chat_menopause_confirmed: 'Yes, officially confirmed (12 months without a period).',
    dashboard_chat_menopause_pending: 'Not officially confirmed yet — currently {months} months without a period recorded.',
    dashboard_chat_pregnancy_week: "You're currently in week {week}.",
    dashboard_chat_due_date: 'Due date: {date}.',
    dashboard_chat_contraception_method: 'Currently recorded: {method}.',
    dashboard_chat_contraception_renewal: 'Possible renewal: {date}.',
    dashboard_chat_late_reasons: 'Possible reasons include stress, changes in sleep/weight/exercise, illness, hormonal fluctuations — or pregnancy. Predictions are estimates with a margin of error, not a diagnosis.',
    dashboard_chat_not_actually_late: "Based on the current prediction, your period isn't overdue yet.",
    dashboard_chat_days_overdue: "It's currently {days} days overdue.",
    dashboard_chat_late_see_doctor: 'With a delay this long, it may be worth checking in with a doctor.',
    dashboard_chat_ovulation_today_or_past: 'Ovulation is expected today or has already passed.',
    dashboard_chat_ovulation_in_days: 'Expected in {days} days.',
    dashboard_chat_shortest_cycle: 'Your shortest recorded cycle lasted {days} days.',
    dashboard_chat_longest_cycle: 'Your longest recorded cycle lasted {days} days.',
    dashboard_chat_cycle_about_same: 'About as usual — no notable difference from your average.',
    dashboard_chat_cycle_longer: 'Longer than usual — about {days} days more than average.',
    dashboard_chat_cycle_shorter: 'Shorter than usual — about {days} days less than average.',
    dashboard_chat_postpartum_done: 'The usual postpartum period has already ended.',
    dashboard_chat_postpartum_remaining: 'About {days} days left.',
    dashboard_chat_pregnancy_test_guidance: "A test is usually reliable from the expected start of your period onward, some a few days earlier — check the specific test's package insert for details.",
    dashboard_chat_pregnancy_test_now: 'Your period is already expected — a test would be meaningful now.',
    dashboard_chat_pregnancy_test_wait: "Your period isn't expected for another {days} days — a test likely isn't reliable before then.",
    dashboard_chat_mucus_high: 'Clear, stretchy mucus ("egg-white" type) typically indicates high fertility — it usually appears shortly before ovulation.',
    dashboard_chat_mucus_medium: "Creamy mucus usually indicates moderate, rising fertility — ovulation is getting closer but usually isn't immediately imminent.",
    dashboard_chat_mucus_low: 'Sticky mucus usually indicates lower fertility — typical for the time after your period, before the fertile phase begins.',
    dashboard_chat_mucus_none: 'No noticeable mucus usually indicates low fertility — common right after your period or in the second half of the cycle.',
    dashboard_chat_mucus_caveat: 'Cervical mucus is only one of several NFP observation signs — combined with basal temperature, the assessment is far more reliable than on its own.',
    dashboard_chat_mucus_unclear: "I couldn't clearly match that description. Common categories: none/dry, sticky, creamy, or clear/stretchy (egg-white type).",
    dashboard_chat_symptom_search_none: "I didn't find any entries for that in this time range.",
    dashboard_chat_symptom_search_found: 'Yes, recorded on {count} days: {dates}.',
    dashboard_chat_intercourse_count: '{count} times recorded in this time range.',
    dashboard_chat_intercourse_last: 'Last recorded on {date}.',
    dashboard_chat_menarche_estimate: 'Estimated around {date}.',
    dashboard_chat_menarche_days: 'Expected in about {days} days.',
    dashboard_chat_cervix_high: 'High, soft, and/or open typically indicates high fertility — usually close to ovulation.',
    dashboard_chat_cervix_low: 'Low, firm, and/or closed typically indicates lower fertility.',
    dashboard_chat_cervix_unclear: "I couldn't clearly match that description. Common categories: high/soft/open (more fertile) or low/firm/closed (less fertile).",
    dashboard_chat_bleeding_about_same: 'About as usual — no clear difference from the period before.',
    dashboard_chat_bleeding_stronger: 'Stronger than the period before.',
    dashboard_chat_bleeding_weaker: 'Weaker than the period before.',
    dashboard_chat_discharge_none: 'Nothing unusual recorded in this time range.',
    dashboard_chat_discharge_found: 'Yes, recorded as unusual on {count} days: {dates}. If it persists, it may be worth seeing a doctor.',
    dashboard_chat_anomaly_regular: 'Nothing unusual — your cycle is about {pct}% regular.',
    dashboard_chat_anomaly_irregular: 'Your cycle currently shows lower regularity (about {pct}%) — check the Anomaly Insights card for details.',
    dashboard_chat_ovulation_test_last: 'Last on {date}.',
    dashboard_chat_pms_start: 'Expected around {date} — a rough estimate, not an exact prediction.',
    dashboard_chat_tracking_consistency: 'Recorded on {count} days so far this month.',
    dashboard_chat_correlation_none: "No clear connection has been found for that so far — either there isn't one, or there isn't enough data yet.",
    dashboard_chat_correlation_more: 'Yes — {symptom} occurs about {ratio}x more often in this phase than usual.',
    dashboard_chat_correlation_less: 'More rarely — {symptom} occurs about {ratio}x less often in this phase than usual.',
    dashboard_chat_training_count: '{count} times recorded in this time range.',
    dashboard_chat_spotting_none: "I didn't find any entries for that in this time range.",
    dashboard_chat_spotting_found: 'Yes, recorded on {count} days: {dates}.',
    dashboard_chat_day_lookup_none: "I didn't find an entry for that.",
    dashboard_chat_libido_none: "I didn't find any entries for that in this time range.",
    dashboard_chat_libido_found: 'Yes, recorded on {count} days: {dates}.',
    dashboard_chat_normal_cycle_info: 'A cycle is usually considered typical when it falls between 21 and 35 days, with the period itself lasting 2 to 7 days. Larger swings are normal in the first years after menarche and during perimenopause. If deviations are persistent and significant, it may be worth talking to a doctor.',
    dashboard_chat_pregnant_during_period_info: 'Unlikely, but not impossible — especially with short cycles or irregular ovulation, fertile days and the period can overlap in timing, and sperm can survive for several days.',
    dashboard_chat_day_one_info: 'Yes — the first day of actual bleeding (not spotting) counts as cycle day 1. This app counts it the same way.',
    dashboard_chat_prediction_accuracy_info: "Predictions are based on your past cycle history and get more reliable with more recorded cycles. They're estimates, not guarantees — they can be off, especially with irregular cycles or limited history.",
    dashboard_chat_underwear_wash_yes: 'Looks like it — only {available} clean ones left, threshold is {threshold}.',
    dashboard_chat_underwear_wash_no: 'Not yet needed — {available} clean ones available.',
    dashboard_bbt_last_days_prefix: 'Last',
    dashboard_bbt_subtitle_confirmed: 'Coverline per the 3-over-6 rule (confirmed)',
    dashboard_bbt_subtitle_pending: 'no 3-over-6 confirmation yet',
    dashboard_anomaly_regular: 'Regular cycle',
    dashboard_anomaly_irregular: 'Irregular pattern detected',
    dashboard_anomaly_short_cycle: 'Short cycle',
    dashboard_anomaly_long_cycle: 'Long cycle',
    dashboard_anomaly_consistency: 'Consistency',
    dashboard_anomaly_compare: 'Compare with the cycle before',
    dashboard_anomaly_compare_hidden: 'Show the card "Compare cycles" to see it.',
    dashboard_anomaly_outlier_long: 'Cycle from {date}: {days} days longer than usual ({len} instead of avg {avg})',
    dashboard_anomaly_outlier_short: 'Cycle from {date}: {days} days shorter than usual ({len} instead of avg {avg})',
    dashboard_anomaly_running_long: 'Current cycle: already {len} days, {days} days longer than usual (avg {avg})',
    dashboard_pain_no_data: 'No symptom data available.',
    dashboard_year_overview_title: 'Year at a glance',
    severity_info: 'Info',
    severity_alert: 'Alert',
    phase_menstruation: 'Menstruation',
    phase_follicular: 'Follicular',
    phase_luteal: 'Luteal',
    dashboard_widget_fetal_development: 'Fetal Development',
    dashboard_fetal_size_label: 'Size comparison',
    dashboard_menarche_estimate_from: 'Estimate based on',
    dashboard_menarche_estimate_generic: 'Rough estimate — becomes more precise once dated signs are logged',
    dashboard_menarche_estimate_age: 'Very rough estimate based on age — becomes more precise once signs are logged',
    dashboard_age_label: 'Age',
    dashboard_birth_date_hint: 'Add a birth date in the integration settings to show age and improve the pre-menarche estimate.',
    dashboard_high_risk_pregnancy: 'High-risk pregnancy',
    dashboard_high_risk_monitoring: 'Closer monitoring recommended',
    dashboard_high_risk_milestone_note: 'High-risk pregnancies usually involve additional, individually scheduled check-ups beyond the standard ones above — please coordinate with your care provider.',
    pregnancy_risk_notes: 'Notes',
    nfp_analysis: 'NFP',
    temperature_rise_day: 'Temperature rise',
    legend_cervix_peak: 'Cervical mucus peak detected',
    dashboard_calendar_tap_hint: 'Tap a day to mark or remove a period start.',
    dashboard_calendar_fallback_note: '(Full symptom logging — bleeding strength, pain, cervical mucus, and more — loads automatically once available.)',
    dashboard_last_period: 'Last period',
    dashboard_menopause_threshold: '12 months without a period',
    dashboard_days_since_last_period: 'Days since last period',
    dashboard_days_to_confirmed: 'Days until confirmed',
    dashboard_months_tracked: 'Months tracked',
    dashboard_menopause_confirmed: 'Confirmed',
    dashboard_perimenopause: 'Perimenopause',
    dashboard_widget_menopause_timeline: 'Menopause Timeline',
    dashboard_menopause_timeline_note: 'Milestones since your last logged period. Menopause is clinically considered confirmed after 12 months without a period.',
    milestone_last_period: 'Last period',
    milestone_3_months: '3 months',
    milestone_6_months: '6 months',
    milestone_9_months: '9 months',
    milestone_menopause_confirmed: '12 months — confirmed',
    dashboard_widget_symptom_insights: 'Symptom Insights',
    dashboard_symptom_insights_none: 'No strong patterns detected yet.',
    dashboard_symptom_today: 'Today ({phase}), logged more often: {symptoms}',
    dashboard_symptom_insight_more: '{symptom} is {ratio}x more frequent in the {phase} phase.',
    dashboard_symptom_insight_less: '{symptom} is less common in the {phase} phase ({ratio}x baseline).',
    dashboard_confidence_low: 'Low confidence',
    dashboard_confidence_medium: 'Medium confidence',
    dashboard_ics_subscribe: 'Subscribe to calendar',
    dashboard_ics_hint: '(as an iCal feed, e.g. for Google/Apple Calendar)',
    dashboard_ics_rotate: 'New feed URL',
    dashboard_ics_rotate_confirm: 'Create a new feed URL? The current one stops working immediately, and calendars subscribed to it must be subscribed again.',
    dashboard_ics_partner: 'Copy partner link (periods and fertile window only)',
    dashboard_ics_partner_copied: 'Copied',
    dashboard_ics_partner_rotate: 'New partner link',
    dashboard_ics_partner_rotate_confirm: 'Create a new partner link? The current one stops working immediately; the calendar feed link stays valid.',
    dashboard_ics_fetched_full: 'Feed last fetched: {when}',
    dashboard_ics_fetched_partner: 'Partner link last fetched: {when}',
    dashboard_widget_progress_badges: 'Progress',
    dashboard_badge_earned_on: 'Earned on',
    badge_first_entry: 'First entry logged',
    badge_cycles_3: '3 cycles logged',
    badge_cycles_6: '6 cycles logged',
    badge_consistent_logging: 'Consistent logging (30 days)',
    badge_pattern_emerging: 'Pattern emerging',
    badge_cycles_12: '12 cycles logged',
    badge_symptom_variety: 'Explored 5+ symptom categories',
    badge_nfp_confirmed_ovulation: 'NFP-confirmed ovulation',
    badge_insights_unlocked: 'Symptom insights unlocked',
    badge_temperature_tracker: 'Basal temperature tracked (10+ days in a cycle)',
    badge_doctor_report_exported: 'Doctor report exported',
    badge_profile_personalized: 'Profile personalized (birth date + family history)',
    badge_first_sign_logged: 'First body sign logged',
    badge_signs_explored: 'All body signs explored',
    dashboard_pain_frequency: 'Cycles with pain',
    dashboard_most_common: 'most common',
    dashboard_typical_bleeding: 'typical strength',
    dashboard_avg_basal_temp: 'Avg. basal temp.',
    dashboard_widget_product_usage: 'Product Usage',
    dashboard_stock: 'Stock',
    dashboard_today_short: 'Today',
    dashboard_this_cycle: 'This cycle',
    dashboard_avg_short: 'Avg.',
    dashboard_stock_hint: 'Stock from the household inventory (shared across all profiles).',
    dashboard_product_add_one: 'Log {product} (+1)',
    dashboard_product_tap_hint: 'Tap + to log today\u2019s usage with a real count.',
    trimester_label: 'Trimester',
    dashboard_weeks_remaining: '{n} weeks remaining',
    family_menarche_age: 'Family menarche age',
    dashboard_period_day_label: 'Period',
    dashboard_learning_phase: 'Learning phase — predictions are still rough, they get more precise with more logged cycles.',
    dashboard_learning_phase_progress: 'Learning phase — {have} of {need} cycles logged for more reliable predictions.',
    dashboard_missing_title: 'What would improve the forecast',
    dashboard_missing_more_cycles: '{n} more finished cycle(s) make the forecast more reliable.',
    dashboard_missing_irregular: 'Your cycle lengths vary a lot, so the forecast stays a rough range.',
    dashboard_missing_more_logs: 'Log {n} more day(s) (symptoms, temperature or a note) within the last 4 months.',
    dashboard_missing_log_temperature: 'Log your morning temperature to confirm ovulation.',
    dashboard_missing_luteal_needs_cycles: '{n} more cycle(s) with a confirmed temperature rise unlock your own luteal-phase forecast.',
    dashboard_calendar_loading: 'Loading…',
    dashboard_card_unavailable: 'Card unavailable — please check that the resource is correctly registered in Home Assistant (HACS redownload, clear browser cache).',
    dashboard_past_fertile_disclaimer: 'Fertile windows outside the current cycle are estimated (calendar method), not measured or guaranteed values.',
    dashboard_year_prev: 'Previous year',
    dashboard_year_next: 'Next year',
    dashboard_days_short: 'd',
    dashboard_menarche_checklist_hint: 'Tap to log a sign. Feeds automatically into the estimate above.',
    remove: 'Remove',
    opt_stage_1: 'Stage 1',
    opt_stage_2: 'Stage 2',
    opt_stage_3: 'Stage 3',
    opt_stage_4: 'Stage 4',
    opt_stage_5: 'Stage 5',
    opt_slight: 'Slight',
    opt_moderate: 'Moderate',
    opt_significant: 'Significant',
    opt_severe: 'Severe',
    opt_strong: 'Strong',
    opt_stable: 'Stable',
    opt_mild_changes: 'Mild changes',
    opt_noticeable_changes: 'Noticeable changes',
    opt_significant_changes: 'Significant changes',
    opt_clear_to_white: 'Clear to white',
    opt_none: 'None',
    pre_menarche_desc_pubic_hair_growth_stage_1: 'No pubic hair visible yet (pre-pubertal).',
    pre_menarche_desc_pubic_hair_growth_stage_2: 'A few sparse, fine, slightly curled hairs, mainly along the labia.',
    pre_menarche_desc_pubic_hair_growth_stage_3: 'Hair becomes darker and coarser, spreading over the pubic mound.',
    pre_menarche_desc_pubic_hair_growth_stage_4: 'Adult-like hair, but not yet reaching the inner thighs.',
    pre_menarche_desc_pubic_hair_growth_stage_5: 'Adult pattern, spreading onto the inner thighs.',
    pre_menarche_desc_breast_development_stage_1: 'No visible breast development yet (pre-pubertal, flat).',
    pre_menarche_desc_breast_development_stage_2: 'Bud stage — a small raised mound, areola starts to widen.',
    pre_menarche_desc_breast_development_stage_3: 'Breast and areola continue enlarging, without a separate contour yet.',
    pre_menarche_desc_breast_development_stage_4: 'Areola and nipple form a second, raised mound above the breast.',
    pre_menarche_desc_breast_development_stage_5: 'Mature stage — areola settles back into the overall breast contour.',
    dashboard_pain_type_singular: 'pain type',
    dashboard_pain_type_plural: 'pain types',
    dashboard_pain_types_count: 'Number of pain types',
    dashboard_widget_inventory_card: 'Product Inventory',
    dashboard_widget_timer_card: 'Timer',
    dashboard_widget_pill_card: 'Pill pack',
    dashboard_animations: 'Animations',
    dashboard_edit_hint: 'Drag cards to move them, drag the lower right corner to resize, ✕ hides a card. Arrow keys also work on a selected card.',
    dashboard_hide_widget_aria: 'Hide {widget}',
    dashboard_show_widget_aria: 'Show {widget}',
    dashboard_hidden_widgets: 'Hidden widgets',
    dashboard_hidden_widgets_none: 'No hidden widgets.',
    dashboard_toggle_widget_aria: 'Show or hide the content of {widget}',
    dashboard_chart_range: 'Chart period',
    dashboard_range_auto: 'Default',
    dashboard_range_all: 'All',
    dashboard_todo_temp: 'Take temperature',
    dashboard_todo_lh: 'LH test',
    dashboard_todo_pill: 'Pill taken',
    dashboard_todo_stock: 'Low stock: {products}',
    dashboard_pill_done: 'Pill logged.',
    dashboard_print: 'Print',
    dashboard_today_open_count: '{count} open',
    dashboard_views: 'Views',
    dashboard_view_standard: 'Standard',
    dashboard_view_default_name: 'View {n}',
    dashboard_view_new: 'New view',
    dashboard_view_name: 'Name',
    dashboard_view_delete: 'Delete view',
    dashboard_view_hint: 'Each view remembers which cards are shown, their order, width and folding. A new view starts as a copy of the current one.',
    dashboard_nav_aria: 'Jump to a section',
    dashboard_nav_overview: 'Overview',
    dashboard_nav_history: 'History',
    dashboard_nav_calendar: 'Calendar',
    dashboard_nav_supplies: 'Supplies',
    dashboard_nav_insights: 'Insights',
    dashboard_today_more: 'More',
    dashboard_todo_stock_show: 'Show',
    dashboard_widget_status_card: 'Status',
    dashboard_widget_cycle_card: 'Cycle & quick log',
    dashboard_pill_card_hidden_hint: 'Hidden outside of edit mode: this profile does not use the pill as its current contraception method.',
    dashboard_widget_support_card: 'Support & Education',
    dashboard_birth: 'Birth',
    days: 'days',
    dashboard_days_remaining: 'Days remaining',
    dashboard_postpartum_disclaimer: 'Recovery varies a lot from person to person — this window is a rough guide, not a medical prescription.',
    days_postpartum: 'Days postpartum',
    weeks_postpartum: 'Weeks postpartum',
    week: 'Week',
    dashboard_loading: 'Loading…',
    dashboard_onboarding_title: 'Welcome! No data logged yet.',
    dashboard_onboarding_hint: 'Log your first cycle day to see predictions, charts, and insights.',
    dashboard_calendar_day_added: 'Marked',
    dashboard_calendar_day_removed: 'Removed',
    dashboard_week_unit: 'Week',
    dashboard_due_date_short: 'Due',
    trimester_1: '1st Trimester',
    trimester_2: '2nd Trimester',
    trimester_3: '3rd Trimester',
    height_spurt: 'growth spurt',
    breast: 'breast development',
    pubic_hair: 'pubic hair',
    milestone_heartbeat: 'Heartbeat audible',
    milestone_first_trimester_screening: 'First-trimester screening',
    milestone_organ_screening: 'Organ screening',
    milestone_viability: 'Viability threshold',
    milestone_third_trimester: '3rd trimester begins',
    milestone_position_check: 'Position check',
    milestone_due_date: 'Due date',
    menarche_sign_height_spurt: 'Growth spurt',
    menarche_sign_breast: 'Physical changes',
    menarche_sign_pubic_hair: 'Further physical maturity signs',
    menarche_sign_discharge: 'First observed discharge',
    menarche_sign_mood: 'Mood changes',
    menarche_sign_acne: 'Skin changes',
    menarche_sign_body_odor: 'Body odor changes',
    fetal_size_5: 'Poppy seed',
    fetal_skill_5_1: 'Heart begins to form',
    fetal_skill_5_2: 'Neural tube develops',
    fetal_size_7: 'Blueberry',
    fetal_skill_7_1: 'Heartbeat measurable',
    fetal_skill_7_2: 'Arm and leg buds form',
    fetal_size_9: 'Raspberry',
    fetal_skill_9_1: 'Finger and toe buds visible',
    fetal_skill_9_2: 'First movements (not yet felt)',
    fetal_size_11: 'Lime',
    fetal_skill_11_1: 'All major organs formed',
    fetal_skill_11_2: 'Can make a fist',
    fetal_size_13: 'Peach',
    fetal_skill_13_1: 'Reflexes developing',
    fetal_skill_13_2: 'Fingernails begin to grow',
    fetal_size_15: 'Apple',
    fetal_skill_15_1: 'Can frown and grimace',
    fetal_skill_15_2: 'Hears first muffled sounds',
    fetal_size_17: 'Avocado',
    fetal_skill_17_1: 'Practices sucking and swallowing',
    fetal_skill_17_2: 'Skeleton continues to harden',
    fetal_size_19: 'Sweet potato',
    fetal_skill_19_1: 'Movements often first felt',
    fetal_skill_19_2: 'Develops sleep-wake rhythm',
    fetal_size_21: 'Banana',
    fetal_skill_21_1: 'Responds to sounds from outside',
    fetal_skill_21_2: 'Eyelashes and eyebrows visible',
    fetal_size_23: 'Papaya',
    fetal_skill_23_1: 'Facial features clearly recognizable',
    fetal_skill_23_2: 'Practices breathing movements (still without air)',
    fetal_size_25: 'Eggplant',
    fetal_skill_25_1: 'Responds to light',
    fetal_skill_25_2: 'Fat layers begin to form',
    fetal_size_27: 'Cauliflower',
    fetal_skill_27_1: 'Eyes open occasionally',
    fetal_skill_27_2: 'Can have hiccups',
    fetal_size_29: 'Butternut squash',
    fetal_skill_29_1: 'Brain developing rapidly',
    fetal_skill_29_2: 'Responds more strongly to voices',
    fetal_size_31: 'Coconut',
    fetal_skill_31_1: 'Stronger, more coordinated movements',
    fetal_skill_31_2: 'Shows recognizable wake/sleep phases',
    fetal_size_33: 'Pineapple',
    fetal_skill_33_1: 'Bones continue to harden (except skull)',
    fetal_skill_33_2: 'Practices regular breathing',
    fetal_size_35: 'Honeydew melon',
    fetal_skill_35_1: 'Immune system continues to mature',
    fetal_skill_35_2: 'Usually turns head-down',
    fetal_size_37: 'Savoy cabbage',
    fetal_skill_37_1: 'Grasp reflex well developed',
    fetal_skill_37_2: 'Lungs approaching maturity',
    fetal_size_40: 'Pumpkin',
    fetal_skill_40_1: 'Considered full-term ("term" from week 39)',
    fetal_skill_40_2: 'Ready for birth',
    discharge: 'discharge',
    acne: 'skin changes',
  };
  const I18N_SCRIPT_PATH = '/menstruation_cycle/menstruation-i18n.js';
  const I18N_SCRIPT_SELECTOR = 'script[src]';
  let i18nScriptPromise = null;
  let i18nMerged = null;
  const formatDateCache = new Map();

  const ensureI18nState = () => {
    if (typeof window === 'undefined') {
      return {
        cache: { en: { ...PANEL_FALLBACK_EN } },
        loading: {},
        fallback: { en: { ...PANEL_FALLBACK_EN } },
      };
    }
    const i18n = window.menstruationCycleI18n || (window.menstruationCycleI18n = {});
    i18n.cache = i18n.cache || {};
    i18n.loading = i18n.loading || {};
    i18n.fallback = i18n.fallback || {};
    // Merge the English fallbacks in only when the dictionaries were replaced (e.g. by the i18n
    // loader): this runs on every _t() call, and copying ~1000 keys twice per lookup made up
    // most of a render.
    if (!i18nMerged || i18nMerged[0] !== i18n.cache.en || i18nMerged[1] !== i18n.fallback.en) {
      i18n.fallback.en = { ...PANEL_FALLBACK_EN, ...(i18n.fallback.en || {}) };
      i18n.cache.en = { ...(i18n.fallback.en || {}), ...(i18n.cache.en || {}) };
      i18nMerged = [i18n.cache.en, i18n.fallback.en];
    }
    return i18n;
  };

  const normalizeLang = (language) =>
    String(language || 'en').toLowerCase().split(/[-_]/)[0].replace(/^(?![a-z]{2,3}$).*/, 'en');

  const listDocumentScripts = () => {
    if (typeof document === 'undefined') return [];
    if (typeof document.querySelectorAll === 'function') {
      return Array.from(document.querySelectorAll(I18N_SCRIPT_SELECTOR) || []);
    }
    return Array.from(document.scripts || []);
  };

  const matchesScriptPath = (script, scriptPath) => {
    const source = script?.getAttribute?.('src') || script?.src || '';
    return source.includes(scriptPath);
  };

  const extractResourceVersion = () => {
    const scripts = listDocumentScripts();
    for (const script of scripts) {
      const source = script?.getAttribute?.('src') || script?.src || '';
      if (!source.includes('/menstruation_cycle/')) continue;
      try {
        const url = new URL(source, typeof window !== 'undefined' ? window.location?.origin || 'http://localhost' : 'http://localhost');
        const version = url.searchParams.get('v');
        if (version) return version;
      } catch (_error) {
        const match = source.match(/[?&]v=([^&#]+)/);
        if (match?.[1]) return match[1];
      }
    }
    return null;
  };

  const WIDGET_DEFS = [
    { id: 'kpi_strip', title: 'dashboard_widget_today_status', sensitive: false, span: 12 },
    { id: 'phase_timeline', title: 'dashboard_widget_cycle_phase_overview', sensitive: false, span: 12 },
    { id: 'week_ahead', title: 'dashboard_widget_week_ahead', sensitive: true, span: 6 },
    { id: 'week_review', title: 'dashboard_widget_week_review', sensitive: true, span: 6 },
    { id: 'pregnancy_prediction', title: 'dashboard_widget_pregnancy_prediction', sensitive: false, span: 5 },
    { id: 'basal_temp', title: 'dashboard_widget_basal_temp', sensitive: false, span: 7 },
    { id: 'phase_donut', title: 'dashboard_widget_phase_donut', sensitive: false, span: 5 },
    { id: 'cycle_history', title: 'dashboard_widget_cycle_history', sensitive: false, span: 7 },
    { id: 'calendar_card', title: 'dashboard_widget_calendar_card', sensitive: false, span: 12 },
    { id: 'product_usage', title: 'dashboard_widget_product_usage', sensitive: false, span: 12 },
    { id: 'inventory_card', title: 'dashboard_widget_inventory_card', sensitive: false, span: 6 },
    { id: 'timer_card', title: 'dashboard_widget_timer_card', sensitive: false, span: 6 },
    { id: 'pill_card', title: 'dashboard_widget_pill_card', sensitive: false, span: 6 },
    { id: 'status_card', title: 'dashboard_widget_status_card', sensitive: false, span: 6 },
    { id: 'cycle_card', title: 'dashboard_widget_cycle_card', sensitive: false, span: 6 },
    { id: 'statistics_card', title: 'dashboard_widget_statistics_card', sensitive: false, span: 12 },
    { id: 'support_card', title: 'dashboard_widget_support_card', sensitive: false, span: 12 },
    { id: 'long_term_trend', title: 'dashboard_widget_long_term_trend', sensitive: false, span: 12 },
    { id: 'symptom_heatmap', title: 'dashboard_widget_symptom_heatmap', sensitive: false, span: 4 },
    { id: 'anomaly_insights', title: 'dashboard_widget_anomaly_insights', sensitive: false, span: 4 },
    { id: 'cycle_insights', title: 'dashboard_widget_cycle_insights', sensitive: false, span: 4 },
    { id: 'symptom_insights', title: 'dashboard_widget_symptom_insights', sensitive: false, span: 4 },
    { id: 'progress_badges', title: 'dashboard_widget_progress_badges', sensitive: false, span: 6 },
    { id: 'pain_mood_trend', title: 'dashboard_widget_pain_mood_trend', sensitive: false, span: 12 },
    { id: 'cycle_day_earlier', title: 'dashboard_widget_cycle_day_earlier', sensitive: true, span: 6 },
    { id: 'cycle_compare', title: 'dashboard_widget_cycle_compare', sensitive: true, span: 6 },
    { id: 'prediction_check', title: 'dashboard_widget_prediction_check', sensitive: true, span: 6 },
    { id: 'history_search', title: 'dashboard_widget_history_search', sensitive: true, span: 12 },
    { id: 'year_overview', title: 'dashboard_widget_year_overview', sensitive: false, span: 12 },
    { id: 'fetal_development', title: 'dashboard_widget_fetal_development', sensitive: false, span: 12 },
  ];

  // Groups of the jump bar under the header: a tap scrolls to the first visible card of the group.
  const NAV_GROUPS = [
    ['overview', 'dashboard_nav_overview', ['kpi_strip', 'phase_timeline', 'week_ahead', 'week_review', 'status_card', 'cycle_card', 'pregnancy_prediction', 'phase_donut', 'fetal_development']],
    ['history', 'dashboard_nav_history', ['cycle_history', 'long_term_trend', 'basal_temp', 'pain_mood_trend', 'cycle_day_earlier', 'cycle_compare', 'prediction_check', 'history_search', 'statistics_card', 'year_overview']],
    ['calendar', 'dashboard_nav_calendar', ['calendar_card']],
    ['supplies', 'dashboard_nav_supplies', ['product_usage', 'inventory_card', 'timer_card', 'pill_card']],
    ['insights', 'dashboard_nav_insights', ['symptom_heatmap', 'anomaly_insights', 'cycle_insights', 'symptom_insights', 'progress_badges', 'support_card']],
  ];

  // Default widget order matches the approved mockup layout exactly
  const WIDGET_IDS_GRAPH_FIRST = [
    'kpi_strip',
    'phase_timeline',
    'week_ahead',
    'week_review',
    'pregnancy_prediction',
    'basal_temp',
    'phase_donut',
    'cycle_history',
    'calendar_card',
    'product_usage',
    'inventory_card',
    'timer_card',
    'pill_card',
    'status_card',
    'cycle_card',
    'statistics_card',
    'support_card',
    'long_term_trend',
    'symptom_heatmap',
    'anomaly_insights',
    'symptom_insights',
    'progress_badges',
    'pain_mood_trend',
    'cycle_day_earlier',
    'cycle_compare',
    'prediction_check',
    'history_search',
    'year_overview',
  ];

  const WIDGET_IDS = WIDGET_DEFS.map((widget) => widget.id);

  // Widget width in the 12-column grid: dragged in the edit mode, snaps to whole columns.
  const MIN_WIDGET_SPAN = 3;
  const MAX_WIDGET_SPAN = 12;
  // Period of the charts: 'auto' keeps each chart's own window, the rest is months back from today.
  const CHART_RANGES = ['auto', '3', '6', '12', 'all'];
  // Views: named layouts (which cards are shown, their order, width and folding). The layout of the active view lives in the
  // prefs themselves, the others are stored under `views`; switching swaps them.
  const LAYOUT_KEYS = ['widgetVisibility', 'widgetOrder', 'widgetSpan', 'widgetCollapsed'];
  const MAX_VIEWS = 8;
  // Look of the panel per profile: light/dark independent of Home Assistant, and the accent colour of the app.
  const THEMES = ['auto', 'light', 'dark'];
  const TEEN_STYLES = ['auto', 'on', 'off'];
  const ACCENTS = { rose: '#E8637D', plum: '#8E4B73', sage: '#5E8C6A', amber: '#D98E1F', blue: '#3B82C4', slate: '#64748B' };
  // Teen design (pre/early menarche or under 16): a sticker in front of the card titles, and friendlier titles for a few cards.
  const TEEN_STICKERS = { kpi_strip: '✨', phase_timeline: '🌙', phase_donut: '🌸', calendar_card: '📅', pill_card: '💊', support_card: '💬', progress_badges: '⭐', product_usage: '🛍️', inventory_card: '🎀', timer_card: '⏰' };
  const TEEN_ADULT_AGE = 16;
  const TEEN_BADGE_STICKERS = { first_entry: '🌱', cycles_3_logged: '🌸', cycles_6_logged: '🌷', cycles_12_logged: '🌻', consistent_logging_30d: '💫', pattern_emerging: '🔮', symptom_variety: '🌈', nfp_confirmed_ovulation: '🌙', insights_unlocked: '💡', temperature_tracker: '🌡️', doctor_report_exported: '📋', profile_personalized: '🎀', first_sign_logged: '⭐', signs_explored: '🧭', wellness_thriving: '✨' };
  const VIEW_CODE_PREFIX = 'MCV1:';
  const LOOK_CODE_PREFIX = 'MCL1:';
  // Setup assistant: three steps, and the card choice of step 2.
  const WIZARD_STEPS = 3;
  // Ready-made views: the cards that belong to a situation, in this order (everything else is hidden in the new view).
  const VIEW_TEMPLATES = [
    ['doctor', 'dashboard_tpl_doctor', ['kpi_strip', 'statistics_card', 'cycle_history', 'long_term_trend', 'pain_mood_trend', 'symptom_heatmap', 'cycle_insights', 'anomaly_insights', 'calendar_card']],
    ['travel', 'dashboard_tpl_travel', ['kpi_strip', 'week_ahead', 'inventory_card', 'pill_card', 'timer_card']],
    ['minimal', 'dashboard_tpl_minimal', ['kpi_strip', 'calendar_card']],
  ];
  // Small picture per kind of card for the gallery of hidden cards (drawn with the text colour, so it follows the theme).
  const WIDGET_THUMBS = {
    ring: '<circle cx="24" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="5" opacity=".55"/><path d="M24 6a10 10 0 0 1 10 10" fill="none" stroke="currentColor" stroke-width="5"/>',
    chart: '<path d="M4 24l9-8 8 4 10-12 13 8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>',
    bars: '<rect x="6" y="14" width="6" height="14" rx="1.5" fill="currentColor" opacity=".55"/><rect x="16" y="8" width="6" height="20" rx="1.5" fill="currentColor"/><rect x="26" y="12" width="6" height="16" rx="1.5" fill="currentColor" opacity=".55"/><rect x="36" y="5" width="6" height="23" rx="1.5" fill="currentColor"/>',
    grid: '<g fill="currentColor"><rect x="5" y="5" width="8" height="6" rx="1.5" opacity=".4"/><rect x="16" y="5" width="8" height="6" rx="1.5"/><rect x="27" y="5" width="8" height="6" rx="1.5" opacity=".4"/><rect x="38" y="5" width="6" height="6" rx="1.5" opacity=".7"/><rect x="5" y="14" width="8" height="6" rx="1.5"/><rect x="16" y="14" width="8" height="6" rx="1.5" opacity=".4"/><rect x="27" y="14" width="8" height="6" rx="1.5" opacity=".7"/><rect x="38" y="14" width="6" height="6" rx="1.5"/><rect x="5" y="23" width="8" height="5" rx="1.5" opacity=".7"/><rect x="16" y="23" width="8" height="5" rx="1.5"/><rect x="27" y="23" width="8" height="5" rx="1.5" opacity=".4"/></g>',
    list: '<g fill="currentColor"><circle cx="8" cy="8" r="2.5"/><rect x="15" y="6" width="26" height="4" rx="2" opacity=".55"/><circle cx="8" cy="16" r="2.5"/><rect x="15" y="14" width="20" height="4" rx="2" opacity=".55"/><circle cx="8" cy="24" r="2.5"/><rect x="15" y="22" width="24" height="4" rx="2" opacity=".55"/></g>',
    timeline: '<g fill="currentColor"><rect x="4" y="12" width="12" height="8" rx="4"/><rect x="18" y="12" width="9" height="8" rx="4" opacity=".55"/><rect x="29" y="12" width="15" height="8" rx="4" opacity=".8"/></g>',
  };
  const WIDGET_THUMB_KIND = {
    kpi_strip: 'ring', phase_donut: 'ring', progress_badges: 'ring',
    basal_temp: 'chart', long_term_trend: 'chart', pain_mood_trend: 'chart', pregnancy_prediction: 'chart',
    cycle_history: 'bars', statistics_card: 'bars', product_usage: 'bars',
    calendar_card: 'grid', symptom_heatmap: 'grid', year_overview: 'grid',
    phase_timeline: 'timeline',
  };
  // Cards that read the long history: while it loads they are dimmed and marked busy, so nothing jumps unannounced.
  const COPY_YESTERDAY_KEYS = ['pain', 'pain_intensity', 'mood', 'bleeding_strength', 'bleeding_type', 'clots', 'clot_size', 'spotting', 'discharge', 'smell', 'digestion', 'skin', 'energy_level', 'sleep_quality', 'libido', 'training_intensity', 'breast', 'urinary', 'vulva_vagina', 'hot_flashes'];
  const HISTORY_WIDGETS = ['basal_temp', 'symptom_heatmap', 'symptom_insights', 'pain_mood_trend', 'cycle_day_earlier', 'cycle_compare', 'history_search', 'week_review', 'year_overview', 'product_usage'];
  const COMPACT_WIDGETS = ['kpi_strip', 'phase_timeline', 'calendar_card', 'product_usage', 'pill_card'];
  const SWIPE_MIN_PX = 70;
  const PULL_MIN_PX = 80;
  const GRID_GAP_PX = 16;

  // Width after dragging the resize handle dx pixels (colWidth = one column plus one gap).
  const spanFromDrag = (startSpan, dx, colWidth) => {
    if (!(colWidth > 0)) return startSpan;
    return Math.max(MIN_WIDGET_SPAN, Math.min(MAX_WIDGET_SPAN, Math.round(startSpan + dx / colWidth)));
  };

  // New widget order after the cards that are shown were rearranged: the shown ones take the slots
  // of the shown ones in the new sequence, hidden ones (and ones not applicable to this mode) keep theirs.
  const mergeVisibleOrder = (fullOrder, shownIds, newShownOrder) => {
    const shown = new Set(shownIds);
    const queue = newShownOrder.filter((id) => shown.has(id));
    return fullOrder.map((id) => (shown.has(id) && queue.length ? queue.shift() : id));
  };

  // Wunsch 01.10.2026 ("jede Kategorie einblendbar ... Drag & Drop"): mirrors
  // the menstruation-functions.js symptom catalog order. Kept as a separate
  // static list (like WIDGET_IDS above) rather than reading the live catalog,
  // so prefs normalize without depending on that script having loaded yet.
  // cervix_texture is excluded: it's always hiddenInModal, never shown here.
  // Keep in sync if a category is added/removed in menstruation-functions.js.
  const CATEGORY_KEYS = [
    'bleeding_strength', 'clots', 'clot_size', 'bleeding_type', 'spotting', 'smell',
    'discharge', 'hygiene', 'cervical_mucus', 'cervix_position', 'intercourse', 'libido',
    'pain', 'test', 'training_intensity', 'contraception_method', 'breast', 'digestion',
    'vulva_vagina', 'hot_flashes', 'urinary', 'appointments', 'skin', 'energy_level',
    'sleep_quality', 'medication', 'pregnancy_symptoms',
  ];

  // Generalizes the widget drag-and-drop/up-down reordering (below) to also
  // cover the category list, instead of duplicating the handlers.
  const DRAG_GROUP_ORDER_FIELD = { widget: 'widgetOrder', category: 'categoryOrder' };

  const PRESETS = {
    young: {
      discreetMode: true,
      widgetOrder: WIDGET_IDS_GRAPH_FIRST,
      widgetVisibility: {
        kpi_strip: true,
        phase_timeline: true,
        pregnancy_prediction: false,
        cycle_history: false,
        phase_donut: true,
        basal_temp: false,
        calendar_card: true,
        product_usage: true,
        inventory_card: true,
        timer_card: true,
        pill_card: true,
        status_card: false,
        cycle_card: false,
        statistics_card: false,
        // Shown by default in pre-menarche/early-menarche modes, matching the
        // card's own documented default visibility.
        support_card: true,
        symptom_heatmap: false,
        anomaly_insights: false,
        cycle_insights: false,
        symptom_insights: false,
        progress_badges: true,
        pain_mood_trend: false,
        week_ahead: false,
        week_review: false,
        cycle_day_earlier: false,
        cycle_compare: false,
        prediction_check: false,
        history_search: false,
        year_overview: false,
      },
      myInfo: {
        displayName: '',
        pronouns: '',
      },
    },
    general: {
      discreetMode: false,
      widgetOrder: WIDGET_IDS_GRAPH_FIRST,
      widgetVisibility: {
        kpi_strip: true,
        phase_timeline: true,
        pregnancy_prediction: true,
        cycle_history: true,
        phase_donut: true,
        basal_temp: true,
        calendar_card: true,
        product_usage: true,
        inventory_card: true,
        timer_card: true,
        pill_card: true,
        status_card: false,
        cycle_card: false,
        statistics_card: true,
        // Hidden by default in established_cycle mode, matching the card's own
        // documented default visibility — still available via edit mode.
        support_card: false,
        symptom_heatmap: true,
        anomaly_insights: true,
        cycle_insights: true,
        symptom_insights: true,
        progress_badges: true,
        pain_mood_trend: true,
        week_ahead: true,
        week_review: true,
        cycle_day_earlier: true,
        cycle_compare: true,
        prediction_check: true,
        history_search: true,
        year_overview: true,
      },
      myInfo: {
        displayName: '',
        pronouns: '',
      },
    },
  };

  // General pregnancy-education milestones by week — original wording, illustrative only, not medical advice.
  const FETAL_DEVELOPMENT_STAGES = [
    { maxWeek: 5, sizeKey: 'fetal_size_5', skillKeys: ['fetal_skill_5_1', 'fetal_skill_5_2'] },
    { maxWeek: 7, sizeKey: 'fetal_size_7', skillKeys: ['fetal_skill_7_1', 'fetal_skill_7_2'] },
    { maxWeek: 9, sizeKey: 'fetal_size_9', skillKeys: ['fetal_skill_9_1', 'fetal_skill_9_2'] },
    { maxWeek: 11, sizeKey: 'fetal_size_11', skillKeys: ['fetal_skill_11_1', 'fetal_skill_11_2'] },
    { maxWeek: 13, sizeKey: 'fetal_size_13', skillKeys: ['fetal_skill_13_1', 'fetal_skill_13_2'] },
    { maxWeek: 15, sizeKey: 'fetal_size_15', skillKeys: ['fetal_skill_15_1', 'fetal_skill_15_2'] },
    { maxWeek: 17, sizeKey: 'fetal_size_17', skillKeys: ['fetal_skill_17_1', 'fetal_skill_17_2'] },
    { maxWeek: 19, sizeKey: 'fetal_size_19', skillKeys: ['fetal_skill_19_1', 'fetal_skill_19_2'] },
    { maxWeek: 21, sizeKey: 'fetal_size_21', skillKeys: ['fetal_skill_21_1', 'fetal_skill_21_2'] },
    { maxWeek: 23, sizeKey: 'fetal_size_23', skillKeys: ['fetal_skill_23_1', 'fetal_skill_23_2'] },
    { maxWeek: 25, sizeKey: 'fetal_size_25', skillKeys: ['fetal_skill_25_1', 'fetal_skill_25_2'] },
    { maxWeek: 27, sizeKey: 'fetal_size_27', skillKeys: ['fetal_skill_27_1', 'fetal_skill_27_2'] },
    { maxWeek: 29, sizeKey: 'fetal_size_29', skillKeys: ['fetal_skill_29_1', 'fetal_skill_29_2'] },
    { maxWeek: 31, sizeKey: 'fetal_size_31', skillKeys: ['fetal_skill_31_1', 'fetal_skill_31_2'] },
    { maxWeek: 33, sizeKey: 'fetal_size_33', skillKeys: ['fetal_skill_33_1', 'fetal_skill_33_2'] },
    { maxWeek: 35, sizeKey: 'fetal_size_35', skillKeys: ['fetal_skill_35_1', 'fetal_skill_35_2'] },
    { maxWeek: 37, sizeKey: 'fetal_size_37', skillKeys: ['fetal_skill_37_1', 'fetal_skill_37_2'] },
    { maxWeek: 40, sizeKey: 'fetal_size_40', skillKeys: ['fetal_skill_40_1', 'fetal_skill_40_2'] },
  ];

  // Reads a single pre-menarche sign entry in either the legacy plain-string format
  // (just the stage) or the current {stage, logged_at, updated_at} format.
  const _normalizeSignEntry = (raw) => {
    if (raw == null || raw === '' || raw === 'none') return null;
    if (typeof raw === 'object') {
      const stage = raw.stage ?? null;
      if (stage == null || stage === '' || stage === 'none') return null;
      return { stage: String(stage), loggedAt: raw.logged_at || raw.updated_at || null };
    }
    // Legacy: plain string stage, no date available.
    return { stage: String(raw), loggedAt: null };
  };

  // Canonical sign metadata — keys MUST match PRE_MENARCHE_SIGN_OPTIONS in const.py
  // exactly, since these are sent verbatim as the `pre_menarche_sign` service field.
  // Using different keys here (as an earlier version of this file did) means logged
  // data would never be found by any of the reading/estimating code below, and the
  // service call itself would be rejected with "Unknown pre-menarche sign".
  const PRE_MENARCHE_SIGNS = {
    pubic_hair_growth: {
      labelKey: 'pubic_hair', checklistLabelKey: 'menarche_sign_pubic_hair',
      options: ['stage_1', 'stage_2', 'stage_3', 'stage_4', 'stage_5'],
    },
    breast_development: {
      labelKey: 'breast', checklistLabelKey: 'menarche_sign_breast',
      options: ['stage_1', 'stage_2', 'stage_3', 'stage_4', 'stage_5'],
    },
    height_spurt: {
      labelKey: 'height_spurt', checklistLabelKey: 'menarche_sign_height_spurt',
      options: ['none', 'slight', 'moderate', 'significant'],
    },
    mood_changes: {
      labelKey: 'mood', checklistLabelKey: 'menarche_sign_mood',
      options: ['stable', 'mild_changes', 'noticeable_changes', 'significant_changes'],
    },
    acne: {
      labelKey: 'acne', checklistLabelKey: 'menarche_sign_acne',
      options: ['none', 'slight', 'moderate', 'severe'],
    },
    body_odor: {
      labelKey: 'body_odor', checklistLabelKey: 'menarche_sign_body_odor',
      options: ['none', 'slight', 'moderate', 'strong'],
    },
    vaginal_discharge: {
      labelKey: 'discharge', checklistLabelKey: 'menarche_sign_discharge',
      options: ['none', 'clear', 'white', 'clear_to_white'],
    },
  };
  const PRE_MENARCHE_SIGN_KEYS = Object.keys(PRE_MENARCHE_SIGNS);

  const _fetalStageForWeek = (week) => {
    const w = Math.max(4, Math.min(40, Math.round(week)));
    return FETAL_DEVELOPMENT_STAGES.find((s) => w <= s.maxWeek) || FETAL_DEVELOPMENT_STAGES[FETAL_DEVELOPMENT_STAGES.length - 1];
  };

  // Maps a pregnancy week (1-40) onto the matching pregnancy month (preg_01.svg = month 1,
  // ... preg_09.svg = month 9), using standard 4-week pregnancy months. Weeks 37-40 stay
  // clamped to month 9 (full term).
  const _pregnancyAssetIndex = (week) => {
    const w = Math.max(1, Math.min(40, week));
    const month = Math.min(9, Math.max(1, Math.ceil(w / 4)));
    return String(month).padStart(2, '0');
  };

  const escapeHtml = (value) => String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

  const addDaysIso = (iso, n) => {
    const date = new Date(`${iso}T12:00:00`);
    date.setDate(date.getDate() + n);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  // Per-profile identity color, picked deterministically from the profile
  // id/name (same hash approach as the avatar variant picker below).
  const HOUSEHOLD_ACCENT_COLORS = [
    '#6B7FD7', '#D7A23D', '#8E6BD7', '#4F9DA6',
    '#D77A3D', '#5C8AA3', '#A35C8A', '#7A9A4F',
  ];

  /**
   * Safe JSON.parse wrapper that never throws to the UI runtime.
   * - Returns `fallback` for null, undefined, or non-string inputs that are not plain objects/arrays.
   * - Returns the input unchanged when it is already an object or array.
   * - Catches parse errors, logs a warning, and returns `fallback`.
   * @param {*} value - The value to parse.
   * @param {*} [fallback=null] - Value returned on failure.
   * @returns {*} Parsed value or fallback.
   */
  const safeJsonParse = (value, fallback = null) => {
    if (value === null || value === undefined) return fallback;
    if (typeof value === 'object') return value;
    if (typeof value !== 'string') return fallback;
    try {
      return JSON.parse(value);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.warn('[menstruation-cycle] safeJsonParse failed:', err.message);
      return fallback;
    }
  };

  /**
   * Normalize an arbitrary item object to a safe shape with title, url, and description.
   * Prevents crashes when fields such as html_url are missing or the item is null/undefined.
   * @param {*} item
   * @returns {{ title: string, url: string|null, description: string }}
   */
  const _normalizeItem = (item) => ({
    title: String(item?.title ?? item?.id ?? ''),
    url: item?.html_url ?? null,
    description: String(item?.description ?? ''),
  });

  // States in which the period / LH-test quick actions make no sense.

  const NON_CYCLE_STATES = ['pregnant', 'pre_menarche', 'menarche', 'menopause', 'postpartum', 'private', 'unavailable', 'unknown'];


  class MenstruationCycleDashboardPanel extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._hass = null;
      this._lang = 'en';
      this._editMode = false;
      this._editDraft = null;
      // Quick "log today" modal state — a lighter-weight alternative to opening
      // the full calendar, using the shared symptom config from
      // menstruation-functions.js (the same one the calendar/gauge cards use).
      this._quickLogOpen = false;
      this._quickLogSelections = {};
      this._quickLogDate = this._todayIso();
      // Wunsch 01.10.2026 ("weitere Ideen?", Idee 5): optional end date to log
      // the same selection across several days at once. null = single-day.
      this._quickLogEndDate = null;
      this._quickLogCategorySearch = '';
      this._quickLogUndo = null;
      this._quickLogUndoTimer = null;
      // Local, offline Q&A widget — no external AI, pattern-matches against
      // real cycle data + a small glossary. History kept in memory only (not
      // persisted), reset on page reload.
      this._chatHistory = [];
      // Persistent floating chat button (bottom-right), replacing the old
      // scroll-to-find grid widget — always one tap away instead of buried
      // in the dashboard.
      this._chatFabOpen = false;
      this._prefs = null;
      this._activeProfile = 'default';
      this._activeMode = 'general';
      this._selectedEntityId = null;
      this._message = '';
      this._pending = false;
      this._quickLogScratch = { mood: '', note: '' };
      this._expandedSign = null;
      this._yearOverviewYear = null;
      this._i18nLanguagePromises = {};
      this._lastRenderSig = null;
      this._debugEnabled = this._readDebugFlag();
      this._availableEntities = null;
      this._entitiesPromise = null;
      this._registryLoaded = false;
      // Single-flight scheduler state
      this._updateScheduled = false;
      this._updateRunning = false;
      // Incrementing version bumped on every prefs write, used in render signature
      this._prefsVersion = 0;
      // Tags that never became defined within the timeout in _watchEmbeddedCard(),
      // used to show an honest "not available" message instead of an infinite spinner.
      this._embeddedCardTimedOut = new Set();
      // General-purpose cache for the complete, uncompacted symptom_history +
      // product_usage — fetched via the get_full_history service, which reads
      // straight from the backend's full in-memory data, bypassing the entity
      // attribute size-shedding pipeline entirely (confirmed via logs: under
      // heavy tracking history, symptom_history can be dropped from the sensor's
      // attributes completely, not just capped to the most recent ~30 entries).
      // Keyed by profile so multiple profiles' data doesn't collide.
      this._fullHistoryCache = {};
      this._fullHistoryFetching = new Set();
      this._historyErrors = new Set(); // profiles whose full history could not be loaded
      this._profileMenuOpen = false;
      // Wunsch 01.10.2026: dashboard prefs (widgets + categories) now sync
      // through the backend (get/save_dashboard_prefs) instead of being stuck
      // to one browser's localStorage - this just dedupes in-flight fetches,
      // same pattern as _fullHistoryFetching above.
      this._prefsSyncFetching = new Set();
      this._wizard = null; // setup assistant: { step, cards, viewName } while open
      this._viewCodeText = '';
      this._lookCodeText = '';
      this._swipe = null;
      this._historySearch = { q: '', category: '', range: '90', limit: 30 };
      this._compare = { a: '', b: '', metric: '', valuesOnly: false }; // start dates of the two cycles and the curve shown in the comparison card
      this._compareProfile = null;
      // Cross-profile household summary (Runde 37, Nachtrag zu Punkt 87 -
      // "kriegen wir aber nicht ins cycle dashboard?") - fetched via the
      // get_household_summary service and shown as a compact bar above the
      // profile switcher whenever more than one profile is loaded. Cached for
      // 5 minutes (see _fetchHouseholdSummary) rather than per-render, since
      // it covers every profile at once and doesn't need to be as fresh as a
      // single selected profile's own data.
      this._householdSummary = null;
      this._householdSummaryFetchedAt = 0;
      this._householdSummaryFetching = false;

      // Bound once here (not as inline arrow functions in connectedCallback) so the
      // same function reference is reused across every connectedCallback call. Home
      // Assistant can reconnect this panel element when navigating away and back in
      // the sidebar, firing connectedCallback more than once per session — with a
      // stable reference, addEventListener's built-in dedup (same type + same
      // callback = no-op) prevents listeners from stacking up and firing multiple
      // times per interaction.
      this._boundHandleClick = (event) => this._handleClick(event);
      this._boundHandleTip = (event) => this._handleTip(event);
      this._boundHandleChange = (event) => this._handleChange(event);
      this._boundHandleQuickLogSearchInput = (event) => this._handleQuickLogSearchInput(event);
      this._boundHandleSubmit = (event) => this._handleSubmit(event);
      this._boundHandleKeydown = (event) => this._handleKeydown(event);
      this._boundHandleChatEnter = () => this._handleChatSend();
      this._boundTouchStart = (event) => this._swipeStart(event);
      this._boundTouchMove = (event) => this._swipeMove(event);
      this._boundTouchEnd = (event) => this._swipeEnd(event);
      this._boundDragPointerDown = (event) => this._handleDragPointerDown(event);
      this._boundDragPointerMove = (event) => this._handleDragPointerMove(event);
      this._boundDragPointerUp = (event) => this._handleDragPointerUp(event);
      this._boundScroll = () => this._rememberScroll();
      this._scrollSlotDone = null;
      this._scrollRestoring = false;
      this._scrollTimer = null;
    }

    disconnectedCallback() {
      // Clear any in-progress drag so a stuck 'dragging' visual state can't survive
      // into a future reconnect. Event listeners are tied to the shadowRoot (which is
      // destroyed with the element) so they don't need explicit removal here, and the
      // setTimeout-based resource-loading polls are self-terminating.
      this._dragState = null;
      window.removeEventListener?.('scroll', this._boundScroll);
    }

    connectedCallback() {
      window.addEventListener?.('scroll', this._boundScroll, { passive: true });
      this.shadowRoot?.addEventListener('click', this._boundHandleClick);
      ['pointerover', 'pointerout', 'pointerdown'].forEach((type) => this.shadowRoot?.addEventListener(type, this._boundHandleTip));
      this.shadowRoot?.addEventListener('change', this._boundHandleChange);
      this.shadowRoot?.addEventListener('input', this._boundHandleQuickLogSearchInput);
      this.shadowRoot?.addEventListener('submit', this._boundHandleSubmit);
      this.shadowRoot?.addEventListener('keydown', this._boundHandleKeydown);
      this.addEventListener('mc-chat-enter', this._boundHandleChatEnter);

      // Widget reordering drag-and-drop (edit mode). Uses Pointer Events rather than
      // the native HTML5 Drag-and-Drop API, since that API has poor/inconsistent
      // touch support — and Home Assistant dashboards are very commonly used on
      // phones/tablets, where a mouse-only reorder gesture would be unusable. Attached
      // once here via delegation (not re-attached per render) since drag state needs
      // to persist across pointermove events without the whole panel re-rendering
      // mid-drag, which would destroy the dragged DOM node.
      this.shadowRoot?.addEventListener('touchstart', this._boundTouchStart, { passive: true });
      this.shadowRoot?.addEventListener('touchmove', this._boundTouchMove, { passive: true });
      this.shadowRoot?.addEventListener('touchend', this._boundTouchEnd, { passive: true });
      this.shadowRoot?.addEventListener('pointerdown', this._boundDragPointerDown);
      this.shadowRoot?.addEventListener('pointermove', this._boundDragPointerMove);
      this.shadowRoot?.addEventListener('pointerup', this._boundDragPointerUp);
      this.shadowRoot?.addEventListener('pointercancel', this._boundDragPointerUp);

      // Several real Lovelace-style cards (calendar, heatmap, support, product
      // inventory, countdown timer, statistics) live in their own script files.
      // As plain Lovelace *resources* they may never actually get requested by the
      // browser in a custom sidebar-panel context (unlike a normal Lovelace view,
      // which auto-loads its configured resources) — so don't just wait for them to
      // maybe show up; actively inject a <script src="..."> for each one ourselves,
      // the same way _ensureI18nLoaded() already does for the i18n script. This
      // guarantees the request happens regardless of how HA treats resources for
      // custom panels.
      const embeddedCardScripts = {
        'menstruation-calendar-card': 'menstruation-calendar-card.js',
        'menstruation-cycle-heatmap-card': 'menstruation-cycle-heatmap-card.js',
        'menstruation-support-card': 'menstruation-support-card.js',
        'menstruation-product-inventory-card': 'menstruation-product-inventory-card.js',
        'menstruation-countdown-timer': 'menstruation-countdown-timer.js',
        'menstruation-statistics-card': 'menstruation-statistics-card.js',
        'menstruation-pill-card': 'menstruation-pill-card.js',
        'menstruation-cycle-compact-status': 'menstruation-cycle-compact-status-card.js',
        'menstruation-cycle-card': 'menstruation-cycle-card-compact.js',
      };
      if (typeof customElements !== 'undefined') {
        Object.entries(embeddedCardScripts).forEach(([tag, fileName]) => {
          if (!customElements.get(tag)) {
            this._ensureCardScriptLoaded(fileName);
            const timeoutMs = 20000;
            let settled = false;
            customElements.whenDefined(tag).then(() => {
              settled = true;
              if (this.isConnected) this.render();
            }).catch(() => {});
            setTimeout(() => {
              if (!settled && !customElements.get(tag)) {
                this._embeddedCardTimedOut.add(tag);
                if (this.isConnected) this.render();
              }
            }, timeoutMs);
          }
        });
      }

      // window.ProductIcons (menstruation-functions.js) gives theme-tinted masked SVG
      // icons instead of our plain <img> fallback, but it's a plain global set by a
      // script tag — no whenDefined() equivalent — so poll briefly instead.
      // window.ProductIcons / window.MenstruationFunctions (both from
      // menstruation-functions.js) are plain globals set by a script tag, not
      // a custom element, so there's no whenDefined() to hook into — but
      // unlike the polling below (which only waits and hopes), actively
      // request the script ourselves first, for the same reason explained
      // above for the embedded cards: a standalone sidebar panel doesn't
      // reliably get Lovelace resources auto-loaded, so nothing else may
      // ever trigger this file to load at all.
      this._ensureCardScriptLoaded('menstruation-functions.js');
      if (typeof window !== 'undefined' && !window.ProductIcons) {
        let attempts = 0;
        const poll = () => {
          attempts += 1;
          if (window.ProductIcons) {
            if (this.isConnected) this.render();
            return;
          }
          if (attempts < 15) setTimeout(poll, 200);
        };
        setTimeout(poll, 200);
      }
    }

    set hass(hass) {
      this._hass = hass;
      this._requestUpdateFromHass();
    }

    /**
     * Lightweight scheduler: coalesces rapid hass ticks into a single _processUpdate() run.
     * Multiple calls while an update is already running are collapsed into one queued run.
     */
    _requestUpdateFromHass() {
      if (this._updateRunning) {
        // An update is in progress — mark that another pass is needed when it finishes.
        if (!this._updateScheduled) {
          this._updateScheduled = true;
          this._debug('update coalesced');
        }
        return;
      }
      if (this._updateScheduled) {
        // Already queued for the next microtask; nothing more to do.
        return;
      }
      this._updateScheduled = true;
      Promise.resolve().then(() => this._drainUpdateQueue());
    }

    _drainUpdateQueue() {
      this._updateScheduled = false;
      this._updateRunning = true;
      let chain = Promise.resolve();
      try {
        chain = this._processUpdate();
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[menstruation-cycle] _processUpdate threw synchronously:', err);
      }
      Promise.resolve(chain)
        .catch((err) => {
          // eslint-disable-next-line no-console
          console.error('[menstruation-cycle] _processUpdate rejected:', err);
        })
        .finally(() => {
          this._updateRunning = false;
          if (this._updateScheduled) {
            // Another hass tick arrived while we were running — process once more.
            this._drainUpdateQueue();
          }
        });
    }

    async _processUpdate() {
      // 1. Detect language change and ensure i18n is loaded (cached after first load per lang).
      const newLang = this._detectLang();
      if (newLang !== this._lang) {
        this._lang = newLang;
        await this._loadI18nLanguageOnce(newLang).catch(() => null);
      }

      // 2. Trigger entity discovery once per component lifetime.
      if (!this._registryLoaded && !this._entitiesPromise) {
        this._entitiesPromise = this._loadEntitiesFromRegistry()
          .then((entities) => {
            this._availableEntities = entities;
            this._registryLoaded = true;
            this._entitiesPromise = null;
          })
          .catch((err) => {
            // eslint-disable-next-line no-console
            console.warn('[menstruation-cycle] Entity registry load failed, falling back to state scan:', err);
            this._availableEntities = this._getAvailableEntitiesFallback();
            this._registryLoaded = true;
            this._entitiesPromise = null;
          });
        // Wait for the first discovery to finish before proceeding.
        await this._entitiesPromise;
      }

      // 3. Stabilize entity selection (change only if current selection is invalid/missing).
      const available = this._availableEntities || this._getAvailableEntitiesFallback();
      const userId = this._hass?.user?.id;
      if (available.length > 0) {
        // Link from a notification (`?profile=<slug>`): select that profile once per link, whatever was chosen before.
        const linkedProfile = new URLSearchParams(window.location.search).get('profile');
        const linked = linkedProfile && linkedProfile !== this._linkedProfileApplied ? available.find((e) => e.profile === linkedProfile) : null;
        if (linkedProfile) this._linkedProfileApplied = linkedProfile;
        if (linked) this._selectedEntityId = linked.entityId;
        const currentStillValid = this._selectedEntityId && available.some((e) => e.entityId === this._selectedEntityId);
        if (!currentStillValid) {
          const savedEntityId = userId ? this._getSelectedEntity(userId) : null;
          const found = savedEntityId ? available.find((e) => e.entityId === savedEntityId) : null;
          const next = (found || available[0]).entityId;
          if (next !== this._selectedEntityId) {
            this._debug('selection changed (invalid -> fallback)', { before: this._selectedEntityId, after: next });
            this._selectedEntityId = next;
          }
        }
      } else if (this._selectedEntityId !== null) {
        this._debug('selection changed (invalid -> fallback)', { before: this._selectedEntityId, after: null });
        this._selectedEntityId = null;
      }

      // 4. Derive profile/mode/prefs from selected entity (no storage writes here).
      const stateObj = this._selectedEntityId ? (this._hass?.states?.[this._selectedEntityId] || null) : null;
      const newProfile = stateObj?.attributes?.profile || 'default';
      const newMode = this._resolveMode(stateObj);
      if (!this._prefs || this._prefs.__profile !== newProfile || this._prefs.__mode !== newMode) {
        this._activeProfile = newProfile;
        this._activeMode = newMode;
        this._prefs = this._loadPrefs(newProfile, newMode);
        this._prefsVersion++;
        this._syncPrefsFromBackend(newProfile, newMode);
      }

      // 5. Compute canonical render signature and gate rendering.
      const nextSig = this._buildRenderSig(stateObj);
      if (nextSig === this._lastRenderSig) {
        this._debug('skip render (sig unchanged)');
        return;
      }
      const reason = this._describeSigChange(this._lastRenderSig, nextSig);
      this._debug(`render (sig changed: ${reason})`);
      this._lastRenderSig = nextSig;
      this.render();
    }

    _detectLang() {
      const language = this._hass?.locale?.language || this._hass?.language || navigator.language || 'en';
      return ensureI18nState().normalizeLang?.(language) || normalizeLang(language);
    }

    _getI18n() {
      return ensureI18nState();
    }

    _buildI18nScriptUrl() {
      const resourceVersion = extractResourceVersion();
      return resourceVersion ? `${I18N_SCRIPT_PATH}?v=${encodeURIComponent(resourceVersion)}` : I18N_SCRIPT_PATH;
    }

    _ensureI18nLoaded() {
      const i18n = this._getI18n();
      if (typeof i18n.load === 'function') return Promise.resolve(i18n);
      if (i18nScriptPromise) return i18nScriptPromise;
      if (typeof document === 'undefined') return Promise.resolve(i18n);

      const existingScript = listDocumentScripts().find((script) => matchesScriptPath(script, I18N_SCRIPT_PATH));
      const script = existingScript || document.createElement('script');
      if (!existingScript) {
        script.type = 'module';
        script.src = this._buildI18nScriptUrl();
        script.async = true;
        script.dataset.menstruationCycleI18n = 'true';
      }

      i18nScriptPromise = new Promise((resolve) => {
        let timeoutId = null;
        const finalize = () => {
          if (timeoutId) clearTimeout(timeoutId);
          script.removeEventListener?.('load', handleLoad);
          script.removeEventListener?.('error', handleDone);
          resolve(this._getI18n());
        };
        const handleLoad = () => finalize();
        const handleDone = () => finalize();

        if (typeof this._getI18n().load === 'function') {
          finalize();
          return;
        }

        timeoutId = setTimeout(handleDone, 4000);
        script.addEventListener?.('load', handleLoad, { once: true });
        script.addEventListener?.('error', handleDone, { once: true });

        if (!existingScript) {
          (document.head || document.body || document.documentElement)?.appendChild?.(script);
        }
      }).finally(() => {
        const latestI18n = this._getI18n();
        if (typeof latestI18n.load !== 'function') {
          i18nScriptPromise = null;
        }
      });

      return i18nScriptPromise;
    }

    /**
     * Actively injects a <script src="..."> for one of the 6 embedded card files if
     * it isn't already present in the document, instead of passively assuming Home
     * Assistant already loaded it as a Lovelace resource. A custom sidebar panel
     * doesn't get the same automatic resource-loading a normal Lovelace view does,
     * so without this the browser may simply never request these files at all.
     * Deduplicates against concurrent calls and against a script tag already present
     * (e.g. because it *was* auto-loaded as a resource after all).
     */
    _ensureCardScriptLoaded(fileName) {
      if (typeof document === 'undefined') return;
      this._loadedCardScripts = this._loadedCardScripts || new Set();
      if (this._loadedCardScripts.has(fileName)) return;

      const scriptPath = `/menstruation_cycle/${fileName}`;
      const already = listDocumentScripts().some((script) => matchesScriptPath(script, scriptPath));
      if (already) {
        this._loadedCardScripts.add(fileName);
        return;
      }

      this._loadedCardScripts.add(fileName);
      const resourceVersion = extractResourceVersion();
      const script = document.createElement('script');
      script.src = resourceVersion ? `${scriptPath}?v=${encodeURIComponent(resourceVersion)}` : scriptPath;
      script.async = true;
      script.dataset.menstruationCycleCard = fileName;
      (document.head || document.body || document.documentElement)?.appendChild?.(script);
    }

    _loadI18nLanguage(lang) {
      const i18n = this._getI18n();
      if (typeof i18n.load !== 'function') return Promise.resolve(i18n.cache?.[lang] || i18n.cache?.en || {});
      return i18n.load(lang).catch(() => i18n.cache?.[lang] || i18n.cache?.en || {});
    }

    _loadI18nLanguageOnce(lang) {
      if (!lang) return Promise.resolve();
      if (this._i18nLanguagePromises[lang]) return this._i18nLanguagePromises[lang];
      this._i18nLanguagePromises[lang] = this._ensureI18nLoaded()
        .then(() => this._loadI18nLanguage(lang))
        .catch(() => null);
      return this._i18nLanguagePromises[lang];
    }

    _buildSelectedEntitySignature(stateObj) {
      const attrs = stateObj?.attributes || {};
      const relevantAttrs = {
        profile: attrs.profile ?? null,
        entry_id: attrs.entry_id ?? null,
        friendly_name: attrs.friendly_name ?? null,
        onboarding_stage_effective: attrs.onboarding_stage_effective ?? null,
        onboarding_stage: attrs.onboarding_stage ?? null,
        cycle_day: attrs.cycle_day ?? null,
        days_until_next_start: attrs.days_until_next_start ?? null,
        next_predicted_start: attrs.next_predicted_start ?? null,
        period_forecast: attrs.period_forecast ?? null,
        progress_badges: attrs.progress_badges ?? null,
        average_cycle_length: attrs.average_cycle_length ?? null,
        cycle_length_avg: attrs.cycle_length_avg ?? null,
        prediction_gating: attrs.prediction_gating ?? null,
        current_phase: attrs.current_phase ?? null,
        phase_day: attrs.phase_day ?? null,
      };
      const signaturePayload = {
        entityId: this._selectedEntityId || null,
        state: stateObj?.state ?? null,
        attrs: relevantAttrs,
      };
      return JSON.stringify(signaturePayload);
    }

    /**
     * Canonical render signature covering all fields that affect what is rendered.
     * render() is called only when this value changes between scheduler runs.
     */
    _buildRenderSig(stateObj) {
      const attrs = stateObj?.attributes || {};
      const available = this._availableEntities || [];
      return JSON.stringify({
        lang: this._lang,
        selectedEntityId: this._selectedEntityId || null,
        entityState: stateObj?.state ?? null,
        entityAttrs: {
          profile: attrs.profile ?? null,
          entry_id: attrs.entry_id ?? null,
          friendly_name: attrs.friendly_name ?? null,
          onboarding_stage_effective: attrs.onboarding_stage_effective ?? null,
          onboarding_stage: attrs.onboarding_stage ?? null,
          cycle_day: attrs.cycle_day ?? null,
          days_until_next_start: attrs.days_until_next_start ?? null,
          next_predicted_start: attrs.next_predicted_start ?? null,
          period_forecast: attrs.period_forecast ?? null,
          progress_badges: attrs.progress_badges ?? null,
          average_cycle_length: attrs.average_cycle_length ?? null,
          cycle_length_avg: attrs.cycle_length_avg ?? null,
          prediction_gating: attrs.prediction_gating ?? null,
          current_phase: attrs.current_phase ?? null,
          phase_day: attrs.phase_day ?? null,
          grouped_starts: attrs.grouped_starts ?? null,
          fertility_forecast: attrs.fertility_forecast ?? null,
          basal_temperatures: attrs.basal_temperatures ?? attrs.bbt_readings ?? null,
          symptom_history: attrs.symptom_history ?? attrs.symptoms_last_30 ?? null,
        },
        editMode: this._editMode,
        prefsVersion: this._prefsVersion,
        availableCount: available.length,
        availableIds: available.map((e) => e.entityId).join('|'),
      });
    }

    /** Returns a human-readable reason string for why the signature changed. */
    _describeSigChange(prev, next) {
      if (!prev) return 'initial';
      try {
        const a = JSON.parse(prev);
        const b = JSON.parse(next);
        const reasons = [];
        if (a.lang !== b.lang) reasons.push('lang');
        if (a.selectedEntityId !== b.selectedEntityId) reasons.push('selectedEntityId');
        if (a.entityState !== b.entityState) reasons.push('entityState');
        if (JSON.stringify(a.entityAttrs) !== JSON.stringify(b.entityAttrs)) reasons.push('entityAttrs');
        if (a.editMode !== b.editMode) reasons.push('editMode');
        if (a.prefsVersion !== b.prefsVersion) reasons.push('prefsVersion');
        if (a.availableCount !== b.availableCount || a.availableIds !== b.availableIds) reasons.push('availableEntities');
        return reasons.join(',') || 'unknown';
      } catch (_e) {
        return 'parse_error';
      }
    }

    _readDebugFlag() {
      try {
        if (typeof window === 'undefined') return false;
        if (window.MENSTRUATION_CYCLE_DASHBOARD_DEBUG === true) return true;
        return window.localStorage?.getItem('menstruation_cycle.dashboard_debug') === '1';
      } catch (_error) {
        return false;
      }
    }

    _debug(message, payload) {
      if (!this._debugEnabled) return;
      // eslint-disable-next-line no-console
      console.debug('[menstruation-cycle][dashboard]', message, payload);
    }

    _resolveMode(stateObj) {
      const stage = String(
        stateObj?.attributes?.onboarding_stage_effective || stateObj?.attributes?.onboarding_stage || 'established_cycle',
      ).toLowerCase();
      const age = stateObj?.attributes?.age_at_tracking;
      const underAge = Number.isInteger(age) && age >= 0 && age < TEEN_ADULT_AGE;
      return stage === 'pre_menarche' || stage === 'early_menarche' || underAge ? 'young' : 'general';
    }

    _storageKey(profile) {
      const userId = this._hass?.user?.id || 'anon';
      return `menstruation_cycle.dashboard_prefs.${userId}.${profile}`;
    }

    _preset(mode) {
      return JSON.parse(JSON.stringify(PRESETS[mode] || PRESETS.general));
    }

    // The part of the prefs that a view stores.
    _normalizeLayout(raw, preset) {
      const widgetVisibility = { ...preset.widgetVisibility };
      Object.entries(raw?.widgetVisibility || {}).forEach(([id, on]) => {
        if (WIDGET_IDS.includes(id) && typeof on === 'boolean') widgetVisibility[id] = on;
      });
      const rawOrder = Array.isArray(raw?.widgetOrder) ? raw.widgetOrder.filter((id) => WIDGET_IDS.includes(id)) : [];
      const widgetOrder = [...rawOrder, ...WIDGET_IDS.filter((id) => !rawOrder.includes(id))];
      const widgetSpan = {};
      Object.entries(raw?.widgetSpan || {}).forEach(([id, span]) => {
        if (WIDGET_IDS.includes(id) && Number.isInteger(span) && span >= MIN_WIDGET_SPAN && span <= MAX_WIDGET_SPAN) widgetSpan[id] = span;
      });
      const widgetCollapsed = {};
      Object.entries(raw?.widgetCollapsed || {}).forEach(([id, on]) => {
        if (WIDGET_IDS.includes(id) && on === true) widgetCollapsed[id] = true;
      });
      return { widgetVisibility, widgetOrder, widgetSpan, widgetCollapsed };
    }

    _normalizePrefs(raw, profile, mode) {
      const preset = this._preset(mode);
      // Wunsch 01.10.2026: same show/hide + reorder pattern as widgets above,
      // for the quick-log modal's symptom categories.
      const categoryVisibility = { ...(raw?.categoryVisibility || {}) };
      const rawCategoryOrder = Array.isArray(raw?.categoryOrder) ? raw.categoryOrder.filter((key) => CATEGORY_KEYS.includes(key)) : [];
      const categoryOrder = [...rawCategoryOrder, ...CATEGORY_KEYS.filter((key) => !rawCategoryOrder.includes(key))];
      const discreetMode = typeof raw?.discreetMode === 'boolean' ? raw.discreetMode : preset.discreetMode;
      const animations = typeof raw?.animations === 'boolean' ? raw.animations : true;
      const chartRange = CHART_RANGES.includes(raw?.chartRange) ? raw.chartRange : 'auto';
      const theme = THEMES.includes(raw?.theme) ? raw.theme : 'auto';
      const teenStyle = TEEN_STYLES.includes(raw?.teenStyle) ? raw.teenStyle : 'auto';
      const accent = ACCENTS[raw?.accent] ? raw.accent : 'rose';
      // Prefs that exist already (an existing user, or a reset) never start the setup assistant.
      const onboarded = raw ? raw.onboarded !== false : false;
      const views = [];
      (Array.isArray(raw?.views) ? raw.views : []).slice(0, MAX_VIEWS).forEach((view) => {
        const id = typeof view?.id === 'string' && /^[\w-]{1,24}$/.test(view.id) ? view.id : null;
        const name = String(view?.name || '').trim().slice(0, 30);
        if (!id || !name || views.some((other) => other.id === id)) return;
        views.push({ id, name, layout: this._normalizeLayout(view.layout, preset) });
      });
      return {
        __profile: profile,
        __mode: mode,
        discreetMode,
        animations,
        chartRange,
        theme,
        teenStyle,
        accent,
        onboarded,
        ...this._normalizeLayout(raw, preset),
        views,
        activeView: views.some((view) => view.id === raw?.activeView) ? raw.activeView : (views[0]?.id || null),
        categoryVisibility,
        categoryOrder,
        myInfo: {
          displayName: String(raw?.myInfo?.displayName || '').trim(),
          pronouns: String(raw?.myInfo?.pronouns || '').trim(),
        },
      };
    }

    // ---- Views. All of these work on a prefs object (the saved prefs, or the draft while editing). ----
    _viewsOf(prefs) {
      return prefs?.views?.length ? prefs.views : [{ id: 'default', name: this._t('dashboard_view_standard') }];
    }

    _activeViewId(prefs) {
      const views = this._viewsOf(prefs);
      return views.some((view) => view.id === prefs?.activeView) ? prefs.activeView : views[0].id;
    }

    _layoutOf(prefs) {
      return JSON.parse(JSON.stringify(Object.fromEntries(LAYOUT_KEYS.map((key) => [key, prefs[key]]))));
    }

    // The first change to the views turns the implicit "Standard" view into a real one.
    _ensureViews(prefs) {
      if (prefs.views?.length) return;
      prefs.views = [{ id: 'default', name: this._t('dashboard_view_standard'), layout: this._layoutOf(prefs) }];
      prefs.activeView = 'default';
    }

    _switchViewIn(prefs, id) {
      this._ensureViews(prefs);
      const target = prefs.views.find((view) => view.id === id);
      if (!target) return false;
      const current = prefs.views.find((view) => view.id === this._activeViewId(prefs));
      if (current) current.layout = this._layoutOf(prefs);
      Object.assign(prefs, JSON.parse(JSON.stringify(target.layout)));
      prefs.activeView = id;
      return true;
    }

    // A new view starts as a copy of the current one, so it only has to be changed where it should differ.
    _addViewIn(prefs, name = '', layout = null) {
      this._ensureViews(prefs);
      if (prefs.views.length >= MAX_VIEWS) return null;
      const current = prefs.views.find((view) => view.id === this._activeViewId(prefs));
      if (current) current.layout = this._layoutOf(prefs);
      const id = `v${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
      if (layout) Object.assign(prefs, JSON.parse(JSON.stringify(layout)));
      const label = String(name || '').trim().slice(0, 30) || this._t('dashboard_view_default_name').replace('{n}', String(prefs.views.length + 1));
      prefs.views.push({ id, name: label, layout: this._layoutOf(prefs) });
      prefs.activeView = id;
      return id;
    }

    // A new view from a template: only its cards are shown, in its order; width and folding start fresh.
    _addTemplateView(prefs, key) {
      const template = VIEW_TEMPLATES.find(([id]) => id === key);
      if (!template) return null;
      const ids = template[2];
      return this._addViewIn(prefs, this._t(template[1]), {
        widgetVisibility: Object.fromEntries(WIDGET_IDS.map((id) => [id, ids.includes(id)])),
        widgetOrder: [...ids, ...WIDGET_IDS.filter((id) => !ids.includes(id))],
        widgetSpan: {},
        widgetCollapsed: {},
      });
    }

    _renameViewIn(prefs, id, name) {
      const clean = String(name || '').trim().slice(0, 30);
      this._ensureViews(prefs);
      const view = prefs.views.find((item) => item.id === id);
      if (view && clean) view.name = clean;
    }

    _deleteViewIn(prefs, id) {
      this._ensureViews(prefs);
      if (prefs.views.length <= 1) return;
      const wasActive = this._activeViewId(prefs) === id;
      prefs.views = prefs.views.filter((view) => view.id !== id);
      if (wasActive) this._switchViewIn(prefs, prefs.views[0].id);
    }

    // The prefs the controls act on: the draft while editing, else the saved ones.
    // ---- Touch: swipe sideways switches the view (month in the calendar), pulling down at the top refreshes. ----
    _scrollsSideways(node) {
      if (!(node.scrollWidth > node.clientWidth + 2) || typeof getComputedStyle !== 'function') return false;
      return ['auto', 'scroll'].includes(getComputedStyle(node).overflowX);
    }

    _atTop() {
      const top = this.getBoundingClientRect?.().top ?? 0;
      this._topY = Math.max(this._topY ?? top, top);
      return top >= this._topY - 1;
    }

    _swipeStart(event) {
      this._swipe = null;
      if (this._editMode || this._wizard || event.touches?.length !== 1) return;
      const nodes = (event.composedPath?.() || []).filter((node) => node?.nodeType === 1);
      if (nodes.some((node) => /^(INPUT|SELECT|TEXTAREA)$/.test(node.tagName) || node.classList?.contains('mc-modal') || this._scrollsSideways(node))) return;
      const calendar = nodes.find((node) => node.localName === 'menstruation-calendar-card') || null;
      if (calendar?._modalIso) return;
      const touch = event.touches[0];
      this._swipe = { x: touch.clientX, y: touch.clientY, time: Date.now(), calendar, atTop: this._atTop() };
    }

    _swipeMove(event) {
      const swipe = this._swipe;
      const touch = event.touches?.[0];
      if (!swipe || !touch) return;
      const dy = touch.clientY - swipe.y;
      const pulling = swipe.atTop && !swipe.calendar && dy > 12 && dy > Math.abs(touch.clientX - swipe.x) * 1.5;
      let hint = this.shadowRoot?.querySelector?.('.ptr');
      if (!pulling) {
        hint?.remove();
        return;
      }
      if (!hint) {
        hint = document.createElement('div');
        hint.className = 'ptr';
        this.shadowRoot.querySelector('.page')?.appendChild(hint);
      }
      hint.textContent = this._t(dy >= PULL_MIN_PX ? 'dashboard_release_refresh' : 'dashboard_pull_refresh');
    }

    _swipeEnd(event) {
      const swipe = this._swipe;
      const touch = event.changedTouches?.[0];
      this._swipe = null;
      this.shadowRoot?.querySelector?.('.ptr')?.remove();
      if (!swipe || !touch) return;
      const dx = touch.clientX - swipe.x;
      const dy = touch.clientY - swipe.y;
      if (swipe.atTop && !swipe.calendar && dy >= PULL_MIN_PX && dy > Math.abs(dx) * 1.5) {
        this._refreshNow();
      } else if (Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 2 && Date.now() - swipe.time < 700) {
        if (swipe.calendar) {
          swipe.calendar._changeMonth(dx < 0 ? 1 : -1);
          swipe.calendar._render();
        } else {
          this._stepView(dx < 0 ? 1 : -1);
        }
      }
    }

    // Loads everything again: the long history, the household bar and the settings from the server.
    _refreshNow() {
      this._fullHistoryCache = {};
      this._historyErrors.clear();
      this._householdSummaryFetchedAt = 0;
      this._message = this._t('dashboard_refreshed');
      this._lastRenderSig = null;
      this.render();
      this._syncPrefsFromBackend(this._activeProfile, this._activeMode);
    }

    _look() {
      return this._editMode ? this._editDraft : this._prefs;
    }

    // Teen design: "on" or "off" by the user's choice, otherwise (auto) for the young profile.
    _teen(prefs = this._look()) {
      if (prefs?.teenStyle === 'on') return true;
      if (prefs?.teenStyle === 'off') return false;
      return this._activeMode === 'young';
    }

    // Title of a card in the teen design: friendlier wording where there is one (dashboard_teen_title_<card>), else the normal title.
    _teenText(widgetId, title) {
      if (!this._teen()) return title;
      const key = `dashboard_teen_title_${widgetId}`;
      const own = this._t(key);
      return own !== key ? own : title;
    }

    _teenSticker(widgetId) {
      return this._teen() && TEEN_STICKERS[widgetId] ? `<span class="sticker" aria-hidden="true">${TEEN_STICKERS[widgetId]}</span>` : '';
    }

    // Sets theme and accent colour on the panel itself, so the cards inside follow.
    _applyLook(prefs) {
      const theme = THEMES.includes(prefs?.theme) ? prefs.theme : 'auto';
      if (theme === 'auto') this.removeAttribute?.('data-theme');
      else this.setAttribute?.('data-theme', theme);
      if (this._teen(prefs)) this.setAttribute?.('data-teen', '');
      else this.removeAttribute?.('data-teen');
      const accent = prefs?.accent && prefs.accent !== 'rose' ? ACCENTS[prefs.accent] : null;
      if (accent) {
        this.style?.setProperty('--mc-accent', accent);
        this.style?.setProperty('--mc-accent-deep', `color-mix(in srgb, ${accent} 80%, #000)`);
      } else {
        this.style?.removeProperty('--mc-accent');
        this.style?.removeProperty('--mc-accent-deep');
      }
    }

    _renderLookControls(prefs) {
      const themes = THEMES.map((id) => `<option value="${id}"${prefs.theme === id ? ' selected' : ''}>${escapeHtml(this._t(`dashboard_theme_${id}`))}</option>`).join('');
      const swatches = Object.entries(ACCENTS).map(([id, color]) => `<button type="button" class="accent-swatch" data-action="accent" data-accent="${id}" aria-pressed="${prefs.accent === id}" aria-label="${escapeHtml(this._t(`dashboard_accent_${id}`))}" title="${escapeHtml(this._t(`dashboard_accent_${id}`))}" style="background:${color}"></button>`).join('');
      const teenStyles = TEEN_STYLES.map((id) => `<option value="${id}"${(prefs.teenStyle || 'auto') === id ? ' selected' : ''}>${escapeHtml(this._t(`dashboard_teen_style_${id}`))}</option>`).join('');
      return `<label>${escapeHtml(this._t('dashboard_theme'))} <select data-pref="theme">${themes}</select></label>
          <label>${escapeHtml(this._t('dashboard_teen_style'))} <select data-pref="teenStyle">${teenStyles}</select></label>
          <div class="accent-picker" role="group" aria-label="${escapeHtml(this._t('dashboard_accent'))}">${swatches}</div>`;
    }

    // Step 2 of the setup assistant: which cards are shown.
    _applyCardsPreset(prefs, kind) {
      const base = this._preset(this._activeMode).widgetVisibility;
      prefs.widgetVisibility = Object.fromEntries(WIDGET_IDS.map((id) => [id, kind === 'all' ? true : (kind === 'compact' ? COMPACT_WIDGETS.includes(id) : base[id] !== false)]));
    }

    _wizardSyncName() {
      const input = this.shadowRoot?.querySelector('[data-wizard="view-name"]');
      if (input && this._wizard) this._wizard.viewName = input.value;
    }

    _wizardFinish(withView) {
      if (!this._wizard) return;
      this._wizardSyncName();
      const prefs = this._look();
      const name = withView ? String(this._wizard.viewName || '').trim() : '';
      if (name) {
        const first = this._viewsOf(prefs)[0].id;
        if (this._addViewIn(prefs, name)) this._switchViewIn(prefs, first); // the new view is there, the first one stays shown
      }
      prefs.onboarded = true;
      this._wizard = null;
      if (!this._editMode) this._savePrefs();
      this._enterPlayed = false;
      this.render();
    }

    // Opens the assistant once for a profile that has no saved settings anywhere (checked after the sync with the server).
    _maybeStartWizard(profile) {
      if (this._activeProfile !== profile || !this._prefs || this._prefs.onboarded || this._wizard || this._editMode) return;
      this._wizard = { step: 1, cards: 'standard', viewName: '' };
      this.render();
    }

    _renderWizard() {
      if (!this._wizard) return '';
      const prefs = this._look();
      const step = this._wizard.step;
      let body;
      if (step === 1) {
        body = `<h3>${escapeHtml(this._t('dashboard_wizard_display_title'))}</h3>
          <div class="wizard-controls">
            ${this._renderLookControls(prefs)}
            <label class="toggle"><input type="checkbox" data-pref="discreetMode" ${prefs.discreetMode ? 'checked' : ''}/> ${escapeHtml(this._t('dashboard_discreet_mode'))}</label>
            <label class="toggle"><input type="checkbox" data-pref="animations" ${prefs.animations !== false ? 'checked' : ''}/> ${escapeHtml(this._t('dashboard_animations'))}</label>
          </div>`;
      } else if (step === 2) {
        const choice = (kind) => `<button type="button" class="wizard-choice" data-action="wizard-cards" data-cards="${kind}" aria-pressed="${this._wizard.cards === kind}"><strong>${escapeHtml(this._t(`dashboard_wizard_cards_${kind}`))}</strong><span>${escapeHtml(this._t(`dashboard_wizard_cards_${kind}_hint`))}</span></button>`;
        body = `<h3>${escapeHtml(this._t('dashboard_wizard_cards_title'))}</h3>
          <div class="wizard-choices">${choice('compact')}${choice('standard')}${choice('all')}</div>
          <p class="helper">${escapeHtml(this._t('dashboard_wizard_cards_hint'))}</p>`;
      } else {
        body = `<h3>${escapeHtml(this._t('dashboard_wizard_view_title'))}</h3>
          <p class="helper">${escapeHtml(this._t('dashboard_wizard_view_hint'))}</p>
          <input type="text" maxlength="30" data-wizard="view-name" value="${escapeHtml(this._wizard.viewName || '')}" placeholder="${escapeHtml(this._t('dashboard_wizard_view_placeholder'))}" aria-label="${escapeHtml(this._t('dashboard_view_name'))}"/>`;
      }
      const last = step === WIZARD_STEPS;
      return `<div class="mc-modal-backdrop wizard-backdrop" role="presentation">
          <div class="mc-modal wizard" role="dialog" aria-modal="true" aria-label="${escapeHtml(this._t('dashboard_wizard_title'))}">
            <div class="wizard-head"><h2>${escapeHtml(this._t('dashboard_wizard_title'))}</h2><span class="helper">${escapeHtml(this._t('dashboard_wizard_step').replace('{n}', String(step)).replace('{total}', String(WIZARD_STEPS)))}</span></div>
            ${body}
            <div class="wizard-actions">
              <button type="button" data-action="wizard-skip">${escapeHtml(this._t('dashboard_wizard_skip'))}</button>
              <span class="wizard-nav">
                ${step > 1 ? `<button type="button" data-action="wizard-back">${escapeHtml(this._t('dashboard_wizard_back'))}</button>` : ''}
                <button type="button" class="mode-btn active" data-action="${last ? 'wizard-done' : 'wizard-next'}">${escapeHtml(this._t(last ? 'dashboard_wizard_done' : 'dashboard_wizard_next'))}</button>
              </span>
            </div>
          </div>
        </div>`;
    }

    // A view as a short text to copy to another device or profile, and back.
    _viewCode(prefs) {
      const view = this._viewsOf(prefs).find((item) => item.id === this._activeViewId(prefs));
      return VIEW_CODE_PREFIX + btoa(unescape(encodeURIComponent(JSON.stringify({ n: view?.name || '', l: this._layoutOf(prefs) }))));
    }

    // The look (theme, accent colour, teen design) as a short text for another device or profile, and back.
    _lookCode(prefs) {
      return LOOK_CODE_PREFIX + btoa(JSON.stringify({ t: prefs.theme, a: prefs.accent, n: prefs.teenStyle }));
    }

    // Applies what is valid in the code to the prefs; false when there is nothing valid in it.
    _importLookCode(prefs, code) {
      let data;
      try {
        const text = String(code || '').trim();
        if (!text.startsWith(LOOK_CODE_PREFIX)) return false;
        data = JSON.parse(atob(text.slice(LOOK_CODE_PREFIX.length)));
      } catch (_error) {
        return false;
      }
      if (!data || typeof data !== 'object') return false;
      let found = false;
      if (THEMES.includes(data.t)) { prefs.theme = data.t; found = true; }
      if (Object.prototype.hasOwnProperty.call(ACCENTS, data.a)) { prefs.accent = data.a; found = true; }
      if (TEEN_STYLES.includes(data.n)) { prefs.teenStyle = data.n; found = true; }
      return found;
    }

    // Returns the new view's name, or 'error' / 'full'.
    _importViewCode(prefs, code) {
      let data;
      try {
        const text = String(code || '').trim();
        if (!text.startsWith(VIEW_CODE_PREFIX)) return 'error';
        data = JSON.parse(decodeURIComponent(escape(atob(text.slice(VIEW_CODE_PREFIX.length)))));
        if (!data || typeof data !== 'object' || typeof data.l !== 'object' || !data.l) return 'error';
      } catch (_error) {
        return 'error';
      }
      const layout = this._normalizeLayout(data.l, this._preset(this._activeMode));
      const id = this._addViewIn(prefs, String(data.n || ''), layout);
      return id ? prefs.views.find((view) => view.id === id).name : 'full';
    }

    _goToView(id) {
      const prefs = this._editMode ? this._editDraft : this._prefs;
      if (!prefs || !this._switchViewIn(prefs, id)) return;
      if (!this._editMode) {
        this._savePrefs();
        this._enterPlayed = false; // play the opening animation again
      }
      this.render();
    }

    _stepView(direction) {
      const views = this._viewsOf(this._prefs);
      const next = views[views.findIndex((view) => view.id === this._activeViewId(this._prefs)) + direction];
      if (views.length > 1 && next) this._goToView(next.id);
    }

    _renderViewSwitch() {
      const views = this._viewsOf(this._prefs);
      if (views.length < 2) return '';
      const active = this._activeViewId(this._prefs);
      return `<div class="view-switch" role="group" aria-label="${escapeHtml(this._t('dashboard_views'))}">${views.map((view) => `<button type="button" data-action="view-switch" data-view="${escapeHtml(view.id)}" aria-pressed="${view.id === active}">${escapeHtml(view.name)}</button>`).join('')}</div>`;
    }

    _renderSubnav(shownIds) {
      const switcher = this._renderViewSwitch();
      const nav = this._renderJumpNav(shownIds);
      return switcher || nav ? `<div class="subnav">${switcher}${nav}</div>` : '';
    }

    // Edit mode: pick, add, rename and delete views; the cards on the grid below always belong to the picked view.
    _renderViewEditor() {
      const draft = this._editDraft;
      const views = this._viewsOf(draft);
      const active = this._activeViewId(draft);
      const current = views.find((view) => view.id === active) || views[0];
      const pills = views.map((view) => `<button type="button" class="edit-chip${view.id === active ? ' active' : ''}" data-action="view-switch" data-view="${escapeHtml(view.id)}" aria-pressed="${view.id === active}">${escapeHtml(view.name)}</button>`).join('');
      const add = views.length < MAX_VIEWS ? `<button type="button" class="edit-chip" data-action="view-add"><span aria-hidden="true">＋</span> ${escapeHtml(this._t('dashboard_view_new'))}</button>` : '';
      const templates = views.length < MAX_VIEWS
        ? `<p class="helper">${escapeHtml(this._t('dashboard_view_templates'))}</p><div class="edit-tray">${VIEW_TEMPLATES.map(([key, label]) => `<button type="button" class="edit-chip" data-action="view-template" data-template="${key}"><span aria-hidden="true">＋</span> ${escapeHtml(this._t(label))}</button>`).join('')}</div>`
        : '';
      const rename = `<label class="edit-view-name">${escapeHtml(this._t('dashboard_view_name'))} <input type="text" maxlength="30" data-pref="viewName" data-view="${escapeHtml(current.id)}" value="${escapeHtml(current.name)}"/></label>`;
      const remove = views.length > 1 ? `<button type="button" data-action="view-delete" data-view="${escapeHtml(current.id)}">${escapeHtml(this._t('dashboard_view_delete'))}</button>` : '';
      return `<p class="helper">${escapeHtml(this._t('dashboard_views'))}</p>
          <div class="edit-tray">${pills}${add}</div>
          ${templates}
          <div class="edit-actions">${rename}${remove}</div>
          <div class="view-code-row"><button type="button" data-action="view-export">${escapeHtml(this._t('dashboard_view_export'))}</button><button type="button" data-action="view-import">${escapeHtml(this._t('dashboard_view_import'))}</button></div>
          <textarea rows="2" data-pref="viewCode" placeholder="${escapeHtml(this._t('dashboard_view_code'))}" aria-label="${escapeHtml(this._t('dashboard_view_code'))}">${escapeHtml(this._viewCodeText || '')}</textarea>
          <p class="helper">${escapeHtml(this._t('dashboard_view_hint'))}</p>`;
    }

    _loadPrefs(profile, mode) {
      const preset = this._preset(mode);
      let raw = null;
      try {
        raw = safeJsonParse(localStorage.getItem(this._storageKey(profile)));
      } catch (_error) {
        // localStorage may be unavailable (e.g. Safari private mode)
      }
      return this._normalizePrefs(raw, profile, mode);
    }

    // Scroll position per profile and view (localStorage, one small entry each): the panel opens where you left it.
    _scrollSlot() {
      return this._prefs && this._activeProfile ? `${this._activeProfile}|${this._activeViewId(this._prefs)}` : null;
    }

    // One small entry per profile+view; a saved value is never written back from what was read.
    _scrollKey(slot) {
      return `menstruation_cycle_scroll.${slot}`;
    }

    _readScroll(slot) {
      try {
        const y = Number(localStorage.getItem(this._scrollKey(slot)));
        return Number.isFinite(y) ? y : 0;
      } catch (_error) {
        return 0;
      }
    }

    _rememberScroll() {
      if (this._editMode) return;
      clearTimeout(this._scrollTimer);
      this._scrollTimer = setTimeout(() => {
        const slot = this._scrollSlot();
        if (!slot || this._scrollRestoring) return;
        const y = Math.round(window.scrollY || 0);
        try {
          if (y > 80) localStorage.setItem(this._scrollKey(slot), String(y));
          else localStorage.removeItem(this._scrollKey(slot));
        } catch (_error) {
          // localStorage may be unavailable
        }
      }, 300);
    }

    // After a render: the first time a profile+view is shown, go back to the remembered position. Late-loading cards make the page taller, so try again (only while the user has not scrolled on their own).
    _restoreScroll() {
      const slot = this._scrollSlot();
      if (this._editMode || !slot || slot === this._scrollSlotDone || !this.shadowRoot?.querySelector?.('[data-card]')) return;
      const first = this._scrollSlotDone === null;
      this._scrollSlotDone = slot;
      const y = this._readScroll(slot);
      if (first && !y) return;
      this._scrollRestoring = true;
      this._scrollAttempt(y, [500, 1200]);
    }

    _scrollAttempt(y, delays) {
      const go = () => {
        window.scrollTo?.(0, y);
        const at = window.scrollY || 0;
        if (!delays.length || Math.abs(at - y) <= 4) {
          this._scrollRestoring = false;
          return;
        }
        setTimeout(() => {
          if (Math.abs((window.scrollY || 0) - at) > 4) this._scrollRestoring = false; // the user scrolled meanwhile
          else this._scrollAttempt(y, delays.slice(1));
        }, delays[0]);
      };
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(go);
      else go();
    }

    _savePrefs() {
      if (!this._prefs) return;
      const { __profile, __mode, ...persisted } = this._prefs;
      try {
        localStorage.setItem(this._storageKey(this._activeProfile), JSON.stringify(persisted));
      } catch (_error) {
        // localStorage may be unavailable (e.g. Safari private mode)
      }
      this._prefsVersion++;
      this._pushPrefsToBackend(this._activeProfile, persisted);
    }

    // Wunsch 01.10.2026 ("auch in HA speichern?"): fire-and-forget write to
    // the save_dashboard_prefs service, so other browsers/devices signed in
    // as this HA user see the same widget/category settings. localStorage
    // above stays the instant-paint cache; this is the cross-device copy.
    _pushPrefsToBackend(profile, prefs) {
      if (!this._hass?.callService) return;
      this._hass.callService('menstruation_cycle', 'save_dashboard_prefs', { profile, prefs }).catch((err) => {
        console.warn('[menstruation-cycle-dashboard-panel] save_dashboard_prefs failed:', err);
      });
    }

    // Counterpart to _pushPrefsToBackend: called after _loadPrefs (which only
    // reads the local cache) to reconcile with whatever's saved server-side.
    // ponytail: last-fetch-wins, no merge/version check against a concurrent
    // local edit - narrow race (editing again within this round-trip, right
    // after a profile switch), not worth more than this comment.
    async _syncPrefsFromBackend(profile, mode) {
      if (!this._hass?.connection?.sendMessagePromise) return;
      if (this._prefsSyncFetching.has(profile)) return;
      this._prefsSyncFetching.add(profile);
      try {
        const result = await this._hass.connection.sendMessagePromise({
          type: 'call_service',
          domain: 'menstruation_cycle',
          service: 'get_dashboard_prefs',
          service_data: { profile },
          return_response: true,
        });
        const remote = result?.response?.prefs;
        if (this._activeProfile !== profile || this._activeMode !== mode) return;

        if (remote && typeof remote === 'object') {
          let previousLocalJson = null;
          try {
            previousLocalJson = localStorage.getItem(this._storageKey(profile));
          } catch (_error) {
            // localStorage may be unavailable (e.g. Safari private mode)
          }
          const remoteJson = JSON.stringify(remote);
          this._prefs = this._normalizePrefs(remote, profile, mode);
          try {
            localStorage.setItem(this._storageKey(profile), remoteJson);
          } catch (_error) {
            // localStorage may be unavailable (e.g. Safari private mode)
          }
          // Wunsch 01.10.2026 (Idee 4, "weitere Verbesserungen?"): only hint
          // when something actually arrived from elsewhere, not on every
          // normal load where the fetched copy just matches what this
          // browser already had cached — that would be a message on every
          // single app open.
          if (previousLocalJson !== remoteJson) {
            this._message = this._t('dashboard_prefs_synced') || 'Einstellungen von einem anderen Gerät übernommen.';
          }
          this.render();
          return;
        }

        // Wunsch 01.10.2026 (Idee 1, "weitere Verbesserungen?"): nothing
        // saved server-side yet for this profile. If this browser already
        // has prefs from before server-sync existed, push them now instead
        // of waiting for the next edit — otherwise a second device would
        // see "nothing" until this one's settings happen to get re-saved.
        let localRaw = null;
        try {
          localRaw = safeJsonParse(localStorage.getItem(this._storageKey(profile)));
        } catch (_error) {
          // localStorage may be unavailable (e.g. Safari private mode)
        }
        if (localRaw && typeof localRaw === 'object') {
          this._pushPrefsToBackend(profile, localRaw);
        }
      } catch (err) {
        console.warn('[menstruation-cycle-dashboard-panel] get_dashboard_prefs failed:', err);
      } finally {
        this._prefsSyncFetching.delete(profile);
        this._maybeStartWizard(profile);
      }
    }

    // Wunsch 30.09.2026: recently used symptom categories pinned to the top of
    // the quick-log modal, so frequent categories don't need scrolling past.
    // Per-profile, same localStorage convention as _storageKey above.
    _recentCategoriesKey(profile) {
      const userId = this._hass?.user?.id || 'anon';
      return `menstruation_cycle.recent_symptom_categories.${userId}.${profile}`;
    }

    _loadRecentCategories() {
      try {
        const raw = safeJsonParse(localStorage.getItem(this._recentCategoriesKey(this._activeProfile)));
        return Array.isArray(raw) ? raw.filter((key) => typeof key === 'string') : [];
      } catch (_error) {
        return [];
      }
    }

    _recordRecentCategory(key) {
      try {
        const recent = this._loadRecentCategories().filter((k) => k !== key);
        recent.unshift(key);
        localStorage.setItem(this._recentCategoriesKey(this._activeProfile), JSON.stringify(recent.slice(0, 4)));
      } catch (_error) {
        // localStorage may be unavailable (e.g. Safari private mode)
      }
    }

    _findPrimaryState() {
      if (!this._hass?.states) return null;
      const entries = Object.entries(this._hass.states)
        .filter(([entityId, state]) => entityId.startsWith('sensor.') && state?.attributes?.is_primary_profile_sensor === true);
      if (!entries.length) return null;
      entries.sort(([a], [b]) => a.localeCompare(b));
      return entries[0][1];
    }

    _getAvailableEntitiesFallback() {
      const states = this._hass?.states || {};
      const allSensors = Object.entries(states).filter(([id]) => id.startsWith('sensor.'));

      // Primary strategy: explicit marker (best, robust to entity_id renames) —
      // set only on the one sensor per profile meant to represent a selectable
      // person, not on the profile's other sensors (product usage, basal temp,
      // etc.) even though those also carry profile/entry_id attributes.
      let entities = allSensors
        .filter(([, state]) => state?.attributes?.is_primary_profile_sensor === true)
        .map(([entityId, state]) => ({
          entityId,
          name: state.attributes?.friendly_name || state.attributes?.profile || entityId,
          profile: state.attributes?.profile || '',
        }));

      // Fallback for older backend versions without the marker attribute yet:
      // integration markers (entry_id + profile), excluding known non-primary
      // per-profile sensors by entity_id pattern as a best-effort guess.
      if (entities.length === 0) {
        const isKnownSecondarySensor = (id) => id.includes('period_products') || id.includes('products_today') || id.includes('basal_temp');
        entities = allSensors
          .filter(([entityId, state]) =>
            !isKnownSecondarySensor(entityId) &&
            !!state?.attributes?.entry_id &&
            !!state?.attributes?.profile
          )
          .map(([entityId, state]) => ({
            entityId,
            name: state.attributes?.friendly_name || state.attributes?.profile || entityId,
            profile: state.attributes?.profile || '',
          }));
      }

      // Fallback if markers are missing on your setup:
      // keep non-period_products sensors that at least look cycle-related by attributes
      if (entities.length === 0) {
        const isPeriodProducts = (id) => id.includes('period_products') || id.includes('products_today');
        entities = allSensors
          .filter(([entityId, state]) => {
            if (isPeriodProducts(entityId)) return false;
            const a = state?.attributes || {};
            return (
              a.cycle_day !== undefined ||
              a.days_until_next_start !== undefined ||
              a.next_predicted_start !== undefined ||
              a.onboarding_stage !== undefined ||
              a.onboarding_stage_effective !== undefined
            );
          })
          .map(([entityId, state]) => ({
            entityId,
            name: state?.attributes?.friendly_name || entityId,
            profile: state?.attributes?.profile || '',
          }));
      }

      return entities.sort((a, b) => a.name.localeCompare(b.name));
    }

    _getAvailableEntities() {
      return this._availableEntities || this._getAvailableEntitiesFallback();
    }

    async _loadEntitiesFromRegistry() {
      if (!this._hass?.connection) throw new Error('No hass connection');
      const conn = this._hass.connection;

      // Defensive timeout — these WebSocket calls previously had no time
      // limit at all. If either one hangs (no error, just never resolving —
      // e.g. an unresponsive connection), the entire dashboard would be
      // stuck on the loading screen forever with nothing in the console to
      // diagnose, since a hang isn't a rejection. 8s is generous for a
      // normal HA instance while still bounding the worst case.
      const withTimeout = (promise, label) => Promise.race([
        promise,
        new Promise((_, reject) => setTimeout(() => reject(new Error(`Timed out waiting for ${label}`)), 8000)),
      ]);

      // 1. Get all config entries for this integration
      const configEntries = await withTimeout(conn.sendMessagePromise({ type: 'config_entries/get' }), 'config_entries/get');
      const integrationEntryIds = new Set(
        (Array.isArray(configEntries) ? configEntries : [])
          .filter((entry) => entry.domain === 'menstruation_cycle')
          .map((entry) => entry.entry_id)
      );

      if (integrationEntryIds.size === 0) {
        this._debug('No menstruation_cycle config entries found, using fallback');
        return this._getAvailableEntitiesFallback();
      }

      // 2. Get entity registry and filter to our integration's sensors
      const entityRegistry = await withTimeout(conn.sendMessagePromise({ type: 'config/entity_registry/list' }), 'config/entity_registry/list');
      const registeredEntityIds = new Set(
        (Array.isArray(entityRegistry) ? entityRegistry : [])
          .filter(
            (entry) =>
              entry.config_entry_id &&
              integrationEntryIds.has(entry.config_entry_id) &&
              entry.entity_id.startsWith('sensor.')
          )
          .map((entry) => entry.entity_id)
      );

      // 3. Map to current states — keep only the one sensor per profile marked
      // as the primary/selectable one (the registry entries above don't carry
      // live state attributes, so this marker can only be checked here, not
      // in the registry filter above).
      const states = this._hass?.states || {};
      const buildEntity = (entityId) => {
        const state = states[entityId];
        return {
          entityId,
          name: state?.attributes?.friendly_name || entityId,
          profile: state?.attributes?.profile || '',
        };
      };

      let entities = Array.from(registeredEntityIds)
        .filter((entityId) => entityId in states && states[entityId]?.attributes?.is_primary_profile_sensor === true)
        .map(buildEntity);

      // Safety net for a backend that hasn't been updated yet (doesn't set the
      // marker attribute): fall back to a best-effort name-pattern exclusion
      // rather than leaving the person with zero selectable profiles.
      if (entities.length === 0) {
        const isKnownSecondarySensor = (id) => id.includes('period_products') || id.includes('products_today') || id.includes('basal_temp');
        entities = Array.from(registeredEntityIds)
          .filter((entityId) => entityId in states && !isKnownSecondarySensor(entityId))
          .map(buildEntity);
      }

      entities.sort((a, b) => a.name.localeCompare(b.name));
      this._debug('Registry-discovered entities', entities.map((e) => e.entityId));
      return entities;
    }

    _applyEntitySelection() {
      const available = this._availableEntities || [];
      const userId = this._hass?.user?.id;
      if (available.length > 0) {
        const currentStillValid = this._selectedEntityId && available.some((e) => e.entityId === this._selectedEntityId);
        if (!currentStillValid) {
          const savedEntityId = userId ? this._getSelectedEntity(userId) : null;
          const found = savedEntityId ? available.find((e) => e.entityId === savedEntityId) : null;
          this._selectedEntityId = (found || available[0]).entityId;
        }
      } else {
        this._selectedEntityId = null;
      }
    }

    _selectedEntityKey(userId) {
      return `menstruation_cycle.dashboard_selected_entity.${userId}`;
    }

    _getSelectedEntity(userId) {
      try {
        const saved = localStorage.getItem(this._selectedEntityKey(userId));
        return saved ? JSON.parse(saved) : null;
      } catch (_error) {
        return null;
      }
    }

    _setSelectedEntity(userId, entityId) {
      try {
        localStorage.setItem(this._selectedEntityKey(userId), JSON.stringify(entityId));
      } catch (_error) {
        // localStorage may be unavailable (e.g. Safari private mode)
      }
    }

    _handleEntityChange(entityId) {
      const userId = this._hass?.user?.id;
      if (userId) {
        this._setSelectedEntity(userId, entityId);
      }
      this._selectedEntityId = entityId;
      const stateObj = this._hass?.states?.[entityId] || null;
      this._activeProfile = stateObj?.attributes?.profile || 'default';
      this._activeMode = this._resolveMode(stateObj);
      this._prefs = this._loadPrefs(this._activeProfile, this._activeMode);
      this._prefsVersion++;
      this._syncPrefsFromBackend(this._activeProfile, this._activeMode);
      // Force render regardless of sig — entity was explicitly changed by user
      this._lastRenderSig = null;
      this._enterPlayed = false; // play the opening animation again for the other profile
      this.render();
    }

    _t(key) {
      const i18n = this._getI18n();
      const dict = i18n.cache?.[this._lang] || {};
      const english = i18n.cache?.en || i18n.fallback?.en || PANEL_FALLBACK_EN;
      // The teen design has a friendlier wording for some texts (translation key "teen_<key>").
      if (this._teen()) {
        const friendly = dict[`teen_${key}`] ?? english[`teen_${key}`];
        if (friendly !== undefined) return friendly;
      }
      return dict[key] ?? english[key] ?? key;
    }

    _todayIso() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }

    // Maps the languages we ship to full locale codes for date formatting; any other code is used as is.
    _localeCode() {
      const map = { de: 'de-DE', en: 'en-US', fr: 'fr-FR', es: 'es-ES', pl: 'pl-PL', sv: 'sv-SE' };
      return map[this._lang] || (this._lang === 'en' ? 'en-US' : this._lang);
    }

    /**
     * Formats an ISO date string (YYYY-MM-DD) for display in the person's language
     * (e.g. "16.08.2026" for German, "8/16/2026" for English) instead of showing the
     * raw ISO string. Returns the original value unchanged if it isn't a valid date,
     * so callers can safely pass through already-formatted or placeholder values.
     */
    _formatDate(isoString, options = { day: '2-digit', month: '2-digit', year: 'numeric' }) {
      if (!isoString) return isoString;
      // Same dates are formatted again on every render (year overview, history, ...) and
      // toLocaleDateString builds a new Intl formatter each time, so remember the results.
      const cacheKey = `${this._localeCode()}|${JSON.stringify(options)}|${isoString}`;
      const hit = formatDateCache.get(cacheKey);
      if (hit !== undefined) return hit;
      const d = new Date(isoString);
      if (Number.isNaN(d.getTime())) return isoString;
      try {
        const text = d.toLocaleDateString(this._localeCode(), options);
        if (formatDateCache.size >= 4000) formatDateCache.clear();
        formatDateCache.set(cacheKey, text);
        return text;
      } catch (_err) {
        return isoString;
      }
    }

    /**
     * Formats a full ISO datetime (e.g. a state's last_updated/last_changed) as a
     * localized date + time string, used for the "last updated" indicator.
     */
    _formatDateTime(isoString) {
      if (!isoString) return null;
      const d = new Date(isoString);
      if (Number.isNaN(d.getTime())) return null;
      try {
        return d.toLocaleString(this._localeCode(), {
          day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
        });
      } catch (_err) {
        return null;
      }
    }

    async _saveQuickLog(form) {
      const stateObj = this._selectedEntityId ? (this._hass?.states?.[this._selectedEntityId] || null) : null;
      if (!this._hass || !stateObj) return;
      const entryId = stateObj.attributes.entry_id;
      const bleeding = String(form.get('bleeding') || '').trim();
      const pain = String(form.get('pain') || '').trim();
      const mood = String(form.get('mood') || '').trim();
      const note = String(form.get('note') || '').trim();

      const symptomData = {};
      if (bleeding) symptomData.bleeding_strength = bleeding;
      if (pain && pain !== 'none') {
        // `pain` is a multi-select field on the backend (add_symptom merges per key,
        // replacing the whole value — not per array item), so sending just this one
        // selection would silently wipe out any other pain types already logged for
        // today via the full calendar card. Merge with what's already there instead.
        const todayIso = this._todayIso();
        const attrsForMerge = stateObj?.attributes || {};
        const todayHistory = Array.isArray(attrsForMerge.symptom_history)
          ? attrsForMerge.symptom_history.find((e) => e?.date === todayIso)
          : null;
        const existingPain = Array.isArray(todayHistory?.pain) ? todayHistory.pain : [];
        symptomData.pain = Array.from(new Set([...existingPain, pain]));
      }
      // `mood`/`note` were previously captured here into `_quickLogScratch`
      // (just to keep the typed text visible across re-renders) but never
      // actually sent to the backend - the fields looked functional but
      // silently did nothing when saved (fixed 03.09.2026, alongside the
      // matching backend fix in const.py/__init__.py that had rejected both
      // keys outright anyway). Unlike `pain` above, a single overwrite is
      // the CORRECT behavior here, not a bug to guard against: mood/note are
      // single free-text values for the day, not a multi-select list where
      // dropping other selections would lose data.
      if (mood) symptomData.mood = mood;
      if (note) symptomData.note = note;

      this._quickLogScratch = { mood, note };
      if (!Object.keys(symptomData).length) {
        this._message = this._t('dashboard_quick_log_no_changes');
        this.render();
        return;
      }

      this._pending = true;
      this.render();
      try {
        await this._hass.callService('menstruation_cycle', 'add_symptom', {
          entry_id: entryId,
          date: this._todayIso(),
          symptom_data: symptomData,
        });
        this._message = this._t('symptom_saved');
      } catch (_error) {
        this._message = this._t('symptom_save_error');
      }
      this._pending = false;
      this.render();
    }

    // Doctor report straight from the panel: export_doctor_report returns the HTML (it is also saved in the export
    // folder), which becomes a blob link to open or download. The report language follows the panel language.
    async _createDoctorReport() {
      const conn = this._hass?.connection;
      if (!conn?.sendMessagePromise || !this._selectedEntityId || this._doctorReportBusy) return;
      const attrs = this._hass.states?.[this._selectedEntityId]?.attributes || {};
      // The name is read from the field itself (a change event may not have fired yet) and only kept in memory.
      const nameField = this.shadowRoot?.querySelector?.('[data-action="doctor-report-name"]');
      const patientName = String(nameField ? nameField.value : this._doctorReportName || '').trim();
      this._doctorReportName = patientName;
      this._doctorReportBusy = true;
      this.render();
      try {
        const result = await conn.sendMessagePromise({
          type: 'call_service',
          domain: 'menstruation_cycle',
          service: 'export_doctor_report',
          service_data: {
            entity_id: this._selectedEntityId,
            ...(attrs.profile ? { profile: attrs.profile } : {}),
            days_back: this._doctorReportDays || 180,
            ...(patientName ? { patient_name: patientName } : {}),
            language: ['de', 'en', 'es', 'fr', 'pl', 'sv'].includes(this._lang) ? this._lang : 'en',
          },
          return_response: true,
        });
        const html = result?.response?.html;
        if (typeof html !== 'string' || !html) throw new Error('no report returned');
        if (this._doctorReport?.url && typeof URL !== 'undefined' && URL.revokeObjectURL) URL.revokeObjectURL(this._doctorReport.url);
        this._doctorReport = {
          url: URL.createObjectURL(new Blob([html], { type: 'text/html' })),
          name: result.response.filename || 'doctor_report.html',
          entityId: this._selectedEntityId,
        };
        this._message = '';
      } catch (_error) {
        this._doctorReport = null;
        this._message = this._t('dashboard_doctor_report_error');
      }
      this._doctorReportBusy = false;
      this.render();
    }

    // Year calendar for printing: export_wall_calendar returns the HTML (also saved in the export folder), shown as a
    // blob link like the doctor report. The language follows the panel language.
    async _createWallCalendar() {
      const conn = this._hass?.connection;
      if (!conn?.sendMessagePromise || !this._selectedEntityId || this._wallCalendarBusy) return;
      const attrs = this._hass.states?.[this._selectedEntityId]?.attributes || {};
      const year = this._wallYear || new Date().getFullYear();
      this._wallCalendarBusy = true;
      this.render();
      try {
        const result = await conn.sendMessagePromise({
          type: 'call_service',
          domain: 'menstruation_cycle',
          service: 'export_wall_calendar',
          service_data: {
            entity_id: this._selectedEntityId,
            ...(attrs.profile ? { profile: attrs.profile } : {}),
            year,
            language: ['de', 'en', 'es', 'fr', 'pl', 'sv'].includes(this._lang) ? this._lang : 'en',
          },
          return_response: true,
        });
        const html = result?.response?.html;
        if (typeof html !== 'string' || !html) throw new Error('no calendar returned');
        if (this._wallCalendar?.url && typeof URL !== 'undefined' && URL.revokeObjectURL) URL.revokeObjectURL(this._wallCalendar.url);
        this._wallCalendar = {
          url: URL.createObjectURL(new Blob([html], { type: 'text/html' })),
          name: result.response.filename || `wall_calendar_${year}.html`,
          entityId: this._selectedEntityId,
        };
        this._message = '';
      } catch (_error) {
        this._wallCalendar = null;
        this._message = this._t('dashboard_wall_calendar_error');
      }
      this._wallCalendarBusy = false;
      this.render();
    }

    // The logged days as one CSV (date, then every field that was ever logged; lists joined with ";"), built in the
    // browser from the history the panel already holds.
    _historyCsv(stateObj) {
      const rows = (this._getFullSymptomHistory(stateObj) || []).filter((entry) => entry?.date).sort((a, b) => (a.date < b.date ? -1 : 1));
      const flat = (entry) => {
        const out = {};
        Object.entries(entry.symptom_data && typeof entry.symptom_data === 'object' ? { ...entry, ...entry.symptom_data } : entry).forEach(([key, value]) => {
          if (key === 'date' || key === 'symptom_data' || value === null || value === undefined || value === '' || (Array.isArray(value) && !value.length)) return;
          out[key] = Array.isArray(value) ? value.join(';') : typeof value === 'object' ? JSON.stringify(value) : String(value);
        });
        return out;
      };
      const flats = rows.map(flat);
      const columns = [...new Set(flats.flatMap((entry) => Object.keys(entry)))].sort();
      // a cell that starts with = + - @ would be read as a formula by a spreadsheet: prefix it with a quote
      const cell = (value) => {
        const text = String(value ?? '');
        const safe = /^[=+\-@\t\r]/.test(text) && !/^-?\d+(\.\d+)?$/.test(text) ? `'${text}` : text;
        return /[",\n;]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
      };
      return [['date', ...columns].map(cell).join(','), ...rows.map((entry, i) => [entry.date, ...columns.map((key) => flats[i][key] ?? '')].map(cell).join(','))].join('\n');
    }

    _renderExportActions(stateObj, discreetMode) {
      if (discreetMode || !this._selectedEntityId) return '';
      const busy = !!this._wallCalendarBusy;
      const done = this._wallCalendar && this._wallCalendar.entityId === this._selectedEntityId ? this._wallCalendar : null;
      const links = done
        ? ` <a href="${escapeHtml(done.url)}" target="_blank" rel="noopener">${escapeHtml(this._t('export_open'))}</a>`
          + ` · <a href="${escapeHtml(done.url)}" download="${escapeHtml(done.name)}">${escapeHtml(this._t('export_download'))}</a>`
        : '';
      const thisYear = new Date().getFullYear();
      const year = this._wallYear || thisYear;
      const years = [thisYear - 1, thisYear, thisYear + 1].map((value) => `<option value="${value}"${value === year ? ' selected' : ''}>${value}</option>`).join('');
      const hasHistory = (this._getFullSymptomHistory(stateObj) || []).some((entry) => entry?.date);
      return `<div class="today-row today-more-body">
        <span class="today-label">${escapeHtml(this._t('dashboard_wall_calendar_title'))}</span>
        <select data-action="wall-calendar-year" aria-label="${escapeHtml(this._t('dashboard_wall_calendar_title'))}"${busy ? ' disabled' : ''}>${years}</select>
        <button type="button" data-action="create-wall-calendar"${busy ? ' disabled' : ''}>${escapeHtml(this._t(busy ? 'dashboard_doctor_report_busy' : 'dashboard_wall_calendar_create'))}</button>${links}</div>
        <div class="today-row today-more-body">
        <span class="today-label">${escapeHtml(this._t('dashboard_history_csv_title'))}</span>
        <button type="button" data-action="download-history-csv"${hasHistory ? '' : ' disabled'}>${escapeHtml(this._t('dashboard_history_csv_create'))}</button></div>`;
    }

    _downloadHistoryCsv() {
      const stateObj = this._hass?.states?.[this._selectedEntityId];
      if (!stateObj) return;
      const url = URL.createObjectURL(new Blob([`﻿${this._historyCsv(stateObj)}`], { type: 'text/csv;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = `cycle_history_${this._todayIso()}.csv`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    _renderDoctorReportAction(discreetMode) {
      if (discreetMode || !this._selectedEntityId) return '';
      const busy = !!this._doctorReportBusy;
      const report = this._doctorReport && this._doctorReport.entityId === this._selectedEntityId ? this._doctorReport : null;
      const links = report
        ? ` <a href="${escapeHtml(report.url)}" target="_blank" rel="noopener">${escapeHtml(this._t('export_open'))}</a>`
          + ` · <a href="${escapeHtml(report.url)}" download="${escapeHtml(report.name)}">${escapeHtml(this._t('export_download'))}</a>`
        : '';
      const days = this._doctorReportDays || 180;
      const options = [[90, 'months_3'], [180, 'months_6'], [365, 'months_12']]
        .map(([value, key]) => `<option value="${value}"${value === days ? ' selected' : ''}>${escapeHtml(this._t(key))}</option>`)
        .join('');
      return `<div class="today-row today-more-body">
        <span class="today-label">${escapeHtml(this._t('doctor_report_title'))}</span>
        <select data-action="doctor-report-days" aria-label="${escapeHtml(this._t('doctor_report_title'))}"${busy ? ' disabled' : ''}>${options}</select>
        <input type="text" data-action="doctor-report-name" value="${escapeHtml(this._doctorReportName || '')}" placeholder="${escapeHtml(this._t('patient_name'))}" autocomplete="off"${busy ? ' disabled' : ''} />
        <button type="button" data-action="create-doctor-report"${busy ? ' disabled' : ''}>${escapeHtml(this._t(busy ? 'dashboard_doctor_report_busy' : 'dashboard_doctor_report_create'))}</button>${links}</div>`;
    }

    // "Open notes about your data": the integration's own Home Assistant repair issues (storage check, missing
    // periods, ...), counted via the frontend's repairs/list_issues and refreshed at most every 5 minutes. Any
    // failure (older HA, no permission) just hides the line.
    _fetchOpenIssues() {
      const conn = this._hass?.connection;
      const now = Date.now();
      if (!conn?.sendMessagePromise || this._openIssuesFetching || (this._openIssuesAt && now - this._openIssuesAt < 300000)) return;
      this._openIssuesFetching = true;
      this._openIssuesAt = now;
      conn.sendMessagePromise({ type: 'repairs/list_issues' })
        .then((result) => (Array.isArray(result?.issues)
          ? result.issues.filter((issue) => issue && issue.domain === 'menstruation_cycle' && !issue.ignored).length
          : 0))
        .catch(() => 0)
        .then((count) => {
          this._openIssuesFetching = false;
          if (count !== this._openIssues) {
            this._openIssues = count;
            this.render();
          }
        });
    }

    _renderOpenIssues(discreetMode) {
      if (discreetMode) return '';
      this._fetchOpenIssues();
      if (!this._openIssues) return '';
      const text = this._t('dashboard_open_issues').replace('{count}', String(this._openIssues));
      return `<p class="helper" style="margin:6px 0 0;"><a href="/config/repairs" style="color:inherit;">${escapeHtml(text)} →</a></p>`;
    }

    // Same rule as the backend (NEW_PERIOD_MIN_GAP_DAYS): a bleeding within 14 days of a period day is no new period.
    // A start inside that window is asked about first, so a tap on the wrong day does not create a bogus cycle.
    _isoDaysAgo(daysAgo) {
      const day = new Date();
      day.setDate(day.getDate() - (Number(daysAgo) || 0));
      return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`;
    }

    _daysSinceLastPeriodDay(daysAgo) {
      const history = this._hass?.states?.[this._selectedEntityId]?.attributes?.history;
      if (!Array.isArray(history) || !history.length) return null;
      const last = history.filter((d) => typeof d === 'string').sort().pop();
      const toUtc = (iso) => Date.UTC(...iso.split('-').map((part, i) => Number(part) - (i === 1 ? 1 : 0)));
      if (!last) return null;
      return Math.round((toUtc(this._isoDaysAgo(daysAgo)) - toUtc(last)) / 86400000);
    }

    _requestPeriodStart(daysAgo) {
      const gap = this._daysSinceLastPeriodDay(daysAgo);
      if (gap !== null && gap > 0 && gap <= 14) {
        this._periodStartConfirm = { entityId: this._selectedEntityId, daysAgo: Number(daysAgo) || 0, gap };
        this.render();
        return;
      }
      this._logPeriodAction('start', daysAgo);
    }

    async _answerPeriodStartConfirm(answer) {
      const pending = this._periodStartConfirm;
      this._periodStartConfirm = null;
      if (pending && pending.entityId === this._selectedEntityId) {
        if (answer === 'confirm') {
          await this._logPeriodAction('start', pending.daysAgo);
          return;
        }
        if (answer === 'spotting') {
          await this._logIntermenstrualBleeding(pending.daysAgo);
          return;
        }
      }
      this.render();
    }

    async _logIntermenstrualBleeding(daysAgo) {
      if (!this._hass || !this._selectedEntityId) return;
      const attrs = this._hass.states?.[this._selectedEntityId]?.attributes || {};
      try {
        await this._hass.callService('menstruation_cycle', 'add_symptom', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          date: this._isoDaysAgo(daysAgo),
          symptom_data: { bleeding_strength: 'light' },
        });
        this._message = this._t('dashboard_period_intermenstrual_done');
      } catch (_error) {
        this._message = this._t('dashboard_period_action_error');
      }
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    // Period start / end without going through the symptom form: a start is the add_cycle_start service,
    // "bleeding is over" is a logged bleeding strength of "none" (which ends the running period).
    async _logPeriodAction(kind, daysAgo) {
      if (!this._hass || !this._selectedEntityId) return;
      const attrs = this._hass.states?.[this._selectedEntityId]?.attributes || {};
      const date = this._isoDaysAgo(daysAgo);
      const target = { entity_id: this._selectedEntityId, ...(attrs.profile ? { profile: attrs.profile } : {}), date };
      try {
        if (kind === 'start') {
          await this._hass.callService('menstruation_cycle', 'add_cycle_start', target);
          this._message = this._t('dashboard_period_started_done');
        } else {
          await this._hass.callService('menstruation_cycle', 'add_symptom', { ...target, symptom_data: { bleeding_strength: 'none' } });
          this._message = this._t('dashboard_period_ended_done');
        }
      } catch (_error) {
        this._message = this._t('dashboard_period_action_error');
      }
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    async _confirmContraceptionRenewal() {
      if (!this._hass || !this._selectedEntityId) return;
      const attrs = this._hass.states?.[this._selectedEntityId]?.attributes || {};
      try {
        await this._hass.callService('menstruation_cycle', 'confirm_contraception_renewal', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
        });
        this._message = this._t('dashboard_contraception_renewed_done');
      } catch (_error) {
        this._message = this._t('dashboard_contraception_renewed_error');
      }
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    async _logPreMenarcheSign(signKey, stageValue) {
      if (!this._hass || !this._selectedEntityId) return;
      const stateObj = this._hass.states?.[this._selectedEntityId];
      const attrs = stateObj?.attributes || {};
      try {
        await this._hass.callService('menstruation_cycle', 'add_pre_menarche_sign', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          pre_menarche_sign: signKey,
          tanner_stage: stageValue,
        });
        this._message = this._t('symptom_saved');
      } catch (_error) {
        this._message = this._t('symptom_save_error');
      }
      this._expandedSign = null;
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    async _removePreMenarcheSign(signKey) {
      if (!this._hass || !this._selectedEntityId) return;
      const stateObj = this._hass.states?.[this._selectedEntityId];
      const attrs = stateObj?.attributes || {};
      try {
        await this._hass.callService('menstruation_cycle', 'remove_pre_menarche_sign', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          pre_menarche_sign: signKey,
        });
        this._message = this._t('symptom_saved');
      } catch (_error) {
        this._message = this._t('symptom_save_error');
      }
      this._expandedSign = null;
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    /**
     * Tap-to-log +1 usage for a product, calling the dedicated log_product_usage
     * service with a real quantity — this is the fix for product usage always
     * showing 1: the hygiene checkboxes in the symptom modal can only express
     * "which product types were used" with no quantity, so every checked product
     * was silently counted as exactly 1 regardless of how many were actually used.
     * This button calls the service that DOES support a real quantity, one tap
     * per unit used, giving an accurate running count.
     */
    async _logProductUsage(product) {
      if (!this._hass || !this._selectedEntityId) return;
      const stateObj = this._hass.states?.[this._selectedEntityId];
      const attrs = stateObj?.attributes || {};
      try {
        await this._hass.callService('menstruation_cycle', 'log_product_usage', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          product,
          action: 'used',
          quantity: 1,
        });
        this._message = this._t('symptom_saved');
      } catch (_error) {
        this._message = this._t('symptom_save_error');
      }
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    // Card on the grid (edit mode): a press on the resize handle resizes, a press anywhere else on the card moves it.
    // Touch screens only move from the grip, so the page can still be scrolled with a finger.
    _startCardGesture(event) {
      if (!this._editMode || !this._editDraft) return false;
      const target = event.target;
      const card = target.closest?.('.edit-card');
      if (!card || target.closest('.edit-x')) return false;
      const resize = !!target.closest('[data-resize-handle]');
      if (!resize && event.pointerType === 'touch' && !target.closest('.edit-grip')) return false;
      if (event.button !== undefined && event.button > 0) return false;
      const grid = card.parentElement;
      const gridWidth = grid?.getBoundingClientRect?.().width || 0;
      const rect = card.getBoundingClientRect();
      this._dragState = {
        kind: resize ? 'resize' : 'card',
        itemId: card.dataset.widgetId,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        grabX: event.clientX - rect.left,
        grabY: event.clientY - rect.top,
        startSpan: this._widgetSpan(card.dataset.widgetId),
        colWidth: (gridWidth + GRID_GAP_PX) / 12,
        span: this._widgetSpan(card.dataset.widgetId),
        moved: false,
        card,
      };
      card.setPointerCapture?.(event.pointerId);
      event.preventDefault();
      return true;
    }

    _moveCardGesture(event) {
      const state = this._dragState;
      const card = state.card;
      if (!state.moved && Math.hypot(event.clientX - state.startX, event.clientY - state.startY) < 5) return;
      state.moved = true;
      if (state.kind === 'resize') {
        state.span = spanFromDrag(state.startSpan, event.clientX - state.startX, state.colWidth);
        card.className = card.className.replace(/\bspan-\d+\b/, `span-${state.span}`);
        const badge = card.querySelector?.('.edit-size');
        if (badge) badge.textContent = `${state.span}/${MAX_WIDGET_SPAN}`;
        return;
      }
      card.classList.add('dragging');
      // Find the card under the pointer (the dragged one is skipped) and move the dragged one before or after it.
      const under = (this.shadowRoot?.elementsFromPoint?.(event.clientX, event.clientY) || [])
        .map((el) => el.closest?.('.edit-card'))
        .find((el) => el && el !== card);
      if (under) {
        const rect = under.getBoundingClientRect();
        const before = event.clientY < rect.top + rect.height / 3 || (event.clientY <= rect.bottom - rect.height / 3 && event.clientX < rect.left + rect.width / 2);
        under.parentElement.insertBefore(card, before ? under : under.nextSibling);
      }
      // Keep the card under the pointer wherever the grid placed it.
      card.style.transform = 'none';
      const natural = card.getBoundingClientRect();
      card.style.transform = `translate(${event.clientX - state.grabX - natural.left}px, ${event.clientY - state.grabY - natural.top}px)`;
    }

    _endCardGesture(event) {
      const state = this._dragState;
      this._dragState = null;
      state.card.releasePointerCapture?.(event.pointerId);
      state.card.classList.remove('dragging');
      state.card.style.transform = '';
      if (!state.moved || !this._editDraft) return;
      if (state.kind === 'resize') {
        this._setWidgetSpan(state.itemId, state.span);
      } else {
        const stateObj = this._selectedEntityId ? (this._hass?.states?.[this._selectedEntityId] || null) : null;
        const order = Array.from(state.card.parentElement?.querySelectorAll('.edit-card') || []).map((el) => el.dataset.widgetId);
        this._setWidgetOrderFromShown(order, stateObj);
      }
      this.render();
    }

    _handleDragPointerDown(event) {
      if (this._startCardGesture(event)) return;
      const handle = event.target.closest?.('[data-drag-handle]');
      if (!handle) return;
      const row = handle.closest('.edit-row');
      if (!row || !this._editDraft) return;
      this._dragState = { group: row.dataset.dragGroup, itemId: row.dataset.itemId, pointerId: event.pointerId };
      row.setPointerCapture?.(event.pointerId);
      row.classList.add('dragging');
      event.preventDefault();
    }

    _handleDragPointerMove(event) {
      if (!this._dragState || this._dragState.pointerId !== event.pointerId) return;
      if (this._dragState.card) {
        this._moveCardGesture(event);
        event.preventDefault();
        return;
      }
      const container = this.shadowRoot?.querySelector(`.edit-widget-list[data-drag-group="${this._dragState.group}"]`);
      const dragRow = container?.querySelector(`.edit-row[data-item-id="${this._dragState.itemId}"]`);
      if (!container || !dragRow) return;

      const rows = Array.from(container.querySelectorAll('.edit-row')).filter((r) => r !== dragRow);
      const y = event.clientY;
      for (const row of rows) {
        const rect = row.getBoundingClientRect();
        if (y >= rect.top && y <= rect.bottom) {
          const insertBefore = y < rect.top + rect.height / 2;
          container.insertBefore(dragRow, insertBefore ? row : row.nextSibling);
          break;
        }
      }
      event.preventDefault();
    }

    _handleDragPointerUp(event) {
      if (!this._dragState || this._dragState.pointerId !== event.pointerId) return;
      if (this._dragState.card) {
        this._endCardGesture(event);
        return;
      }
      const { group, itemId } = this._dragState;
      const container = this.shadowRoot?.querySelector(`.edit-widget-list[data-drag-group="${group}"]`);
      const dragRow = container?.querySelector(`.edit-row[data-item-id="${itemId}"]`);
      dragRow?.classList.remove('dragging');
      dragRow?.releasePointerCapture?.(event.pointerId);
      this._dragState = null;

      if (container && this._editDraft) {
        const newOrder = Array.from(container.querySelectorAll('.edit-row')).map((r) => r.dataset.itemId);
        this._editDraft[DRAG_GROUP_ORDER_FIELD[group]] = newOrder;
        this.render();
      }
    }

    /**
     * Renders the quick "log today" modal — a lighter-weight, dashboard-native
     * alternative to opening the full calendar/gauge card just to log a
     * symptom. Uses the shared field config from menstruation-functions.js
     * (window.MenstruationFunctions), the same one both cards use, and the
     * same opt_/cat_ translation keys already used throughout the app.
     */
    /**
     * Renders the local, offline Q&A widget — no external AI involved. Matches
     * the typed question against a small set of patterns covering the cycle
     * data already on this sensor (next period, cycle length, fertile window,
     * current phase) plus a short glossary, entirely client-side.
     */
    /**
     * Long-term cycle-length trend — distinct from the existing "Cycle
     * History" bar chart (which only shows the last ~12 cycles as bars).
     * This uses the *complete* tracked history (grouped_starts, not the
     * "recent_cycles" subset) as a line chart, with a linear-regression
     * trend line overlaid so a genuine multi-year drift is visible at a
     * glance, not just cycle-to-cycle variation.
     */
    // Entries of a chart inside the chosen period; "auto" keeps the chart's own window (the last autoCount entries).
    // ponytail: a chosen period shows at most 200 entries, so the bars of the dense charts stay readable.
    _inChartRange(items, dateOf, autoCount) {
      const range = CHART_RANGES.includes(this._prefs?.chartRange) ? this._prefs.chartRange : 'auto';
      if (range === 'auto') return items.slice(-autoCount);
      if (range === 'all') return items.slice(-200);
      const since = new Date();
      since.setMonth(since.getMonth() - Number(range));
      const iso = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}-${String(since.getDate()).padStart(2, '0')}`;
      return items.filter((item) => String(dateOf(item) || '') >= iso).slice(-200);
    }

    _renderLongTermTrendChart(stateObj) {
      const attrs = stateObj?.attributes || {};
      const starts = Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts.slice().sort() : [];
      const points = [];
      for (let i = 1; i < starts.length; i++) {
        const len = Math.round((new Date(starts[i]) - new Date(starts[i - 1])) / 86400000);
        if (len > 10 && len < 80) points.push({ date: starts[i], length: len }); // same outlier filter as anomaly_insights
      }
      // Cap to a sane rendering window (~5 years) even if more history exists.
      const recent = this._inChartRange(points, (point) => point.date, 60);

      if (recent.length < 4) {
        return `<div class="helper">${this._t('dashboard_not_enough_data') || 'Noch nicht genug Daten.'}</div>`;
      }

      const W = 620; const H = 240;
      const padL = 42; const padR = 14; const padT = 16; const padB = 34;
      const chartW = W - padL - padR;
      const chartH = H - padT - padB;

      const lens = recent.map((p) => p.length);
      const minV = Math.min(...lens) - 1;
      const maxV = Math.max(...lens) + 1;
      const yRange = maxV - minV || 1;

      const toX = (i) => padL + (i / (recent.length - 1 || 1)) * chartW;
      const toY = (v) => padT + chartH - ((v - minV) / yRange) * chartH;

      // Simple least-squares linear regression for the trend line — clearer
      // directional signal at a glance than a rolling average would be.
      const n = recent.length;
      const sumX = recent.reduce((a, _, i) => a + i, 0);
      const sumY = lens.reduce((a, v) => a + v, 0);
      const sumXY = recent.reduce((a, _, i) => a + i * lens[i], 0);
      const sumX2 = recent.reduce((a, _, i) => a + i * i, 0);
      const denom = n * sumX2 - sumX * sumX;
      const slope = denom !== 0 ? (n * sumXY - sumX * sumY) / denom : 0;
      const intercept = (sumY - slope * sumX) / n;
      const trendStart = intercept;
      const trendEnd = intercept + slope * (n - 1);

      const gridSteps = 4;
      const gridLines = Array.from({ length: gridSteps }, (_, i) => minV + (i / (gridSteps - 1)) * yRange).map((v) => {
        const y = Math.round(toY(v));
        return `<line x1="${padL}" x2="${W - padR}" y1="${y}" y2="${y}" stroke="var(--divider-color,#e5e7eb)" stroke-width="1"/>
                <text x="6" y="${y + 3}" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${Math.round(v)}</text>`;
      }).join('');

      const lineD = lens.map((v, i) => `${i === 0 ? 'M' : 'L'}${Math.round(toX(i))},${Math.round(toY(v))}`).join(' ');
      const dots = lens.map((v, i) => `<circle cx="${Math.round(toX(i))}" cy="${Math.round(toY(v))}" r="2.2" fill="var(--mc-rose-deep)"/><circle cx="${Math.round(toX(i))}" cy="${Math.round(toY(v))}" r="9" fill="transparent"${this._tip(recent[i].date, this._t('dashboard_cc_length_days').replace('{n}', String(v)))}/>`).join('');
      const trendD = `M${Math.round(toX(0))},${Math.round(toY(trendStart))} L${Math.round(toX(n - 1))},${Math.round(toY(trendEnd))}`;

      const xLabelCount = Math.min(5, recent.length);
      const xLabelIndices = [...new Set(Array.from({ length: xLabelCount }, (_, i) => Math.round((i / (xLabelCount - 1 || 1)) * (recent.length - 1))))];
      const xLabels = xLabelIndices.map((i) => {
        const anchor = i === 0 ? 'start' : (i === recent.length - 1 ? 'end' : 'middle');
        return `<text x="${Math.round(toX(i))}" y="${H - 10}" text-anchor="${anchor}" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${escapeHtml(this._formatDate(recent[i].date, { month: '2-digit', year: '2-digit' }))}</text>`;
      }).join('');

      const trendDiff = Math.round((trendEnd - trendStart) * 10) / 10;
      const trendLabelKey = Math.abs(trendDiff) < 0.5 ? 'dashboard_trend_stable' : (trendDiff > 0 ? 'dashboard_trend_lengthening' : 'dashboard_trend_shortening');
      const trendLabel = this._t(trendLabelKey) || (Math.abs(trendDiff) < 0.5 ? 'Stabil über den erfassten Zeitraum.' : (trendDiff > 0 ? 'Tendenziell länger werdend über den erfassten Zeitraum.' : 'Tendenziell kürzer werdend über den erfassten Zeitraum.'));

      return `
        <div>
          <p class="helper" style="margin:0 0 8px;font-size:0.72rem;">${escapeHtml(trendLabel)}</p>
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${this._t('dashboard_widget_long_term_trend') || 'Langzeit-Trend'}" style="display:block;overflow:visible;">
            ${gridLines}
            <path d="${trendD}" fill="none" stroke="var(--mc-plum)" stroke-width="1.6" stroke-dasharray="6 4"/>
            <path d="${lineD}" fill="none" stroke="var(--mc-rose-deep)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            ${dots}
            ${xLabels}
          </svg>
          <p class="helper" style="margin-top:6px;font-size:0.68rem;">${this._t('dashboard_prediction_disclaimer') || ''}</p>
        </div>`;
    }

    /**
     * Persistent floating chat button (bottom-right) + popup panel — replaces
     * the old scroll-to-find grid widget. The button is always rendered;
     * the panel only when open. Reuses _renderChatWidget() for the actual
     * chat content, so the underlying Q&A logic is untouched — this is
     * purely a presentation change.
     */
    _renderChatFab(stateObj) {
      const isOpen = this._chatFabOpen;
      const fabIcon = isOpen ? 'mdi:close' : 'mdi:chat-question';
      const fabLabel = this._t('dashboard_chat_fab_label') || 'Zyklus-Fragen';

      const panel = isOpen ? `
        <div class="mc-chat-fab-panel" role="dialog" aria-modal="false" aria-label="${escapeHtml(fabLabel)}">
          <div class="mc-chat-fab-header">
            <span>${escapeHtml(fabLabel)}</span>
            <button type="button" data-action="toggle-chat-fab" aria-label="${escapeHtml(this._t('dashboard_close') || 'Schließen')}" class="mc-chat-fab-close">
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          <div class="mc-chat-fab-disclaimer">
            <ha-icon icon="mdi:information-outline"></ha-icon>
            <span>${escapeHtml(this._t('dashboard_chat_medical_disclaimer') || 'Keine medizinische Beratung. Bei gesundheitlichen Fragen wende dich an eine Ärztin oder einen Arzt.')}</span>
          </div>
          <div class="mc-chat-fab-body">
            ${this._renderChatWidget(stateObj)}
          </div>
        </div>` : '';

      return `
        <button type="button" class="mc-chat-fab-button" data-action="toggle-chat-fab" aria-label="${escapeHtml(fabLabel)}" aria-expanded="${isOpen}">
          <ha-icon icon="${fabIcon}"></ha-icon>
        </button>
        ${panel}`;
    }

    _renderChatWidget(stateObj) {
      const history = this._chatHistory.map((entry) => {
        const cls = entry.role === 'user' ? 'chat-bubble chat-bubble--user' : 'chat-bubble chat-bubble--bot';
        return `<div class="${cls}">${escapeHtml(entry.text)}</div>`;
      }).join('');

      const quickQuestions = [
        this._t('dashboard_chat_q_next_period') || 'Wann ist meine nächste Periode?',
        this._t('dashboard_chat_q_cycle_length') || 'Wie lang ist mein Zyklus im Schnitt?',
        this._t('dashboard_chat_q_fertile') || 'Wann ist mein fruchtbares Fenster?',
        this._t('dashboard_chat_q_phase') || 'In welcher Phase bin ich gerade?',
        this._t('dashboard_chat_q_wellness') || 'Wie ist mein Wellness-Score?',
        this._t('dashboard_chat_q_help') || 'Was kannst du noch beantworten?',
      ];
      const chips = quickQuestions.map((q) =>
        `<button type="button" class="mode-btn" data-action="chat-quick" data-question="${escapeHtml(q)}">${escapeHtml(q)}</button>`
      ).join('');

      return `
        <div class="mc-chat">
          <p class="helper" style="margin:0 0 10px;">${escapeHtml(this._t('dashboard_chat_intro') || 'Stell eine einfache Frage zu deinem Zyklus. Läuft komplett lokal, ohne externe KI.')}</p>
          ${history ? `<div class="mc-chat-history">${history}</div>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">${chips}</div>
          <div style="display:flex;gap:8px;">
            <input type="text" id="mc-chat-input" placeholder="${escapeHtml(this._t('dashboard_chat_placeholder') || 'Frage eingeben …')}"
                   style="flex:1;min-width:0;padding:0 14px;height:42px;border-radius:999px;border:1px solid var(--divider-color,#e5e7eb);background:var(--mc-sand);color:inherit;font-size:0.875rem;"
                   onkeydown="if(event.key==='Enter'){event.preventDefault();this.getRootNode().host.dispatchEvent(new CustomEvent('mc-chat-enter'));}" />
            <button type="button" class="mode-btn active" data-action="chat-send" style="height:42px;padding:0 18px;">${escapeHtml(this._t('dashboard_chat_send') || 'Fragen')}</button>
          </div>
        </div>`;
    }

    _handleChatSend(presetQuestion) {
      const inputEl = this.shadowRoot?.getElementById('mc-chat-input');
      const question = (presetQuestion ?? inputEl?.value ?? '').trim();
      if (!question) return;

      try {
        const stateObj = this._selectedEntityId ? (this._hass?.states?.[this._selectedEntityId] || null) : null;
        const answer = this._answerCycleQuestion(question, stateObj);

        this._chatHistory.push({ role: 'user', text: question });
        this._chatHistory.push({ role: 'bot', text: answer });
      } catch (err) {
        // Defensive: an unexpected error anywhere in the above (not just
        // inside an individual intent's test/answer, which are already
        // caught separately) must never permanently freeze the chat — the
        // person should always be able to ask their next question, even if
        // this one hit a bug. Logged so it's still diagnosable.
        console.error('[menstruation-cycle] Chat send failed:', err);
        this._chatHistory.push({ role: 'user', text: question });
        this._chatHistory.push({ role: 'bot', text: this._t('dashboard_chat_error') || 'Da ist etwas schiefgelaufen. Versuch es gerne nochmal.' });
      }

      // Keep the history from growing unbounded across a long session.
      if (this._chatHistory.length > 20) this._chatHistory = this._chatHistory.slice(-20);

      this.render();
      requestAnimationFrame(() => {
        // Re-focus and clear the input, and scroll the history to the
        // newest message — without this, new answers can render below the
        // visible area and look like nothing happened.
        const freshInput = this.shadowRoot?.getElementById('mc-chat-input');
        if (freshInput) { freshInput.value = ''; freshInput.focus(); }
        const historyEl = this.shadowRoot?.querySelector('.mc-chat-history');
        if (historyEl) historyEl.scrollTop = historyEl.scrollHeight;
      });
    }

    /**
     * Local pattern-matching answer engine — no external AI, no network calls.
     * Matches keywords in the question against known intents, then answers
     * using this profile's actual current sensor data. Falls back to a short
     * "I can answer these kinds of things" hint if nothing matches.
     */
    /**
     * Checks whether EVERY group in `groups` has at least one stem present in
     * `text` (as a substring). This is deliberately looser than exact-phrase
     * matching: each group represents one *concept* (e.g. "the person means
     * 'period'"), expressed as several word-stems covering different
     * inflections/synonyms, so "warum sind meine Tage zu spät" and "warum
     * verspäten sich meine Tage" both satisfy the same two-concept rule
     * (period-word + lateness-word) without needing every exact phrasing
     * enumerated up front.
     */
    _matchesConceptGroups(text, groups) {
      return groups.every((stems) => stems.some((stem) => text.includes(stem)));
    }

    /**
     * Resolves a [start, end] ISO date range for "letzte Periode" (most
     * recent past period) or "diesen Zyklus" (current cycle, start to
     * today) — shared by every chat intent that scopes a history search to
     * one of these two periods, so the logic only lives in one place.
     * Returns null if there's no known cycle start to anchor from.
     */
    _resolveChatDateRange(text, attrs) {
      const starts = Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts.slice().sort() : [];
      if (!starts.length) return null;
      const rangeStart = starts[starts.length - 1];
      if (text.includes('letzte periode') || text.includes('letzten periode') || text.includes('last period')) {
        const periodEnd = attrs.period_forecast?.predicted_end;
        const periodStart = attrs.period_forecast?.predicted_start;
        const periodLen = (periodStart && periodEnd)
          ? Math.round((new Date(periodEnd) - new Date(periodStart)) / 86400000) + 1
          : 5;
        const rangeEnd = new Date(new Date(rangeStart).getTime() + (periodLen - 1) * 86400000).toISOString().slice(0, 10);
        return [rangeStart, rangeEnd];
      }
      // Default: "diesen Zyklus" — from the most recent cycle start to today.
      return [rangeStart, this._todayIso()];
    }

    /**
     * Chat intent registry — replaces the old "first matching if-block wins"
     * cascade. Each intent declares HOW MANY independent conditions must all
     * be true to trigger (its `specificity`), and the engine picks the
     * matching intent with the HIGHEST specificity, not the first one found
     * in list order. This means intent *order in this list no longer
     * matters* — a new, more specific question can be added anywhere
     * without needing to work out where in a giant if/else chain it has to
     * go to avoid being shadowed by a broader existing pattern (a mistake
     * made repeatedly while this was still a cascade: "Ovulationstest"
     * being caught by the plain "ovulation" intent, "letzte Periode
     * stärker" being caught by the plain "last period" intent, etc. — all
     * were really just this same structural problem recurring).
     *
     * Each entry: { id, specificity, test(q, attrs) => bool, answer(q, attrs, stateObj) => string }
     * `specificity` = number of independent concept-groups/keywords that
     * must ALL match for this intent to trigger — a rough but effective
     * proxy for "how specific is this question", since it's exactly the
     * property that caused every collision found so far (a broader
     * single-keyword intent beating a narrower multi-keyword one, or vice
     * versa, purely by accident of code position).
     */
    _chatIntents() {
      // Colloquial/slang synonyms for "period" across all 5 supported
      // languages, not just formal terms — matching works on whatever the
      // person actually types, independent of their configured UI language.
      // Deliberately excludes vulgar/crude euphemisms.
      const PERIOD_WORDS = [
        'tag', 'period', 'regel', 'menstruation', 'menses', // existing
        'erdbeerwoche', 'tante rosa', 'rote welle', // German colloquial
        'aunt flo', 'time of the month', 'shark week', 'monthly visitor', 'code red', 'crimson wave', // English colloquial
        'règles', 'ragnagnas', 'lunes', // French
        'regla', // Spanish
        'mens', // Swedish
      ];
      const LATE_WORDS = [
        'spät', 'verspät', 'verzög', 'überfällig', 'ausbleib', 'nicht gekommen', 'fehlt', 'aus', // German
        'late', 'delay', 'overdue', 'missed', // English
        'retard', 'en retard', // French
        'retraso', 'atrasada', // Spanish
        'försenad', // Swedish
      ];
      const WHEN_NEXT_WORDS = [
        'wann', 'nächst', 'kommt', 'beginn', // German
        'when', 'next', 'coming', // English
        'quand', 'prochain', 'arrive', 'vient', // French
        'cuándo', 'próxim', 'viene', // Spanish
        'när', 'nästa', 'kommer', // Swedish
      ];
      const has = (q, ...words) => words.some((w) => q.includes(w));
      const grp = (q, ...groups) => this._matchesConceptGroups(q, groups);

      return [
        {
          id: 'glossary',
          specificity: 1,
          test: (q) => {
            const isDataQuery = has(q, 'length', 'duration', 'average', 'long', 'länge', 'dauer', 'durchschnitt');
            return !isDataQuery && has(q, 'was ist', 'was bedeutet', 'what is', 'what does');
          },
          answer: (q, attrs) => {
            const glossary = {
              cycle: ['zyklus', 'cycle'],
              ovulation: ['eisprung', 'ovulation'],
              spotting: ['zwischenblutung', 'spotting'],
              luteal: ['gelbkörperphase', 'lutealphase', 'luteal'],
              follicular: ['follikelphase', 'follicular'],
              coverline: ['coverline', 'temperaturkurve', '3-über-6', '3 über 6'],
              pms: ['pms', 'prämenstruell'],
            };
            for (const [term, keywords] of Object.entries(glossary)) {
              if (has(q, ...keywords)) {
                const def = this._t(`ygs_gloss_${term}_def`);
                if (def && def !== `ygs_gloss_${term}_def`) return def;
              }
            }
            return null; // no known term matched — falls through to fallback
          },
        },
        {
          id: 'period_in_range',
          specificity: 3,
          test: (q) => !!q.match(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/) && has(q, 'regel', 'periode', 'tage', 'menses', 'menstruation', 'period'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const allDateMatches = [...q.matchAll(/(\d{1,2})\.(\d{1,2})\.(\d{2,4})/g)];
            const dateMatch = allDateMatches[0];
            let [, day, month, year] = dateMatch;
            if (year.length === 2) year = `20${year}`;
            const rangeStart = new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T00:00:00`);
            if (Number.isNaN(rangeStart.getTime())) return notAvailable;

            let rangeEnd;
            if (allDateMatches.length >= 2) {
              // Explicit end date given ("...bis 22.12.2026") — use it
              // directly instead of a duration count, which would otherwise
              // silently ignore it and only check the single start date.
              let [, day2, month2, year2] = allDateMatches[1];
              if (year2.length === 2) year2 = `20${year2}`;
              rangeEnd = new Date(`${year2}-${month2.padStart(2, '0')}-${day2.padStart(2, '0')}T00:00:00`);
              if (Number.isNaN(rangeEnd.getTime()) || rangeEnd < rangeStart) rangeEnd = rangeStart;
            } else {
              // German word-numbers ("eine Woche", "zwei Tage") are at least
              // as common in conversational phrasing as digits — checked
              // first since a digit-only regex would otherwise silently
              // treat these as "no duration given" (0 days), matching only
              // the single start date instead of the full requested range.
              const germanNumberWords = {
                'ein': 1, 'eine': 1, 'einen': 1, 'zwei': 2, 'drei': 3, 'vier': 4, 'fünf': 5,
                'sechs': 6, 'sieben': 7, 'acht': 8, 'neun': 9, 'zehn': 10,
              };
              const numberPattern = Object.keys(germanNumberWords).join('|');
              const weekWordMatch = q.match(new RegExp(`(${numberPattern}|\\d+)\\s*wochen?`));
              const dayWordMatch = q.match(new RegExp(`(${numberPattern}|\\d+)\\s*tage?`));
              const toNumber = (raw) => (raw in germanNumberWords ? germanNumberWords[raw] : parseInt(raw, 10));
              let durationDays = 0;
              if (weekWordMatch) durationDays = toNumber(weekWordMatch[1]) * 7;
              else if (dayWordMatch) durationDays = toNumber(dayWordMatch[1]);
              rangeEnd = new Date(rangeStart.getTime() + Math.max(0, durationDays - 1) * 86400000);
            }

            const predictedStart = attrs.period_forecast?.predicted_start;
            const predictedEnd = attrs.period_forecast?.predicted_end;
            const avgCycleLen = attrs.average_cycle_length ?? attrs.cycle_length_avg;
            if (!predictedStart || !avgCycleLen) return notAvailable;

            const periodLenDays = predictedEnd
              ? Math.round((new Date(predictedEnd) - new Date(predictedStart)) / 86400000) + 1
              : 5;

            let cursor = new Date(predictedStart);
            let overlapStart = null;
            for (let i = 0; i < 12; i++) {
              const periodEndEstimate = new Date(cursor.getTime() + (periodLenDays - 1) * 86400000);
              if (cursor <= rangeEnd && periodEndEstimate >= rangeStart) {
                overlapStart = cursor;
                break;
              }
              cursor = new Date(cursor.getTime() + avgCycleLen * 86400000);
            }

            const farOut = (rangeStart - new Date(this._todayIso())) / 86400000 > avgCycleLen * 2;
            const caveat = farOut ? ` ${this._t('dashboard_chat_far_future_caveat') || '(Je weiter das in der Zukunft liegt, desto unsicherer ist diese Schätzung.)'}` : '';

            if (overlapStart) {
              const label = this._formatDate(overlapStart.toISOString().slice(0, 10));
              return `${(this._t('dashboard_chat_period_in_range_yes') || 'Ja, vsl. ab {date} wird deine Periode in diesem Zeitraum liegen.').replace('{date}', label)}${caveat}`;
            }
            return `${this._t('dashboard_chat_period_in_range_no') || 'Nach aktueller Schätzung nicht — in diesem Zeitraum wird keine Periode erwartet.'}${caveat}`;
          },
        },
        {
          id: 'ovulation_test',
          specificity: 2,
          test: (q) => has(q, 'ovulationstest', 'lh-test', 'ovulation test') && has(q, 'wann', 'letzte', 'when', 'last'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const history = this._getFullSymptomHistory(stateObj);
            const isNegative = has(q, 'negativ', 'negative');
            const targetValue = isNegative ? 'negative_ovulation' : 'positive_ovulation';
            const matches_ = history.filter((e) => Array.isArray(e.test) && e.test.includes(targetValue)).sort((a, b) => (a.date < b.date ? -1 : 1));
            if (!matches_.length) return notAvailable;
            return (this._t('dashboard_chat_ovulation_test_last') || 'Zuletzt am {date}.').replace('{date}', this._formatDate(matches_[matches_.length - 1].date));
          },
        },
        {
          id: 'symptom_search',
          specificity: 2,
          test: (q) => {
            const symptomKeywordMap = {
              headache: ['kopfschmerz', 'headache'], migraine: ['migräne', 'migraine'], cramps: ['krämpfe', 'krampf', 'cramps'],
              lower_back: ['rückenschmerz', 'back pain', 'lower back'], tender_breasts: ['brüste', 'brustspannen', 'tender breasts'],
              mittelschmerz: ['mittelschmerz'],
            };
            const found = Object.values(symptomKeywordMap).some((kws) => has(q, ...kws));
            return found && has(q, 'hatte ich', 'hab ich', 'wie oft', 'did i have', 'how often');
          },
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const symptomKeywordMap = {
              headache: ['kopfschmerz', 'headache'], migraine: ['migräne', 'migraine'], cramps: ['krämpfe', 'krampf', 'cramps'],
              lower_back: ['rückenschmerz', 'back pain', 'lower back'], tender_breasts: ['brüste', 'brustspannen', 'tender breasts'],
              mittelschmerz: ['mittelschmerz'],
            };
            let matchedSymptom = null;
            for (const [key, keywords] of Object.entries(symptomKeywordMap)) {
              if (has(q, ...keywords)) { matchedSymptom = key; break; }
            }
            const history = this._getFullSymptomHistory(stateObj);
            const range = this._resolveChatDateRange(q, attrs);
            if (!range) return notAvailable;
            const [rangeStart, rangeEnd] = range;
            const matches_ = history.filter((entry) => {
              if (!entry?.date || entry.date < rangeStart || entry.date > rangeEnd) return false;
              const painList = Array.isArray(entry.pain) ? entry.pain : [];
              return painList.includes(matchedSymptom);
            });
            if (!matches_.length) return this._t('dashboard_chat_symptom_search_none') || 'Dafür hab ich in diesem Zeitraum keine Einträge gefunden.';
            const dates = matches_.map((e) => this._formatDate(e.date)).join(', ');
            return (this._t('dashboard_chat_symptom_search_found') || 'Ja, an {count} Tagen erfasst: {dates}.').replace('{count}', matches_.length).replace('{dates}', dates);
          },
        },
        {
          id: 'intercourse',
          specificity: 2,
          test: (q) => has(q, 'sex', 'geschlechtsverkehr', 'verkehr') && has(q, 'wann', 'wie oft', 'when', 'how often', 'zuletzt', 'last'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const history = this._getFullSymptomHistory(stateObj);
            const loggedDays = history.filter((entry) => entry?.date && entry.intercourse).sort((a, b) => (a.date < b.date ? -1 : 1));
            if (!loggedDays.length) return notAvailable;
            if (has(q, 'wie oft', 'how often')) {
              const range = this._resolveChatDateRange(q, attrs);
              if (!range) return notAvailable;
              const [rangeStart, rangeEnd] = range;
              const inRange = loggedDays.filter((e) => e.date >= rangeStart && e.date <= rangeEnd);
              return (this._t('dashboard_chat_intercourse_count') || '{count} Mal erfasst in diesem Zeitraum.').replace('{count}', inRange.length);
            }
            const lastDate = loggedDays[loggedDays.length - 1].date;
            return (this._t('dashboard_chat_intercourse_last') || 'Zuletzt am {date} erfasst.').replace('{date}', this._formatDate(lastDate));
          },
        },
        {
          id: 'menarche_estimate',
          specificity: 2,
          test: (q) => has(q, 'erste periode', 'erste regel', 'first period'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const estDate = attrs.estimated_menarche_date ?? attrs.menarche_data?.estimated_date ?? null;
            const daysUntil = attrs.days_until_menarche;
            if (!estDate && (daysUntil === null || daysUntil === undefined)) return notAvailable;
            if (estDate) return (this._t('dashboard_chat_menarche_estimate') || 'Geschätzt um den {date}.').replace('{date}', this._formatDate(estDate));
            return (this._t('dashboard_chat_menarche_days') || 'Voraussichtlich in etwa {days} Tagen.').replace('{days}', daysUntil);
          },
        },
        {
          id: 'bleeding_compare',
          specificity: 2,
          test: (q) => grp(q, PERIOD_WORDS, ['stärker', 'schwächer', 'stronger', 'weaker']),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const starts = Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts.slice().sort() : [];
            if (starts.length < 2) return notAvailable;
            const history = this._getFullSymptomHistory(stateObj);
            const strengthMap = { none: 0, light: 1, medium: 2, heavy: 3, very_heavy: 4 };
            const periodEnd = attrs.period_forecast?.predicted_end;
            const periodStart = attrs.period_forecast?.predicted_start;
            const periodLen = (periodStart && periodEnd)
              ? Math.round((new Date(periodEnd) - new Date(periodStart)) / 86400000) + 1
              : 5;
            const peakStrength = (start) => {
              const end = new Date(new Date(start).getTime() + (periodLen - 1) * 86400000).toISOString().slice(0, 10);
              const vals = history
                .filter((e) => e?.date >= start && e.date <= end && e.bleeding_strength in strengthMap)
                .map((e) => strengthMap[e.bleeding_strength]);
              return vals.length ? Math.max(...vals) : null;
            };
            const lastPeak = peakStrength(starts[starts.length - 1]);
            const prevPeak = peakStrength(starts[starts.length - 2]);
            if (lastPeak === null || prevPeak === null) return notAvailable;
            if (lastPeak === prevPeak) return this._t('dashboard_chat_bleeding_about_same') || 'Etwa wie gewohnt — kein deutlicher Unterschied zur Periode davor.';
            if (lastPeak > prevPeak) return this._t('dashboard_chat_bleeding_stronger') || 'Stärker als die Periode davor.';
            return this._t('dashboard_chat_bleeding_weaker') || 'Schwächer als die Periode davor.';
          },
        },
        {
          id: 'why_late',
          specificity: 3,
          test: (q) => grp(q, PERIOD_WORDS, LATE_WORDS) && has(q, 'warum', 'why'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const predicted = attrs.period_forecast?.predicted_start;
            if (!predicted) return notAvailable;
            const daysOverdue = Math.round((new Date(this._todayIso()) - new Date(predicted)) / 86400000);
            const reasons = this._t('dashboard_chat_late_reasons') || 'Mögliche Gründe sind z. B. Stress, Veränderungen bei Schlaf/Gewicht/Sport, eine Erkrankung, hormonelle Schwankungen — oder auch eine Schwangerschaft. Vorhersagen sind Schätzungen mit einer gewissen Schwankungsbreite, keine Diagnose.';
            if (daysOverdue <= 0) return this._t('dashboard_chat_not_actually_late') || 'Nach aktueller Vorhersage ist deine Periode noch nicht überfällig.';
            const overdueNote = (this._t('dashboard_chat_days_overdue') || 'Sie ist aktuell {days} Tage überfällig.').replace('{days}', daysOverdue);
            const doctorNote = daysOverdue >= 7
              ? ` ${this._t('dashboard_chat_late_see_doctor') || 'Bei einer so langen Verzögerung kann ein Arztbesuch sinnvoll sein.'}`
              : '';
            return `${overdueNote} ${reasons}${doctorNote}`;
          },
        },
        {
          id: 'last_period',
          specificity: 2,
          test: (q) => grp(q, PERIOD_WORDS, ['letzt', 'vorherig', 'last', 'previous']) || has(q, 'wann war meine'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const starts = Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts.slice().sort() : [];
            if (!starts.length) return notAvailable;
            return (this._t('dashboard_chat_last_period') || 'Deine letzte Periode begann am {date}.').replace('{date}', this._formatDate(starts[starts.length - 1]));
          },
        },
        {
          id: 'next_period',
          specificity: 2,
          test: (q) => grp(q, PERIOD_WORDS, WHEN_NEXT_WORDS) || grp(q, PERIOD_WORDS, LATE_WORDS),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const predicted = attrs.period_forecast?.predicted_start;
            if (!predicted) return notAvailable;
            const days = Math.round((new Date(predicted) - new Date(this._todayIso())) / 86400000);
            const dateLabel = this._formatDate(predicted);
            if (days === 0) return this._t('dashboard_chat_period_today') || 'Deine Periode wird für heute erwartet.';
            if (days < 0) return (this._t('dashboard_chat_period_overdue') || 'Deine Periode wurde für {date} erwartet.').replace('{date}', dateLabel);
            return (this._t('dashboard_chat_period_in_days') || 'Voraussichtlich in {days} Tagen, am {date}.').replace('{days}', days).replace('{date}', dateLabel);
          },
        },
        {
          id: 'shortest_longest_cycle',
          specificity: 2,
          test: (q) => has(q, 'kürzester zyklus', 'längster zyklus', 'shortest cycle', 'longest cycle'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const recentCycles = Array.isArray(attrs.cycle_statistics?.recent_cycles)
              ? attrs.cycle_statistics.recent_cycles.filter((c) => c && Number.isFinite(c.length))
              : [];
            if (!recentCycles.length) return notAvailable;
            const lens = recentCycles.map((c) => c.length);
            if (has(q, 'kürzester', 'shortest')) {
              return (this._t('dashboard_chat_shortest_cycle') || 'Dein kürzester erfasster Zyklus dauerte {days} Tage.').replace('{days}', Math.min(...lens));
            }
            return (this._t('dashboard_chat_longest_cycle') || 'Dein längster erfasster Zyklus dauerte {days} Tage.').replace('{days}', Math.max(...lens));
          },
        },
        {
          id: 'cycle_compare',
          specificity: 3,
          test: (q) => grp(q, ['zyklus', 'cycle'], ['letzt', 'last']) && has(q, 'länger', 'kürzer', 'longer', 'shorter'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const recentCycles = Array.isArray(attrs.cycle_statistics?.recent_cycles)
              ? attrs.cycle_statistics.recent_cycles.filter((c) => c && Number.isFinite(c.length))
              : [];
            if (recentCycles.length < 2) return notAvailable;
            const lens = recentCycles.map((c) => c.length);
            const lastLen = lens[lens.length - 1];
            const avgOthers = lens.slice(0, -1).reduce((a, b) => a + b, 0) / (lens.length - 1);
            const diff = Math.round(lastLen - avgOthers);
            if (Math.abs(diff) < 1) return this._t('dashboard_chat_cycle_about_same') || 'Etwa wie gewohnt — kein nennenswerter Unterschied zum Durchschnitt.';
            if (diff > 0) return (this._t('dashboard_chat_cycle_longer') || 'Länger als sonst — etwa {days} Tage mehr als im Durchschnitt.').replace('{days}', diff);
            return (this._t('dashboard_chat_cycle_shorter') || 'Kürzer als sonst — etwa {days} Tage weniger als im Durchschnitt.').replace('{days}', Math.abs(diff));
          },
        },
        {
          // Wunsch 02.10.2026 ("weitere Ideen?", Idee 3): the dashboard's new
          // Zyklus-Insights widget surfaces wellness_score and
          // compare_current_cycle, but the chat never learned about either -
          // same data, just a spoken-question entry point to it.
          id: 'wellness_score',
          specificity: 2,
          test: (q) => has(q, 'wellness', 'wohlbefinden'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const wellness = attrs.wellness_score && typeof attrs.wellness_score === 'object' ? attrs.wellness_score : null;
            if (!wellness || !Number.isFinite(wellness.score)) return notAvailable;
            return (this._t('dashboard_chat_wellness_score') || 'Dein Wellness-Score liegt bei {score}/100 ({regularity}% Regelmäßigkeit, {pain}% Schmerzkomponente, {history}% Datenbasis).')
              .replace('{score}', wellness.score)
              .replace('{regularity}', wellness.regularity_component)
              .replace('{pain}', wellness.pain_component)
              .replace('{history}', wellness.history_component);
          },
        },
        {
          // Deliberately requires an "aktuell/laufend/diesen" concept alongside
          // the comparison concept, so it doesn't steal matches from
          // cycle_length ("zyklus durchschnitt") or cycle_compare ("letzter
          // zyklus laenger") above - this one is specifically about the
          // still-ongoing cycle, via compare_current_cycle (async, cached per
          // profile like _fetchHouseholdSummary - first ask may say "not
          // enough data" while it loads, a second ask then has it).
          id: 'cycle_comparison_current',
          specificity: 3,
          test: (q) => grp(q, ['aktuell', 'gerade', 'laufend', 'diesen zyklus', 'diesem zyklus', 'this cycle', 'current cycle'], ['durchschnitt', 'vergleich', 'verglichen', 'average', 'compar']),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const comparison = this._compareCurrentCycle(stateObj);
            if (!comparison) return notAvailable;
            const diff = comparison.days_relative_to_average;
            let dayPart;
            if (diff === null || diff === undefined || Math.abs(diff) < 1) {
              dayPart = (this._t('dashboard_chat_cycle_day') || 'Heute ist Zyklustag {day}.').replace('{day}', comparison.current_cycle_day);
            } else if (diff > 0) {
              dayPart = (this._t('dashboard_chat_cycle_longer') || 'Länger als sonst — etwa {days} Tage mehr als im Durchschnitt.').replace('{days}', diff);
            } else {
              dayPart = (this._t('dashboard_chat_cycle_shorter') || 'Kürzer als sonst — etwa {days} Tage weniger als im Durchschnitt.').replace('{days}', Math.abs(diff));
            }
            if (comparison.average_pain_days_per_cycle === null || comparison.average_pain_days_per_cycle === undefined) {
              return dayPart;
            }
            const painPart = (this._t('dashboard_chat_pain_days_comparison') || 'Schmerztage bisher: {current} (Ø {avg} pro Zyklus).')
              .replace('{current}', comparison.current_pain_days)
              .replace('{avg}', comparison.average_pain_days_per_cycle);
            return `${dayPart} ${painPart}`;
          },
        },
        {
          id: 'cycle_length',
          specificity: 2,
          test: (q) => grp(q, ['zyklus', 'cycle'], ['läng', 'lang', 'dauer', 'durchschnitt', 'average', 'length']),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const avg = attrs.average_cycle_length ?? attrs.cycle_length_avg;
            if (!avg) return notAvailable;
            return (this._t('dashboard_chat_cycle_length') || 'Im Schnitt {days} Tage.').replace('{days}', Math.round(avg));
          },
        },
        {
          id: 'fertile_window',
          specificity: 1,
          test: (q) => has(q, 'fruchtbar', 'fertile'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const fw = attrs.fertility_forecast;
            if (!fw?.fertile_window_start) return notAvailable;
            const startLabel = this._formatDate(fw.fertile_window_start);
            const endLabel = this._formatDate(fw.fertile_window_end);
            return (this._t('dashboard_chat_fertile_window') || 'Voraussichtlich von {start} bis {end}.').replace('{start}', startLabel).replace('{end}', endLabel);
          },
        },
        {
          id: 'pregnancy_likelihood',
          specificity: 2,
          test: (q) => has(q, 'ungeschützt', 'ungeschützten', 'unprotected') && has(q, 'schwanger', 'pregnant', 'wahrscheinlichkeit', 'likelihood', 'probability'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const fw = attrs.fertility_forecast;
            if (!fw?.fertile_window_start) return notAvailable;
            let offsetDays = 0;
            if (has(q, 'vorgestern')) offsetDays = -2;
            else if (has(q, 'gestern')) offsetDays = -1;
            const checkDate = new Date(new Date(this._todayIso()).getTime() + offsetDays * 86400000);
            const checkIso = checkDate.toISOString().slice(0, 10);
            const inWindow = checkIso >= fw.fertile_window_start && checkIso <= fw.fertile_window_end;
            const disclaimer = this._t('dashboard_chat_fertility_disclaimer') || 'Das ist nur eine grobe Einordnung basierend auf dem geschätzten fruchtbaren Fenster, keine verlässliche Aussage zum tatsächlichen Risiko — und kein Ersatz für Verhütung oder eine medizinische Einschätzung.';
            const verdict = inWindow
              ? (this._t('dashboard_chat_fertility_in_window') || 'Der Tag lag in deinem geschätzten fruchtbaren Fenster.')
              : (this._t('dashboard_chat_fertility_outside_window') || 'Der Tag lag außerhalb deines geschätzten fruchtbaren Fensters.');
            return `${verdict} ${disclaimer}`;
          },
        },
        {
          // "Kann ich heute schwanger werden?" — direct present-tense
          // phrasing, distinct from pregnancy_likelihood (needs
          // "ungeschützt" too) and pregnant_during_period_info (needs
          // "während der periode" too), so no collision with either.
          id: 'pregnant_today',
          specificity: 2,
          test: (q) => has(q, 'schwanger', 'pregnant') && has(q, 'heute', 'jetzt', 'today', 'now'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const fw = attrs.fertility_forecast;
            if (!fw?.fertile_window_start) return notAvailable;
            const todayIso = this._todayIso();
            const inWindow = todayIso >= fw.fertile_window_start && todayIso <= fw.fertile_window_end;
            const disclaimer = this._t('dashboard_chat_fertility_disclaimer') || 'Das ist nur eine grobe Einordnung basierend auf dem geschätzten fruchtbaren Fenster, keine verlässliche Aussage zum tatsächlichen Risiko — und kein Ersatz für Verhütung oder eine medizinische Einschätzung.';
            const verdict = inWindow
              ? (this._t('dashboard_chat_pregnant_today_yes') || 'Heute liegt voraussichtlich in deinem geschätzten fruchtbaren Fenster.')
              : (this._t('dashboard_chat_pregnant_today_no') || 'Heute liegt voraussichtlich außerhalb deines geschätzten fruchtbaren Fensters.');
            return `${verdict} ${disclaimer}`;
          },
        },
        {
          id: 'product_stock',
          specificity: 1,
          test: (q) => has(q, 'reichen', 'nachkaufen', 'genug') || (has(q, 'brauche') && has(q, 'noch')),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const productMap = {
              tampon: ['tampon', 'tampons'], pad: ['binde', 'binden', 'pad', 'pads'],
              liner: ['slipeinlage', 'slipeinlagen', 'liner'], cup: ['menstruationstasse', 'cup'],
              underwear: ['periodenunterwäsche', 'period underwear'],
            };
            let product = null;
            for (const [key, keywords] of Object.entries(productMap)) {
              if (has(q, ...keywords)) { product = key; break; }
            }
            if (!product) return null;
            const stats = attrs.product_usage_stats?.average_per_cycle || {};
            const avgUse = stats[product];
            const inventoryState = this._hass?.states?.['sensor.household_product_stock'];
            const stock = inventoryState?.attributes?.inventory?.[product];
            if (avgUse == null || stock == null) return notAvailable;
            const productLabel = this._t('opt_' + product) !== ('opt_' + product) ? this._t('opt_' + product) : product;
            if (stock >= avgUse) {
              return (this._t('dashboard_chat_stock_enough') || 'Sollte reichen — aktueller Bestand: {stock}, üblicher Verbrauch pro Zyklus: ca. {avg}.')
                .replace('{stock}', stock).replace('{avg}', Math.round(avgUse));
            }
            return (this._t('dashboard_chat_stock_low') || 'Könnte knapp werden — Bestand: {stock}, üblicher Verbrauch pro Zyklus: ca. {avg}. Eventuell {product} nachkaufen.')
              .replace('{stock}', stock).replace('{avg}', Math.round(avgUse)).replace('{product}', productLabel);
          },
        },
        {
          id: 'ovulation_days',
          specificity: 2,
          test: (q) => has(q, 'eisprung', 'ovulation') && has(q, 'wie viele tage', 'in wie vielen tagen', 'how many days'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const ov = attrs.fertility_forecast?.ovulation_estimate;
            if (!ov) return notAvailable;
            const days = Math.round((new Date(ov) - new Date(this._todayIso())) / 86400000);
            if (days <= 0) return this._t('dashboard_chat_ovulation_today_or_past') || 'Der Eisprung wird für heute erwartet oder liegt bereits zurück.';
            return (this._t('dashboard_chat_ovulation_in_days') || 'Voraussichtlich in {days} Tagen.').replace('{days}', days);
          },
        },
        {
          id: 'nfp_confirmed',
          specificity: 2,
          test: (q) => has(q, 'temperaturkurve bestätigt', 'eisprung bestätigt', 'temperature confirmed', 'ovulation confirmed'),
          answer: (q, attrs) => {
            const nfp = attrs.nfp_analysis;
            if (!nfp) return this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            if (nfp.temperature_rise_detected && nfp.temperature_rise_day) {
              return (this._t('dashboard_chat_nfp_confirmed') || 'Ja, bestätigt am {date}.').replace('{date}', this._formatDate(nfp.temperature_rise_day));
            }
            return this._t('dashboard_chat_nfp_not_confirmed') || 'Noch nicht — es liegt noch keine bestätigte Temperaturkurve für diesen Zyklus vor.';
          },
        },
        {
          id: 'ovulation_date',
          specificity: 1,
          test: (q) => has(q, 'eisprung', 'ovulation'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const ov = attrs.fertility_forecast?.ovulation_estimate;
            if (!ov) return notAvailable;
            return (this._t('dashboard_chat_ovulation') || 'Voraussichtlich am {date}.').replace('{date}', this._formatDate(ov));
          },
        },
        {
          id: 'current_phase',
          specificity: 1,
          test: (q) => has(q, 'welche phase', 'welcher phase', 'wo stehe ich', 'aktuelle phase', 'what phase'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const phase = attrs.current_phase || stateObj?.state;
            if (!phase) return notAvailable;
            const phaseKeyMap = {
              period: 'phase_menstruation', follicular: 'phase_follicular',
              fertile_window: 'dashboard_fertility_window', ovulation_day: 'dashboard_fertility_ovulation',
              luteal: 'phase_luteal', late_luteal: 'phase_luteal',
            };
            const key = phaseKeyMap[phase] || phase;
            const label = this._t(key);
            return (this._t('dashboard_chat_current_phase') || 'Du bist aktuell in der Phase: {phase}.').replace('{phase}', label !== key ? label : phase);
          },
        },
        {
          id: 'cycle_day',
          specificity: 1,
          test: (q) => has(q, 'welcher zyklustag', 'zyklustag heute', 'which cycle day', 'cycle day today'),
          answer: (q, attrs) => {
            const day = attrs.cycle_day;
            if (day === null || day === undefined) return this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            return (this._t('dashboard_chat_cycle_day') || 'Heute ist Zyklustag {day}.').replace('{day}', day);
          },
        },
        {
          id: 'regularity',
          specificity: 1,
          test: (q) => has(q, 'regelmäßig', 'regularity', 'wie regelmäßig'),
          answer: (q, attrs) => {
            const pct = attrs.cycle_statistics?.cycle_regularity_percent;
            if (pct === null || pct === undefined) return this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            return (this._t('dashboard_chat_regularity') || 'Deine Zyklen sind zu etwa {pct}% regelmäßig.').replace('{pct}', Math.round(pct));
          },
        },
        {
          id: 'period_duration',
          specificity: 2,
          test: (q) => grp(q, PERIOD_WORDS, ['dauer', 'lange', 'length']),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const start = attrs.period_forecast?.predicted_start;
            const end = attrs.period_forecast?.predicted_end;
            if (!start || !end) return notAvailable;
            const days = Math.round((new Date(end) - new Date(start)) / 86400000) + 1;
            return (this._t('dashboard_chat_period_duration') || 'Für gewöhnlich etwa {days} Tage.').replace('{days}', days);
          },
        },
        {
          id: 'badges',
          specificity: 1,
          test: (q) => has(q, 'abzeichen', 'welche abzeichen', 'badges', 'achievements'),
          answer: (q, attrs) => {
            const raw = Array.isArray(attrs.progress_badges) ? attrs.progress_badges : [];
            if (!raw.length) return this._t('progress_empty_state') || 'Noch keine Abzeichen erreicht.';
            const titles = raw.slice(-5).reverse().map((b) => String(b?.title ?? b?.id ?? '')).filter(Boolean);
            return (this._t('dashboard_chat_badges') || 'Deine letzten Abzeichen: {list}.').replace('{list}', titles.join(', '));
          },
        },
        {
          id: 'menopause_status',
          specificity: 1,
          test: (q) => has(q, 'wechseljahre', 'menopause', 'klimakterium'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const monthsTracked = attrs.menopause_months_tracked;
            const daysSince = attrs.days_since_last_period;
            if (daysSince === null || daysSince === undefined) return notAvailable;
            const isConfirmed = daysSince >= 365;
            if (isConfirmed) return this._t('dashboard_chat_menopause_confirmed') || 'Ja, offiziell bestätigt (12 Monate ohne Periode).';
            const monthsLabel = monthsTracked !== null && monthsTracked !== undefined ? Math.round(monthsTracked) : Math.round(daysSince / 30);
            return (this._t('dashboard_chat_menopause_pending') || 'Noch nicht offiziell bestätigt — aktuell {months} Monate ohne Periode erfasst.').replace('{months}', monthsLabel);
          },
        },
        {
          id: 'pregnancy_week',
          specificity: 1,
          test: (q) => has(q, 'welche woche', 'welcher woche', 'schwangerschaftswoche', 'entbindungstermin', 'pregnancy week', 'due date'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const weeks = Math.floor(Number(attrs.weeks_pregnant ?? 0) || 0);
            const dueDate = attrs.due_date ?? attrs.pregnancy_data?.due_date;
            if (!weeks && !dueDate) return notAvailable;
            const parts = [];
            if (weeks) parts.push((this._t('dashboard_chat_pregnancy_week') || 'Du bist aktuell in SSW {week}.').replace('{week}', weeks));
            if (dueDate) parts.push((this._t('dashboard_chat_due_date') || 'Entbindungstermin: {date}.').replace('{date}', this._formatDate(dueDate)));
            return parts.join(' ');
          },
        },
        {
          id: 'contraception',
          specificity: 1,
          test: (q) => has(q, 'welche methode', 'welche verhütung', 'verhütungsmethode', 'contraception method') || (has(q, 'wechseln') && has(q, 'verhütung', 'spirale', 'implantat')),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const status = attrs.contraception_status;
            if (!status?.current_method) return notAvailable;
            const key = `opt_${status.current_method}`;
            const methodLabel = this._t(key) !== key ? this._t(key) : status.current_method;
            let answerText = (this._t('dashboard_chat_contraception_method') || 'Aktuell erfasst: {method}.').replace('{method}', methodLabel);
            if (status.renewal_due_date) {
              answerText += ` ${(this._t('dashboard_chat_contraception_renewal') || 'Möglicher Wechsel: {date}.').replace('{date}', this._formatDate(status.renewal_due_date))}`;
            }
            return answerText;
          },
        },
        {
          id: 'postpartum_remaining',
          specificity: 1,
          test: (q) => has(q, 'wochenbett'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const pp = attrs.postpartum_data && typeof attrs.postpartum_data === 'object' ? attrs.postpartum_data : {};
            const daysSinceBirth = pp.days_since_birth;
            const durationDays = pp.duration_days ?? attrs.postpartum_duration ?? 42;
            if (daysSinceBirth === null || daysSinceBirth === undefined) return notAvailable;
            const remaining = Math.max(0, durationDays - daysSinceBirth);
            if (remaining === 0) return this._t('dashboard_chat_postpartum_done') || 'Der übliche Wochenbett-Zeitraum ist bereits abgeschlossen.';
            return (this._t('dashboard_chat_postpartum_remaining') || 'Noch etwa {days} Tage.').replace('{days}', remaining);
          },
        },
        {
          id: 'pregnancy_test_timing',
          specificity: 1,
          test: (q) => has(q, 'schwangerschaftstest', 'pregnancy test'),
          answer: (q, attrs) => {
            const predicted = attrs.period_forecast?.predicted_start;
            const guidance = this._t('dashboard_chat_pregnancy_test_guidance') || 'Ein Test ist meist ab dem erwarteten Beginn der Periode zuverlässig, manche frühestens ein paar Tage davor — genaueres steht in der Packungsbeilage des jeweiligen Tests.';
            if (!predicted) return guidance;
            const daysUntil = Math.round((new Date(predicted) - new Date(this._todayIso())) / 86400000);
            if (daysUntil <= 0) return `${this._t('dashboard_chat_pregnancy_test_now') || 'Deine Periode wird bereits erwartet — ein Test wäre jetzt aussagekräftig.'} ${guidance}`;
            return `${(this._t('dashboard_chat_pregnancy_test_wait') || 'Deine Periode wird erst in {days} Tagen erwartet — davor ist ein Test meist noch nicht zuverlässig.').replace('{days}', daysUntil)} ${guidance}`;
          },
        },
        {
          id: 'mucus_interpretation',
          specificity: 1,
          test: (q) => has(q, 'schleim', 'zervixschleim', 'mucus', 'cervical mucus'),
          answer: (q) => {
            const mucusLevels = [
              { level: 'high', keywords: ['durchsichtig', 'klar', 'fadenziehend', 'spinnbar', 'eiweiß', 'transparent', 'clear', 'stretchy', 'egg white'] },
              { level: 'medium', keywords: ['cremig', 'creamy', 'milchig'] },
              { level: 'low', keywords: ['klebrig', 'sticky', 'zäh'] },
              { level: 'none', keywords: ['nichts', 'trocken', 'keinen', 'none', 'dry'] },
            ];
            const matched = mucusLevels.find((entry) => has(q, ...entry.keywords));
            if (matched) {
              const key = `dashboard_chat_mucus_${matched.level}`;
              const interpretation = this._t(key) !== key ? this._t(key) : null;
              if (interpretation) {
                const caveat = this._t('dashboard_chat_mucus_caveat') || 'Zervixschleim ist nur eines von mehreren NFP-Beobachtungszeichen — zusammen mit der Basaltemperatur ist die Einschätzung deutlich verlässlicher als für sich allein.';
                return `${interpretation} ${caveat}`;
              }
            }
            return this._t('dashboard_chat_mucus_unclear') || 'Ich konnte die Beschreibung nicht eindeutig zuordnen. Übliche Kategorien: nichts/trocken, klebrig, cremig, oder durchsichtig/fadenziehend (Eiweißschleim).';
          },
        },
        {
          id: 'cervix_interpretation',
          specificity: 1,
          test: (q) => has(q, 'muttermund', 'cervix'),
          answer: (q) => {
            const isHighOrOpen = has(q, 'hoch', 'weich', 'offen', 'high', 'soft', 'open');
            const isLowOrFirm = has(q, 'niedrig', 'tief', 'fest', 'geschlossen', 'low', 'firm', 'closed');
            const caveat = this._t('dashboard_chat_mucus_caveat') || 'Das ist nur eines von mehreren NFP-Beobachtungszeichen — zusammen mit der Basaltemperatur ist die Einschätzung deutlich verlässlicher als für sich allein.';
            if (isHighOrOpen && !isLowOrFirm) {
              return `${this._t('dashboard_chat_cervix_high') || 'Hoch, weich und/oder offen deutet typischerweise auf eine hohe Fruchtbarkeit hin — meist nahe am Eisprung.'} ${caveat}`;
            }
            if (isLowOrFirm && !isHighOrOpen) {
              return `${this._t('dashboard_chat_cervix_low') || 'Niedrig, fest und/oder geschlossen deutet typischerweise auf eine niedrigere Fruchtbarkeit hin.'} ${caveat}`;
            }
            return this._t('dashboard_chat_cervix_unclear') || 'Ich konnte die Beschreibung nicht eindeutig zuordnen. Übliche Kategorien: hoch/weich/offen (fruchtbarer) oder niedrig/fest/geschlossen (weniger fruchtbar).';
          },
        },
        {
          id: 'summary',
          specificity: 1,
          test: (q) => has(q, 'wie sieht mein zyklus', 'zyklus-überblick', 'zyklusüberblick', 'zusammenfassung', 'cycle overview', 'cycle summary'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const day = attrs.cycle_day;
            const phase = attrs.current_phase || stateObj?.state;
            const predicted = attrs.period_forecast?.predicted_start;
            const parts = [];
            if (day !== null && day !== undefined) {
              parts.push((this._t('dashboard_chat_cycle_day') || 'Heute ist Zyklustag {day}.').replace('{day}', day));
            }
            if (phase) {
              const phaseKeyMap = {
                period: 'phase_menstruation', follicular: 'phase_follicular',
                fertile_window: 'dashboard_fertility_window', ovulation_day: 'dashboard_fertility_ovulation',
                luteal: 'phase_luteal', late_luteal: 'phase_luteal',
              };
              const key = phaseKeyMap[phase] || phase;
              const label = this._t(key);
              parts.push((this._t('dashboard_chat_current_phase') || 'Du bist aktuell in der Phase: {phase}.').replace('{phase}', label !== key ? label : phase));
            }
            if (predicted) {
              const days = Math.round((new Date(predicted) - new Date(this._todayIso())) / 86400000);
              if (days >= 0) {
                parts.push((this._t('dashboard_chat_period_in_days') || 'Voraussichtlich in {days} Tagen, am {date}.').replace('{days}', days).replace('{date}', this._formatDate(predicted)));
              }
            }
            if (!parts.length) return notAvailable;
            return parts.join(' ');
          },
        },
        {
          id: 'discharge_search',
          specificity: 2,
          test: (q) => has(q, 'ausfluss', 'discharge') && has(q, 'ungewöhnlich', 'unusual', 'auffällig', 'hatte ich', 'did i have'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const range = this._resolveChatDateRange(q, attrs);
            if (!range) return notAvailable;
            const [rangeStart, rangeEnd] = range;
            const history = this._getFullSymptomHistory(stateObj);
            const matches_ = history.filter((e) => e?.date >= rangeStart && e.date <= rangeEnd && e.discharge === 'other');
            if (!matches_.length) return this._t('dashboard_chat_discharge_none') || 'Nichts Ungewöhnliches in diesem Zeitraum erfasst.';
            const dates = matches_.map((e) => this._formatDate(e.date)).join(', ');
            return (this._t('dashboard_chat_discharge_found') || 'Ja, an {count} Tagen als ungewöhnlich erfasst: {dates}. Bei anhaltenden Auffälligkeiten kann ein Arztbesuch sinnvoll sein.').replace('{count}', matches_.length).replace('{dates}', dates);
          },
        },
        {
          id: 'anomaly_insights',
          specificity: 2,
          test: (q) => has(q, 'auffällig', 'ungewöhnlich', 'anomaly', 'anomalie', 'unusual') && has(q, 'zyklus', 'cycle'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const cycleStats = attrs.cycle_statistics && typeof attrs.cycle_statistics === 'object' ? attrs.cycle_statistics : null;
            const regularityPercent = cycleStats?.cycle_regularity_percent;
            if (regularityPercent === null || regularityPercent === undefined) return notAvailable;
            if (regularityPercent >= 70) {
              return (this._t('dashboard_chat_anomaly_regular') || 'Nichts Auffälliges — dein Zyklus ist zu etwa {pct}% regelmäßig.').replace('{pct}', Math.round(regularityPercent));
            }
            return (this._t('dashboard_chat_anomaly_irregular') || 'Dein Zyklus zeigt aktuell eine geringere Regelmäßigkeit (etwa {pct}%) — schau dir gerne die Anomalie-Karte für Details an.').replace('{pct}', Math.round(regularityPercent));
          },
        },
        {
          id: 'pms_start',
          specificity: 2,
          test: (q) => has(q, 'pms') && has(q, 'wann', 'beginn', 'when', 'start'),
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const predicted = attrs.period_forecast?.predicted_start;
            if (!predicted) return notAvailable;
            const pmsStart = new Date(new Date(predicted).getTime() - 5 * 86400000).toISOString().slice(0, 10);
            return (this._t('dashboard_chat_pms_start') || 'Voraussichtlich ab etwa {date} — eine grobe Schätzung, keine exakte Vorhersage.').replace('{date}', this._formatDate(pmsStart));
          },
        },
        {
          id: 'tracking_consistency',
          specificity: 2,
          test: (q) => has(q, 'wie viele tage') && has(q, 'erfasst', 'geloggt', 'getrackt', 'logged', 'tracked'),
          answer: (q, attrs, stateObj) => {
            const history = this._getFullSymptomHistory(stateObj);
            const now = new Date(this._todayIso());
            const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
            const count = history.filter((e) => typeof e?.date === 'string' && e.date.startsWith(monthPrefix)).length;
            return (this._t('dashboard_chat_tracking_consistency') || 'Diesen Monat bisher an {count} Tagen erfasst.').replace('{count}', count);
          },
        },
        {
          // "Hab ich vor meiner Periode öfter Kopfschmerzen?" — three
          // independent conditions (symptom-word + phase-reference +
          // frequency-word) deliberately outrank the plainer symptom_search
          // intent (specificity 2), which would otherwise also match on the
          // shared "hab ich"/symptom-word overlap.
          id: 'symptom_correlation',
          specificity: 3,
          test: (q) => {
            const symptomKeywordMap = {
              headache: ['kopfschmerz', 'headache'], migraine: ['migräne', 'migraine'], cramps: ['krämpfe', 'krampf', 'cramps'],
              lower_back: ['rückenschmerz', 'back pain', 'lower back'], tender_breasts: ['brüste', 'brustspannen', 'tender breasts'],
              mittelschmerz: ['mittelschmerz'],
            };
            const hasSymptom = Object.values(symptomKeywordMap).some((kws) => has(q, ...kws));
            const hasPhaseRef = has(q, 'vor meiner periode', 'vor der periode', 'während der periode', 'während meiner periode', 'nach der periode', 'before my period', 'during my period', 'after my period');
            const hasFrequency = has(q, 'öfter', 'häufiger', 'seltener', 'more often', 'less often');
            return hasSymptom && hasPhaseRef && hasFrequency;
          },
          answer: (q, attrs) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const symptomKeywordMap = {
              headache: ['kopfschmerz', 'headache'], migraine: ['migräne', 'migraine'], cramps: ['krämpfe', 'krampf', 'cramps'],
              lower_back: ['rückenschmerz', 'back pain', 'lower back'], tender_breasts: ['brüste', 'brustspannen', 'tender breasts'],
              mittelschmerz: ['mittelschmerz'],
            };
            let matchedSymptom = null;
            for (const [key, keywords] of Object.entries(symptomKeywordMap)) {
              if (has(q, ...keywords)) { matchedSymptom = key; break; }
            }
            const targetPhases = has(q, 'vor meiner periode', 'vor der periode', 'before my period')
              ? ['luteal', 'late_luteal']
              : has(q, 'während der periode', 'während meiner periode', 'during my period')
                ? ['period']
                : ['follicular'];
            const insights = Array.isArray(attrs.symptom_correlation_insights) ? attrs.symptom_correlation_insights : [];
            const match = insights.find((ins) => ins.symptom_key === matchedSymptom && targetPhases.includes(ins.phase));
            if (!match) return this._t('dashboard_chat_correlation_none') || 'Dafür konnte bisher kein deutlicher Zusammenhang festgestellt werden — entweder gibt es keinen, oder es liegen noch nicht genug Daten vor.';
            const symptomLabel = this._t(matchedSymptom) !== matchedSymptom ? this._t(matchedSymptom) : (this._t('opt_' + matchedSymptom) !== ('opt_' + matchedSymptom) ? this._t('opt_' + matchedSymptom) : matchedSymptom);
            const template = match.direction === 'more_frequent'
              ? (this._t('dashboard_chat_correlation_more') || 'Ja — {symptom} tritt in dieser Phase etwa {ratio}x häufiger auf als sonst.')
              : (this._t('dashboard_chat_correlation_less') || 'Eher seltener — {symptom} tritt in dieser Phase etwa {ratio}x seltener auf als sonst.');
            return template.replace('{symptom}', symptomLabel).replace('{ratio}', String(match.ratio));
          },
        },
        {
          id: 'training_search',
          specificity: 2,
          test: (q) => has(q, 'trainiert', 'training', 'sport', 'workout') && has(q, 'wie oft', 'how often'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const range = this._resolveChatDateRange(q, attrs);
            if (!range) return notAvailable;
            const [rangeStart, rangeEnd] = range;
            const history = this._getFullSymptomHistory(stateObj);
            const count = history.filter((e) => e?.date >= rangeStart && e.date <= rangeEnd && e.training_intensity).length;
            return (this._t('dashboard_chat_training_count') || '{count} Mal erfasst in diesem Zeitraum.').replace('{count}', count);
          },
        },
        {
          id: 'spotting_search',
          specificity: 2,
          test: (q) => has(q, 'zwischenblutung', 'spotting') && has(q, 'hatte ich', 'wie oft', 'did i have', 'how often'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const range = this._resolveChatDateRange(q, attrs);
            if (!range) return notAvailable;
            const [rangeStart, rangeEnd] = range;
            const history = this._getFullSymptomHistory(stateObj);
            const matches_ = history.filter((e) => e?.date >= rangeStart && e.date <= rangeEnd && e.spotting);
            if (!matches_.length) return this._t('dashboard_chat_spotting_none') || 'Dafür hab ich in diesem Zeitraum keine Einträge gefunden.';
            const dates = matches_.map((e) => this._formatDate(e.date)).join(', ');
            return (this._t('dashboard_chat_spotting_found') || 'Ja, an {count} Tagen erfasst: {dates}.').replace('{count}', matches_.length).replace('{dates}', dates);
          },
        },
        {
          // "Was hab ich am 15. August erfasst?" — supports both numeric
          // (17.08.2027) and German month-name dates, unlike period_in_range
          // above which only needs the numeric form.
          id: 'day_lookup',
          specificity: 3,
          test: (q) => {
            const numericMatch = q.match(/(\d{1,2})\.(\d{1,2})\.?(\d{2,4})?/);
            const monthNameMatch = q.match(/(\d{1,2})\.?\s*(januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)\s*(\d{4})?/);
            return (!!numericMatch || !!monthNameMatch) && has(q, 'erfasst', 'geloggt', 'logged', 'was hab ich', 'what did i');
          },
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const monthNames = { januar: 1, februar: 2, märz: 3, april: 4, mai: 5, juni: 6, juli: 7, august: 8, september: 9, oktober: 10, november: 11, dezember: 12 };
            const now = new Date(this._todayIso());
            let targetDate = null;
            const monthNameMatch = q.match(/(\d{1,2})\.?\s*(januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember)\s*(\d{4})?/);
            if (monthNameMatch) {
              const day = parseInt(monthNameMatch[1], 10);
              const month = monthNames[monthNameMatch[2]];
              const year = monthNameMatch[3] || String(now.getFullYear());
              targetDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            } else {
              const numericMatch = q.match(/(\d{1,2})\.(\d{1,2})\.?(\d{2,4})?/);
              const day = parseInt(numericMatch[1], 10);
              const month = parseInt(numericMatch[2], 10);
              const year = numericMatch[3] ? (numericMatch[3].length === 2 ? `20${numericMatch[3]}` : numericMatch[3]) : String(now.getFullYear());
              targetDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            }
            const history = this._getFullSymptomHistory(stateObj);
            const entry = history.find((e) => e?.date === targetDate);
            if (!entry) return this._t('dashboard_chat_day_lookup_none') || 'Dafür hab ich keinen Eintrag gefunden.';
            const skipKeys = new Set(['date']);
            const parts = Object.entries(entry)
              .filter(([k, v]) => !skipKeys.has(k) && v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0))
              .map(([k, v]) => {
                const fieldLabel = this._t('cat_' + k) !== ('cat_' + k) ? this._t('cat_' + k) : k;
                const valueLabel = Array.isArray(v)
                  ? v.map((item) => (this._t('opt_' + item) !== ('opt_' + item) ? this._t('opt_' + item) : item)).join(', ')
                  : (this._t('opt_' + v) !== ('opt_' + v) ? this._t('opt_' + v) : String(v));
                return `${fieldLabel}: ${valueLabel}`;
              });
            if (!parts.length) return this._t('dashboard_chat_day_lookup_none') || 'Dafür hab ich keinen Eintrag gefunden.';
            return `${this._formatDate(targetDate)} — ${parts.join(', ')}`;
          },
        },
        {
          id: 'libido_search',
          specificity: 2,
          test: (q) => has(q, 'lust', 'libido') && has(q, 'wie oft', 'hatte ich', 'how often', 'did i have'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const range = this._resolveChatDateRange(q, attrs);
            if (!range) return notAvailable;
            const [rangeStart, rangeEnd] = range;
            const history = this._getFullSymptomHistory(stateObj);
            const target = has(q, 'wenig', 'low') ? 'libido_low' : 'libido_high';
            const matches_ = history.filter((e) => e?.date >= rangeStart && e.date <= rangeEnd && e.libido === target);
            if (!matches_.length) return this._t('dashboard_chat_libido_none') || 'Dafür hab ich in diesem Zeitraum keine Einträge gefunden.';
            const dates = matches_.map((e) => this._formatDate(e.date)).join(', ');
            return (this._t('dashboard_chat_libido_found') || 'Ja, an {count} Tagen erfasst: {dates}.').replace('{count}', matches_.length).replace('{dates}', dates);
          },
        },
        // --- General educational questions below: static, non-personal
        // content (similar to the glossary) rather than a lookup against
        // this profile's own data. Kept appropriately general/non-diagnostic
        // — "is X normal" is answered with typical reference ranges, never
        // "is it normal *for you*".
        {
          // Extra "normal"/"normale" condition (3 groups total) deliberately
          // outranks the plain cycle_length data intent (specificity 2),
          // which "was ist eine normale Zykluslänge" would otherwise also
          // match (it contains the same zyklus+länge words).
          id: 'normal_cycle_length_info',
          specificity: 3,
          test: (q) => has(q, 'normale zykluslänge', 'normaler zyklus', 'normal cycle length', 'ist eine normale', 'ist das normal', 'ist es normal'),
          answer: () => this._t('dashboard_chat_normal_cycle_info') || 'Ein Zyklus gilt meist als üblich, wenn er zwischen 21 und 35 Tagen liegt, und die Periode selbst 2 bis 7 Tage dauert. In den ersten Jahren nach der Menarche und in der Perimenopause sind größere Schwankungen normal. Bei anhaltenden, deutlichen Abweichungen kann ein Arztgespräch sinnvoll sein.',
        },
        {
          id: 'pregnant_during_period_info',
          specificity: 2,
          test: (q) => has(q, 'schwanger', 'pregnant') && has(q, 'während der periode', 'während meiner periode', 'during my period', 'during period'),
          answer: () => this._t('dashboard_chat_pregnant_during_period_info') || 'Unwahrscheinlich, aber nicht ausgeschlossen — vor allem bei kurzen Zyklen oder unregelmäßigem Eisprung können sich fruchtbare Tage und die Periode zeitlich überschneiden, und Spermien können mehrere Tage überleben.',
        },
        {
          id: 'day_one_definition_info',
          specificity: 2,
          test: (q) => has(q, 'erster tag', 'tag 1', 'day one', 'first day') && has(q, 'zählt', 'count', 'periode', 'period', 'zyklus', 'cycle'),
          answer: () => this._t('dashboard_chat_day_one_info') || 'Ja — der erste Tag mit richtiger Blutung (nicht Schmierblutung) gilt als Tag 1 des Zyklus. So wird es auch in dieser App gezählt.',
        },
        {
          id: 'prediction_accuracy_info',
          specificity: 2,
          test: (q) => has(q, 'wie genau', 'how accurate') && has(q, 'vorhersage', 'prediction'),
          answer: () => this._t('dashboard_chat_prediction_accuracy_info') || 'Die Vorhersagen basieren auf deiner bisherigen Zyklushistorie und werden mit mehr erfassten Zyklen zuverlässiger. Es sind Schätzungen, keine Garantie — besonders bei unregelmäßigen Zyklen oder wenig Historie können sie abweichen.',
        },
        {
          // Data already exposed on sensor.household_product_stock (the same
          // entity product_stock reads from above) — no backend change
          // needed, just wiring it into the chat.
          id: 'underwear_washing',
          specificity: 2,
          test: (q) => has(q, 'unterwäsche', 'underwear') && has(q, 'waschen', 'wash'),
          answer: () => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const inventoryState = this._hass?.states?.['sensor.household_product_stock'];
            const available = inventoryState?.attributes?.underwear_available;
            const threshold = inventoryState?.attributes?.underwear_washing_threshold;
            if (available == null || threshold == null) return notAvailable;
            if (available <= threshold) {
              return (this._t('dashboard_chat_underwear_wash_yes') || 'Sieht so aus — nur noch {available} saubere übrig, Schwelle liegt bei {threshold}.').replace('{available}', available).replace('{threshold}', threshold);
            }
            return (this._t('dashboard_chat_underwear_wash_no') || 'Noch nicht nötig — {available} saubere verfügbar.').replace('{available}', available);
          },
        },
        {
          // Parallel to ovulation_test above — same "test" field, just
          // filtered for the pregnancy-test values instead.
          id: 'pregnancy_test_search',
          specificity: 2,
          test: (q) => has(q, 'schwangerschaftstest', 'pregnancy test') && has(q, 'letzte', 'zuletzt', 'last'),
          answer: (q, attrs, stateObj) => {
            const notAvailable = this._t('dashboard_chat_no_data') || 'Dazu hab ich aktuell nicht genug Daten.';
            const history = this._getFullSymptomHistory(stateObj);
            const isNegative = has(q, 'negativ', 'negative');
            const targetValue = isNegative ? 'negative_pregnancy' : 'positive_pregnancy';
            const matches_ = history.filter((e) => Array.isArray(e.test) && e.test.includes(targetValue)).sort((a, b) => (a.date < b.date ? -1 : 1));
            if (!matches_.length) return notAvailable;
            return (this._t('dashboard_chat_ovulation_test_last') || 'Zuletzt am {date}.').replace('{date}', this._formatDate(matches_[matches_.length - 1].date));
          },
        },
        {
          // Meta-question about the chatbot's own capabilities, not about
          // the cycle itself — high specificity so it reliably wins even
          // though its trigger words are short, since none of the other 48
          // intents use "hilfe"/"was kannst du" as a trigger.
          id: 'help',
          specificity: 3,
          test: (q) => has(q, 'was kannst du', 'welche fragen', 'hilfe', 'help', 'what can you', 'what questions'),
          answer: () => this._t('dashboard_chat_help') || 'Ich kann z. B. zu diesen Themen etwas sagen:\n\n📅 Periode: nächste/letzte, warum spät, Dauer, Vergleich zur letzten\n🔄 Zyklus: Länge, Zyklustag, Regelmäßigkeit, kürzester/längster\n🌸 Fruchtbarkeit: Fenster, Eisprung, Temperaturkurve, Schleim/Muttermund-Deutung\n📋 Symptome: Suche nach Kopfschmerzen, Krämpfen, Ausfluss, Zwischenblutungen u.a.\n🤰 Lebensphasen: Schwangerschaft, Wechseljahre, Wochenbett, Vor-der-Menarche, Verhütung\n📖 Allgemeines: Begriffs-Erklärungen, Aufklärungsfragen\n\nEinfach drauflos fragen — bei unklaren Formulierungen frag ich lieber nochmal nach, statt zu raten.',
        },
      ];
    }

    /**
     * Picks the best-matching chat intent (highest specificity among those
     * that match) and returns its answer, or the fallback if none match or
     * the winning intent's answer function itself declines (returns null —
     * used by e.g. the glossary intent when "was ist X" matched but X isn't
     * a known term).
     */
    _answerCycleQuestion(question, stateObj) {
      // The intents match German and English words only, so a suggested question in any other language is matched by its English text.
      const suggested = ['next_period', 'cycle_length', 'fertile', 'phase', 'wellness', 'help']
        .find((key) => this._t(`dashboard_chat_q_${key}`) === question.trim());
      const q = (this._lang !== 'de' && suggested ? {
        next_period: 'When is my next period?',
        cycle_length: 'How long is my cycle on average?',
        fertile: 'When is my fertile window?',
        phase: 'What phase am I in right now?',
        wellness: "What's my wellness score?",
        help: 'What can you answer?',
      }[suggested] : question).toLowerCase();
      const attrs = stateObj?.attributes || {};
      const fallback = this._t('dashboard_chat_fallback') || 'Das konnte ich nicht zuordnen. Frag mich z. B. "Was kannst du beantworten?" für eine Übersicht.';

      const candidates = this._chatIntents()
        .filter((intent) => {
          try {
            return !!intent.test(q, attrs);
          } catch (err) {
            console.error('[menstruation-cycle] Chat intent test failed:', intent.id, err);
            return false;
          }
        })
        .sort((a, b) => b.specificity - a.specificity);

      for (const intent of candidates) {
        try {
          const result = intent.answer(q, attrs, stateObj);
          if (result) return result;
          // null/empty return means "matched the trigger but couldn't
          // actually answer" (e.g. glossary term not recognized) — try the
          // next-best candidate instead of giving up immediately.
        } catch (err) {
          console.error('[menstruation-cycle] Chat intent answer failed:', intent.id, err);
        }
      }
      return fallback;
    }


    // The options this profile logs most often (last 90 days, at least 3 times), for one-tap chips on top of the dialog.
    _frequentOptions(stateObj, fields) {
      const days = new Date(`${this._todayIso()}T12:00:00`);
      days.setDate(days.getDate() - 90);
      const cutoff = `${days.getFullYear()}-${String(days.getMonth() + 1).padStart(2, '0')}-${String(days.getDate()).padStart(2, '0')}`;
      const counts = new Map();
      (this._getFullSymptomHistory(stateObj) || []).forEach((entry) => {
        if (!entry?.date || entry.date < cutoff) return;
        fields.forEach((cat) => {
          if (cat.key === 'contraception_method' || cat.hiddenInModal) return; // the pill has its own card and would top every list
          const value = entry[cat.key];
          (Array.isArray(value) ? value : (value ? [value] : [])).forEach((opt) => {
            if (!(cat.options || []).includes(opt)) return;
            const id = `${cat.key}\u0000${opt}`;
            counts.set(id, { cat, opt, n: (counts.get(id)?.n || 0) + 1 });
          });
        });
      });
      return [...counts.values()].filter((item) => item.n >= 3).sort((a, b) => b.n - a.n).slice(0, 6);
    }

    _renderQuickLogModal(stateObj) {
      if (!this._quickLogOpen) {
        this._quickLogPopped = false;
        return '';
      }
      // The panel re-renders on every tap in the dialog: only the first render after opening animates.
      const popClass = this._quickLogPopped || this._prefs?.animations === false ? '' : ' mc-pop';
      this._quickLogPopped = true;
      const attrs = stateObj?.attributes || {};
      const mode = this._resolveContentMode(stateObj);
      const isPregnant = mode === 'pregnancy';
      const fields = window.MenstruationFunctions ? window.MenstruationFunctions.getSymptomConfig(mode, isPregnant) : [];
      if (!window.MenstruationFunctions) {
        console.warn('[menstruation-cycle-dashboard-panel] window.MenstruationFunctions is not available — the quick-log modal will show no symptom fields. This usually means menstruation-functions.js failed to load or hasn\'t finished loading yet. Check the Network tab for a failed/slow request to that file.');
      }
      const tOption = (val) => {
        if (!window.MenstruationFunctions) return String(val);
        const key = window.MenstruationFunctions.normalizeOptionKey(val);
        const prefixed = this._t(`opt_${key}`);
        return prefixed !== `opt_${key}` ? prefixed : (this._t(key) !== key ? this._t(key) : String(val));
      };
      const tCategory = (key) => {
        const prefixed = this._t(`cat_${key}`);
        return prefixed !== `cat_${key}` ? prefixed : this._t(key);
      };

      // Wunsch 01.10.2026: user-configurable category visibility + order from
      // the edit-mode settings panel, applied before the recent-first/search
      // layers below.
      const categoryVisibility = this._prefs?.categoryVisibility || {};
      const categoryOrder = this._prefs?.categoryOrder || [];
      let visibleFields = fields.filter((cat) => categoryVisibility[cat.key] !== false);
      if (categoryOrder.length) {
        const byOrderKey = new Map(visibleFields.map((cat) => [cat.key, cat]));
        const ordered = categoryOrder.map((key) => byOrderKey.get(key)).filter(Boolean);
        const rest = visibleFields.filter((cat) => !categoryOrder.includes(cat.key));
        visibleFields = [...ordered, ...rest];
      }

      // Wunsch 30.09.2026: recently used categories first, then an optional
      // live search filter on top of that order.
      const recentKeys = this._loadRecentCategories();
      let orderedFields = visibleFields;
      if (recentKeys.length) {
        const byKey = new Map(visibleFields.map((cat) => [cat.key, cat]));
        const pinned = recentKeys.map((key) => byKey.get(key)).filter(Boolean);
        const rest = visibleFields.filter((cat) => !recentKeys.includes(cat.key));
        orderedFields = [...pinned, ...rest];
      }
      const searchTerm = (this._quickLogCategorySearch || '').trim().toLowerCase();
      if (searchTerm) {
        orderedFields = orderedFields.filter((cat) =>
          tCategory(cat.key).toLowerCase().includes(searchTerm) ||
          cat.key.toLowerCase().includes(searchTerm) ||
          (cat.options || []).some((opt) => tOption(opt).toLowerCase().includes(searchTerm) || String(opt).toLowerCase().includes(searchTerm)));
      }

      const rows = orderedFields
        .filter((cat) => !cat.hiddenInModal)
        .filter((cat) => !(cat.key === 'clot_size' && this._quickLogSelections.clots !== 'yes'))
        .map((cat) => {
          const action = cat.multi ? 'quick-log-toggle-multi' : 'quick-log-select';
          const currentValues = cat.multi
            ? (Array.isArray(this._quickLogSelections[cat.key]) ? this._quickLogSelections[cat.key] : [])
            : [this._quickLogSelections[cat.key]];
          const tiles = (cat.options || []).map((opt) => {
            const isSelected = currentValues.includes(opt);
            const icon = window.MenstruationFunctions ? window.MenstruationFunctions.renderOptionIcon(cat.key, opt) : '';
            return `<button type="button" class="sym-opt-btn${icon ? ' sym-opt-btn--icon' : ''}${isSelected ? ' sym-selected' : ''}" data-action="${action}" data-key="${escapeHtml(cat.key)}" data-val="${escapeHtml(opt)}" aria-pressed="${isSelected}">${icon}<span class="sym-opt-text">${escapeHtml(tOption(opt))}</span></button>`;
          }).join('');
          return `
            <div class="sym-row">
              <div class="sym-cat-head">${window.MenstruationFunctions ? window.MenstruationFunctions.renderCategoryIcon(cat.icon) : ''}<span>${escapeHtml(tCategory(cat.key))}</span></div>
              <div class="sym-options-wrap">
                <div class="sym-options">${tiles}</div>
              </div>
            </div>`;
        }).join('');

      // Pain strength 0-10: one number per day next to the pain types; hidden together with the pain category.
      const painLabel = this._t('pain_intensity_label');
      const showPainStrength = categoryVisibility.pain !== false && (!searchTerm || painLabel.toLowerCase().includes(searchTerm) || 'pain'.includes(searchTerm));
      const painStrengthRow = showPainStrength ? `
            <div class="sym-row">
              <div class="sym-cat-head"><span>${escapeHtml(painLabel)}</span></div>
              <input type="number" min="0" max="10" step="1" data-action="quick-log-pain-intensity" value="${Number.isInteger(this._quickLogSelections.pain_intensity) ? this._quickLogSelections.pain_intensity : ''}" aria-label="${escapeHtml(painLabel)}" style="width:80px;padding:5px 8px;border-radius:8px;border:1px solid var(--divider-color,#e5e7eb);background:var(--card-background-color,#fff);color:inherit;" />
            </div>` : '';

      // "Often for you": one-tap chips (same buttons as the tiles below, so selecting works the same); hidden while searching.
      const frequent = !searchTerm && window.MenstruationFunctions ? this._frequentOptions(stateObj, visibleFields) : [];
      const frequentRow = frequent.length ? `
            <div class="sym-row sym-frequent" style="grid-column:1/-1;">
              <div class="sym-cat-head"><span>${escapeHtml(this._t('dashboard_quick_frequent'))}</span></div>
              <div class="sym-options-wrap"><div class="sym-options">${frequent.map(({ cat, opt }) => {
                const current = cat.multi ? (Array.isArray(this._quickLogSelections[cat.key]) ? this._quickLogSelections[cat.key] : []) : [this._quickLogSelections[cat.key]];
                const isSelected = current.includes(opt);
                return `<button type="button" class="sym-opt-btn sym-quick-chip${isSelected ? ' sym-selected' : ''}" data-action="${cat.multi ? 'quick-log-toggle-multi' : 'quick-log-select'}" data-key="${escapeHtml(cat.key)}" data-val="${escapeHtml(opt)}" aria-pressed="${isSelected}"><span class="sym-opt-text">${escapeHtml(`${tCategory(cat.key)}: ${tOption(opt)}`)}</span></button>`;
              }).join('')}</div></div>
            </div>` : '';

      const rowsOrFallback = !window.MenstruationFunctions
        ? `<p class="helper" style="grid-column:1/-1;">${escapeHtml(this._t('dashboard_quick_log_loading') || 'Wird geladen, bitte kurz erneut versuchen …')}</p>`
        : ((frequentRow + rows + painStrengthRow) || `<p class="helper" style="grid-column:1/-1;">${escapeHtml(this._t('dashboard_quick_log_no_match') || 'Keine passende Kategorie gefunden.')}</p>`);

      return `
        <div class="mc-modal-backdrop${popClass}" role="presentation">
          <div class="mc-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(this._t('dashboard_log_today') || 'Heute loggen')}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <h2 style="margin:0;font-family:var(--mc-font-display);font-size:1.15rem;font-weight:500;">${escapeHtml(this._t('dashboard_log_today') || 'Heute loggen')}</h2>
              <button type="button" data-action="quick-log-close" aria-label="${this._t('dashboard_close') || 'Schließen'}" style="border:none;background:none;font-size:1.3rem;cursor:pointer;line-height:1;color:var(--secondary-text-color);">✕</button>
            </div>
            <label class="helper" style="display:flex;align-items:center;gap:8px;margin:0 0 10px;flex-wrap:wrap;">${this._t('dashboard_quick_log_date') || 'Datum'}
              <input type="date" data-action="quick-log-date-change" value="${escapeHtml(this._quickLogDate || this._todayIso())}" max="${this._todayIso()}" />
              <span style="opacity:.6;">${this._t('dashboard_quick_log_end_date') || 'bis'}</span>
              <input type="date" data-action="quick-log-end-date-change" value="${escapeHtml(this._quickLogEndDate || '')}" min="${escapeHtml(this._quickLogDate || this._todayIso())}" max="${this._todayIso()}" title="${escapeHtml(this._t('dashboard_quick_log_end_date_hint') || 'Optional: gleiche Angaben über mehrere Tage speichern')}" />
              <button type="button" data-action="quick-log-copy-previous" style="margin-left:auto;border:1px solid var(--divider-color,#d1d5db);border-radius:999px;background:var(--card-background-color,#fff);color:inherit;padding:5px 12px;font-size:.75rem;font-weight:600;cursor:pointer;">${this._t('dashboard_quick_log_copy_previous') || 'Wie gestern'}</button>
            </label>
            <input type="text" data-action="quick-log-category-search" value="${escapeHtml(this._quickLogCategorySearch || '')}" placeholder="${escapeHtml(this._t('dashboard_quick_log_search') || 'Kategorie suchen…')}" aria-label="${escapeHtml(this._t('dashboard_quick_log_search') || 'Kategorie suchen…')}" style="width:100%;box-sizing:border-box;margin:0 0 14px;padding:7px 10px;border-radius:8px;border:1px solid var(--divider-color,#e5e7eb);background:var(--card-background-color,#fff);color:inherit;font-size:.85rem;" />
            <div style="flex:1;min-height:0;overflow-y:auto;padding-right:4px;display:grid;grid-template-columns:repeat(auto-fit,minmax(470px,1fr));gap:10px 16px;align-content:start;">
              ${rowsOrFallback}
            </div>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;padding-top:14px;border-top:1px solid var(--divider-color,#e5e7eb);">
              <button type="button" data-action="quick-log-close">${this._t('dashboard_cancel') || 'Abbrechen'}</button>
              <button type="button" class="mode-btn active" data-action="quick-log-save">${this._t('dashboard_save') || 'Speichern'}</button>
            </div>
          </div>
        </div>`;
    }

    async _handleQuickLogSave() {
      if (!this._selectedEntityId || !this._hass?.callService) {
        this._quickLogOpen = false;
        this.render();
        return;
      }
      const symptomData = {};
      Object.entries(this._quickLogSelections).forEach(([key, val]) => {
        if (val === undefined || val === null) return;
        if (Array.isArray(val)) {
          if (val.length > 0) symptomData[key] = val;
        } else if (val !== '') {
          symptomData[key] = val;
        }
      });
      // clot_size only makes sense when clots=yes — same dependsOn rule the
      // full calendar/gauge modals enforce, kept consistent here.
      if (symptomData.clots !== 'yes') delete symptomData.clot_size;

      const entityId = this._selectedEntityId;
      const date = this._quickLogDate || this._todayIso();
      // Wunsch 01.10.2026 ("weitere Ideen?", Idee 5): optional "bis" field logs
      // the same selection across several days at once (e.g. a sick week) —
      // ponytail: capped at 31 days so a typo in the end date can't fire
      // hundreds of service calls; raise the cap if that's ever too tight.
      const endDateInput = this._quickLogEndDate;
      const dates = [date];
      if (endDateInput && endDateInput > date) {
        const cursor = new Date(date);
        const end = new Date(endDateInput);
        while (cursor < end && dates.length < 31) {
          cursor.setDate(cursor.getDate() + 1);
          dates.push(cursor.toISOString().slice(0, 10));
        }
      }
      this._quickLogOpen = false;
      this._quickLogSelections = {};
      this._quickLogEndDate = null;
      this.render();

      if (Object.keys(symptomData).length === 0) return;

      if (dates.length === 1) {
        // Wunsch 30.09.2026: undo toast for a mistap. add_symptom only merges/
        // overwrites keys, it can't delete one, so a key with no previous value
        // is restored to an empty string/array rather than truly removed —
        // ponytail: good enough to fix a mistap, not a full history revert.
        const previous = {};
        if (window.MenstruationFunctions) {
          const { data } = await window.MenstruationFunctions.fetchFreshSymptomData(
            this._hass, entityId, date, '[menstruation-cycle-dashboard-panel]');
          Object.keys(symptomData).forEach((key) => {
            previous[key] = data && key in data ? data[key] : (Array.isArray(symptomData[key]) ? [] : (key === 'pain_intensity' ? null : ''));
          });
        }

        try {
          await this._hass.callService('menstruation_cycle', 'add_symptom', {
            entity_id: entityId,
            date,
            symptom_data: symptomData,
          });
          this._message = this._t('dashboard_quick_log_saved') || 'Gespeichert.';
          clearTimeout(this._quickLogUndoTimer);
          this._quickLogUndo = { entityId, date, previous };
          this._quickLogUndoTimer = setTimeout(() => {
            this._quickLogUndo = null;
            this.render();
          }, 8000);
        } catch (err) {
          console.error('[menstruation-cycle] Quick-log save failed:', err);
          this._message = this._t('dashboard_quick_log_failed') || 'Speichern fehlgeschlagen.';
        }
        this.render();
        return;
      }

      // Multi-day: sequential (not parallel) so the backend isn't hit with
      // dozens of writes at once, and no per-day undo snapshot — ponytail:
      // add multi-day undo if someone actually asks for it.
      let failedCount = 0;
      for (const d of dates) {
        try {
          await this._hass.callService('menstruation_cycle', 'add_symptom', {
            entity_id: entityId,
            date: d,
            symptom_data: symptomData,
          });
        } catch (err) {
          console.error('[menstruation-cycle] Quick-log multi-day save failed for', d, err);
          failedCount += 1;
        }
      }
      this._quickLogUndo = null;
      const multiSavedTemplate = this._t('dashboard_quick_log_multi_saved') || 'Für {count} Tage gespeichert.';
      this._message = failedCount > 0
        ? (this._t('dashboard_quick_log_failed') || 'Speichern fehlgeschlagen.')
        : multiSavedTemplate.replace('{count}', String(dates.length));
      this.render();
    }

    async _handleQuickLogUndo() {
      const undo = this._quickLogUndo;
      if (!undo || !this._hass?.callService) return;
      clearTimeout(this._quickLogUndoTimer);
      this._quickLogUndo = null;
      try {
        await this._hass.callService('menstruation_cycle', 'add_symptom', {
          entity_id: undo.entityId,
          date: undo.date,
          symptom_data: undo.previous,
        });
        this._message = this._t('dashboard_quick_log_undone') || 'Rückgängig gemacht.';
      } catch (err) {
        console.error('[menstruation-cycle] Quick-log undo failed:', err);
        this._message = this._t('dashboard_quick_log_failed') || 'Speichern fehlgeschlagen.';
      }
      this.render();
    }

    // Wunsch 01.10.2026 ("Wie gestern"-Button): pre-fills the quick-log form
    // from the day before the currently selected date, reusing the same
    // fetch helper the undo snapshot above already relies on.
    async _handleQuickLogCopyPrevious() {
      if (!this._selectedEntityId || !window.MenstruationFunctions) return;
      const date = this._quickLogDate || this._todayIso();
      const previousDate = new Date(new Date(date).getTime() - 86400000).toISOString().slice(0, 10);
      const { data } = await window.MenstruationFunctions.fetchFreshSymptomData(
        this._hass, this._selectedEntityId, previousDate, '[menstruation-cycle-dashboard-panel]');
      if (!data) {
        this._message = this._t('dashboard_quick_log_copy_previous_empty') || 'Kein Eintrag für den Vortag gefunden.';
        this.render();
        return;
      }
      const selections = {};
      Object.entries(data).forEach(([key, val]) => {
        if (key === 'date' || key === 'found') return;
        if (val === undefined || val === null || val === '') return;
        if (Array.isArray(val) && val.length === 0) return;
        selections[key] = val;
      });
      this._quickLogSelections = selections;
      this._message = this._t('dashboard_quick_log_copy_previous_done') || 'Vortag übernommen.';
      this.render();
    }

    // Live filtering for the quick-log category search box needs 'input'
    // (not 'change', which only fires on blur) — re-render replaces the
    // whole innerHTML, so focus/caret are explicitly restored afterwards,
    // same pattern as the existing chat-input/quick-log-open focus calls.
    _handleQuickLogSearchInput(event) {
      const target = event.target;
      if (target instanceof HTMLInputElement && target.dataset.action === 'hs-query') {
        // Only the list changes while typing, so the field keeps its focus (and the cards are not rebuilt).
        this._historySearch.q = target.value;
        this._historySearch.limit = 30;
        const box = this.shadowRoot?.querySelector('[data-hs-results]');
        if (box) box.innerHTML = this._renderHistoryResults(this._hass?.states?.[this._selectedEntityId]);
        return;
      }
      if (!(target instanceof HTMLInputElement) || target.dataset.action !== 'quick-log-category-search') return;
      this._quickLogCategorySearch = target.value;
      this.render();
      requestAnimationFrame(() => {
        const input = this.shadowRoot?.querySelector('[data-action="quick-log-category-search"]');
        if (input instanceof HTMLInputElement) {
          const pos = input.value.length;
          input.focus();
          input.setSelectionRange(pos, pos);
        }
      });
    }

    _moveOrderItem(orderField, id, direction) {
      const target = this._editMode ? this._editDraft : this._prefs;
      if (!target) return;
      const idx = target[orderField].indexOf(id);
      if (idx < 0) return;
      const next = direction === 'up' ? idx - 1 : idx + 1;
      if (next < 0 || next >= target[orderField].length) return;
      const order = [...target[orderField]];
      [order[idx], order[next]] = [order[next], order[idx]];
      target[orderField] = order;
      if (!this._editMode) this._savePrefs();
      this.render();
    }

    _closeQuickLog() {
      this._quickLogOpen = false;
      this._quickLogSelections = {};
      this._quickLogEndDate = null;
      this.render();
    }

    // Escape/Tab handling for the quick-log modal (role="dialog"). Mirrors the
    // focus-trap pattern used for the first-period modals in
    // menstruation-countdown-timer.js/menstruation-gauge-card.js: this._quickLogOpen
    // gates it so the listener is a no-op while no modal is open, and
    // shadowRoot.activeElement (not document.activeElement) is used since focus
    // lives inside an open shadow root.
    _handleKeydown(event) {
      if (event.target?.dataset?.action === 'widget-collapse' && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        this._toggleCollapsed(event.target.dataset.widget);
        return;
      }
      const editCard = this._editMode && this._editDraft ? event.target?.closest?.('.edit-card') : null;
      if (editCard && event.target === editCard) {
        this._handleEditCardKey(event, editCard);
        return;
      }
      if (this._profileMenuOpen && event.key === 'Escape') {
        event.preventDefault();
        this._toggleProfileMenu(false);
        return;
      }
      if (this._wizard && event.key === 'Escape') {
        event.preventDefault();
        this._wizardFinish(false);
        return;
      }
      if (!this._quickLogOpen && !this._wizard) return;
      const modal = this.shadowRoot?.querySelector(this._wizard ? '.wizard-backdrop .mc-modal' : '.mc-modal-backdrop .mc-modal');
      if (!modal) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        this._closeQuickLog();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = modal.querySelectorAll('button, input, select, textarea, [href], [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = this.shadowRoot.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    _handleClick(event) {
      const rawTarget = event.target;
      if (!(rawTarget instanceof HTMLElement)) return;

      // Exact-target check (not closest()) so a click anywhere inside the modal
      // — including inert areas with no data-action of their own, like the
      // title or padding — doesn't bubble-match a stale ancestor action. Only
      // clicking the backdrop itself (outside the modal box) closes it.
      if (rawTarget.classList.contains('mc-modal-backdrop') && !rawTarget.classList.contains('wizard-backdrop')) {
        this._closeQuickLog();
        return;
      }

      // a tap anywhere outside the profile menu closes it (the tap itself still does what it was meant to)
      if (this._profileMenuOpen && !rawTarget.closest('.profile-switcher')) {
        this._profileMenuOpen = false;
        this.render();
      }

      const target = rawTarget.closest('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      const widget = target.dataset.widget;

      if (action === 'toggle-chat-fab') {
        this._chatFabOpen = !this._chatFabOpen;
        this.render();
        if (this._chatFabOpen) {
          requestAnimationFrame(() => {
            this.shadowRoot?.getElementById('mc-chat-input')?.focus();
          });
        }
        return;
      }

      if (action === 'open-quick-log') {
        this._quickLogSelections = {};
        this._quickLogDate = this._todayIso();
        this._quickLogEndDate = null;
        this._quickLogOpen = true;
        this.render();
        requestAnimationFrame(() => {
          this.shadowRoot?.querySelector('.mc-modal-backdrop .mc-modal button, .mc-modal-backdrop .mc-modal input')?.focus();
        });
        return;
      }

      if (action === 'quick-log-close') {
        this._closeQuickLog();
        return;
      }

      if (action === 'quick-log-select') {
        const key = target.dataset.key;
        const val = target.dataset.val;
        if (key && val !== undefined) {
          this._quickLogSelections[key] = this._quickLogSelections[key] === val ? undefined : val;
          this._recordRecentCategory(key);
          this.render();
        }
        return;
      }

      if (action === 'quick-log-toggle-multi') {
        const key = target.dataset.key;
        const val = target.dataset.val;
        if (key && val !== undefined) {
          const current = Array.isArray(this._quickLogSelections[key]) ? this._quickLogSelections[key] : [];
          this._quickLogSelections[key] = current.includes(val)
            ? current.filter((v) => v !== val)
            : [...current, val];
          this._recordRecentCategory(key);
          this.render();
        }
        return;
      }

      if (action === 'quick-log-save') {
        this._handleQuickLogSave();
        return;
      }

      if (action === 'rotate-ics-url') {
        this._rotateIcsUrl(target.dataset.profile);
        return;
      }

      if (action === 'rotate-ics-partner-url') {
        this._rotateIcsPartnerUrl(target.dataset.profile);
        return;
      }

      if (action === 'copy-ics-partner-url') {
        this._copyIcsPartnerUrl(target.dataset.profile, target);
        return;
      }

      if (action === 'copy-yesterday') {
        this._copyYesterday();
        return;
      }

      if (action === 'create-wall-calendar') {
        this._todayMore = true;
        this._createWallCalendar();
        return;
      }

      if (action === 'download-history-csv') {
        this._downloadHistoryCsv();
        return;
      }

      if (action === 'create-doctor-report') {
        this._todayMore = true; // keep the result links in view
        this._createDoctorReport();
        return;
      }

      if (action === 'lh-test') {
        this._logLhTest(target.dataset.value);
        return;
      }

      if (action === 'temp-save') {
        this._saveTemperature();
        return;
      }

      if (action === 'period-start') {
        this._requestPeriodStart(target.dataset.daysAgo);
        return;
      }

      if (action === 'period-end') {
        this._logPeriodAction('end', target.dataset.daysAgo);
        return;
      }

      if (action === 'period-start-confirm' || action === 'period-start-spotting' || action === 'period-start-cancel') {
        this._answerPeriodStartConfirm(action.replace('period-start-', ''));
        return;
      }

      if (action === 'dismiss-welcome') {
        this._dismissWelcome();
        return;
      }

      if (action === 'confirm-contraception-renewal') {
        this._confirmContraceptionRenewal();
        return;
      }

      if (action === 'quick-log-undo') {
        this._handleQuickLogUndo();
        return;
      }

      if (action === 'quick-log-copy-previous') {
        this._handleQuickLogCopyPrevious();
        return;
      }

      if (action === 'chat-send') {
        this._handleChatSend();
        return;
      }

      if (action === 'chat-quick') {
        const question = target.dataset.question;
        if (question) this._handleChatSend(question);
        return;
      }

      if (action === 'toggle-edit') {
        if (!this._editMode) {
          this._editDraft = JSON.parse(JSON.stringify({ ...this._prefs }));
          this._editMode = true;
        } else {
          this._editDraft = null;
          this._editMode = false;
        }
        this.render();
      } else if (action === 'toggle-discreet-quick') {
        if (this._prefs) {
          this._prefs = { ...this._prefs, discreetMode: !this._prefs.discreetMode };
          this._savePrefs();
          this.render();
        }
      } else if (action === 'profile-menu-toggle') {
        this._toggleProfileMenu();
      } else if (action === 'select-entity' && target.dataset.entityId) {
        this._profileMenuOpen = false;
        this._handleEntityChange(target.dataset.entityId);
      } else if (action === 'log-product' && target.dataset.product) {
        this._logProductUsage(target.dataset.product);
      } else if (action === 'save-edit') {
        if (this._editDraft) {
          const { __profile, __mode, ...saved } = this._editDraft;
          this._prefs = { ...this._prefs, ...saved };
          this._savePrefs();
          this._message = this._t('dashboard_saved');
        }
        this._editDraft = null;
        this._editMode = false;
        this.render();
      } else if (action === 'cancel-edit') {
        this._editDraft = null;
        this._editMode = false;
        this.render();
      } else if (action === 'widget-collapse' && widget) {
        this._toggleCollapsed(widget);
      } else if (action === 'todo' && target.dataset.todo) {
        this._openTodo(target.dataset.todo);
      } else if (action === 'view-switch' && target.dataset.view) {
        this._goToView(target.dataset.view);
      } else if (action === 'view-export' && this._editMode && this._editDraft) {
        this._viewCodeText = this._viewCode(this._editDraft);
        this._message = this._t('dashboard_view_exported_manual');
        this.render();
        navigator.clipboard?.writeText?.(this._viewCodeText).then(() => {
          this._message = this._t('dashboard_view_exported');
          this.render();
        }, () => {});
      } else if (action === 'look-export' && this._editMode && this._editDraft) {
        this._lookCodeText = this._lookCode(this._editDraft);
        this._message = this._t('dashboard_look_exported_manual');
        this.render();
        navigator.clipboard?.writeText?.(this._lookCodeText).then(() => {
          this._message = this._t('dashboard_look_exported');
          this.render();
        }, () => {});
      } else if (action === 'look-import' && this._editMode && this._editDraft) {
        if (this._importLookCode(this._editDraft, this.shadowRoot?.querySelector('[data-pref="lookCode"]')?.value)) {
          this._lookCodeText = '';
          this._message = this._t('dashboard_look_imported');
        } else {
          this._message = this._t('dashboard_look_import_error');
        }
        this.render();
      } else if (action === 'view-import' && this._editMode && this._editDraft) {
        const result = this._importViewCode(this._editDraft, this.shadowRoot?.querySelector('[data-pref="viewCode"]')?.value);
        if (result === 'error') this._message = this._t('dashboard_view_import_error');
        else if (result === 'full') this._message = this._t('dashboard_view_import_full');
        else {
          this._viewCodeText = '';
          this._message = this._t('dashboard_view_imported').replace('{name}', result);
        }
        this.render();
      } else if (action === 'pain-set') {
        this._savePainIntensity(Number(target.dataset.value));
      } else if (action === 'hs-open' && target.dataset.date) {
        this._openQuickLogForDate(target.dataset.date);
      } else if (action === 'week-share') {
        this._shareWeekReview();
      } else if (action === 'hs-more') {
        this._historySearch.limit += 30;
        this.render();
      } else if (action === 'theme-cycle' && this._prefs) {
        this._prefs.theme = THEMES[(THEMES.indexOf(this._prefs.theme) + 1) % THEMES.length];
        this._savePrefs();
        this.render();
      } else if (action === 'accent' && ACCENTS[target.dataset.accent]) {
        const prefs = this._look();
        prefs.accent = target.dataset.accent;
        if (!this._editMode) this._savePrefs();
        this.render();
      } else if (action === 'wizard-start') {
        this._wizard = { step: 1, cards: 'standard', viewName: '' };
        this.render();
      } else if (action === 'wizard-next' || action === 'wizard-back') {
        this._wizardSyncName();
        this._wizard.step = Math.max(1, Math.min(WIZARD_STEPS, this._wizard.step + (action === 'wizard-next' ? 1 : -1)));
        this.render();
      } else if (action === 'wizard-cards' && this._wizard) {
        this._wizard.cards = target.dataset.cards;
        this._applyCardsPreset(this._look(), target.dataset.cards);
        if (!this._editMode) this._savePrefs();
        this.render();
      } else if (action === 'wizard-skip' || action === 'wizard-done') {
        this._wizardFinish(action === 'wizard-done');
      } else if (action === 'view-add' && this._editMode && this._editDraft) {
        this._addViewIn(this._editDraft);
        this.render();
      } else if (action === 'retry-history') {
        this._retryHistory();
      } else if (action === 'view-template' && this._editMode && this._editDraft && target.dataset.template) {
        this._addTemplateView(this._editDraft, target.dataset.template);
        this.render();
      } else if (action === 'view-delete' && this._editMode && this._editDraft && target.dataset.view) {
        this._deleteViewIn(this._editDraft, target.dataset.view);
        this.render();
      } else if (action === 'anomaly-compare' && target.dataset.start) {
        this._compareWithPrevious(target.dataset.start);
      } else if (action === 'toggle-today-more') {
        this._todayMore = !this._todayMore;
        this.render();
      } else if (action === 'print') {
        window.print();
      } else if (action === 'widget-hide' && widget) {
        this._hideWidget(widget);
      } else if (action === 'widget-show' && widget) {
        this._showWidget(widget);
      } else if (action === 'category-up' && target.dataset.category) {
        this._moveOrderItem('categoryOrder', target.dataset.category, 'up');
      } else if (action === 'category-down' && target.dataset.category) {
        this._moveOrderItem('categoryOrder', target.dataset.category, 'down');
      } else if (action === 'copy-prefs-to-profile') {
        const targetProfile = this.shadowRoot.getElementById('mc-copy-target-profile')?.value;
        const source = this._editMode ? this._editDraft : this._prefs;
        if (targetProfile && source) {
          const { __profile, __mode, ...toCopy } = source;
          this._pushPrefsToBackend(targetProfile, toCopy);
          this._message = (this._t('dashboard_prefs_copied') || 'Einstellungen an {profile} übertragen.').replace('{profile}', targetProfile);
          this.render();
        }
      } else if (action === 'reset-preset') {
        const reset = this._normalizePrefs(this._preset(this._activeMode), this._activeProfile, this._activeMode);
        const current = this._editMode ? this._editDraft : this._prefs;
        Object.assign(reset, { theme: current?.theme, accent: current?.accent, teenStyle: current?.teenStyle });
        reset.views = current?.views || []; // only the layout of the current view goes back to the preset
        reset.activeView = current?.activeView || null;
        if (this._editMode) {
          this._editDraft = reset;
        } else {
          this._prefs = reset;
          this._savePrefs();
        }
        this.render();
      } else if (action === 'toggle-sign-picker' && target.dataset.sign) {
        this._expandedSign = this._expandedSign === target.dataset.sign ? null : target.dataset.sign;
        this.render();
      } else if (action === 'log-sign' && target.dataset.sign && target.dataset.stage) {
        this._logPreMenarcheSign(target.dataset.sign, target.dataset.stage);
      } else if (action === 'remove-sign' && target.dataset.sign) {
        this._removePreMenarcheSign(target.dataset.sign);
      } else if (action === 'year-overview-prev' || action === 'year-overview-next' || action === 'year-overview-today') {
        const current = this._yearOverviewYear || new Date().getFullYear();
        if (action === 'year-overview-prev') this._yearOverviewYear = current - 1;
        else if (action === 'year-overview-next') this._yearOverviewYear = current + 1;
        else this._yearOverviewYear = null;
        this.render();
      }
    }

    _handleChange(event) {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      if (target.dataset.action === 'wall-calendar-year') {
        const picked = Number(target.value);
        this._wallYear = Number.isInteger(picked) && picked > 2000 && picked < 2200 ? picked : new Date().getFullYear();
        return;
      }
      if (target.dataset.action === 'doctor-report-days') {
        this._doctorReportDays = [90, 180, 365].includes(Number(target.value)) ? Number(target.value) : 180;
        return;
      }
      if (target.dataset.action === 'doctor-report-name') {
        this._doctorReportName = String(target.value || '').trim();
        return;
      }

      if (target instanceof HTMLInputElement && target.dataset.action === 'quick-log-date-change') {
        this._quickLogDate = target.value || this._todayIso();
        // The "bis" input got its min when the dialog was drawn (= today, so min == max). Without this the end date
        // stayed pinned to today after picking an earlier start; no re-render here, it would drop the focus.
        const endInput = this.shadowRoot?.querySelector('[data-action="quick-log-end-date-change"]');
        if (endInput) {
          endInput.min = this._quickLogDate;
          if (endInput.value && endInput.value < this._quickLogDate) { endInput.value = ''; this._quickLogEndDate = null; }
        }
        return;
      }

      if (target instanceof HTMLInputElement && target.dataset.action === 'quick-log-pain-intensity') {
        const strength = parseInt(target.value, 10);
        this._quickLogSelections.pain_intensity = target.value !== '' && strength >= 0 && strength <= 10 ? strength : undefined;
        return;
      }

      if (target instanceof HTMLInputElement && target.dataset.action === 'quick-log-end-date-change') {
        this._quickLogEndDate = target.value || null;
        return;
      }

      if (target instanceof HTMLInputElement && target.dataset.action === 'cc-values-only') {
        this._compare.valuesOnly = target.checked === true;
        this._saveCompare();
        this.render();
        return;
      }

      if (target.tagName === 'SELECT' && ['cc-a', 'cc-b', 'cc-metric'].includes(target.dataset.action)) {
        this._compare[{ 'cc-a': 'a', 'cc-b': 'b', 'cc-metric': 'metric' }[target.dataset.action]] = target.value;
        this._saveCompare();
        this.render();
        return;
      }

      if (target.tagName === 'SELECT' && ['hs-category', 'hs-range'].includes(target.dataset.action)) {
        if (target.dataset.action === 'hs-category') this._historySearch.category = target.value;
        else this._historySearch.range = ['30', '90', '180', 'all'].includes(target.value) ? target.value : '90';
        this._historySearch.limit = 30;
        this.render();
        return;
      }

      if (target.tagName === 'SELECT' && target.dataset.action === 'jump-select') {
        if (target.value) this._jumpTo(target.value);
        target.value = '';
        return;
      }

      if (!this._prefs) return;

      if (target.tagName === 'SELECT' && target.dataset.pref === 'theme') {
        const prefs = this._look();
        prefs.theme = THEMES.includes(target.value) ? target.value : 'auto';
        if (!this._editMode) this._savePrefs();
        this.render();
        return;
      }

      if (target.tagName === 'SELECT' && target.dataset.pref === 'teenStyle') {
        const prefs = this._look();
        prefs.teenStyle = TEEN_STYLES.includes(target.value) ? target.value : 'auto';
        if (!this._editMode) this._savePrefs();
        this.render();
        return;
      }

      if (target.tagName === 'SELECT' && target.dataset.pref === 'chartRange') {
        this._prefs = { ...this._prefs, chartRange: CHART_RANGES.includes(target.value) ? target.value : 'auto' };
        this._savePrefs();
        this.render();
        return;
      }

      if (target.tagName === 'SELECT' && target.classList.contains('entity-picker')) {
        this._handleEntityChange(target.value);
        return;
      }

      const draft = this._editMode ? this._editDraft : this._prefs;
      if (!draft) return;
      if (target instanceof HTMLInputElement && target.dataset.categoryVisibility) {
        draft.categoryVisibility[target.dataset.categoryVisibility] = target.checked;
        if (!this._editMode) this._savePrefs();
        this.render();
      }
      if (target instanceof HTMLInputElement && target.dataset.pref === 'discreetMode') {
        draft.discreetMode = target.checked;
        if (!this._editMode) this._savePrefs();
        this.render();
      }
      if (target instanceof HTMLInputElement && target.dataset.pref === 'animations') {
        draft.animations = target.checked;
        if (!this._editMode) this._savePrefs();
        this.render();
      }
      if (target instanceof HTMLInputElement && target.dataset.pref === 'viewName' && this._editMode) {
        this._renameViewIn(this._editDraft, target.dataset.view, target.value);
        this.render();
      }
      if (target instanceof HTMLInputElement && target.dataset.pref === 'displayName') {
        draft.myInfo.displayName = target.value.trim();
        if (!this._editMode) this._savePrefs();
      }
      if (target instanceof HTMLInputElement && target.dataset.pref === 'pronouns') {
        draft.myInfo.pronouns = target.value.trim();
        if (!this._editMode) this._savePrefs();
      }
    }

    _handleSubmit(event) {
      if (!(event.target instanceof HTMLFormElement)) return;
      if (event.target.dataset.form === 'quick-log') {
        event.preventDefault();
        const formData = new FormData(event.target);
        this._saveQuickLog(formData);
      }
    }

    _renderQuickLogCard(discreetMode) {
      return `
        <form class="quick-log" data-form="quick-log">
          <label>${this._t('bleeding_strength')}
            <select name="bleeding">
              <option value="">${this._t('none')}</option>
              <option value="none">${this._t('bleeding_none')}</option>
              <option value="light">${this._t('bleeding_light')}</option>
              <option value="medium">${this._t('bleeding_medium')}</option>
              <option value="heavy">${this._t('bleeding_heavy')}</option>
            </select>
          </label>
          <label>${this._t('pain')}
            <select name="pain">
              <option value="none">${this._t('none')}</option>
              <option value="cramps">${this._t('opt_cramps')}</option>
              <option value="headache">${this._t('opt_headache')}</option>
              <option value="lower_back">${this._t('opt_lower_back')}</option>
            </select>
          </label>
          <label>${this._t('mood')}
            <input name="mood" type="text" maxlength="100" value="${escapeHtml(this._quickLogScratch.mood)}" />
          </label>
          <label>${this._t('notes')}
            <textarea name="note" rows="2" maxlength="2000">${escapeHtml(this._quickLogScratch.note)}</textarea>
          </label>
          <button type="submit" ${this._pending ? 'disabled' : ''}>${this._pending ? this._t('saving') : this._t('save')}</button>
          <div class="helper">${discreetMode ? this._t('dashboard_discreet_note') : this._t('dashboard_quick_log_note')}</div>
        </form>
      `;
    }

    _renderUpcomingCard(stateObj) {
      const attrs = stateObj?.attributes || {};
      const forecast = attrs.period_forecast || {};
      const start = forecast.window_start || attrs.next_predicted_start || this._t('unknown');
      const end = forecast.window_end || this._t('unknown');
      const confidence = forecast.confidence || attrs.prediction_gating?.confidence || this._t('unknown');
      return `
        <div class="kv"><span>${this._t('period_forecast_window')}</span><strong>${escapeHtml(start)} → ${escapeHtml(end)}</strong></div>
        <div class="kv"><span>${this._t('period_forecast_confidence')}</span><strong>${escapeHtml(confidence)}</strong></div>
      `;
    }

    _renderRemindersCard() {
      return `
        <div class="helper">${this._t('dashboard_reminders_hint')}</div>
        <ul>
          <li>${this._t('ygs_rem_kit_check')}</li>
          <li>${this._t('ygs_rem_drink_water')}</li>
          <li>${this._t('ygs_rem_rest_cue')}</li>
        </ul>
      `;
    }

    _renderProgressCard(stateObj) {
      const raw = Array.isArray(stateObj?.attributes?.progress_badges) ? stateObj.attributes.progress_badges : [];
      const badges = raw.filter((item) => item && typeof item === 'object').map(_normalizeItem);
      if (!badges.length) return `<div class="helper">${this._t('progress_empty_state')}</div>`;
      const badgeRows = badges.slice(-4).reverse().map((item) => {
        const label = escapeHtml(item.title || this._t('progress_section_title'));
        return item.url
          ? `<li><a href="${escapeHtml(item.url)}" target="_blank" rel="noopener">${label}</a></li>`
          : `<li>${label}</li>`;
      }).join('');
      return `<ul>${badgeRows}</ul>`;
    }

    _renderMyInfoCard(stateObj) {
      const attrs = stateObj?.attributes || {};
      const displayName = this._prefs?.myInfo?.displayName || attrs.friendly_name || attrs.profile || this._t('unknown');
      const pronouns = this._prefs?.myInfo?.pronouns || this._t('dashboard_not_set');
      const phase = attrs.current_phase ?? stateObj?.state ?? null;
      const stage = String(attrs.onboarding_stage_effective || attrs.onboarding_stage || '').toLowerCase();
      const isMenarche = stage === 'pre_menarche' || stage === 'early_menarche';
      return `
        <div class="kv"><span>${this._t('friendly_name')}</span><strong>${escapeHtml(displayName)}</strong></div>
        <div class="kv"><span>${this._t('dashboard_pronouns')}</span><strong>${escapeHtml(pronouns)}</strong></div>
        ${phase ? `<div class="kv"><span>${this._t('dashboard_label_state')}</span><strong>${escapeHtml(phase)}</strong></div>` : ''}
        ${isMenarche ? `<div class="kv"><span>${this._t('onboarding_stage')}</span><strong>${escapeHtml(stage)}</strong></div>` : ''}
      `;
    }

    _renderTrendChips(stateObj) {
      const attrs = stateObj?.attributes || {};
      const cycleDay = attrs.cycle_day ?? null;
      const cycleLengthAvg = attrs.average_cycle_length ?? attrs.cycle_length_avg ?? null;
      const forecast = attrs.period_forecast || {};
      const confidence = forecast.confidence ?? attrs.prediction_gating?.confidence ?? null;
      const windowStart = forecast.window_start ?? attrs.next_predicted_start ?? null;

      const chips = [];

      if (cycleDay !== null && cycleDay !== undefined) {
        const progress = cycleLengthAvg && Number(cycleLengthAvg) > 0
          ? Math.min(100, Math.round((Number(cycleDay) / Number(cycleLengthAvg)) * 100))
          : null;
        const progressBar = progress !== null
          ? `<span class="trend-chip__bar" style="--p:${progress}%"></span>`
          : '';
        chips.push(`<div class="trend-chip">${this._t('cycle_day')} <strong>${escapeHtml(cycleDay)}</strong>${progressBar}</div>`);
      }

      if (confidence !== null && confidence !== undefined) {
        chips.push(`<div class="trend-chip">${this._t('period_forecast_confidence')} <strong>${escapeHtml(confidence)}</strong></div>`);
      }

      if (windowStart !== null && windowStart !== undefined) {
        chips.push(`<div class="trend-chip">${this._t('period_forecast_window')} <strong>${escapeHtml(windowStart)}</strong></div>`);
      }

      if (!chips.length) return '';
      return `<div class="trend-chips" aria-label="Cycle summary">${chips.join('')}</div>`;
    }

    _renderGaugeCard(stateObj) {
      if (!this._selectedEntityId) {
        return `<div class="helper">${this._t('dashboard_no_entity_selected')}</div>`;
      }
      const tagName = 'menstruation-gauge-card';
      if (typeof customElements !== 'undefined' && customElements.get(tagName)) {
        const entityId = escapeHtml(this._selectedEntityId);
        return `<${tagName} entity-id="${entityId}"></${tagName}>`;
      }
      // Native fallback: render a simple arc gauge using the cycle-day progress
      const attrs = stateObj?.attributes || {};
      const cycleDay = Number(attrs.cycle_day ?? 0) || 0;
      const cycleLength = Number(attrs.average_cycle_length ?? attrs.cycle_length_avg ?? 28) || 28;
      const progress = Math.min(1, Math.max(0, cycleDay / cycleLength));
      const phase = attrs.current_phase ?? stateObj?.state ?? '';

      const R = 54;
      const cx = 70;
      const cy = 70;
      const circumference = Math.PI * R; // half-circle arc length
      const arcOffset = circumference * (1 - progress);
      const phaseColors = {
        menstrual: '#E8637D', follicular: '#7C9885', ovulation: '#3F5A47', luteal: '#6B3654',
      };
      const phaseLower = String(phase).toLowerCase();
      let color = '#C43F5E';
      for (const [key, val] of Object.entries(phaseColors)) {
        if (phaseLower.includes(key)) { color = val; break; }
      }

      return `
        <div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:4px 0;">
          <svg viewBox="0 0 140 80" width="140" height="80" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
            <path d="M16,70 A54,54 0 0,1 124,70" fill="none" stroke="var(--divider-color,#e5e7eb)" stroke-width="10" stroke-linecap="round"/>
            <path d="M16,70 A54,54 0 0,1 124,70" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round"
              stroke-dasharray="${circumference}" stroke-dashoffset="${Math.round(arcOffset * 10) / 10}" style="transition:stroke-dashoffset 0.4s;"/>
            <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="20" font-weight="700" fill="var(--primary-text-color,#1f2937)">${cycleDay}</text>
            <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="9" fill="var(--secondary-text-color,#5f6673)">${escapeHtml(this._t('cycle_day'))}</text>
          </svg>
          ${phase ? `<div class="helper" style="text-align:center">${escapeHtml(phase)}</div>` : ''}
        </div>
      `;
    }

    // Real bundled product illustrations from assets/period/, served via the same
    // existing HTTP route already used for the pregnancy silhouettes
    // (/menstruation_cycle/assets/{subfolder}/{filename}). Prefers the shared
    // window.ProductIcons helper (menstruation-functions.js, already used by the gauge/
    // calendar cards) since it renders the icon as a CSS mask tinted to currentColor
    // — matches the app's theme/dark-mode automatically, unlike a plain <img> which
    // shows the SVG's own fixed colors.
    _productIconSvg(key) {
      if (typeof window !== 'undefined' && window.ProductIcons?.getIconWithSize) {
        const html = window.ProductIcons.getIconWithSize(key, 22);
        if (html) return html;
      }
      const files = {
        pad: 'pad.svg',
        tampon: 'tampon.svg',
        cup: 'menstrual_cup.svg',
        liner: 'pantyliner.svg',
        underwear: 'period_panty.svg',
      };
      const file = files[key];
      if (!file) return '';
      return `<img src="/menstruation_cycle/assets/period/${file}" width="22" height="22"
                   alt="${escapeHtml(this._t('opt_' + key) !== ('opt_' + key) ? this._t('opt_' + key) : this._t(key))}"
                   style="display:block;" loading="lazy" onerror="this.style.display='none';"/>`;
    }

    _renderProductUsage(stateObj) {
      const attrs = stateObj?.attributes || {};
      const today = attrs.product_usage_today || {};
      const thisCycle = attrs.product_usage_this_cycle || {};
      const stats = attrs.product_usage_stats && typeof attrs.product_usage_stats === 'object' ? attrs.product_usage_stats : {};
      const averagePerCycle = stats.average_per_cycle || {};

      // Household inventory lives on its own, profile-independent entity, set up by
      // the household-inventory feature (fixed entity id, not per selected profile).
      const inventoryState = this._hass?.states?.['sensor.household_product_stock'];
      const inventory = inventoryState?.attributes?.inventory || null;
      const thresholds = inventoryState?.attributes?.thresholds || {};

      const products = ['tampon', 'pad', 'cup', 'liner', 'underwear'];
      const rows = products.map((key) => {
        const label = this._t('opt_' + key) !== ('opt_' + key) ? this._t('opt_' + key) : this._t(key);
        const t = Number(today[key] || 0);
        const c = Number(thisCycle[key] || 0);
        const a = averagePerCycle[key] !== undefined ? Number(averagePerCycle[key]) : null;

        let stockBadge = '';
        if (inventory && key in inventory) {
          const stock = Number(inventory[key] || 0);
          const th = thresholds[key] || {};
          const critical = Number(th.critical ?? 0);
          const warning = Number(th.warning ?? 0);
          let stockColor = 'var(--mc-sage-deep,#3F5A47)';
          if (stock <= critical) stockColor = 'var(--mc-rose-deep)';
          else if (stock <= warning) stockColor = 'var(--mc-amber)';
          const restockDays = inventoryState?.attributes?.restock_forecast?.[key]?.days_remaining;
          const restockHint = (restockDays !== null && restockDays !== undefined)
            ? ` · ${(this._t('restock_days_remaining') || 'about {n} days left').replace('{n}', Math.round(restockDays))}`
            : '';
          const supplyShort = inventoryState?.attributes?.supply_short?.[key];
          const supplyHint = supplyShort
            ? ` · <span title="${escapeHtml((this._t('supply_short_hint') || '').replace('{need}', String(supplyShort.need)))}">⚠ ${escapeHtml(stock)}/${escapeHtml(supplyShort.need)}</span>`
            : '';
          stockBadge = `<span style="font-family:var(--mc-font-mono);font-size:11px;color:${stockColor};font-weight:600;white-space:nowrap;">${this._t('dashboard_stock') || 'Bestand'}: ${escapeHtml(stock)}${restockHint}${supplyHint}</span>`;
        }

        return `
          <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;padding:12px 14px;border-radius:14px;background:var(--mc-sand);border:1px solid var(--divider-color,#e5e7eb);">
            <div style="color:var(--mc-rose-deep);flex:none;">${this._productIconSvg(key)}</div>
            <div style="flex:1 1 130px;min-width:0;">
              <div style="font-size:13px;font-weight:600;">${escapeHtml(label)}</div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:2px;font-family:var(--mc-font-mono);font-size:10.5px;color:var(--secondary-text-color,#5f6673);">
                <span>${this._t('dashboard_today_short') || 'Heute'}: ${t}</span>
                <span>${this._t('dashboard_this_cycle') || 'Zyklus'}: ${c}</span>
                ${a !== null ? `<span>${this._t('dashboard_avg_short') || 'Ø'}: ${a}</span>` : ''}
              </div>
            </div>
            ${stockBadge}
            <button type="button" data-action="log-product" data-product="${key}"
              aria-label="${(this._t('dashboard_product_add_one') || '{product} erfassen (+1)').replace('{product}', escapeHtml(label))}"
              style="width:28px;height:28px;border-radius:50%;border:1px solid var(--mc-rose-deep);background:var(--mc-rose-tint);font-size:15px;line-height:1;cursor:pointer;color:var(--mc-rose-deep);font-weight:700;flex:none;">+</button>
          </div>`;
      }).join('');

      const inventoryHint = inventory
        ? `<p class="helper" style="margin-top:10px;font-size:0.7rem;">${this._t('dashboard_stock_hint') || 'Bestand aus dem Haushalts-Inventar (gemeinsam für alle Profile).'}</p>`
        : '';
      const tapHint = `<p class="helper" style="margin-top:6px;font-size:0.68rem;">${this._t('dashboard_product_tap_hint') || '+ tippen, um den heutigen Verbrauch mit echter Stückzahl zu erfassen.'}</p>`;

      return `<div style="display:grid;gap:8px;">${rows}</div>${tapHint}${inventoryHint}`;
    }

    // Maps mount-point keys to the custom element tag they wait for, so the
    // placeholder can tell a genuinely-missing resource apart from one still loading.
    _mountKeyToTag(mountKey) {
      const map = {
        'calendar-card': 'menstruation-calendar-card',
        'heatmap-card': 'menstruation-cycle-heatmap-card',
        'support-card': 'menstruation-support-card',
        'inventory-card': 'menstruation-product-inventory-card',
        'timer-card': 'menstruation-countdown-timer',
        'statistics-card': 'menstruation-statistics-card',
        'pill-card': 'menstruation-pill-card',
        'status-card': 'menstruation-cycle-compact-status',
        'cycle-card': 'menstruation-cycle-card',
      };
      return map[mountKey] || null;
    }

    _renderEmbeddedCardMount(mountKey) {
      const tag = this._mountKeyToTag(mountKey);
      const timedOut = tag && this._embeddedCardTimedOut.has(tag);
      const message = timedOut
        ? (this._t('dashboard_card_unavailable') || 'Karte nicht verfügbar — bitte prüfen, ob die Ressource in Home Assistant korrekt eingebunden ist (HACS neu laden, Browser-Cache leeren).')
        : (this._t('dashboard_calendar_loading') || 'Wird geladen …');
      return `<div class="calendar-card-mount" data-mount="${mountKey}">
        <div class="helper">${message}</div>
      </div>`;
    }

    _renderCalendarCard(stateObj) {
      if (!this._selectedEntityId) {
        return `<div class="helper">${this._t('dashboard_no_entity_selected')}</div>`;
      }
      const tagName = 'menstruation-calendar-card';
      if (typeof customElements !== 'undefined' && customElements.get(tagName)) {
        // Standard Lovelace-style card: needs `.hass` and `.setConfig()` assigned as
        // real JS properties (no HTML-attribute fallback). Rendered as an empty mount
        // point here; the real element is attached via DOM APIs in
        // _mountEmbeddedCards(), which runs after every innerHTML update.
        return this._renderEmbeddedCardMount('calendar-card');
      }
      // Deliberately no separate fallback calendar here. The real
      // menstruation-calendar-card opens a full symptom-logging dialog on tap; an
      // independent fallback grid would need different (and inevitably inconsistent)
      // tap behavior, which risks accidentally toggling a period start. Better to
      // show a clear loading state and let connectedCallback's whenDefined() watcher
      // re-render automatically once the real card's resource finishes loading.
      return `<div class="helper">${this._t('dashboard_calendar_loading') || 'Kalender wird geladen …'}</div>`;
    }

    _renderStatisticsCard(stateObj) {
      const attrs = stateObj?.attributes || {};
      const allStarts = Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts.slice().sort() : [];
      const cycleLengths = [];
      for (let i = 1; i < allStarts.length; i++) {
        const len = Math.round((new Date(allStarts[i]) - new Date(allStarts[i - 1])) / 86400000);
        if (len > 10 && len < 80) cycleLengths.push(len);
      }
      const avgLen = attrs.avg_cycle_length ?? attrs.average_cycle_length ?? attrs.cycle_length_avg ?? null;
      const computedAvg = cycleLengths.length
        ? Math.round(cycleLengths.reduce((a, b) => a + b, 0) / cycleLengths.length * 10) / 10
        : null;
      const avg = avgLen !== null ? Number(avgLen) : computedAvg;
      const minLen = cycleLengths.length ? Math.min(...cycleLengths) : null;
      const maxLen = cycleLengths.length ? Math.max(...cycleLengths) : null;
      const stdDev = cycleLengths.length >= 2
        ? (() => {
            const m = avg;
            const variance = cycleLengths.reduce((a, b) => a + Math.pow(b - m, 2), 0) / cycleLengths.length;
            return Math.round(Math.sqrt(variance) * 10) / 10;
          })()
        : null;

      if (avg === null && cycleLengths.length === 0) {
        return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;
      }

      const statItems = [];
      if (avg !== null) statItems.push({ icon: '📊', label: this._t('dashboard_cycle_history_avg'), value: `${avg}d` });
      if (minLen !== null) statItems.push({ icon: '↓', label: 'Min', value: `${minLen}d` });
      if (maxLen !== null) statItems.push({ icon: '↑', label: 'Max', value: `${maxLen}d` });
      if (stdDev !== null) statItems.push({ icon: '±', label: 'Std dev', value: `${stdDev}d` });
      if (cycleLengths.length > 0) statItems.push({ icon: '#', label: 'Cycles', value: String(cycleLengths.length) });

      return `<div class="stats-grid">${statItems.map((item) => `
        <div class="stat-tile">
          <span class="stat-icon" aria-hidden="true">${item.icon}</span>
          <span class="stat-value">${escapeHtml(item.value)}</span>
          <span class="stat-label">${escapeHtml(item.label)}</span>
        </div>
      `).join('')}</div>`;
    }

    _renderCycleHistoryGraph(stateObj) {
      const attrs = stateObj?.attributes || {};
      const allStarts = Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts.slice().sort() : [];
      const cycleLengths = [];
      for (let i = 1; i < allStarts.length; i++) {
        const len = Math.round((new Date(allStarts[i]) - new Date(allStarts[i - 1])) / 86400000);
        if (len > 10 && len < 80) cycleLengths.push({ len, start: allStarts[i - 1] });
      }

      if (cycleLengths.length === 0) {
        return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;
      }

      const recent = this._inChartRange(cycleLengths, (cycle) => cycle.start, 12);
      if (!recent.length) return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;
      // Prefer the backend's own cycle_statistics (computed with a wider window and
      // consistent regularity math shared with anomaly detection) over local
      // recomputation. Falls back to local values only if the attribute is missing.
      const cycleStats = attrs.cycle_statistics && typeof attrs.cycle_statistics === 'object' ? attrs.cycle_statistics : null;
      const avgLen = cycleStats?.average_cycle_length ?? attrs.avg_cycle_length ?? attrs.average_cycle_length ?? attrs.cycle_length_avg ?? null;
      const avg = avgLen !== null
        ? Number(avgLen)
        : Math.round(recent.reduce((a, b) => a + b.len, 0) / recent.length * 10) / 10;

      const W = 560;
      const H = 200;
      const padLeft = 36;
      const padRight = 14;
      const padTop = 16;
      const padBottom = 32;
      const chartW = W - padLeft - padRight;
      const chartH = H - padTop - padBottom;

      const allLens = recent.map((c) => c.len);
      const minY = Math.max(0, Math.min(...allLens) - 3);
      const maxY = Math.max(...allLens) + 3;
      const yRange = maxY - minY || 1;

      // Prefer the backend's own cycle_statistics for min/max/regularity/count too,
      // for internal consistency with the average line above.
      const minLen = cycleStats?.min_cycle_length ?? Math.min(...allLens);
      const maxLen = cycleStats?.max_cycle_length ?? Math.max(...allLens);
      const regularityPercent = cycleStats?.cycle_regularity_percent ?? null;
      const cyclesAnalyzed = cycleStats?.cycles_analyzed ?? allLens.length;
      const statStrip = `
        <div class="kpi-strip" style="margin-bottom:10px;">
          <div class="kpi-item"><span class="kpi-icon" aria-hidden="true">↓</span><span class="kpi-value">${minLen}d</span><span class="kpi-label">Min</span></div>
          <div class="kpi-item"><span class="kpi-icon" aria-hidden="true">↑</span><span class="kpi-value">${maxLen}d</span><span class="kpi-label">Max</span></div>
          ${regularityPercent !== null ? `<div class="kpi-item"><span class="kpi-icon" aria-hidden="true">%</span><span class="kpi-value">${regularityPercent}%</span><span class="kpi-label">${this._t('dashboard_anomaly_consistency')}</span></div>` : ''}
          <div class="kpi-item"><span class="kpi-icon" aria-hidden="true">#</span><span class="kpi-value">${cyclesAnalyzed}</span><span class="kpi-label">${this._t('dashboard_widget_cycle_history')}</span></div>
        </div>`;

      const barW = Math.max(4, Math.floor((chartW / recent.length) * 0.56));
      const slotW = chartW / recent.length;

      const avgX1 = padLeft;
      const avgX2 = W - padRight;
      const avgYPos = padTop + chartH - ((avg - minY) / yRange) * chartH;

      // Horizontal gridlines at 3 evenly-spaced, rounded values — matching the
      // mockup's reference gridlines (26/28/30), computed dynamically from the
      // real data range instead of a fixed static example.
      const gridValues = [minY, Math.round((minY + maxY) / 2), maxY];
      const gridLines = gridValues.map((v) => {
        const yPos = padTop + chartH - ((v - minY) / yRange) * chartH;
        return `<line x1="${padLeft}" x2="${W - padRight}" y1="${Math.round(yPos)}" y2="${Math.round(yPos)}" stroke="var(--divider-color,#e5e7eb)" stroke-width="1"/>
                <text x="4" y="${Math.round(yPos + 4)}" font-size="10" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${v}</text>`;
      }).join('');

      const outlierThreshold = 8;
      const bars = recent.map((c, idx) => {
        const slotX = padLeft + idx * slotW;
        const x = slotX + (slotW - barW) / 2;
        const barH2 = Math.max(3, ((c.len - minY) / yRange) * chartH);
        const y = padTop + chartH - barH2;
        const isOutlier = avg !== null && Math.abs(c.len - avg) > outlierThreshold;
        const fill = isOutlier ? 'var(--mc-amber)' : 'var(--mc-sage,#7C9885)';
        const label = String(c.len);
        const cx = slotX + slotW / 2;
        return `<rect x="${Math.round(x)}" y="${Math.round(y)}" width="${Math.round(barW)}" height="${Math.round(barH2)}" fill="${fill}" opacity="0.85" rx="5"${this._tip(c.start, this._t('dashboard_cc_length_days').replace('{n}', label))}/>
                <text x="${Math.round(cx)}" y="${Math.round(y - 6)}" text-anchor="middle" font-size="10" fill="var(--secondary-text-color,#5f6673)">${escapeHtml(label)}</text>
                <text x="${Math.round(cx)}" y="${H - 10}" text-anchor="middle" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">Z${idx + 1}</text>`;
      }).join('');

      const avgLine = avg !== null
        ? `<line x1="${avgX1}" y1="${Math.round(avgYPos)}" x2="${avgX2}" y2="${Math.round(avgYPos)}" stroke="var(--mc-plum,#6B3654)" stroke-width="1.5" stroke-dasharray="5 4"/>
           <text x="${avgX2 - 2}" y="${Math.round(avgYPos - 5)}" text-anchor="end" font-size="10" font-family="IBM Plex Mono, monospace" fill="var(--mc-plum,#6B3654)">${this._t('dashboard_cycle_history_avg')}: ${avg}d</text>`
        : '';

      const titleText = `${this._t('dashboard_widget_cycle_history')} — ${this._t('dashboard_cycle_history_length')}`;

      return `
        <div class="cycle-history-wrap" role="img" aria-label="${escapeHtml(titleText)}">
          ${statStrip}
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible;display:block;">
            <title>${escapeHtml(titleText)}</title>
            ${gridLines}
            ${bars}
            ${avgLine}
          </svg>
          <div class="cycle-history-legend">
            <span class="legend-dot" style="background:var(--mc-sage,#7C9885)"></span><span>${this._t('dashboard_cycle_history_length')}</span>
            <span class="legend-dot" style="background:var(--mc-amber)"></span><span>${this._t('dashboard_cycle_history_outlier')}</span>
            <span class="legend-dash" style="background:var(--mc-plum,#6B3654)"></span><span>${this._t('dashboard_cycle_history_avg')}</span>
          </div>
        </div>
      `;
    }

    _renderPregnancyPredictionGraph(stateObj) {
      const mode = this._resolveContentMode(stateObj);
      if (mode !== 'cycle') return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;

      const attrs = stateObj?.attributes || {};
      const ff = attrs.fertility_forecast && typeof attrs.fertility_forecast === 'object' ? attrs.fertility_forecast : null;
      const cycleDay = Number(attrs.cycle_day ?? 0) || 0;
      const cycleLength = Number(attrs.avg_cycle_length ?? attrs.average_cycle_length ?? attrs.cycle_length_avg ?? 28) || 28;

      if (!ff && !cycleLength) {
        return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;
      }

      let ovulationDay = null;
      if (ff?.ovulation_estimate && attrs.cycle_start_date) {
        const diff = Math.round((new Date(ff.ovulation_estimate) - new Date(attrs.cycle_start_date)) / 86400000) + 1;
        if (diff > 0 && diff <= cycleLength) ovulationDay = diff;
      }
      if (ovulationDay === null && attrs.ovulation_day) ovulationDay = Number(attrs.ovulation_day);
      if (ovulationDay === null) ovulationDay = Math.round(cycleLength * 0.536);

      const W = 480, H = 220, padL = 38, padR = 14, padT = 18, padB = 30;
      const chartW = W - padL - padR, chartH = H - padT - padB;
      const sigma = 2.2;

      const points = [];
      for (let d = 1; d <= cycleLength; d++) {
        const gauss = Math.exp(-0.5 * Math.pow((d - ovulationDay) / sigma, 2));
        const prob = Math.round(gauss * 30 * 10) / 10; // peak ~30% at ovulation day
        points.push({ d, prob });
      }
      const maxAxis = 32;
      const x = (d) => padL + (d - 1) / (cycleLength - 1 || 1) * chartW;
      const y = (v) => padT + (maxAxis - v) / maxAxis * chartH;

      const gridLines = [0, 10, 20, 30].map((v) =>
        `<line x1="${padL}" x2="${W - padR}" y1="${y(v).toFixed(1)}" y2="${y(v).toFixed(1)}" stroke="var(--divider-color,#e5e7eb)" stroke-width="1"/>
         <text x="4" y="${(y(v) + 3).toFixed(1)}" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${v}%</text>`
      ).join('');

      let areaD = `M${x(1).toFixed(1)},${y(0).toFixed(1)} `;
      points.forEach((p) => { areaD += `L${x(p.d).toFixed(1)},${y(p.prob).toFixed(1)} `; });
      areaD += `L${x(cycleLength).toFixed(1)},${y(0).toFixed(1)} Z`;

      let lineD = `M${x(1).toFixed(1)},${y(points[0].prob).toFixed(1)} `;
      points.forEach((p, i) => { if (i > 0) lineD += `L${x(p.d).toFixed(1)},${y(p.prob).toFixed(1)} `; });

      const todayD = cycleDay > 0 ? Math.min(cycleDay, cycleLength) : null;
      const todayMarker = todayD
        ? (() => {
            const pt = points[todayD - 1];
            return `<line x1="${x(todayD).toFixed(1)}" x2="${x(todayD).toFixed(1)}" y1="${padT}" y2="${H - padB}" stroke="var(--primary-text-color,#2B1B24)" stroke-width="1.2" stroke-dasharray="3 3"/>
                    <circle cx="${x(todayD).toFixed(1)}" cy="${y(pt.prob).toFixed(1)}" r="5" fill="var(--primary-text-color,#2B1B24)"/>
                    <text x="${(x(todayD) + 8).toFixed(1)}" y="${(y(pt.prob) - 8).toFixed(1)}" font-size="11" font-family="IBM Plex Mono, monospace" font-weight="600" fill="var(--primary-text-color,#2B1B24)">${this._t('dashboard_today')}: ~${pt.prob}%</text>`;
          })()
        : '';

      const xLabels = [1, Math.round(cycleLength * 0.25), Math.round(cycleLength * 0.5), Math.round(cycleLength * 0.75), cycleLength]
        .filter((v, i, arr) => arr.indexOf(v) === i)
        .map((d) => `<text x="${x(d).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${this._t('cycle_day')} ${d}</text>`)
        .join('');

      const confidence = ff?.window_confidence ?? ff?.confidence ?? attrs.prediction_gating?.confidence ?? null;
      const confBadge = confidence
        ? `<span class="pred-badge">${this._t('dashboard_fertility_confidence')}: <strong>${escapeHtml(confidence)}</strong></span>`
        : '';
      const disclaimer = `<p class="helper pred-disclaimer">${this._t('dashboard_prediction_disclaimer')}</p>`;

      const titleText = this._t('dashboard_widget_pregnancy_prediction');

      return `
        <div class="pred-wrap" role="img" aria-label="${escapeHtml(titleText)}">
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible;display:block;">
            <title>${escapeHtml(titleText)}</title>
            ${gridLines}
            <path d="${areaD}" fill="var(--mc-rose-deep,#C43F5E)" opacity="0.18"/>
            <path d="${lineD}" fill="none" stroke="var(--mc-rose-deep,#C43F5E)" stroke-width="2.2" stroke-linejoin="round"/>
            ${todayMarker}
            ${xLabels}
          </svg>
          <div class="pred-meta">${confBadge}</div>
          ${disclaimer}
        </div>
      `;
    }

    /* ============ MODE DETECTION ============ */
    _resolveContentMode(stateObj) {
      const attrs = stateObj?.attributes || {};
      const state = stateObj?.state;
      if (attrs.is_pregnant || state === 'pregnant') return 'pregnancy';
      if (attrs.is_postpartum || state === 'postpartum') return 'postpartum';
      if ((attrs.menopause_data || {}).is_menopause || state === 'menopause') return 'menopause';
      const stage = attrs.onboarding_stage_effective || attrs.onboarding_stage;
      if (stage === 'pre_menarche' || state === 'pre_menarche') return 'menarche';
      return 'cycle';
    }

    /* ============ HERO (wheel + kpi tiles), auto-switches by mode ============ */
    _renderHeroWheel(stateObj, discreetMode) {
      const mode = this._resolveContentMode(stateObj);
      if (mode === 'pregnancy') return this._renderPregnancyHero(stateObj, discreetMode);
      if (mode === 'menarche') return this._renderMenarcheHero(stateObj, discreetMode);
      if (mode === 'menopause') return this._renderMenopauseHero(stateObj, discreetMode);
      if (mode === 'postpartum') return this._renderPostpartumHero(stateObj, discreetMode);
      return this._renderCycleHero(stateObj, discreetMode);
    }

    // Small status illustration from assets/state/ (period/fertile/pms/neutral/
    // pregnant/pre_menarche/menarche/menopause), via the shared window.ProductIcons
    // helper. Returns '' if the module isn't loaded yet or the state has no asset —
    // callers should treat this as a nice-to-have, not a required element. Pass attrs
    // for the 'pregnant' state so the icon reflects the real week instead of
    // defaulting to month 1.
    _statusIconHtml(stateKey, size = 32, attrs = null) {
      if (typeof window === 'undefined' || !window.ProductIcons) return '';
      try {
        if (attrs && window.ProductIcons.getStatusAnimatedIcon) {
          return window.ProductIcons.getStatusAnimatedIcon(stateKey, attrs, size) || '';
        }
        return window.ProductIcons.getStatusIcon?.(stateKey, size) || '';
      } catch (_err) {
        return '';
      }
    }

    // Stable hash of the profile id/name, shared by the avatar variant
    // picker and the accent color picker so both stay deterministic.
    _hashProfileKey(profile) {
      const key = String(profile?.profile || profile?.friendly_name || '');
      let hash = 0;
      for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
      return hash;
    }

    // Per-profile identity color (bubble/avatar ring, timeline label) -
    // deterministic, not user-configurable yet.
    _accentColor(profile) {
      return HOUSEHOLD_ACCENT_COLORS[this._hashProfileKey(profile) % HOUSEHOLD_ACCENT_COLORS.length];
    }

    // Real person picture if the profile has one linked, else a deterministic
    // placeholder avatar (picked by hashing the profile id, so it's stable
    // across renders) rather than an AI-generated image at runtime. Always
    // gets a colored ring in the profile's accent color for identity even
    // when a real picture is shown.
    _avatarHtml(profile, size = 24) {
      const ring = `box-shadow:0 0 0 2px ${this._accentColor(profile)};`;
      const pictureUrl = profile?.profile_picture;
      const src = pictureUrl
        ? escapeHtml(pictureUrl)
        : `/menstruation_cycle/assets/avatars/girl_${(this._hashProfileKey(profile) % 6) + 1}.svg`;
      return `<img src="${src}" alt="" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;flex:0 0 auto;${ring}" />`;
    }

    _renderCycleHero(stateObj, discreetMode) {
      const attrs = stateObj?.attributes || {};
      const cycleDay = Number(attrs.cycle_day ?? 0) || 0;
      const cycleLength = Number(attrs.avg_cycle_length ?? attrs.average_cycle_length ?? attrs.cycle_length_avg ?? 28) || 28;
      const phase = discreetMode ? null : (attrs.current_phase ?? stateObj?.state ?? null);
      const forecast = attrs.period_forecast || {};
      const daysUntil = attrs.days_until_next_start ?? forecast.days_until ?? null;
      const fertility = attrs.fertility_forecast || {};
      const ovulationEst = fertility.ovulation_estimate ?? attrs.ovulation_day ?? null;
      const cycleStats = attrs.cycle_statistics && typeof attrs.cycle_statistics === 'object' ? attrs.cycle_statistics : null;
      const nfpAnalysis = attrs.nfp_analysis && typeof attrs.nfp_analysis === 'object' ? attrs.nfp_analysis : null;

      const cx = 100, cy = 100, r = 82, sw = 15;
      const circumference = 2 * Math.PI * r;
      const phases = [
        { from: 0, to: 0.179, color: '#E8637D' },
        { from: 0.179, to: 0.464, color: '#7C9885' },
        { from: 0.464, to: 0.536, color: '#3F5A47' },
        { from: 0.536, to: 1, color: '#6B3654' },
      ];
      const ringSegs = phases.map((p) => {
        const len = (p.to - p.from) * circumference;
        const gap = circumference - len;
        const offset = -(p.from) * circumference;
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${sw}" stroke-dasharray="${len} ${gap}" stroke-dashoffset="${offset}" transform="rotate(-90 ${cx} ${cy})"/>`;
      }).join('');
      const todayFrac = cycleLength > 0 ? Math.min(1, Math.max(0, (cycleDay - 1) / cycleLength)) : 0;
      const a = todayFrac * 2 * Math.PI - Math.PI / 2;
      const mx = cx + r * Math.cos(a), my = cy + r * Math.sin(a);
      const marker = `<circle cx="${mx}" cy="${my}" r="7" fill="var(--card-background-color,#fff)" stroke="var(--primary-text-color,#2B1B24)" stroke-width="2"/><circle cx="${mx}" cy="${my}" r="2.6" fill="var(--primary-text-color,#2B1B24)"/>`;

      const wheelSvg = `
        <svg viewBox="0 0 200 200" width="100%" style="max-width:280px;height:auto;display:block;" role="img" aria-label="${this._t('cycle_day')} ${escapeHtml(cycleDay)} / ${escapeHtml(cycleLength)}">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--divider-color,#e5e7eb)" stroke-width="${sw}"/>
          ${ringSegs}
          ${marker}
        </svg>`;

      // Status icon lives as a small corner badge on the wheel, not inside the
      // center content — squeezing it in above the day number made the number
      // itself cramped/too small. Shown small by default (still visible at a
      // glance), grows on hover for anyone using a mouse; native title attribute
      // gives a text fallback for touch/screen readers where hover doesn't apply.
      const statusIcon = !discreetMode ? this._statusIconHtml(stateObj?.state, 60) : '';
      const statusBadge = statusIcon
        ? `<div class="hero-status-badge" title="${escapeHtml(phase || stateObj?.state || '')}">${statusIcon}</div>`
        : '';

      const centerHtml = `
        <div class="hero-wheel-center">
          <div class="hw-num">${cycleDay || '—'}</div>
          <div class="hw-sub">${this._t('cycle_day').toUpperCase()} / ${escapeHtml(cycleLength)}</div>
          ${!discreetMode && phase ? `<div class="hw-tag">${escapeHtml(phase)}</div>` : ''}
        </div>`;

      // current_bleeding_block: lifecycle-aware detail for the *active* period
      // (days_elapsed / effective_duration), distinct from the overall cycle_day.
      const bleedingBlock = attrs.current_bleeding_block && typeof attrs.current_bleeding_block === 'object'
        ? attrs.current_bleeding_block : null;
      const periodDayNote = (!discreetMode && bleedingBlock && bleedingBlock.is_active)
        ? `<p class="helper" style="margin-top:10px;font-size:0.72rem;">🩸 ${this._t('dashboard_period_day_label') || 'Periode'}: ${this._t('cycle_day')} ${escapeHtml(bleedingBlock.days_elapsed)} / ${escapeHtml(bleedingBlock.effective_duration)}</p>`
        : '';

      // --- Stat 1 (rose): next period ---
      const windowStart = forecast.window_start ?? attrs.next_predicted_start ?? null;
      const windowEnd = forecast.window_end ?? null;
      const nextPeriodFoot = windowStart
        ? `${this._t('dashboard_expected') || 'erwartet'} ${escapeHtml(this._formatDate(windowStart))}${windowEnd && windowEnd !== windowStart ? ` – ${escapeHtml(this._formatDate(windowEnd))}` : ''}`
        : '';
      // Second forecast once this cycle's temperature rise is known (nfp_analysis.luteal_forecast); the calendar one stays.
      const lutealForecast = !discreetMode && nfpAnalysis?.luteal_forecast?.predicted_start ? nfpAnalysis.luteal_forecast : null;
      const lutealDiff = lutealForecast?.difference_days ?? null;
      const lutealFoot = lutealForecast
        ? this._t('dashboard_luteal_forecast')
          .replace('{date}', escapeHtml(this._formatDate(lutealForecast.predicted_start)))
          .replace('{diff}', lutealDiff === null ? '?' : (lutealDiff > 0 ? `+${lutealDiff}` : lutealDiff === 0 ? '±0' : String(lutealDiff)))
        : '';
      const stat1 = `
        <div class="stat mc-rose">
          <div class="stat-label">${this._t('dashboard_next_period') || 'Nächste Periode'}</div>
          <div class="stat-value">${daysUntil !== null && daysUntil !== undefined ? escapeHtml(daysUntil) : '—'} <small>${this._t('days') || 'Tage'}</small></div>
          ${nextPeriodFoot ? `<div class="stat-foot">${nextPeriodFoot}</div>` : ''}
          ${lutealFoot ? `<div class="stat-foot">${lutealFoot}</div>` : ''}
        </div>`;

      // --- Stat 2 (plain): ovulation estimate, phrased relatively ---
      let stat2 = '';
      if (!discreetMode) {
        let ovValue = '—';
        let ovFoot = '';
        if (ovulationEst) {
          const ovDate = new Date(ovulationEst);
          const today = new Date(this._todayIso());
          if (!Number.isNaN(ovDate.getTime())) {
            const diffDays = Math.round((ovDate - today) / 86400000);
            if (diffDays === 0) ovValue = this._t('dashboard_today') || 'Heute';
            else if (diffDays > 0) ovValue = `${this._t('dashboard_in_days_prefix') || 'in'} ${diffDays} <small>${this._t('days') || 'Tage'}</small>`;
            else ovValue = `${this._t('dashboard_days_ago_prefix') || 'vor'} ${Math.abs(diffDays)} <small>${this._t('days') || 'Tage'}</small>`;
          }
          ovFoot = nfpAnalysis?.temperature_rise_detected
            ? (this._t('dashboard_ovulation_temp_confirmed') || 'Temperaturanstieg bestätigt')
            : nfpAnalysis?.lh_anchored && nfpAnalysis.lh_first_positive_day
              ? this._t('dashboard_ovulation_lh_based').replace('{date}', escapeHtml(this._formatDate(nfpAnalysis.lh_first_positive_day)))
              : (this._t('dashboard_ovulation_calendar_based') || 'berechnet nach Kalendermethode');
        }
        stat2 = `
          <div class="stat">
            <div class="stat-label">${this._t('dashboard_fertility_ovulation')}</div>
            <div class="stat-value">${ovValue}</div>
            ${ovFoot ? `<div class="stat-foot">${ovFoot}</div>` : ''}
          </div>`;
      }

      // --- Stat 3 (plum): cycle variability, computed from real recent-cycle
      // lengths (same data source as the cycle-length chart / anomaly card) ---
      let stat3 = '';
      const recentCycles = Array.isArray(cycleStats?.recent_cycles)
        ? cycleStats.recent_cycles.filter((c) => c && c.end && Number.isFinite(c.length))
        : [];
      if (recentCycles.length >= 2) {
        const lens = recentCycles.map((c) => c.length);
        const avg = lens.reduce((a, b) => a + b, 0) / lens.length;
        const variance = lens.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / lens.length;
        const stdDev = Math.round(Math.sqrt(variance) * 10) / 10;
        const regularity = cycleStats?.cycle_regularity_percent;
        let regularityLabel = '';
        if (regularity !== undefined && regularity !== null) {
          regularityLabel = regularity >= 85
            ? (this._t('dashboard_regularity_high') || 'sehr regelmäßig')
            : regularity >= 60
              ? (this._t('dashboard_regularity_medium') || 'regelmäßig')
              : (this._t('dashboard_regularity_low') || 'unregelmäßig');
        }
        stat3 = `
          <div class="stat mc-plum">
            <div class="stat-label">${this._t('dashboard_cycle_variability') || 'Zyklusvariabilität'}</div>
            <div class="stat-value">± ${stdDev} <small>${this._t('days') || 'Tage'}</small></div>
            ${regularityLabel ? `<div class="stat-foot">${regularityLabel}</div>` : ''}
          </div>`;
      }

      // --- Confidence bars ---
      let confidenceBars = '';
      if (!discreetMode) {
        const bars = [];
        if (cycleStats?.cycle_regularity_percent !== undefined && cycleStats?.cycle_regularity_percent !== null) {
          const pct = Math.max(0, Math.min(100, Math.round(cycleStats.cycle_regularity_percent)));
          bars.push(`
            <div class="confidence-row">
              <div class="confidence-label-col">
                <div class="stat-label">${this._t('period_forecast_confidence') || 'Prognose-Konfidenz'}</div>
                <div class="stat-foot">${(this._t('dashboard_based_on_cycles') || 'basiert auf {n} Zyklen').replace('{n}', escapeHtml(cycleStats.cycles_analyzed ?? '—'))}</div>
              </div>
              <div class="confidence-bar"><span style="width:${pct}%;"></span></div>
              <div class="confidence-pct">${pct}%</div>
            </div>`);
        }
        if (nfpAnalysis?.confidence_level) {
          const tierPct = { high: 90, medium: 60, low: 30 }[String(nfpAnalysis.confidence_level).toLowerCase()] ?? 50;
          const levelLabel = this._t('opt_' + nfpAnalysis.confidence_level) !== ('opt_' + nfpAnalysis.confidence_level)
            ? this._t('opt_' + nfpAnalysis.confidence_level) : nfpAnalysis.confidence_level;
          bars.push(`
            <div class="confidence-row">
              <div class="confidence-label-col">
                <div class="stat-label">${this._t('nfp_analysis') || 'NFP-Konfidenz'}</div>
                <div class="stat-foot">${escapeHtml(levelLabel)}</div>
              </div>
              <div class="confidence-bar"><span style="width:${tierPct}%;"></span></div>
              <div class="confidence-pct">${tierPct}%</div>
            </div>`);
        }
        confidenceBars = bars.join('');
      }

      // learning_phase / prediction_gating: the backend explicitly flags when
      // predictions are still low-confidence (too little/irregular data yet) — worth
      // surfacing honestly, with the real numbers, rather than a generic disclaimer.
      const gating = attrs.prediction_gating && typeof attrs.prediction_gating === 'object' ? attrs.prediction_gating : null;
      let learningNote = '';
      if (attrs.learning_phase) {
        if (gating && gating.valid_cycles !== undefined && gating.thresholds?.min_valid_cycles !== undefined) {
          const tmpl = this._t('dashboard_learning_phase_progress') || 'Lernphase — {have} von {need} Zyklen für zuverlässigere Vorhersagen erfasst.';
          const msg = tmpl.replace('{have}', escapeHtml(gating.valid_cycles)).replace('{need}', escapeHtml(gating.thresholds.min_valid_cycles));
          learningNote = `<p class="helper" style="margin-top:4px;font-size:0.7rem;">📘 ${msg}</p>`;
        } else {
          learningNote = `<p class="helper" style="margin-top:4px;font-size:0.7rem;">📘 ${this._t('dashboard_learning_phase') || 'Lernphase — Vorhersagen sind noch grob, werden mit mehr erfassten Zyklen genauer.'}</p>`;
        }
      }

      // What the backend says is still missing for better forecasts (prediction_gating.missing).
      const missingNote = this._renderMissingDataHints(gating);

      return `
        <div class="hero-layout" role="region" aria-label="Cycle at a glance">
          <div class="hero-wheel-holder">${wheelSvg}${centerHtml}${statusBadge}</div>
          <div>
            <div class="stat-stack">${stat1}${stat2}${stat3}</div>
            ${confidenceBars}
          </div>
        </div>
        ${periodDayNote}
        ${learningNote}
        ${missingNote}`;
    }

    _renderMissingDataHints(gating) {
      const missing = Array.isArray(gating?.missing) ? gating.missing : [];
      const keyByCode = {
        more_cycles: 'dashboard_missing_more_cycles',
        irregular: 'dashboard_missing_irregular',
        more_logs: 'dashboard_missing_more_logs',
        log_temperature: 'dashboard_missing_log_temperature',
        luteal_needs_cycles: 'dashboard_missing_luteal_needs_cycles',
      };
      const items = missing
        .filter((hint) => keyByCode[hint?.code])
        .map((hint) => `<li>${escapeHtml(this._t(keyByCode[hint.code]).replace('{n}', hint.needed ?? ''))}</li>`);
      if (!items.length) return '';
      return `<div class="helper" style="margin-top:4px;font-size:0.7rem;"><strong>${escapeHtml(this._t('dashboard_missing_title'))}</strong><ul style="margin:2px 0 0 16px;padding:0;">${items.join('')}</ul></div>`;
    }

    _renderPregnancyHero(stateObj, discreetMode) {
      const attrs = stateObj?.attributes || {};
      const weeksPregnantRaw = Number(attrs.weeks_pregnant ?? 0) || 0;
      const weeks = Math.floor(weeksPregnantRaw);
      const days = Math.round((weeksPregnantRaw - weeks) * 7);
      const dueDate = attrs.due_date ?? (attrs.pregnancy_data || {}).due_date ?? null;
      let daysUntilDue = null;
      if (dueDate) {
        const due = new Date(dueDate);
        const today = new Date(this._todayIso());
        if (!Number.isNaN(due.getTime())) daysUntilDue = Math.round((due - today) / 86400000);
      }
      const trimester = weeksPregnantRaw < 13 ? 1 : (weeksPregnantRaw < 27 ? 2 : 3);
      const weekUnit = this._t('dashboard_week_unit');
      const isHighRisk = !!(attrs.pregnancy_high_risk ?? (attrs.pregnancy_data || {}).high_risk);
      const riskNotes = attrs.pregnancy_risk_notes ?? (attrs.pregnancy_data || {}).risk_notes ?? null;

      const cx = 100, cy = 100, r = 82, sw = 15;
      const circumference = 2 * Math.PI * r;
      const totalWeeks = 40;
      const trimesters = [
        { from: 0, to: 13, color: '#E8637D' },
        { from: 13, to: 27, color: '#7C9885' },
        { from: 27, to: 40, color: '#6B3654' },
      ];
      const ringSegs = trimesters.map((t) => {
        const len = (t.to - t.from) / totalWeeks * circumference;
        const gap = circumference - len;
        const offset = -(t.from / totalWeeks) * circumference;
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${t.color}" stroke-width="${sw}" stroke-dasharray="${len} ${gap}" stroke-dashoffset="${offset}" transform="rotate(-90 ${cx} ${cy})"/>`;
      }).join('');
      const frac = Math.min(1, Math.max(0, weeksPregnantRaw / totalWeeks));
      const a = frac * 2 * Math.PI - Math.PI / 2;
      const mx = cx + r * Math.cos(a), my = cy + r * Math.sin(a);
      const marker = `<circle cx="${mx}" cy="${my}" r="7" fill="var(--card-background-color,#fff)" stroke="var(--primary-text-color,#2B1B24)" stroke-width="2"/><circle cx="${mx}" cy="${my}" r="2.6" fill="var(--primary-text-color,#2B1B24)"/>`;

      const wheelSvg = `
        <svg viewBox="0 0 200 200" width="100%" style="max-width:280px;height:auto;display:block;" role="img" aria-label="${escapeHtml(weekUnit)} ${escapeHtml(weeks)}+${escapeHtml(days)}">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--divider-color,#e5e7eb)" stroke-width="${sw}"/>
          ${ringSegs}
          ${marker}
        </svg>`;

      // Status icon lives as a small corner badge on the wheel, not inside the
      // center content — matching the cycle hero's fix (squeezing it in above the
      // week number made the number itself cramped/too small).
      const statusIcon = this._statusIconHtml('pregnant', 60, attrs);
      const statusBadge = statusIcon
        ? `<div class="hero-status-badge" title="${escapeHtml(this._t('trimester_' + trimester))}">${statusIcon}</div>`
        : '';

      const centerHtml = `
        <div class="hero-wheel-center">
          <div class="hw-num">${weeks}<span style="font-size:16px;">+${days}</span></div>
          <div class="hw-sub">${escapeHtml(weekUnit)}</div>
          <div class="hw-tag">${this._t('trimester_' + trimester)}</div>
        </div>`;

      // --- Stat 1 (rose): due date ---
      const stat1 = `
        <div class="stat mc-rose">
          <div class="stat-label">${this._t('dashboard_due_date_short') || 'Entbindungstermin'}</div>
          <div class="stat-value">${daysUntilDue !== null ? escapeHtml(daysUntilDue) : '—'} <small>${this._t('days') || 'Tage'}</small></div>
          ${dueDate ? `<div class="stat-foot">${escapeHtml(this._formatDate(dueDate))}</div>` : ''}
        </div>`;

      // --- Stat 2 (plain): trimester ---
      const trimesterWeekRanges = { 1: '1–13', 2: '14–27', 3: '28–40' };
      const stat2 = `
        <div class="stat">
          <div class="stat-label">${this._t('trimester_label') || 'Trimester'}</div>
          <div class="stat-value">${trimester} <small>/ 3</small></div>
          <div class="stat-foot">${this._t('dashboard_week_unit')} ${trimesterWeekRanges[trimester]}</div>
        </div>`;

      // --- Stat 3 (plum, or amber if high-risk) ---
      const stat3 = isHighRisk
        ? `
          <div class="stat" style="background:var(--mc-amber-tint,#FBEEDC);">
            <div class="stat-label" style="color:var(--mc-amber-deep,#8a5a12);">⚠ ${this._t('dashboard_high_risk_pregnancy') || 'Risikoschwangerschaft'}</div>
            <div class="stat-value" style="font-size:16px;color:var(--mc-amber-deep,#8a5a12);">${this._t('dashboard_high_risk_monitoring') || 'Engmaschigere Kontrolle empfohlen'}</div>
          </div>`
        : `
          <div class="stat mc-plum">
            <div class="stat-label">${this._t('dashboard_week_unit')}</div>
            <div class="stat-value">${weeks}<small>+${days}</small></div>
            <div class="stat-foot">${(this._t('dashboard_weeks_remaining') || 'noch {n} Wochen').replace('{n}', Math.max(0, totalWeeks - weeks))}</div>
          </div>`;

      return `
        <div class="hero-layout" role="region" aria-label="Pregnancy at a glance">
          <div class="hero-wheel-holder">${wheelSvg}${centerHtml}${statusBadge}</div>
          <div>
            <div class="stat-stack">${stat1}${stat2}${stat3}</div>
          </div>
        </div>
        ${isHighRisk && riskNotes ? `<p class="helper" style="margin-top:10px;font-size:0.72rem;"><strong>${this._t('pregnancy_risk_notes') || 'Notizen'}:</strong> ${escapeHtml(riskNotes)}</p>` : ''}`;
    }

    _renderMenarcheHero(stateObj, discreetMode) {
      const attrs = stateObj?.attributes || {};
      const preMenData = attrs.pre_menarche_data || {};
      const signs = preMenData.signs && typeof preMenData.signs === 'object' ? preMenData.signs : {};
      const signKeys = PRE_MENARCHE_SIGN_KEYS;
      const observedCount = signKeys.filter((k) => _normalizeSignEntry(signs[k]) !== null).length;

      // Estimate/days/source now come entirely from the sensor's own
      // attributes — model.estimate_menarche_from_signs() in Python computes
      // the same sign-based estimate this dashboard used to duplicate
      // client-side, so there's no need to recompute it here anymore. This
      // also means the sensor (and thus the API/external apps) always
      // agrees with what the dashboard shows, instead of the two being able
      // to independently drift apart.
      const estDateStr = attrs.estimated_menarche_date ?? null;
      const daysUntil = attrs.days_until_menarche ?? null;
      const estimateSource = attrs.menarche_estimate_source ?? null;

      const today = new Date(this._todayIso());
      let pct; let sourceNote;

      if (estimateSource === 'signs' && attrs.menarche_estimate_anchor_date && estDateStr) {
        const anchor = new Date(attrs.menarche_estimate_anchor_date);
        const estimatedDate = new Date(estDateStr);
        const totalSpan = estimatedDate - anchor;
        const elapsed = today - anchor;
        pct = totalSpan > 0 ? Math.round(Math.min(100, Math.max(0, (elapsed / totalSpan) * 100))) : 100;
        const signLabel = this._t(attrs.menarche_estimate_sign) || attrs.menarche_estimate_sign;
        sourceNote = `${this._t('dashboard_menarche_estimate_from') || 'Schätzung basiert auf'}: ${signLabel}${attrs.menarche_estimate_corroborated ? ` + ${this._t('acne') || 'Hautveränderungen'}` : ''}`;
      } else if (estimateSource === 'demographic') {
        pct = Math.round((observedCount / signKeys.length) * 100);
        sourceNote = this._t('dashboard_menarche_estimate_age') || 'Sehr grobe Schätzung anhand des Alters — wird genauer, sobald Anzeichen erfasst werden.';
      } else if (estDateStr) {
        pct = Math.round((observedCount / signKeys.length) * 100);
        sourceNote = observedCount > 0
          ? (this._t('dashboard_menarche_estimate_generic') || 'Grobschätzung — Datum wird genauer, sobald Anzeichen mit Datum erfasst sind')
          : '';
      } else {
        pct = Math.round((observedCount / signKeys.length) * 100);
        sourceNote = '';
      }


      const statusIcon = !discreetMode ? this._statusIconHtml('pre_menarche', 32) : '';

      // --- Stat 1 (rose): days until estimated menarche ---
      const stat1 = `
        <div class="stat mc-rose">
          <div class="stat-label">${this._t('days_until_menarche')}</div>
          <div class="stat-value">${daysUntil !== null && daysUntil !== undefined ? escapeHtml(daysUntil) : '—'} <small>${this._t('days') || 'Tage'}</small></div>
          ${estDateStr ? `<div class="stat-foot">${escapeHtml(this._formatDate(estDateStr))}</div>` : ''}
        </div>`;

      // --- Stat 2 (plain): signs progress ---
      const stat2 = `
        <div class="stat">
          <div class="stat-label">${this._t('dashboard_widget_progress')}</div>
          <div class="stat-value">${observedCount}<small>/${signKeys.length}</small></div>
          <div class="stat-foot">${pct}%</div>
        </div>`;

      // --- Stat 3 (plum): age, falling back to family menarche age if the
      // person's own age isn't set, so the 3-tile grid stays balanced ---
      const familyAge = (attrs.menarche_data || {}).family_menarche_age ?? null;
      let stat3 = '';
      if (attrs.age_at_tracking !== null && attrs.age_at_tracking !== undefined) {
        stat3 = `
          <div class="stat mc-plum">
            <div class="stat-label">${this._t('dashboard_age_label') || 'Alter'}</div>
            <div class="stat-value">${escapeHtml(attrs.age_at_tracking)}</div>
          </div>`;
      } else if (familyAge !== null && familyAge !== undefined) {
        stat3 = `
          <div class="stat mc-plum">
            <div class="stat-label">${this._t('family_menarche_age') || 'Menarche-Alter Familie'}</div>
            <div class="stat-value">${escapeHtml(familyAge)}</div>
          </div>`;
      }

      return `
        <div>
          ${statusIcon ? `<div style="text-align:center;margin-bottom:10px;">${statusIcon}</div>` : ''}
          <div class="progress-holder">
            <div class="progress-track" style="position:relative;height:14px;border-radius:999px;background:var(--mc-sand);border:1px solid var(--divider-color,#e5e7eb);">
              <div style="position:absolute;top:0;left:0;bottom:0;width:${pct}%;border-radius:999px;background:linear-gradient(90deg, var(--mc-sage), var(--mc-rose));"></div>
              <div style="position:absolute;top:50%;left:${pct}%;width:14px;height:14px;border-radius:50%;background:var(--card-background-color,#fff);border:2.5px solid var(--primary-text-color,#2B1B24);transform:translate(-50%,-50%);"></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:8px;font-family:var(--mc-font-mono);font-size:10px;color:var(--secondary-text-color,#5f6673);">
              <span>${observedCount} / ${signKeys.length} ${this._t('dashboard_widget_progress')}</span>
              <span>${daysUntil !== null && daysUntil !== undefined ? `${escapeHtml(daysUntil)} ${this._t('days_until_menarche')}` : (estDateStr ? escapeHtml(this._formatDate(estDateStr)) : '—')}</span>
            </div>
          </div>
          <div class="stat-stack" style="margin-top:16px;">${stat1}${stat2}${stat3}</div>
          ${attrs.age_at_tracking === null || attrs.age_at_tracking === undefined ? `<p class="helper" style="margin-top:8px;font-size:0.68rem;">${this._t('dashboard_birth_date_hint') || 'Geburtsdatum in den Integrationseinstellungen hinterlegen, um Alter und Vor-der-Menarche-Schätzung zu verbessern.'}</p>` : ''}
          ${sourceNote ? `<p class="helper" style="margin-top:8px;font-size:0.7rem;">${escapeHtml(sourceNote)}</p>` : ''}
          <p class="helper" style="margin-top:2px;font-size:0.68rem;">${this._t('dashboard_prediction_disclaimer')}</p>
        </div>`;
    }

    _renderMenopauseHero(stateObj, discreetMode) {
      const attrs = stateObj?.attributes || {};
      const daysSinceLastPeriod = attrs.days_since_last_period ?? null;
      const monthsTracked = attrs.menopause_months_tracked ?? null;
      // Menopause is clinically confirmed after 12 consecutive months without a period.
      const confirmThresholdDays = 365;
      const pct = daysSinceLastPeriod !== null
        ? Math.round(Math.min(100, Math.max(0, (daysSinceLastPeriod / confirmThresholdDays) * 100)))
        : 0;
      const isConfirmed = daysSinceLastPeriod !== null && daysSinceLastPeriod >= confirmThresholdDays;
      const daysRemaining = daysSinceLastPeriod !== null ? Math.max(0, confirmThresholdDays - daysSinceLastPeriod) : null;

      const statusIcon = !discreetMode ? this._statusIconHtml('menopause', 32) : '';

      const stat1 = `
        <div class="stat mc-rose">
          <div class="stat-label">${this._t('dashboard_days_since_last_period') || 'Tage seit letzter Periode'}</div>
          <div class="stat-value">${daysSinceLastPeriod !== null ? escapeHtml(daysSinceLastPeriod) : '—'} <small>${this._t('days') || 'Tage'}</small></div>
        </div>`;

      const stat2 = daysRemaining !== null && !isConfirmed
        ? `
          <div class="stat">
            <div class="stat-label">${this._t('dashboard_days_to_confirmed') || 'Tage bis bestätigt'}</div>
            <div class="stat-value">${escapeHtml(daysRemaining)} <small>${this._t('days') || 'Tage'}</small></div>
          </div>`
        : `
          <div class="stat">
            <div class="stat-label">${this._t('dashboard_months_tracked') || 'Monate erfasst'}</div>
            <div class="stat-value">${monthsTracked !== null ? escapeHtml(monthsTracked) : '—'}</div>
          </div>`;

      const stat3 = `
        <div class="stat${isConfirmed ? ' mc-plum' : ''}">
          <div class="stat-label">${this._t('dashboard_label_state')}</div>
          <div class="stat-value" style="font-size:20px;">${isConfirmed ? `✓ ${this._t('dashboard_menopause_confirmed') || 'Bestätigt'}` : `◐ ${this._t('dashboard_perimenopause') || 'Perimenopause'}`}</div>
          ${monthsTracked !== null && (daysRemaining === null || isConfirmed) ? `<div class="stat-foot">${escapeHtml(monthsTracked)} ${this._t('dashboard_months_tracked') || 'Monate erfasst'}</div>` : ''}
        </div>`;

      return `
        <div>
          ${statusIcon ? `<div style="text-align:center;margin-bottom:10px;">${statusIcon}</div>` : ''}
          <div class="progress-holder">
            <div class="progress-track" style="position:relative;height:14px;border-radius:999px;background:var(--mc-sand);border:1px solid var(--divider-color,#e5e7eb);">
              <div style="position:absolute;top:0;left:0;bottom:0;width:${pct}%;border-radius:999px;background:linear-gradient(90deg, var(--mc-sage), ${isConfirmed ? 'var(--mc-plum)' : 'var(--mc-rose)'});"></div>
              <div style="position:absolute;top:50%;left:${pct}%;width:14px;height:14px;border-radius:50%;background:var(--card-background-color,#fff);border:2.5px solid var(--primary-text-color,#2B1B24);transform:translate(-50%,-50%);"></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:8px;font-family:var(--mc-font-mono);font-size:10px;color:var(--secondary-text-color,#5f6673);">
              <span>${this._t('dashboard_last_period') || 'Letzte Periode'}</span>
              <span>${this._t('dashboard_menopause_threshold') || '12 Monate ohne Periode'}</span>
            </div>
          </div>
          <div class="stat-stack" style="margin-top:16px;">${stat1}${stat2}${stat3}</div>
          <p class="helper" style="margin-top:8px;font-size:0.68rem;">${this._t('dashboard_prediction_disclaimer')}</p>
        </div>`;
    }

    _renderPostpartumHero(stateObj, discreetMode) {
      const attrs = stateObj?.attributes || {};
      const postpartumData = attrs.postpartum_data && typeof attrs.postpartum_data === 'object' ? attrs.postpartum_data : {};
      const daysSinceBirth = postpartumData.days_since_birth ?? null;
      const durationDays = postpartumData.duration_days ?? attrs.postpartum_duration ?? 42;
      const pct = daysSinceBirth !== null
        ? Math.round(Math.min(100, Math.max(0, (daysSinceBirth / durationDays) * 100)))
        : 0;
      const daysRemaining = daysSinceBirth !== null ? Math.max(0, durationDays - daysSinceBirth) : null;
      const weeksSinceBirth = daysSinceBirth !== null ? Math.floor(daysSinceBirth / 7) : null;
      const totalWeeks = Math.round(durationDays / 7);

      const statusIcon = !discreetMode ? this._statusIconHtml('postpartum', 32) : '';

      const stat1 = `
        <div class="stat mc-rose">
          <div class="stat-label">${this._t('days_postpartum') || 'Tage Wochenbett'}</div>
          <div class="stat-value">${daysSinceBirth !== null ? escapeHtml(daysSinceBirth) : '—'} <small>${this._t('days') || 'Tage'}</small></div>
        </div>`;

      const stat2 = daysRemaining !== null
        ? `
          <div class="stat">
            <div class="stat-label">${this._t('dashboard_days_remaining') || 'Tage verbleibend'}</div>
            <div class="stat-value">${escapeHtml(daysRemaining)} <small>${this._t('days') || 'Tage'}</small></div>
          </div>`
        : '';

      const stat3 = weeksSinceBirth !== null
        ? `
          <div class="stat mc-plum">
            <div class="stat-label">${this._t('weeks_postpartum') || 'Wochen Wochenbett'}</div>
            <div class="stat-value">${escapeHtml(weeksSinceBirth)} <small>/ ${totalWeeks}</small></div>
          </div>`
        : '';

      return `
        <div>
          ${statusIcon ? `<div style="text-align:center;margin-bottom:10px;">${statusIcon}</div>` : ''}
          <div class="progress-holder">
            <div class="progress-track" style="position:relative;height:14px;border-radius:999px;background:var(--mc-sand);border:1px solid var(--divider-color,#e5e7eb);">
              <div style="position:absolute;top:0;left:0;bottom:0;width:${pct}%;border-radius:999px;background:linear-gradient(90deg, var(--mc-sage), var(--mc-rose));"></div>
              <div style="position:absolute;top:50%;left:${pct}%;width:14px;height:14px;border-radius:50%;background:var(--card-background-color,#fff);border:2.5px solid var(--primary-text-color,#2B1B24);transform:translate(-50%,-50%);"></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:8px;font-family:var(--mc-font-mono);font-size:10px;color:var(--secondary-text-color,#5f6673);">
              <span>${this._t('dashboard_birth') || 'Geburt'}</span>
              <span>${weeksSinceBirth !== null ? `${this._t('week')} ${weeksSinceBirth} / ${totalWeeks}` : `${durationDays} ${this._t('days') || 'Tage'}`}</span>
            </div>
          </div>
          <div class="stat-stack" style="margin-top:16px;">${stat1}${stat2}${stat3}</div>
          <p class="helper" style="margin-top:8px;font-size:0.68rem;">${this._t('dashboard_postpartum_disclaimer') || 'Rückbildung verläuft individuell sehr unterschiedlich — dieser Zeitraum ist eine grobe Orientierung, keine medizinische Vorgabe.'}</p>
        </div>`;
    }

    /* ============ HORIZONTAL PHASE / MILESTONE OVERVIEW, auto-switches by mode ============ */
    _renderPhaseTimeline(stateObj, discreetMode) {
      const mode = this._resolveContentMode(stateObj);
      if (mode === 'pregnancy') return this._renderPregnancyMilestones(stateObj);
      if (mode === 'menarche') return this._renderMenarcheChecklist(stateObj);
      if (mode === 'menopause') return this._renderMenopauseTimeline(stateObj);
      return this._renderCyclePhaseOverview(stateObj, discreetMode) + this._renderPhaseTip(stateObj);
    }

    // Wunsch 02.10.2026 ("weitere Ideen?", Idee 2): sensor.py already computes
    // a short, localized per-phase tip (cycle_phase_tip attribute, backend's
    // own translation table) but nothing ever rendered it. Generic energy-level
    // advice, not identifying info, so no discreet-mode gating needed.
    _renderPhaseTip(stateObj) {
      const tip = stateObj?.attributes?.cycle_phase_tip;
      if (!tip) return '';
      return `<p class="helper" style="margin:8px 0 0;">💡 ${escapeHtml(tip)}</p>`;
    }

    _renderMenopauseTimeline(stateObj) {
      const attrs = stateObj?.attributes || {};
      const daysSinceLastPeriod = attrs.days_since_last_period ?? 0;
      const milestones = [
        { days: 0, labelKey: 'milestone_last_period' },
        { days: 90, labelKey: 'milestone_3_months' },
        { days: 180, labelKey: 'milestone_6_months' },
        { days: 270, labelKey: 'milestone_9_months' },
        { days: 365, labelKey: 'milestone_menopause_confirmed' },
      ];
      const items = milestones.map((m) => {
        const state = daysSinceLastPeriod >= m.days ? 'done' : (Math.abs(daysSinceLastPeriod - m.days) < 15 ? 'current' : '');
        return `<div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;min-width:88px;flex:1;">
          <div style="width:12px;height:12px;border-radius:50%;background:${state === 'done' ? 'var(--mc-sage)' : (state === 'current' ? 'var(--mc-rose-deep)' : 'var(--card-background-color,#fff)')};border:2.5px solid ${state === 'current' ? 'var(--mc-rose-deep)' : 'var(--mc-sage)'};${state === 'current' ? 'box-shadow:0 0 0 4px var(--mc-rose-tint);' : ''}"></div>
          <div style="font-size:11px;font-weight:600;">${escapeHtml(this._t(m.labelKey) || m.labelKey)}</div>
        </div>`;
      }).join('<div style="flex:0.4;height:2px;background:var(--divider-color,#e5e7eb);align-self:flex-start;margin-top:6px;"></div>');
      return `<div style="display:flex;align-items:flex-start;overflow-x:auto;padding:8px 2px;gap:2px;">${items}</div>
        <p class="helper" style="margin-top:8px;font-size:0.7rem;">${this._t('dashboard_menopause_timeline_note') || 'Meilensteine seit der letzten erfassten Periode. Menopause gilt klinisch als bestätigt nach 12 Monaten ohne Periode.'}</p>`;
    }

    _renderNfpSummaryLine(stateObj, inline = false) {
      const attrs = stateObj?.attributes || {};
      const nfp = attrs.nfp_analysis;
      if (!nfp || typeof nfp !== 'object' || !nfp.ovulation_detected) return '';
      const parts = [];
      if (nfp.temperature_rise_day) parts.push(`${this._t('temperature_rise_day') || 'Temperaturanstieg'}: ${escapeHtml(nfp.temperature_rise_day)}`);
      if (nfp.temperature_peak_day) parts.push(`${this._t('nfp_temp_peak') || 'Temperaturhöchstwert'}: ${escapeHtml(nfp.temperature_peak_day)}`);
      if (nfp.cervical_mucus_peak || nfp.cervix_peak) parts.push(this._t('legend_cervix_peak') || 'Zervixschleim-Höhepunkt erkannt');
      if (!parts.length) return '';
      if (inline) return `<span style="font-size:0.7rem;">${parts.join(' · ')}</span>`;
      return `<p class="helper" style="margin-top:4px;font-size:0.7rem;">${parts.join(' · ')}</p>`;
    }

    _renderCyclePhaseOverview(stateObj, discreetMode) {
      if (discreetMode) return `<div class="helper">${this._t('dashboard_discreet_note')}</div>`;

      const attrs = stateObj?.attributes || {};
      const cycleDay = Number(attrs.cycle_day ?? 0) || 0;
      const cycleLength = Number(attrs.avg_cycle_length ?? attrs.average_cycle_length ?? attrs.cycle_length_avg ?? 28) || 28;
      const fertility = attrs.fertility_forecast || {};
      let ovulationDay = null;
      if (fertility.ovulation_estimate && attrs.cycle_start_date) {
        const diff = Math.round((new Date(fertility.ovulation_estimate) - new Date(attrs.cycle_start_date)) / 86400000) + 1;
        if (diff > 0 && diff <= cycleLength) ovulationDay = diff;
      }
      if (ovulationDay === null && attrs.ovulation_day) ovulationDay = Number(attrs.ovulation_day);
      if (ovulationDay === null) ovulationDay = Math.round(cycleLength * 0.5);

      const W = 1180, H = 300;
      const padL = 40, padR = 20, padT = 20, padB = 44;
      const bandH = 20, bandGap = 8;
      const plotB = H - padB - bandH - bandGap;
      const plotT = padT;
      const x = (d) => padL + (d - 1) / (cycleLength - 1 || 1) * (W - padL - padR);

      const menstrualEnd = Math.max(2, Math.round(cycleLength * 0.179));
      const follicularEnd = Math.max(menstrualEnd + 1, ovulationDay - 2);
      const ovulationEnd = Math.min(cycleLength - 1, ovulationDay + 1);
      const phases = [
        { from: 1, to: menstrualEnd, label: this._t('phase_menstruation') || 'Menstruation', color: '#E8637D' },
        { from: menstrualEnd, to: follicularEnd, label: this._t('phase_follicular') || 'Follikulär', color: '#7C9885' },
        { from: follicularEnd, to: ovulationEnd, label: 'Eisprung', color: '#3F5A47' },
        { from: ovulationEnd, to: cycleLength + 1, label: this._t('phase_luteal') || 'Luteal', color: '#6B3654' },
      ];

      const bandY = plotB + bandGap;
      const bands = phases.map((p) => {
        const bx = x(p.from), bw = Math.max(2, x(p.to) - x(p.from));
        return `<rect x="${bx.toFixed(1)}" y="${bandY}" width="${bw.toFixed(1)}" height="${bandH}" fill="${p.color}" opacity="0.85" rx="4"/>
                <text x="${(bx + bw / 2).toFixed(1)}" y="${bandY + bandH / 2 + 4}" text-anchor="middle" font-size="10" font-family="Inter, sans-serif" font-weight="600" fill="#FFFDFB">${escapeHtml(p.label)}</text>`;
      }).join('');

      const gridTicks = [1, Math.round(cycleLength * 0.25), Math.round(cycleLength * 0.5), Math.round(cycleLength * 0.75), cycleLength]
        .filter((v, i, arr) => arr.indexOf(v) === i)
        .map((d) => `<line x1="${x(d).toFixed(1)}" x2="${x(d).toFixed(1)}" y1="${plotT}" y2="${plotB}" stroke="var(--divider-color,#e5e7eb)" stroke-width="1"/>
                      <text x="${x(d).toFixed(1)}" y="${H - 20}" text-anchor="middle" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${this._t('cycle_day')} ${d}</text>`)
        .join('');

      // idealized relative curves, scaled to real cycleLength/ovulationDay — not measured biomarkers
      const points = [];
      for (let d = 1; d <= cycleLength; d++) {
        const relToOv = (d - ovulationDay) / cycleLength;
        let endo;
        if (d <= menstrualEnd) endo = 0.08 + (d - 1) * (0.1 / Math.max(1, menstrualEnd - 1));
        else if (d <= ovulationDay) endo = 0.18 + (d - menstrualEnd) * (0.6 / Math.max(1, ovulationDay - menstrualEnd));
        else if (d <= cycleLength - 2) endo = 0.82 - (d - ovulationDay) * 0.005;
        else endo = 0.7 - (d - (cycleLength - 2)) * 0.3;
        endo = Math.max(0.05, Math.min(1, endo));

        let est;
        if (d <= ovulationDay) est = 0.1 + Math.pow(d / ovulationDay, 1.6) * 0.85;
        else if (d <= ovulationDay + 4) est = 1.0 - (d - ovulationDay) * 0.16;
        else est = Math.max(0.15, 0.4 - (d - ovulationDay - 4) * 0.02);
        est = Math.max(0.05, Math.min(1, est));

        let prog;
        if (d <= ovulationDay) prog = 0.04;
        else if (d <= cycleLength - 4) prog = 0.04 + (d - ovulationDay) * (0.92 / Math.max(1, cycleLength - 4 - ovulationDay));
        else prog = Math.max(0.05, 0.9 - (d - (cycleLength - 4)) * 0.2);
        prog = Math.max(0.03, Math.min(1, prog));

        points.push({ d, endo, est, prog });
      }
      const yCurve = (v) => plotT + (1 - v) * (plotB - plotT - 10) + 6;
      const pathFor = (key) => points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.d).toFixed(1)},${yCurve(p[key]).toFixed(1)}`).join(' ');
      const areaFor = (key) => `M${x(1).toFixed(1)},${plotB} ${points.map((p) => `L${x(p.d).toFixed(1)},${yCurve(p[key]).toFixed(1)}`).join(' ')} L${x(cycleLength).toFixed(1)},${plotB} Z`;

      const ovLineX = x(ovulationDay).toFixed(1);
      const todayLineX = cycleDay > 0 ? x(Math.min(cycleDay, cycleLength)).toFixed(1) : null;

      const svgContent = `
        ${bands}
        ${gridTicks}
        <path d="${areaFor('endo')}" fill="#6B3654" opacity="0.16"/>
        <path d="${pathFor('endo')}" fill="none" stroke="#6B3654" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="${pathFor('est')}" fill="none" stroke="#E3A23D" stroke-width="2" stroke-dasharray="6 4" stroke-linejoin="round"/>
        <path d="${pathFor('prog')}" fill="none" stroke="#3F5A47" stroke-width="2" stroke-dasharray="6 4" stroke-linejoin="round"/>
        <line x1="${ovLineX}" x2="${ovLineX}" y1="${plotT}" y2="${plotB}" stroke="var(--primary-text-color,#2B1B24)" stroke-width="1.4" stroke-dasharray="3 3"/>
        <circle cx="${ovLineX}" cy="${yCurve(1.0).toFixed(1)}" r="5" fill="var(--primary-text-color,#2B1B24)"/>
        <text x="${ovLineX}" y="${plotT - 6}" text-anchor="middle" font-size="10" font-family="IBM Plex Mono, monospace" fill="var(--primary-text-color,#2B1B24)">${escapeHtml(this._t('dashboard_po_lh_surge'))}</text>
        ${todayLineX ? `<line x1="${todayLineX}" x2="${todayLineX}" y1="${plotT}" y2="${bandY + bandH}" stroke="var(--mc-rose-deep,#C43F5E)" stroke-width="1.6"/>
        <text x="${todayLineX}" y="${plotT - 6}" text-anchor="middle" font-size="10" font-family="IBM Plex Mono, monospace" font-weight="600" fill="var(--mc-rose-deep,#C43F5E)">${escapeHtml(this._t('dashboard_today'))}</text>` : ''}
      `;

      const legend = `
        <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;margin-top:10px;font-size:0.75rem;color:var(--secondary-text-color,#5f6673);row-gap:4px;">
          <span><span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#6B3654;margin-right:5px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_po_endometrium'))}</span>
          <span><span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#E3A23D;margin-right:5px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_po_estrogen'))}</span>
          <span><span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:#3F5A47;margin-right:5px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_po_progesterone'))}</span>
          <span><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--primary-text-color,#2B1B24);margin-right:5px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_po_lh_surge_ovulation'))}</span>
          <span style="font-size:0.7rem;">${escapeHtml(this._t('dashboard_po_curve_note'))}</span>
          ${this._renderNfpSummaryLine(stateObj, true)}
        </div>
      `;

      const titleText = `Cycle phase overview – day ${cycleDay} of ${cycleLength}`;

      return `
        <div class="phase-overview-wrap" role="img" aria-label="${escapeHtml(titleText)}">
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible;display:block;">
            <title>${escapeHtml(titleText)}</title>
            ${svgContent}
          </svg>
          ${legend}
        </div>
      `;
    }

    _renderPregnancyMilestones(stateObj) {
      const attrs = stateObj?.attributes || {};
      const weeksPregnantRaw = Number(attrs.weeks_pregnant ?? 0) || 0;
      const weekUnit = this._t('dashboard_week_unit');
      const milestones = [
        { week: 6, labelKey: 'milestone_heartbeat' },
        { week: 12, labelKey: 'milestone_first_trimester_screening' },
        { week: 20, labelKey: 'milestone_organ_screening' },
        { week: 24, labelKey: 'milestone_viability' },
        { week: 28, labelKey: 'milestone_third_trimester' },
        { week: 36, labelKey: 'milestone_position_check' },
        { week: 40, labelKey: 'milestone_due_date' },
      ];
      const items = milestones.map((m) => {
        const state = weeksPregnantRaw >= m.week ? 'done' : (Math.abs(weeksPregnantRaw - m.week) < 1 ? 'current' : '');
        return `<div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;min-width:88px;flex:1;">
          <div style="width:12px;height:12px;border-radius:50%;background:${state === 'done' ? 'var(--mc-sage)' : (state === 'current' ? 'var(--mc-rose-deep)' : 'var(--card-background-color,#fff)')};border:2.5px solid ${state === 'current' ? 'var(--mc-rose-deep)' : 'var(--mc-sage)'};${state === 'current' ? 'box-shadow:0 0 0 4px var(--mc-rose-tint);' : ''}"></div>
          <div style="font-size:11px;font-weight:600;">${escapeHtml(this._t(m.labelKey))}</div>
          <div style="font-family:var(--mc-font-mono);font-size:10px;color:var(--secondary-text-color,#5f6673);">${escapeHtml(weekUnit)} ${m.week}</div>
        </div>`;
      }).join('<div style="flex:0.4;height:2px;background:var(--divider-color,#e5e7eb);align-self:flex-start;margin-top:6px;"></div>');
      const isHighRisk = !!(attrs.pregnancy_high_risk ?? (attrs.pregnancy_data || {}).high_risk);
      const riskNote = isHighRisk
        ? `<p class="helper" style="margin-top:8px;font-size:0.72rem;">⚠ ${this._t('dashboard_high_risk_milestone_note') || 'Bei Risikoschwangerschaften sind meist engmaschigere, individuell festgelegte Kontrolltermine üblich — zusätzlich zu den Standardterminen oben. Bitte mit der behandelnden Praxis abstimmen.'}</p>`
        : '';
      return `<div style="display:flex;align-items:flex-start;overflow-x:auto;padding:8px 2px;gap:2px;">${items}</div>${riskNote}`;
    }

    _renderFetalDevelopment(stateObj) {
      const attrs = stateObj?.attributes || {};
      const weeksPregnantRaw = Number(attrs.weeks_pregnant ?? 0) || 0;
      if (weeksPregnantRaw < 4) {
        return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;
      }
      const week = Math.max(4, Math.min(40, Math.round(weeksPregnantRaw)));
      const stage = _fetalStageForWeek(week);

      const skillItems = stage.skillKeys.map((k) => `
        <div class="anomaly-item info">
          <span class="anomaly-dot"></span>
          <div class="anomaly-body">
            <p class="anomaly-text">${escapeHtml(this._t(k))}</p>
          </div>
        </div>
      `).join('');

      const assetIdx = _pregnancyAssetIndex(week);
      const weekUnit = this._t('dashboard_week_unit');
      const sharedIcon = (typeof window !== 'undefined' && window.ProductIcons?.getPregnancyIcon)
        ? window.ProductIcons.getPregnancyIcon(week, 84)
        : '';
      const illustration = `
        <div style="width:110px;flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;">
          ${sharedIcon || `<img src="/menstruation_cycle/assets/pregnancy/preg_${assetIdx}.svg" width="84" height="172"
               alt="${escapeHtml(weekUnit)} ${week}" style="max-width:100%;height:auto;" loading="lazy"
               onerror="this.style.display='none';"/>`}
        </div>`;
      // Additional to the icon above: the detailed baby illustration of this month plus one size-comparison sentence
      // for this exact week (falls back to the two-week stage label while a translation is missing).
      const babyItemKey = `baby_size_w${week}`;
      const babyItem = this._t(babyItemKey);
      const sizeLine = babyItem && babyItem !== babyItemKey
        ? this._t('dashboard_baby_size_sentence').replace('{item}', babyItem)
        : `${this._t('dashboard_fetal_size_label')}: ${this._t(stage.sizeKey)}`;
      const babyStage = `
        <div style="width:110px;flex:none;">
          <img src="/menstruation_cycle/assets/pregnancy/month_${Number(assetIdx)}.svg" width="110"
               alt="${escapeHtml(weekUnit)} ${week}" style="max-width:100%;height:auto;" loading="lazy"
               onerror="this.style.display='none';"/>
        </div>`;

      return `
        <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;">
          ${illustration}
          ${babyStage}
          <div class="kpi-item mc-rose" style="min-width:150px;">
            <span class="kpi-icon" aria-hidden="true">🌱</span>
            <span class="kpi-value">${escapeHtml(weekUnit)} ${week}</span>
            <span class="kpi-label">${escapeHtml(sizeLine)}</span>
          </div>
          <div style="flex:1;min-width:220px;display:grid;gap:8px;">${skillItems}</div>
        </div>
        <p class="helper" style="margin-top:10px;font-size:0.7rem;">${this._t('dashboard_prediction_disclaimer')}</p>
      `;
    }

    _renderMenarcheChecklist(stateObj) {
      const attrs = stateObj?.attributes || {};
      const preMenData = attrs.pre_menarche_data || {};
      const signs = preMenData.signs && typeof preMenData.signs === 'object' ? preMenData.signs : {};

      const items = PRE_MENARCHE_SIGN_KEYS.map((signKey) => {
        const meta = PRE_MENARCHE_SIGNS[signKey];
        const entry = _normalizeSignEntry(signs[signKey]);
        const done = entry !== null;
        const detail = done ? `${this._t('opt_' + entry.stage) !== ('opt_' + entry.stage) ? this._t('opt_' + entry.stage) : entry.stage}${entry.loggedAt ? ` · ${escapeHtml(this._formatDate(entry.loggedAt))}` : ''}` : '';
        const isExpanded = this._expandedSign === signKey;

        const optionButtons = meta.options.map((opt) => {
          const optLabel = this._t('opt_' + opt) !== ('opt_' + opt) ? this._t('opt_' + opt) : opt;
          const selected = entry && entry.stage === opt;
          return `<button type="button" class="sym-opt-btn${selected ? ' sym-selected' : ''}" data-action="log-sign" data-sign="${signKey}" data-stage="${opt}" style="padding:6px 12px;border-radius:10px;border:1px solid ${selected ? 'var(--mc-rose-deep)' : 'var(--divider-color,#d1d5db)'};background:${selected ? 'var(--mc-rose-tint)' : 'var(--card-background-color,#fff)'};font-size:12px;cursor:pointer;">${escapeHtml(optLabel)}</button>`;
        }).join('');

        const stageDescriptions = (isExpanded && (signKey === 'pubic_hair_growth' || signKey === 'breast_development'))
          ? `<div style="padding:2px 14px 10px 46px;display:grid;gap:3px;">
              ${meta.options.map((opt) => {
                const descKey = `pre_menarche_desc_${signKey}_${opt}`;
                const desc = this._t(descKey);
                if (desc === descKey) return '';
                const optLabel = this._t('opt_' + opt) !== ('opt_' + opt) ? this._t('opt_' + opt) : opt;
                return `<p style="margin:0;font-size:11px;color:var(--secondary-text-color,#5f6673);"><strong style="color:var(--primary-text-color,inherit);">${escapeHtml(optLabel)}:</strong> ${escapeHtml(desc)}</p>`;
              }).join('')}
            </div>`
          : '';

        const picker = isExpanded ? `
          <div style="display:flex;gap:8px;flex-wrap:wrap;padding:10px 14px 4px 46px;">
            ${optionButtons}
            ${done ? `<button type="button" data-action="remove-sign" data-sign="${signKey}" style="padding:6px 12px;border-radius:10px;border:1px solid var(--divider-color,#d1d5db);background:transparent;font-size:12px;color:var(--secondary-text-color,#5f6673);cursor:pointer;">${this._t('remove') || 'Entfernen'}</button>` : ''}
          </div>
          ${stageDescriptions}` : '';

        return `<div style="border-radius:14px;background:var(--mc-sand);border:1px solid var(--divider-color,#e5e7eb);margin-bottom:8px;overflow:hidden;">
          <div data-action="toggle-sign-picker" data-sign="${signKey}" style="display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer;">
            <div style="width:20px;height:20px;border-radius:6px;flex:none;display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;background:${done ? 'var(--mc-sage)' : 'transparent'};border:${done ? 'none' : '1.5px solid var(--divider-color,#d1d5db)'};">${done ? '✓' : ''}</div>
            <div style="flex:1;font-size:13px;${done ? '' : 'color:var(--secondary-text-color,#5f6673);'}">${escapeHtml(this._t(meta.labelKey))}${done ? ` — ${detail}` : ''}</div>
            <div style="color:var(--secondary-text-color,#5f6673);font-size:11px;transform:rotate(${isExpanded ? '180deg' : '0deg'});transition:transform 0.15s;">▾</div>
          </div>
          ${picker}
        </div>`;
      }).join('');

      return `<div>${items}</div>
        <p class="helper" style="margin-top:4px;font-size:0.68rem;">${this._t('dashboard_menarche_checklist_hint') || 'Antippen, um ein Anzeichen zu erfassen. Fließt automatisch in die Schätzung oben ein.'}</p>
        ${this._renderMenarcheTimeline(signs)}`;
    }

    // Additional to the checklist: the logged signs in the order they were first noticed, with "x months ago",
    // and an open end for the first period. No date is predicted here (the estimate above does that); the one
    // general sentence about breast development mirrors the offset that estimate uses.
    _renderMenarcheTimeline(signs) {
      const todayIso = this._todayIso();
      const monthsSince = (iso) => {
        const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
        const [ty, tm, td] = todayIso.split('-').map(Number);
        if (!y || !m || !d) return null;
        return Math.max(0, (ty - y) * 12 + (tm - m) - (td < d ? 1 : 0));
      };
      const entries = PRE_MENARCHE_SIGN_KEYS
        .map((key) => ({ key, entry: _normalizeSignEntry(signs[key]) }))
        .filter(({ entry }) => entry && entry.loggedAt && monthsSince(entry.loggedAt) !== null)
        .sort((a, b) => String(a.entry.loggedAt).localeCompare(String(b.entry.loggedAt)));
      if (!entries.length) return '';

      const ago = (months) => (months < 1
        ? this._t('dashboard_dev_ago_lt_month')
        : months === 1 ? this._t('dashboard_dev_ago_one') : this._t('dashboard_dev_ago_months').replace('{n}', String(months)));
      const rows = entries.map(({ key, entry }) => {
        const stageKey = `opt_${entry.stage}`;
        const stage = this._t(stageKey) !== stageKey ? this._t(stageKey) : entry.stage;
        return `<li class="dev-step" style="display:flex;gap:12px;align-items:flex-start;margin:0 0 10px;">
          <span aria-hidden="true" style="width:12px;height:12px;border-radius:50%;background:var(--mc-sage);flex:none;margin-top:4px;"></span>
          <span style="font-size:13px;"><strong>${escapeHtml(this._t(PRE_MENARCHE_SIGNS[key].checklistLabelKey))}</strong>: ${escapeHtml(stage)}
            <span style="display:block;font-size:11px;color:var(--secondary-text-color,#5f6673);">${escapeHtml(this._formatDate(entry.loggedAt))} · ${escapeHtml(ago(monthsSince(entry.loggedAt)))}</span></span>
        </li>`;
      }).join('');
      const breastNote = entries.some(({ key }) => key === 'breast_development')
        ? `<p class="helper" style="margin:6px 0 0;font-size:0.72rem;">${escapeHtml(this._t('dashboard_dev_note_breast'))}</p>` : '';
      return `<div class="dev-timeline" style="margin-top:14px;">
        <div style="font-weight:600;font-size:13px;margin-bottom:8px;">${escapeHtml(this._t('dashboard_dev_title'))}</div>
        <ol style="list-style:none;margin:0;padding:0;border-left:2px solid var(--divider-color,#e5e7eb);padding-left:14px;">
          ${rows}
          <li class="dev-step dev-open" style="display:flex;gap:12px;align-items:flex-start;">
            <span aria-hidden="true" style="width:12px;height:12px;border-radius:50%;border:2px dashed var(--mc-rose-deep);flex:none;margin-top:4px;"></span>
            <span style="font-size:13px;"><strong>${escapeHtml(this._t('dashboard_dev_first_period'))}</strong>
              <span style="display:block;font-size:11px;color:var(--secondary-text-color,#5f6673);">${escapeHtml(this._t('dashboard_dev_first_period_hint'))}</span></span>
          </li>
        </ol>
        ${breastNote}
        <p class="helper" style="margin:6px 0 0;font-size:0.68rem;">${escapeHtml(this._t('dashboard_dev_disclaimer'))}</p>
      </div>`;
    }


    _renderPhaseDonut(stateObj, discreetMode) {
      if (discreetMode) return `<div class="helper">${this._t('dashboard_discreet_note')}</div>`;
      const attrs = stateObj?.attributes || {};
      const cycleDay = Number(attrs.cycle_day ?? 0) || 0;
      const cycleLength = Number(attrs.average_cycle_length ?? attrs.cycle_length_avg ?? 28) || 28;
      const currentPhase = String(attrs.current_phase ?? attrs.state ?? stateObj?.state ?? '').toLowerCase();

      const phases = [
        { id: 'menstrual',  label: 'Men',  days: Math.round(cycleLength * 0.179), color: '#E8637D' },
        { id: 'follicular', label: 'Fol',  days: Math.round(cycleLength * (0.464 - 0.179)), color: '#7C9885' },
        { id: 'ovulation',  label: 'Ov',   days: Math.max(1, Math.round(cycleLength * 0.072)), color: '#3F5A47' },
        { id: 'luteal',     label: 'Lut',  days: Math.round(cycleLength * (1 - 0.536)), color: '#6B3654' },
      ];

      // Normalize so they sum to cycleLength
      const totalDays = phases.reduce((s, p) => s + p.days, 0);
      const scale = cycleLength / (totalDays || cycleLength);
      let cumAngle = -90; // start at top
      const cx = 100; const cy = 100; const R = 80; const innerR = 50;
      const toRad = (deg) => (deg * Math.PI) / 180;

      const matchPhase = (ph) => {
        const p = ph.id;
        if (currentPhase.includes(p)) return true;
        if (p === 'menstrual' && (currentPhase.includes('period') || currentPhase.includes('bleeding'))) return true;
        if (p === 'ovulation' && currentPhase.includes('ovulat')) return true;
        return false;
      };
      const activeIdx = phases.findIndex(matchPhase);

      const slices = phases.map((ph, idx) => {
        const angleDeg = (ph.days * scale / cycleLength) * 360;
        const startAngle = cumAngle;
        cumAngle += angleDeg;
        const endAngle = cumAngle;
        const isActive = idx === activeIdx;

        const x1 = cx + R * Math.cos(toRad(startAngle));
        const y1 = cy + R * Math.sin(toRad(startAngle));
        const x2 = cx + R * Math.cos(toRad(endAngle));
        const y2 = cy + R * Math.sin(toRad(endAngle));
        const xi1 = cx + innerR * Math.cos(toRad(startAngle));
        const yi1 = cy + innerR * Math.sin(toRad(startAngle));
        const xi2 = cx + innerR * Math.cos(toRad(endAngle));
        const yi2 = cy + innerR * Math.sin(toRad(endAngle));
        const largeArc = angleDeg > 180 ? 1 : 0;

        const pathD = `M${x1.toFixed(2)},${y1.toFixed(2)} A${R},${R} 0 ${largeArc},1 ${x2.toFixed(2)},${y2.toFixed(2)} L${xi2.toFixed(2)},${yi2.toFixed(2)} A${innerR},${innerR} 0 ${largeArc},0 ${xi1.toFixed(2)},${yi1.toFixed(2)} Z`;
        const opacity = isActive ? '1' : '0.45';
        const strokeW = isActive ? '2' : '0.5';
        const strokeColor = isActive ? '#fff' : 'none';

        // Label in slice midpoint
        const midAngle = startAngle + angleDeg / 2;
        const labelR = (R + innerR) / 2;
        const lx = cx + labelR * Math.cos(toRad(midAngle));
        const ly = cy + labelR * Math.sin(toRad(midAngle));

        return `<path d="${pathD}" fill="${ph.color}" opacity="${opacity}" stroke="${strokeColor}" stroke-width="${strokeW}"/>
                <text x="${lx.toFixed(1)}" y="${(ly + 5).toFixed(1)}" text-anchor="middle" font-size="13" fill="#fff" font-weight="${isActive ? '700' : '400'}" pointer-events="none">${ph.label}</text>`;
      }).join('');

      // Center day text
      const centerLabel = cycleDay > 0
        ? `<text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="30" font-family="Fraunces, serif" font-weight="500" fill="var(--mc-rose-deep,#C43F5E)">${cycleDay}</text>
           <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#5f6673)">${escapeHtml(this._t('cycle_day')).toUpperCase()}</text>`
        : `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="13" fill="var(--secondary-text-color,#5f6673)">—</text>`;

      // Legend below
      const legendItems = phases.map((ph, idx) => {
        const isActive = idx === activeIdx;
        return `<span style="display:inline-flex;align-items:center;gap:5px;font-family:var(--mc-font-mono);font-size:0.78rem;color:${isActive ? 'var(--primary-text-color,#1f2937)' : 'var(--secondary-text-color,#5f6673)'};font-weight:${isActive ? 600 : 400}">
          <span style="display:inline-block;width:9px;height:9px;border-radius:2px;background:${ph.color};opacity:${isActive ? 1 : 0.5}"></span>${ph.label} ${ph.days}d
        </span>`;
      }).join('');

      return `
        <div class="phase-donut-wrap" role="img" aria-label="${escapeHtml(this._t('dashboard_phase_donut_title'))}">
          <svg viewBox="0 0 200 200" width="180" height="180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="flex-shrink:0;">
            <title>${escapeHtml(this._t('dashboard_phase_donut_title'))}</title>
            ${slices}
            ${centerLabel}
          </svg>
          <div class="phase-donut-legend">${legendItems}</div>
        </div>
      `;
    }

    /**
     * Fetches the complete, uncompacted symptom_history (+ product_usage) for a
     * profile via the get_full_history service — this reads directly from the
     * backend's full in-memory data, bypassing the entity attribute size-shedding
     * pipeline entirely. Used by every widget that needs more than the ~30 most
     * recent days (basal-temp chart, symptom heatmap, pain/mood trend), so they
     * all share one fetch + one cache instead of each having its own bespoke
     * workaround. Caches per profile; safe to call repeatedly, only fetches once
     * per profile per session unless explicitly invalidated.
     */
    // Days of history to load: 6 months, or what the chosen chart period needs (the service allows up to 730).
    _historyDays() {
      const range = this._prefs?.chartRange;
      return range === 'all' ? 730 : (range === '12' ? 366 : 180);
    }

    // The cached copy is up to date when it was loaded for the sensor's current state (a logged value changes it) and covers the period.
    _historyFresh(cached, stamp) {
      return !!cached && cached.stamp === stamp && cached.days >= this._historyDays();
    }

    async _fetchFullHistory(entityId, profile, stamp = null) {
      const cacheKey = profile || entityId;
      if (!cacheKey) return;
      if (this._historyFresh(this._fullHistoryCache[cacheKey], stamp) || this._fullHistoryFetching.has(cacheKey)) return;
      if (!this._hass?.connection?.sendMessagePromise) return;
      this._fullHistoryFetching.add(cacheKey);
      const days = this._historyDays();
      try {
        const payload = entityId ? { entity_id: entityId, days } : { profile, days };
        const result = await this._hass.connection.sendMessagePromise({
          type: 'call_service',
          domain: 'menstruation_cycle',
          service: 'get_full_history',
          service_data: payload,
          return_response: true,
        });
        const response = result?.response;
        if (response && Array.isArray(response.symptom_history)) {
          this._fullHistoryCache[cacheKey] = { ...response, stamp, days };
          this._historyErrors.delete(cacheKey);
          console.debug('[menstruation-cycle] Full history fetched for', cacheKey, `(${response.symptom_history.length} symptom entries)`);
        } else {
          this._historyErrors.add(cacheKey);
          console.warn('[menstruation-cycle] get_full_history returned no usable data for', cacheKey, '— raw result:', result);
          this._fullHistoryCache[cacheKey] = { symptom_history: [], product_usage: [], stamp, days };
        }
      } catch (err) {
        console.warn('[menstruation-cycle] get_full_history call failed for', cacheKey, err);
        this._historyErrors.add(cacheKey);
        this._fullHistoryCache[cacheKey] = { symptom_history: [], product_usage: [], stamp, days }; // avoid retry-looping until the state changes
      } finally {
        this._fullHistoryFetching.delete(cacheKey);
      }
      this.render();
    }

    /**
     * Returns the best available symptom_history for a profile: the full,
     * uncompacted list from _fetchFullHistory's cache if loaded, otherwise the
     * (possibly capped or entirely absent) attrs.symptom_history as an immediate
     * fallback while the full fetch is in flight. Triggers the fetch as a side
     * effect if not yet cached — safe to call from any widget's render path.
     */
    _historyKey(stateObj) {
      return stateObj?.attributes?.profile || this._selectedEntityId || null;
    }

    // Without a connection, or when the long history could not be loaded: say so, and offer to try again.
    _renderStatusBanner(stateObj) {
      if (this._hass?.connected === false) return `<div class="status-banner warn" role="alert">${escapeHtml(this._t('dashboard_offline'))}</div>`;
      const key = this._historyKey(stateObj);
      if (!key || !this._historyErrors.has(key)) return '';
      return `<div class="status-banner" role="status"><span>${escapeHtml(this._t('dashboard_history_failed'))}</span><button type="button" data-action="retry-history">${escapeHtml(this._t('dashboard_retry'))}</button></div>`;
    }

    // Thin bar under the header while the long history loads (one service call, so no real percentage: it just runs).
    _renderLoadBar(stateObj) {
      const key = this._historyKey(stateObj);
      if (this._editMode || !key || !this._fullHistoryFetching.has(key) || this._hass?.connected === false) return '';
      const label = escapeHtml(this._t('dashboard_history_loading'));
      return `<div class="load-bar" role="progressbar" aria-busy="true" aria-label="${label}" title="${label}"><span></span></div>`;
    }

    _retryHistory() {
      const key = this._historyKey(this._hass?.states?.[this._selectedEntityId]);
      if (!key) return;
      this._historyErrors.delete(key);
      delete this._fullHistoryCache[key];
      this.render();
    }

    _getFullSymptomHistory(stateObj) {
      const attrs = stateObj?.attributes || {};
      const profile = attrs.profile || null;
      const cached = profile ? this._fullHistoryCache[profile] : null;
      const stamp = stateObj?.last_updated || null;
      if (profile && !this._historyFresh(cached, stamp)) this._fetchFullHistory(this._selectedEntityId, profile, stamp); // fire-and-forget, re-renders on completion
      if (cached) return cached.symptom_history; // the older copy stays visible while the new one loads
      return Array.isArray(attrs.symptom_history) ? attrs.symptom_history : [];
    }

    /**
     * Fetches the cross-profile household summary via the get_household_summary
     * service (Runde 37, Nachtrag zu Punkt 87 - Simon wollte das im eigenen
     * Cycle-Dashboard sehen, nicht nur als Beispiel-YAML fuer ein separates
     * Lovelace-Dashboard). Uses hass.connection.sendMessagePromise directly,
     * same as _fetchFullHistory above, since hass.callService()'s
     * return_response support doesn't reliably surface response data across
     * every HA frontend version. Cached for 5 minutes - the summary covers
     * every profile at once, so it doesn't need per-render freshness.
     */
    async _fetchHouseholdSummary() {
      if (this._householdSummaryFetching) return;
      if (this._householdSummary && Date.now() - this._householdSummaryFetchedAt < 300000) return;
      if (!this._hass?.connection?.sendMessagePromise) return;
      this._householdSummaryFetching = true;
      try {
        const result = await this._hass.connection.sendMessagePromise({
          type: 'call_service',
          domain: 'menstruation_cycle',
          service: 'get_household_summary',
          service_data: {},
          return_response: true,
        });
        const response = result?.response;
        if (response && Array.isArray(response.profiles)) {
          this._householdSummary = response;
          this._householdSummaryFetchedAt = Date.now();
        }
      } catch (err) {
        console.warn('[menstruation-cycle] get_household_summary call failed', err);
      } finally {
        this._householdSummaryFetching = false;
      }
      this.render();
    }

    /**
     * Compact cross-profile stats bar shown above the profile switcher, only
     * when more than one profile is loaded and discreet mode is off (the bar
     * would otherwise defeat the point of discreet mode by showing other
     * profiles' cycle states on screen). Reads from the get_household_summary
     * cache, kicking off/refreshing the fetch as a side effect - same
     * fire-and-forget pattern as _getFullSymptomHistory above. A profile with
     * visibility_level: private already collapses to just its name server-side
     * (see get_household_summary in __init__.py), so no extra filtering is
     * needed here.
     */
    _renderHouseholdSummary(availableEntities, discreetMode) {
      const entities = Array.isArray(availableEntities) ? availableEntities : [];
      if (entities.length <= 1 || discreetMode) return '';
      this._fetchHouseholdSummary(); // fire-and-forget, re-renders on completion/staleness
      const summary = this._householdSummary;
      if (!summary) return '';
      const stateLabel = (state) => {
        const label = this._t(state);
        return label !== state ? label : state;
      };
      // Shared category bucket for both the stat-box tint and the popover tint below, so a
      // member's hover detail always echoes the color of the box it sits in instead of a
      // generic, disconnected-looking card (Nachfrage 30.09.2026: "wirkt gekuenstelt extra").
      const stateTint = (state) => ['period', 'fertile', 'pms', 'pregnant'].includes(state) ? state : 'neutral';

      // Group every profile by its raw state so each becomes a member
      // bubble INSIDE its matching category box below, instead of a
      // separate flat list underneath (Nachfrage 28.09.2026: "die Bubbles
      // mit den Namen und Zykluspunkt in die jeweilige Kaestchen ...
      // aufgeraeumter").
      const byState = {};
      (summary.profiles || []).forEach((p) => {
        const key = p.state || 'neutral';
        (byState[key] = byState[key] || []).push(p);
      });

      const memberBubble = (p) => {
        const name = escapeHtml(p.friendly_name || p.profile || '');
        const state = p.state || 'neutral';
        // cycle_day/weeks_pregnant are only present at visibility_level:
        // full (see get_household_summary in __init__.py) - status_only/
        // private profiles simply omit them, no extra check needed here.
        const point = p.cycle_day
          ? ` · ${this._t('day') || 'Tag'} ${p.cycle_day}${p.avg_cycle_length ? `/${p.avg_cycle_length}` : ''}`
          : (p.weeks_pregnant ? ` · ${this._t('week') || 'Woche'} ${Math.floor(p.weeks_pregnant)}` : '');
        // Hover detail popover (Nachfrage 29.09.2026: "wenn man ueber einen
        // Namen hovert ... grosses Bild des aktuellen Status und alle
        // Infos anzeigen die relevant sind") - built from whichever fields
        // are actually present, same fallback chain as `point` above, plus
        // days_until_next_start only alongside an active cycle_day (a
        // cycle-based prediction is only meaningful together with cycle
        // tracking, not for e.g. pregnant/pre_menarche profiles). A
        // `private` profile gets no popover at all - the box header
        // already withholds its icon for the same reason, and hovering
        // must not reveal anything a private profile chose to hide.
        const detailLines = [];
        if (p.cycle_day) {
          detailLines.push(`${this._t('day') || 'Tag'} ${p.cycle_day}${p.avg_cycle_length ? `/${p.avg_cycle_length}` : ''}`);
          if (p.days_until_next_start != null) {
            const nextStartIso = new Date(new Date(this._todayIso()).getTime() + p.days_until_next_start * 86400000).toISOString().slice(0, 10);
            const nextStartFmt = this._formatDate(nextStartIso, { day: '2-digit', month: '2-digit' });
            detailLines.push(`${p.days_until_next_start} ${this._t('dashboard_days_until_next') || 'Tage bis zur nächsten Periode'} (${nextStartFmt})`);
          }
          if (p.fertile_window_start && p.fertile_window_end) {
            const fws = this._formatDate(p.fertile_window_start, { day: '2-digit', month: '2-digit' });
            const fwe = this._formatDate(p.fertile_window_end, { day: '2-digit', month: '2-digit' });
            detailLines.push(`${this._t('dashboard_household_fertile') || 'Fruchtbar'}: ${fws}–${fwe}`);
          }
        } else if (p.weeks_pregnant) {
          detailLines.push(`${this._t('week') || 'Woche'} ${Math.floor(p.weeks_pregnant)}`);
        }
        // Wunsch 02.10.2026 ("weitere Ideen?", Idee 9): same wellness_score
        // the per-profile Zyklus-Insights widget shows, now also in the
        // household hover popover - score only, detail-popover only (not the
        // always-visible bubble text), same "full visibility only" cutoff
        // get_household_summary already applies before this field even
        // arrives on the wire.
        if (p.wellness_score !== null && p.wellness_score !== undefined) {
          detailLines.push(`${this._t('dashboard_wellness_score_tag') || 'Wellness-Score'}: ${p.wellness_score}/100`);
        }
        const detail = state === 'private' ? '' : `
          <span class="household-member-detail household-member-detail--${stateTint(state)}">
            ${this._statusIconHtml(state, 112, p)}
            <span class="household-member-detail-name">${this._avatarHtml(p, 28)}${name}</span>
            <span class="household-member-detail-state">${escapeHtml(stateLabel(state))}</span>
            ${detailLines.map((l) => `<span class="household-member-detail-line">${escapeHtml(l)}</span>`).join('')}
          </span>`;
        return `<span class="household-member" tabindex="0">${detail}${this._avatarHtml(p, 20)}<strong>${name}</strong>${point ? `<span class="household-member-point">${escapeHtml(point)}</span>` : ''}</span>`;
      };

      // "In Periode"/"Fruchtbar"/"PMS" stay fixed, always-shown boxes (even
      // at 0) exactly like before. Every OTHER state actually present among
      // the profiles - pregnant, pre_menarche, menarche, menopause,
      // postpartum, neutral, private - gets its own box too, but only when
      // at least one profile is in it (Nachfrage 28.09.2026: "noch schwanger
      // (wenn jemand schwanger ist) und Pre Menarche (wenn jemand da
      // ist)") - generalized to every state instead of hardcoding just
      // those two, so no profile is ever left without a box to sit in.
      const FIXED_STATES = ['period', 'fertile', 'pms'];
      const STATE_ORDER = ['pregnant', 'pre_menarche', 'menarche', 'menopause', 'postpartum', 'neutral', 'private'];
      const dynamicStates = Object.keys(byState)
        .filter((s) => !FIXED_STATES.includes(s))
        .sort((a, b) => {
          const ia = STATE_ORDER.indexOf(a);
          const ib = STATE_ORDER.indexOf(b);
          return (ia === -1 ? STATE_ORDER.length : ia) - (ib === -1 ? STATE_ORDER.length : ib);
        });

      const renderBox = (state, count, members) => {
        // "pregnant" keeps its own plum tint (explicitly requested); every
        // other dynamic category (pre_menarche/menarche/menopause/
        // postpartum/neutral/private) shares one calm, non-alert sand-toned
        // box instead of inventing a bespoke color per rare life stage.
        const tintClass = `household-stat--${stateTint(state)}`;
        const label = state === 'period' ? (this._t('dashboard_household_in_period') || 'In Periode')
          : state === 'fertile' ? (this._t('dashboard_household_fertile') || 'Fruchtbar')
          : state === 'pms' ? (this._t('dashboard_household_pms') || 'PMS')
          : escapeHtml(stateLabel(state));
        // No category icon for "private" - same reasoning as the per-
        // profile icon decision in the previous round: there is no real
        // state to illustrate, a generic fallback icon would add nothing.
        const icon = state === 'private' ? '' : this._statusIconHtml(state, 50);
        const bubbles = members.map(memberBubble).join('');
        return `
          <div class="household-stat ${tintClass}">
            <div class="household-stat-header">${icon}<div class="household-stat-body"><div class="household-stat-value">${count}</div><div class="household-stat-label">${label}</div></div></div>
            ${bubbles ? `<div class="household-stat-members">${bubbles}</div>` : ''}
          </div>`;
      };

      const boxes = [
        renderBox('period', summary.currently_in_period ?? 0, byState.period || []),
        renderBox('fertile', summary.currently_fertile ?? 0, byState.fertile || []),
        renderBox('pms', summary.currently_pms ?? 0, byState.pms || []),
        ...dynamicStates.map((s) => renderBox(s, byState[s].length, byState[s])),
      ].join('');

      const title = this._t('dashboard_household_title') || 'Haushalts-Übersicht';
      const synchrony = summary.household_synchrony_days;
      const synchronyLine = synchrony == null ? '' : `
          <div class="household-synchrony">${this._t('dashboard_household_synchrony') || 'Zyklus-Synchronität'}: Ø ${synchrony} ${this._t('days') || 'Tage'}</div>`;
      return `
        <section class="household-summary" aria-label="${title}">
          <div class="household-summary-title">${title}</div>
          <div class="household-counters">${boxes}</div>${synchronyLine}
          ${this._renderHouseholdTimeline(summary)}
        </section>`;
    }

    // 30-day forecast strip per profile (predicted period blocks + the
    // current fertile window) - a forward-looking complement to the
    // current-status boxes/hover-detail above. Only profiles with
    // visibility_level "full" carry predicted_cycle_starts, so this
    // silently renders nothing for the rest instead of a half-empty row.
    _renderHouseholdTimeline(summary) {
      const profiles = (summary.profiles || []).filter(
        (p) => Array.isArray(p.predicted_cycle_starts) && p.predicted_cycle_starts.length
      );
      if (!profiles.length) return '';
      const todayIso = this._todayIso();
      const addDays = (iso, n) => new Date(new Date(iso).getTime() + n * 86400000).toISOString().slice(0, 10);
      const HORIZON_DAYS = 30;

      const rows = profiles.map((p) => {
        const name = escapeHtml(p.friendly_name || p.profile || '');
        const duration = p.period_duration_days || 5;
        const periodDays = new Set();
        p.predicted_cycle_starts.forEach((start) => {
          for (let i = 0; i < duration; i++) periodDays.add(addDays(start, i));
        });
        const fertileDays = new Set();
        if (p.fertile_window_start && p.fertile_window_end) {
          for (let iso = p.fertile_window_start; iso <= p.fertile_window_end; iso = addDays(iso, 1)) {
            fertileDays.add(iso);
          }
        }
        const cells = [];
        for (let i = 0; i < HORIZON_DAYS; i++) {
          const iso = addDays(todayIso, i);
          const cls = periodDays.has(iso) ? ' household-timeline-cell--period'
            : fertileDays.has(iso) ? ' household-timeline-cell--fertile' : '';
          cells.push(`<span class="household-timeline-cell${cls}"></span>`);
        }
        return `
          <div class="household-timeline-row">
            <span class="household-timeline-label">${this._avatarHtml(p, 20)}${name}</span>
            <div class="household-timeline-bar">${cells.join('')}</div>
          </div>`;
      }).join('');

      const timelineTitle = this._t('dashboard_household_timeline_title') || 'Vorschau (30 Tage)';
      return `
        <div class="household-timeline">
          <div class="household-timeline-title">${timelineTitle}</div>
          ${rows}
        </div>`;
    }


    // Temperatures are stored in Celsius; the profile's display unit comes from the sensor attribute temperature_unit.
    _temperatureUnit(attrs) {
      return attrs?.temperature_unit === 'fahrenheit' ? '°F' : '°C';
    }

    _displayTemperature(celsius, unit, digits = 1) {
      const value = unit === '°F' ? Number(celsius) * 9 / 5 + 32 : Number(celsius);
      return String(Math.round(value * 10 ** digits) / 10 ** digits);
    }

    _renderBasalTempChart(stateObj) {
      const attrs = stateObj?.attributes || {};
      const history = this._getFullSymptomHistory(stateObj);
      const temps = history
        .filter((entry) => entry && typeof entry === 'object' && entry.date && Number.isFinite(Number(entry.basal_temp)))
        .map((entry) => ({ date: entry.date, temperature: Number(entry.basal_temp) }))
        .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));

      if (temps.length < 2) {
        return `<div class="helper">${this._t('dashboard_basal_temp_no_data')}</div>`;
      }

      const recent = temps.slice(-30);
      const values = recent.map((t) => Number(t.temperature ?? t.value ?? 0));
      const minV = Math.min(...values) - 0.1;
      const maxV = Math.max(...values) + 0.1;
      const yRange = maxV - minV || 0.5;

      // Real 3-over-6 (Roetzer rule) confirmation from the backend's NFP analysis,
      // rather than a crude "average of first 6 + 0.1" approximation — the backend
      // already implements the actual rule (baseline = lowest of preceding 6
      // readings, confirmed when 3+ consecutive readings exceed baseline + 0.2°C,
      // sustained for a following window). Falls back gracefully when no rise has
      // been confirmed yet (not enough data, or genuinely no rise this cycle).
      const nfp = attrs.nfp_analysis && typeof attrs.nfp_analysis === 'object' ? attrs.nfp_analysis : null;
      const riseConfirmed = !!nfp?.temperature_rise_detected;
      const riseDayIso = nfp?.temperature_rise_day || null;
      const coverlineTemp = Number.isFinite(Number(nfp?.coverline_temp)) ? Number(nfp.coverline_temp) : null;
      const riseIdx = riseDayIso ? recent.findIndex((t) => t.date === riseDayIso) : -1;

      const W = 620; const H = 220;
      const padL = 42; const padR = 14; const padT = 16; const padB = 28;
      const chartW = W - padL - padR;
      const chartH = H - padT - padB;

      const toX = (i) => padL + (i / (recent.length - 1 || 1)) * chartW;
      const toY = (v) => padT + chartH - ((v - minV) / yRange) * chartH;

      // Post-rise shaded band, anchored to the actual confirmed rise day (not a
      // fixed/guessed day) — only drawn once the rule has genuinely confirmed a rise.
      const postRiseBand = riseIdx >= 0
        ? `<rect x="${Math.round(toX(riseIdx))}" y="${padT}" width="${Math.round(W - padR - toX(riseIdx))}" height="${chartH}" fill="var(--mc-sage-tint,#E6EDE7)" opacity="0.7"/>`
        : '';

      // Coverline: the real confirmation threshold when the rule has fired;
      // otherwise a lighter-weight visual reference (average of the first 6
      // readings) so the chart isn't bare while still tracking enough data.
      const cover = coverlineTemp !== null
        ? coverlineTemp
        : (() => {
            const base = values.slice(0, Math.min(6, values.length));
            return base.length ? base.reduce((a, b) => a + b, 0) / base.length + 0.1 : null;
          })();
      const coverLine = cover !== null && cover >= minV && cover <= maxV
        ? `<line x1="${padL}" x2="${W - padR}" y1="${Math.round(toY(cover))}" y2="${Math.round(toY(cover))}" stroke="var(--mc-rose-deep)" stroke-width="1.4" stroke-dasharray="5 4"/>`
        : '';

      // Real gridlines (not just axis text) at 4 evenly-spaced temperature levels.
      const tempUnit = this._temperatureUnit(attrs);
      const gridSteps = 4;
      const gridLines = Array.from({ length: gridSteps }, (_, i) => minV + (i / (gridSteps - 1)) * yRange).map((v) => {
        const y = Math.round(toY(v));
        return `<line x1="${padL}" x2="${W - padR}" y1="${y}" y2="${y}" stroke="var(--divider-color,#e5e7eb)" stroke-width="1"/>
                <text x="6" y="${y + 3}" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${this._displayTemperature(v, tempUnit)}</text>`;
      }).join('');

      const pathD = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${Math.round(toX(i))},${Math.round(toY(v))}`).join(' ');

      // Temperature-jump visualization: the confirmed rise day gets a distinctly
      // larger, differently-colored marker plus a small label, instead of just
      // marking "today" like before — directly showing *where* the biphasic shift
      // was detected, not merely the most recent reading.
      const dots = values.map((v, i) => {
        const x = Math.round(toX(i));
        const y = Math.round(toY(v));
        const isRiseDay = i === riseIdx;
        return `<circle cx="${x}" cy="${y}" r="${isRiseDay ? 5 : 2.2}" fill="${isRiseDay ? 'var(--mc-sage-deep,#3F5A47)' : 'var(--mc-rose-deep)'}" stroke="${isRiseDay ? 'var(--card-background-color,#fff)' : 'none'}" stroke-width="${isRiseDay ? 1.5 : 0}"/><circle cx="${x}" cy="${y}" r="9" fill="transparent"${this._tip(recent[i].date, `${this._displayTemperature(v, tempUnit, 2)} ${tempUnit}`)}/>`;
      }).join('');

      const riseLabel = riseIdx >= 0
        ? `<text x="${Math.round(toX(riseIdx))}" y="${Math.round(toY(values[riseIdx])) - 10}" text-anchor="middle" font-size="9" font-weight="600" font-family="IBM Plex Mono, monospace" fill="var(--mc-sage-deep,#3F5A47)">↑ ${escapeHtml(this._t('dashboard_temperature_rise') || 'Temperaturanstieg')}</text>`
        : '';

      // X-axis: 5 evenly-spaced date labels across the visible window, instead of
      // just first/last.
      const labelCount = Math.min(5, recent.length);
      const labelIndices = Array.from({ length: labelCount }, (_, i) =>
        Math.round((i / (labelCount - 1 || 1)) * (recent.length - 1))
      );
      const xLabels = [...new Set(labelIndices)].map((i) => {
        const anchor = i === 0 ? 'start' : (i === recent.length - 1 ? 'end' : 'middle');
        const label = recent[i]?.date ? this._formatDate(recent[i].date, { day: '2-digit', month: '2-digit' }) : '';
        return `<text x="${Math.round(toX(i))}" y="${H - 8}" text-anchor="${anchor}" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${escapeHtml(label)}</text>`;
      }).join('');

      const daysPrefix = `${this._t('dashboard_bbt_last_days_prefix') || 'Letzte'} ${recent.length} ${this._t('days') || 'Tage'}`;
      const subtitle = riseConfirmed
        ? `${daysPrefix} · ${this._t('dashboard_bbt_subtitle_confirmed') || '3-über-6-Regel bestätigt'}`
        : `${daysPrefix} · ${this._t('dashboard_bbt_subtitle_pending') || 'noch keine 3-über-6-Bestätigung'}`;

      return `
        <div class="bbt-wrap" role="img" aria-label="${escapeHtml(this._t('dashboard_widget_basal_temp'))}">
          <p class="helper" style="margin:0 0 8px;font-size:0.72rem;">${escapeHtml(subtitle)}</p>
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="display:block;overflow:visible;">
            <title>${escapeHtml(this._t('dashboard_widget_basal_temp'))}</title>
            ${postRiseBand}
            ${gridLines}
            ${coverLine}
            <path d="${pathD}" fill="none" stroke="var(--mc-rose-deep)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            ${dots}
            ${riseLabel}
            ${xLabels}
          </svg>
        </div>
      `;
    }

    _renderSymptomHeatmap(stateObj) {
      if (!this._selectedEntityId) {
        return `<div class="helper">${this._t('dashboard_no_entity_selected')}</div>`;
      }
      const attrs = stateObj?.attributes || {};
      const statHeader = this._renderSymptomStatHeader(attrs);

      const tagName = 'menstruation-cycle-heatmap-card';
      if (typeof customElements !== 'undefined' && customElements.get(tagName)) {
        return `${statHeader}${this._renderEmbeddedCardMount('heatmap-card')}`;
      }
      // Native fallback: simple 4-week × symptom grid
      const symptomHistory = this._getFullSymptomHistory(stateObj);

      if (!symptomHistory || (Array.isArray(symptomHistory) && symptomHistory.length === 0)) {
        return `${statHeader}<div class="helper">${this._t('dashboard_pain_no_data')}</div>`;
      }

      const entries = Array.isArray(symptomHistory) ? this._inChartRange(symptomHistory, (entry) => entry?.date, 28) : [];
      if (entries.length === 0) return `${statHeader}<div class="helper">${this._t('dashboard_pain_no_data')}</div>`;

      const symptomKeys = ['bleeding', 'pain', 'mood'];

      const normalize = (v) => {
        if (!v || v === 'none') return 0;
        if (v === 'light' || v === 1) return 1;
        if (v === 'medium' || v === 2) return 2;
        if (v === 'heavy' || v === 3) return 3;
        if (typeof v === 'number') return Math.min(3, Math.round(v));
        return 1;
      };

      const rows = symptomKeys.map((key) => {
        const cells = entries.map((entry) => {
          const val = normalize(entry?.[key] ?? entry?.symptom_data?.[key]);
          const alpha = 0.1 + (val / 3) * 0.55;
          return `<td style="width:14px;height:14px;background:rgba(196,63,94,${alpha});border-radius:4px;border:1px solid var(--card-background-color,#fff);"></td>`;
        }).join('');
        return `<tr><td style="font-size:0.72rem;font-family:var(--mc-font-mono);color:var(--secondary-text-color,#5f6673);padding-right:8px;white-space:nowrap;">${escapeHtml(this._t(key))}</td>${cells}</tr>`;
      }).join('');

      return `${statHeader}<div style="overflow-x:auto;"><table style="border-collapse:separate;border-spacing:2px;"><tbody>${rows}</tbody></table></div>`;
    }

    _renderSymptomStatHeader(attrs) {
      const stats = attrs.symptom_statistics && typeof attrs.symptom_statistics === 'object' ? attrs.symptom_statistics : null;
      if (!stats || !stats.cycles_analyzed) return '';

      const tiles = [];
      if (stats.pain_frequency !== undefined && stats.pain_frequency !== null) {
        tiles.push(`<div class="kpi-item"><span class="kpi-icon" aria-hidden="true">💢</span><span class="kpi-value">${escapeHtml(stats.pain_frequency)}%</span><span class="kpi-label">${this._t('dashboard_pain_frequency') || 'Zyklen mit Schmerzen'}</span></div>`);
      }
      const topPainType = stats.common_pain_types && typeof stats.common_pain_types === 'object'
        ? Object.entries(stats.common_pain_types).sort((a, b) => b[1] - a[1])[0]
        : null;
      if (topPainType) {
        const [key, pct] = topPainType;
        const label = this._t('opt_' + key) !== ('opt_' + key) ? this._t('opt_' + key) : key;
        tiles.push(`<div class="kpi-item"><span class="kpi-icon" aria-hidden="true">🎯</span><span class="kpi-value">${escapeHtml(label)}</span><span class="kpi-label">${pct}% ${this._t('dashboard_most_common') || 'häufigste Art'}</span></div>`);
      }
      if (stats.typical_bleeding_strength) {
        const label = this._t('opt_' + stats.typical_bleeding_strength) !== ('opt_' + stats.typical_bleeding_strength)
          ? this._t('opt_' + stats.typical_bleeding_strength) : stats.typical_bleeding_strength;
        tiles.push(`<div class="kpi-item mc-rose"><span class="kpi-icon" aria-hidden="true">🩸</span><span class="kpi-value">${escapeHtml(label)}</span><span class="kpi-label">${this._t('dashboard_typical_bleeding') || 'typische Stärke'}</span></div>`);
      }
      if (stats.average_basal_temp !== undefined && stats.average_basal_temp !== null) {
        tiles.push(`<div class="kpi-item"><span class="kpi-icon" aria-hidden="true">🌡️</span><span class="kpi-value">${escapeHtml(this._displayTemperature(stats.average_basal_temp, this._temperatureUnit(attrs)))}${escapeHtml(this._temperatureUnit(attrs))}</span><span class="kpi-label">${this._t('dashboard_avg_basal_temp') || 'Ø Basaltemperatur'}</span></div>`);
      }

      if (!tiles.length) return '';
      return `<div class="kpi-strip" style="margin-bottom:10px;">${tiles.join('')}</div>`;
    }

    /**
     * Fetches compare_current_cycle (current cycle day/pain-days-so-far vs the
     * recent average) via the backend service - fully implemented since
     * 25.09.2026 but never wired into any widget until now (Wunsch 02.10.2026,
     * "weitere Ideen?", Idee 3). Same cache-plus-dedup-fetch shape as
     * _fetchHouseholdSummary above; caches per profile, including the "no
     * history yet" error case, so a profile with no cycles doesn't retry every
     * render.
     */
    async _fetchCycleComparison(profile) {
      this._cycleComparisonCache = this._cycleComparisonCache || {};
      this._cycleComparisonFetching = this._cycleComparisonFetching || new Set();
      if (this._cycleComparisonCache[profile] !== undefined || this._cycleComparisonFetching.has(profile)) return;
      if (!this._hass?.connection?.sendMessagePromise) return;
      this._cycleComparisonFetching.add(profile);
      try {
        const result = await this._hass.connection.sendMessagePromise({
          type: 'call_service',
          domain: 'menstruation_cycle',
          service: 'compare_current_cycle',
          service_data: { profile },
          return_response: true,
        });
        this._cycleComparisonCache[profile] = result?.response || null;
      } catch (err) {
        console.warn('[menstruation-cycle-dashboard-panel] compare_current_cycle failed:', err);
        this._cycleComparisonCache[profile] = null; // no history yet - avoid retry-looping
      } finally {
        this._cycleComparisonFetching.delete(profile);
      }
      this.render();
    }

    _compareCurrentCycle(stateObj) {
      const profile = stateObj?.attributes?.profile || this._activeProfile || 'default';
      this._cycleComparisonCache = this._cycleComparisonCache || {};
      const cached = this._cycleComparisonCache[profile];
      if (cached !== undefined) return cached;
      this._fetchCycleComparison(profile); // fire-and-forget, re-renders on completion
      return null;
    }

    /**
     * Fetches get_last_cycle_summary (length, period days, pain days of the
     * last completed cycle) for the "last cycle" tile. Same cache-plus-dedup
     * shape as _fetchCycleComparison; a profile with fewer than two cycle
     * starts makes the service raise, which is cached as null (no retry loop).
     */
    async _fetchLastCycleSummary(profile) {
      this._lastCycleCache = this._lastCycleCache || {};
      this._lastCycleFetching = this._lastCycleFetching || new Set();
      if (this._lastCycleCache[profile] !== undefined || this._lastCycleFetching.has(profile)) return;
      if (!this._hass?.connection?.sendMessagePromise) return;
      this._lastCycleFetching.add(profile);
      try {
        const result = await this._hass.connection.sendMessagePromise({
          type: 'call_service',
          domain: 'menstruation_cycle',
          service: 'get_last_cycle_summary',
          service_data: { profile },
          return_response: true,
        });
        this._lastCycleCache[profile] = result?.response || null;
      } catch (err) {
        console.warn('[menstruation-cycle-dashboard-panel] get_last_cycle_summary failed:', err);
        this._lastCycleCache[profile] = null;
      } finally {
        this._lastCycleFetching.delete(profile);
      }
      this.render();
    }

    _lastCycleSummary(stateObj) {
      const profile = stateObj?.attributes?.profile || this._activeProfile || 'default';
      this._lastCycleCache = this._lastCycleCache || {};
      const cached = this._lastCycleCache[profile];
      if (cached !== undefined) return cached;
      this._fetchLastCycleSummary(profile); // fire-and-forget, re-renders on completion
      return null;
    }

    /**
     * Combines two backend features that were already fully computed but had
     * no UI home: wellness_score (regularity/pain/history blended into one
     * 0-100 number, HA-Idee 6 27.09.2026) sits directly on the sensor so it
     * needs no fetch, and compare_current_cycle (see above) needs the async
     * fetch/cache helper. Reuses the anomaly-list markup/CSS from
     * _renderAnomalyInsights below instead of inventing a second insight-card
     * look (Wunsch 02.10.2026, "weitere Ideen?", Ideen 1+3).
     */
    _renderCycleInsights(stateObj) {
      const attrs = stateObj?.attributes || {};
      const wellness = attrs.wellness_score && typeof attrs.wellness_score === 'object' ? attrs.wellness_score : null;
      const comparison = this._compareCurrentCycle(stateObj);
      const lastCycle = this._lastCycleSummary(stateObj);
      const items = [];

      if (wellness && Number.isFinite(wellness.score)) {
        items.push({
          severity: wellness.score >= 50 ? 'info' : 'alert',
          tag: this._t('dashboard_wellness_score_tag') || 'Wellness-Score',
          label: `${wellness.score}/100 · ${this._t('dashboard_anomaly_consistency')} ${wellness.regularity_component}% · ${this._t('pain')} ${wellness.pain_component}% · ${this._t('dashboard_widget_cycle_history')} ${wellness.history_component}%`,
        });
      }

      if (comparison) {
        const diff = comparison.days_relative_to_average;
        const diffLabel = diff === null || diff === undefined ? '' : (diff > 0 ? ` (+${diff})` : (diff < 0 ? ` (${diff})` : ''));
        // Wunsch 02.10.2026 ("weitere Ideen?", Idee 8): compare_current_cycle
        // already returns cycles_compared (how many recent cycles the average
        // pain-days figure is based on) - surface it so the comparison doesn't
        // read as more statistically solid than it is on a new profile.
        const basisLabel = comparison.cycles_compared
          ? ` · ${(this._t('dashboard_cycle_comparison_basis') || 'basierend auf {count} Zyklen').replace('{count}', String(comparison.cycles_compared))}`
          : '';
        items.push({
          severity: 'info',
          tag: this._t('dashboard_cycle_comparison_tag') || 'Im Vergleich zum Durchschnitt',
          label: `${this._t('cycle_day')} ${comparison.current_cycle_day} / Ø ${comparison.average_cycle_length ?? '–'}${diffLabel}${basisLabel}`,
        });
        if (comparison.average_pain_days_per_cycle !== null && comparison.average_pain_days_per_cycle !== undefined) {
          items.push({
            severity: 'info',
            tag: this._t('dashboard_cycle_comparison_pain_tag') || 'Schmerztage in diesem Zyklus',
            label: `${comparison.current_pain_days} (Ø ${comparison.average_pain_days_per_cycle})`,
          });
        }
      }

      if (lastCycle && Number.isFinite(lastCycle.cycle_length)) {
        items.push({
          severity: 'info',
          tag: this._t('dashboard_last_cycle_tag'),
          label: this._t('dashboard_last_cycle_label')
            .replace('{length}', String(lastCycle.cycle_length))
            .replace('{average}', String(lastCycle.average_cycle_length ?? '–'))
            .replace('{period}', String(lastCycle.period_days ?? '–'))
            .replace('{pain}', String(lastCycle.pain_days ?? '–')),
          extra: this._renderCycleLengthBars(lastCycle.recent_cycle_lengths),
        });
      }

      const accuracy = lastCycle?.prediction_accuracy;
      if (accuracy && Number.isFinite(accuracy.mean_abs_error_days)) {
        items.push({
          severity: 'info',
          tag: this._t('dashboard_prediction_accuracy_tag'),
          label: this._t('dashboard_prediction_accuracy_label')
            .replace('{mean}', String(accuracy.mean_abs_error_days))
            .replace('{cycles}', String(accuracy.cycles))
            .replace('{within}', String(accuracy.within_2_days)),
        });
      }

      if (!items.length) {
        return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;
      }

      return `<div class="anomaly-list">
        ${items.map((ins) => `
          <div class="anomaly-item ${ins.severity}">
            <span class="anomaly-dot" aria-hidden="true"></span>
            <div class="anomaly-body">
              <span class="anomaly-tag">${escapeHtml(ins.tag)}</span>
              <p class="anomaly-text">${escapeHtml(ins.label)}</p>
              ${ins.extra || ''}
            </div>
          </div>
        `).join('')}
      </div>`;
    }

    /**
     * Mini bar chart of the latest cycle lengths (oldest first, newest bar
     * highlighted). Bars start at zero so the heights are honest; the exact
     * numbers are in the aria-label and tooltips. Needs at least two cycles.
     */
    _renderCycleLengthBars(lengths) {
      const values = Array.isArray(lengths) ? lengths.filter((n) => Number.isFinite(n) && n > 0) : [];
      if (values.length < 2) return '';
      const max = Math.max(...values);
      const label = this._t('dashboard_last_cycle_trend_label').replace('{values}', values.join(', '));
      const bars = values.map((n, i) => {
        const cls = i === values.length - 1 ? 'cycle-bar latest' : 'cycle-bar';
        return `<span class="${cls}" style="height:${Math.max(8, Math.round((n / max) * 100))}%" title="${n}"></span>`;
      }).join('');
      return `<div class="cycle-bars" role="img" aria-label="${escapeHtml(label)}">${bars}</div>`;
    }

    _renderAnomalyInsights(stateObj) {
      const attrs = stateObj?.attributes || {};
      const allStarts = Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts.slice().sort() : [];
      const cycles = [];
      for (let i = 1; i < allStarts.length; i++) {
        const len = Math.round((new Date(allStarts[i]) - new Date(allStarts[i - 1])) / 86400000);
        if (len > 10 && len < 80) cycles.push({ start: allStarts[i - 1], len });
      }

      if (cycles.length < 3) {
        return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;
      }

      const recentCycles = cycles.slice(-12);
      const recent = recentCycles.map((c) => c.len);
      const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
      const variance = recent.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / recent.length;
      const stdDev = Math.sqrt(variance);

      // Prefer the backend's cycle_statistics.cycle_regularity_percent (±3-day-window
      // based, computed over a wider history window) over a local coefficient-of-
      // variation approximation — same source used in the cycle-length chart now, so
      // both cards agree with each other.
      const cycleStats = attrs.cycle_statistics && typeof attrs.cycle_statistics === 'object' ? attrs.cycle_statistics : null;
      const cv = avg > 0 ? (stdDev / avg) * 100 : 0;
      const regularityPercent = cycleStats?.cycle_regularity_percent ?? Math.round(100 - cv);
      const isRegular = regularityPercent >= 70;
      const threshold = Math.max(5, 1.5 * stdDev);

      const insights = [];
      insights.push({
        severity: isRegular ? 'info' : 'alert',
        tag: isRegular ? this._t('severity_info') : this._t('severity_alert'),
        label: isRegular ? this._t('dashboard_anomaly_regular') : this._t('dashboard_anomaly_irregular'),
      });

      insights.push({
        severity: 'info',
        tag: this._t('severity_info'),
        label: `${this._t('dashboard_anomaly_consistency')}: ${regularityPercent}%`,
      });

      // One sentence per finding, with the date and the difference to the usual length.
      const sentence = (key, vars) => Object.entries(vars).reduce((t, [k, v]) => t.replace(`{${k}}`, String(v)), this._t(key));
      const avgText = String(Math.round(avg));
      const running = Math.round((new Date(this._todayIso()) - new Date(allStarts[allStarts.length - 1])) / 86400000);
      if (running > avg + threshold && running < 120) {
        insights.push({
          severity: 'alert',
          tag: this._t('severity_alert'),
          start: allStarts[allStarts.length - 1],
          label: sentence('dashboard_anomaly_running_long', { len: running, days: Math.round(running - avg), avg: avgText }),
        });
      }
      recentCycles.filter((c) => Math.abs(c.len - avg) > threshold).reverse().forEach((c) => {
        insights.push({
          severity: 'alert',
          tag: this._t('severity_alert'),
          start: c.start,
          label: sentence(c.len < avg ? 'dashboard_anomaly_outlier_short' : 'dashboard_anomaly_outlier_long', {
            date: this._formatDate(c.start, { day: 'numeric', month: 'short' }),
            days: Math.round(Math.abs(c.len - avg)),
            len: c.len,
            avg: avgText,
          }),
        });
      });

      return `<div class="anomaly-list">
        ${insights.slice(0, 5).map((ins) => `
          <div class="anomaly-item ${ins.severity}">
            <span class="anomaly-dot" aria-hidden="true"></span>
            <div class="anomaly-body">
              <span class="anomaly-tag">${escapeHtml(ins.tag)}</span>
              ${ins.start ? `<button type="button" class="anomaly-text anomaly-link" data-action="anomaly-compare" data-start="${escapeHtml(ins.start)}" title="${escapeHtml(this._t('dashboard_anomaly_compare'))}">${escapeHtml(ins.label)}</button>` : `<p class="anomaly-text">${escapeHtml(ins.label)}</p>`}
            </div>
          </div>
        `).join('')}
      </div>`;
    }

    _renderSymptomInsights(stateObj) {
      const attrs = stateObj?.attributes || {};
      // Wunsch 01.10.2026 ("weitere Ideen?", Idee 1): this widget is owned
      // by the very panel that lets you hide a category, so it should
      // respect that setting too - the statistics card's equivalent insight
      // list already does (same categoryVisibility, same symptom_key
      // "<category>:<value>" format from the backend).
      const categoryVisibility = this._prefs?.categoryVisibility || {};
      const insights = (Array.isArray(attrs.symptom_correlation_insights) ? attrs.symptom_correlation_insights : [])
        .filter((ins) => categoryVisibility[String(ins?.symptom_key || '').split(':')[0]] !== false);
      const reason = attrs.symptom_correlation_insights_reason;

      if (!insights.length) {
        const reasonKey = {
          insufficient_cycle_history: 'dashboard_not_enough_data',
          insufficient_logged_days: 'dashboard_not_enough_data',
          insufficient_phase_coverage: 'dashboard_not_enough_data',
          insufficient_symptom_occurrences: 'dashboard_not_enough_data',
          no_strong_insights: 'dashboard_symptom_insights_none',
          unavailable_for_pregnancy: 'dashboard_not_enough_data',
          unavailable_for_pre_menarche: 'dashboard_not_enough_data',
          unavailable_for_menopause: 'dashboard_not_enough_data',
        }[reason] || 'dashboard_not_enough_data';
        return `<div class="helper">${this._t(reasonKey)}</div>`;
      }

      // Phase keys from the backend (period/follicular/fertile_window/ovulation_day/
      // luteal/late_luteal) map onto our existing phase_* translation keys where
      // possible; symptom_key maps onto existing opt_*/bare symptom translation keys.
      const phaseKeyMap = {
        period: 'phase_menstruation',
        follicular: 'phase_follicular',
        fertile_window: 'dashboard_fertility_window',
        ovulation_day: 'dashboard_fertility_ovulation',
        luteal: 'phase_luteal',
        late_luteal: 'phase_luteal',
      };

      // symptom_key is "<category>:<value>" (e.g. "pain:headache"); the option labels are keyed by the bare value
      // ("opt_headache" or "headache"). Falls back to the bare value, never the raw "category:value".
      const labelOf = (ins) => {
        const value = String(ins.symptom_key || '').split(':').slice(1).join(':') || String(ins.symptom_key || '');
        for (const key of ['opt_' + value, value]) {
          if (this._t(key) !== key) return this._t(key);
        }
        return value;
      };

      // "Today" line: what the own log shows as more frequent in the phase the cycle is in right now
      // (cycle_phase attribute; same phase assignment as the insights themselves). Describes, never advises.
      const todayPhase = attrs.cycle_phase;
      const todayInsights = todayPhase
        ? insights.filter((ins) => ins.phase === todayPhase && ins.direction === 'more_frequent').slice(0, 3)
        : [];
      const todayHtml = todayInsights.length
        ? `<p class="helper symptom-today">${escapeHtml(this._t('dashboard_symptom_today')
          .replace('{phase}', this._t(phaseKeyMap[todayPhase] || todayPhase))
          .replace('{symptoms}', todayInsights.map(labelOf).join(', ')))}</p>`
        : '';

      const items = insights.slice(0, 4).map((ins) => {
        const symptomLabel = labelOf(ins);
        const phaseLabel = this._t(phaseKeyMap[ins.phase] || ins.phase);
        const moreFrequent = ins.direction === 'more_frequent';
        const template = moreFrequent
          ? (this._t('dashboard_symptom_insight_more') || '{symptom} ist {ratio}x häufiger in der {phase}-Phase.')
          : (this._t('dashboard_symptom_insight_less') || '{symptom} ist seltener in der {phase}-Phase ({ratio}x Basisrate).');
        const label = template
          .replace('{symptom}', symptomLabel)
          .replace('{ratio}', String(ins.ratio))
          .replace('{phase}', phaseLabel);
        const severity = ins.confidence === 'high' ? 'alert' : 'info';
        const tag = ins.confidence === 'high' ? this._t('severity_alert') : (this._t(`dashboard_confidence_${ins.confidence}`) || ins.confidence);
        return `
          <div class="anomaly-item ${severity}">
            <span class="anomaly-dot" aria-hidden="true"></span>
            <div class="anomaly-body">
              <span class="anomaly-tag">${escapeHtml(tag)}</span>
              <p class="anomaly-text">${escapeHtml(label)}</p>
            </div>
          </div>`;
      }).join('');

      return `${todayHtml}<div class="anomaly-list">${items}</div>`;
    }

    // Badges earned since this profile's card was last shown in this browser (nothing is "new" on the very first look).
    // What is stored is the current list of earned badges, never a value read back from storage.
    _freshBadges(profile, earnedKeys) {
      this._badgesFresh = this._badgesFresh || {};
      if (!(profile in this._badgesFresh)) {
        const key = `menstruation_cycle_badges_seen.${profile}`;
        let seen = null;
        try {
          seen = safeJsonParse(localStorage.getItem(key));
        } catch (_error) {
          seen = null;
        }
        this._badgesFresh[profile] = Array.isArray(seen) ? earnedKeys.filter((badge) => !seen.includes(badge)) : [];
        try {
          localStorage.setItem(key, JSON.stringify(earnedKeys));
        } catch (_error) {
          // no storage: nothing is new next time either
        }
      }
      return this._badgesFresh[profile];
    }

    _renderProgressBadges(stateObj) {
      const attrs = stateObj?.attributes || {};
      const badges = Array.isArray(attrs.progress_badges) ? attrs.progress_badges : [];
      if (!badges.length) {
        return `<div class="helper">${this._t('dashboard_not_enough_data')}</div>`;
      }

      // Fixed v1 badge set, in a stable, calm display order — matches badges.py.
      const badgeLabels = {
        first_entry: 'badge_first_entry',
        cycles_3_logged: 'badge_cycles_3',
        cycles_6_logged: 'badge_cycles_6',
        cycles_12_logged: 'badge_cycles_12',
        consistent_logging_30d: 'badge_consistent_logging',
        pattern_emerging: 'badge_pattern_emerging',
        symptom_variety: 'badge_symptom_variety',
        nfp_confirmed_ovulation: 'badge_nfp_confirmed_ovulation',
        insights_unlocked: 'badge_insights_unlocked',
        temperature_tracker: 'badge_temperature_tracker',
        doctor_report_exported: 'badge_doctor_report_exported',
        profile_personalized: 'badge_profile_personalized',
        first_sign_logged: 'badge_first_sign_logged',
        signs_explored: 'badge_signs_explored',
        // Wunsch 02.10.2026 ("weitere Ideen?", Idee 10): v3 badge, same
        // badgeLabels pattern as every badge above - nothing else in this
        // function needs to change for a new badge to show up.
        wellness_thriving: 'badge_wellness_thriving',
      };
      const byKey = {};
      badges.forEach((b) => { if (b && b.key) byKey[b.key] = b; });
      // Teen design: earned badges are stickers; those earned since the card was last seen get a "New!" tag and pop in once.
      const teen = this._teen();
      const fresh = teen ? this._freshBadges(this._activeProfile, Object.keys(badgeLabels).filter((key) => byKey[key]?.state === 'earned')) : [];
      this._badgesPopped = this._badgesPopped || new Set();

      const items = Object.keys(badgeLabels).map((key) => {
        const badge = byKey[key];
        if (!badge) return '';
        const label = this._t(badgeLabels[key]);
        const earned = badge.state === 'earned';
        const inProgress = badge.state === 'in_progress';
        let detail = '';
        if (earned && badge.earned_at) {
          detail = `${this._t('dashboard_badge_earned_on') || 'Erreicht am'} ${escapeHtml(this._formatDate(badge.earned_at))}`;
        } else if (inProgress && badge.progress_target) {
          detail = `${escapeHtml(badge.progress_value)} / ${escapeHtml(badge.progress_target)}`;
        }
        const isNew = fresh.includes(key);
        const pop = isNew && !this._badgesPopped.has(key);
        if (pop) this._badgesPopped.add(key);
        const mark = teen && earned
          ? `<div class="badge-sticker${pop ? ' pop' : ''}" aria-hidden="true">${TEEN_BADGE_STICKERS[key] || '⭐'}</div>`
          : `<div style="width:20px;height:20px;border-radius:6px;flex:none;display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;background:${earned ? 'var(--mc-sage)' : 'transparent'};border:${earned ? 'none' : '1.5px solid var(--divider-color,#d1d5db)'};">${earned ? '✓' : ''}</div>`;
        return `<div style="display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:14px;background:var(--mc-sand);border:1px solid var(--divider-color,#e5e7eb);margin-bottom:8px;">
          ${mark}
          <div style="flex:1;">
            <div style="font-size:13px;${earned ? '' : 'color:var(--secondary-text-color,#5f6673);'}">${escapeHtml(label)}${isNew ? ` <span class="badge-new">${escapeHtml(this._t('dashboard_badge_new'))}</span>` : ''}</div>
            ${detail ? `<div style="font-family:var(--mc-font-mono);font-size:10px;color:var(--secondary-text-color,#5f6673);margin-top:2px;">${detail}</div>` : ''}
          </div>
        </div>`;
      }).join('');

      return `<div>${items}</div>`;
    }

    // ---- Pain strength in the card "Today": one tap on 0 to 10, a second tap on the same number clears it. ----
    _recentPain(stateObj) {
      if (!stateObj || NON_CYCLE_STATES.includes(String(stateObj.state || ''))) return [];
      const since = new Date();
      since.setDate(since.getDate() - 14);
      const sinceIso = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}-${String(since.getDate()).padStart(2, '0')}`;
      const today = this._todayIso();
      const hasPain = (entry) => Number.isInteger(entry?.pain_intensity)
        || (Array.isArray(entry?.pain) ? entry.pain.some((v) => v && v !== 'none') : (typeof entry?.pain === 'string' && entry.pain !== '' && entry.pain !== 'none'));
      return this._getFullSymptomHistory(stateObj).filter((entry) => entry && entry.date >= sinceIso && entry.date <= today && hasPain(entry));
    }

    // Offered while the period runs and for two weeks after the last day with pain; not when the category "Pain" is hidden.
    _renderPainAction(stateObj, discreetMode) {
      if (discreetMode || !stateObj || NON_CYCLE_STATES.includes(String(stateObj.state || ''))) return '';
      if (this._prefs?.categoryVisibility?.pain === false) return '';
      const running = String(stateObj.state || '') === 'period' || stateObj.attributes?.current_bleeding_block?.is_active === true;
      const recent = this._recentPain(stateObj);
      if (!running && !recent.length) return '';
      const current = recent.find((entry) => entry.date === this._todayIso())?.pain_intensity;
      const label = this._t('dashboard_pain_today');
      const buttons = Array.from({ length: 11 }, (_, n) => `<button type="button" data-action="pain-set" data-value="${n}" aria-pressed="${current === n}" aria-label="${escapeHtml(label)} ${n}">${n}</button>`).join('');
      return `<div class="today-row${Number.isInteger(current) ? ' done' : ''}" role="group" aria-label="${escapeHtml(this._t('pain_intensity_label'))}">
        <span class="today-label">${escapeHtml(label)}</span>
        <div class="pain-scale">${buttons}</div>
      </div>`;
    }

    async _savePainIntensity(value) {
      if (!this._hass || !this._selectedEntityId || !Number.isInteger(value) || value < 0 || value > 10) return;
      const stateObj = this._hass.states?.[this._selectedEntityId];
      const attrs = stateObj?.attributes || {};
      const today = this._todayIso();
      const current = this._recentPain(stateObj).find((entry) => entry.date === today)?.pain_intensity;
      const next = current === value ? null : value;
      try {
        await this._hass.callService('menstruation_cycle', 'add_symptom', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          date: today,
          symptom_data: { pain_intensity: next },
        });
        this._message = this._t('dashboard_quick_log_saved') || 'Gespeichert.';
        clearTimeout(this._quickLogUndoTimer);
        this._quickLogUndo = { entityId: this._selectedEntityId, date: today, previous: { pain_intensity: Number.isInteger(current) ? current : null } };
        this._quickLogUndoTimer = setTimeout(() => {
          this._quickLogUndo = null;
          this.render();
        }, 8000);
      } catch (error) {
        this._message = (error && error.message) || this._t('dashboard_period_action_error');
      }
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    // "Like yesterday" in the card "Today": one tap logs yesterday's how-I-feel entries for today. Only entries that
    // describe the day (pain, bleeding, mood, discharge, energy, ...); never the pill, LH tests, intercourse,
    // medication, temperature or appointments, because those are facts of one day and are saved without a second look.
    // Offered while nothing of that kind is logged for today yet; the undo toast takes it back again.
    _copyYesterdayData(stateObj) {
      const entries = this._getFullSymptomHistory(stateObj) || [];
      const visibility = this._prefs?.categoryVisibility || {};
      const pick = (iso) => {
        const entry = entries.find((item) => item?.date === iso);
        const flat = entry && typeof entry === 'object' ? { ...entry, ...(entry.symptom_data && typeof entry.symptom_data === 'object' ? entry.symptom_data : {}) } : {};
        return Object.fromEntries(Object.entries(flat).filter(([key, value]) => COPY_YESTERDAY_KEYS.includes(key) && visibility[key] !== false
          && value !== null && value !== undefined && value !== '' && !(Array.isArray(value) && !value.length)));
      };
      const today = this._todayIso();
      const data = pick(addDaysIso(today, -1));
      return Object.keys(data).length && !Object.keys(pick(today)).length ? data : null;
    }

    _renderCopyYesterday(stateObj, discreetMode) {
      if (discreetMode || !stateObj || NON_CYCLE_STATES.includes(String(stateObj.state || ''))) return '';
      const data = this._copyYesterdayData(stateObj);
      if (!data) return '';
      const label = this._t('dashboard_copy_yesterday');
      return `<div class="today-row"><span class="today-label">${escapeHtml(label)}</span><button type="button" data-action="copy-yesterday">${escapeHtml(this._t('dashboard_copy_yesterday_button').replace('{n}', String(Object.keys(data).length)))}</button></div>`;
    }

    async _copyYesterday() {
      const stateObj = this._selectedEntityId ? this._hass?.states?.[this._selectedEntityId] : null;
      const data = stateObj ? this._copyYesterdayData(stateObj) : null;
      if (!data || !this._hass?.callService) return;
      const attrs = stateObj.attributes || {};
      const today = this._todayIso();
      try {
        await this._hass.callService('menstruation_cycle', 'add_symptom', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          date: today,
          symptom_data: data,
        });
        this._message = this._t('dashboard_copy_yesterday_done');
        clearTimeout(this._quickLogUndoTimer);
        // nothing of these was logged today, so taking it back means clearing the same fields
        this._quickLogUndo = { entityId: this._selectedEntityId, date: today, previous: Object.fromEntries(Object.keys(data).map((key) => [key, null])) };
        this._quickLogUndoTimer = setTimeout(() => {
          this._quickLogUndo = null;
          this.render();
        }, 8000);
      } catch (error) {
        this._message = (error && error.message) || this._t('dashboard_quick_log_failed');
      }
      this.render();
    }

    // ---- Widget "Next 7 days": what the sensor already knows about the coming week, in one list. ----
    _weekAheadItems(stateObj) {
      const attrs = stateObj?.attributes || {};
      const today = this._todayIso();
      const addDays = addDaysIso;
      const last = addDays(today, 6);
      const items = [];
      const iso = (value) => (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : null);
      const range = (key, from, to) => {
        from = iso(from);
        to = iso(to) || from;
        if (from && to >= today && from <= last) items.push({ key, from, to });
      };
      const forecast = attrs.period_forecast || {};
      const running = String(stateObj?.state || '') === 'period';
      if (!running) range('period', forecast.window_start || attrs.next_predicted_start, forecast.window_end);
      const fertility = attrs.fertility_forecast && typeof attrs.fertility_forecast === 'object' ? attrs.fertility_forecast : {};
      range('fertile', fertility.fertile_window_start ?? attrs.fertile_window_start, fertility.fertile_window_end ?? attrs.fertile_window_end);
      range('ovulation', fertility.ovulation_estimate ?? attrs.ovulation_day, null);
      const pill = attrs.pill_pack;
      if (pill && !pill.new_pack && Number.isInteger(pill.position) && Number.isInteger(pill.active)) {
        if (!pill.in_pause && pill.pause > 0) range('pill_pause', addDays(today, pill.active + 1 - pill.position), null);
        range('pill_new', addDays(today, 29 - pill.position), null);
      }
      const contraception = attrs.contraception_status;
      const due = iso(contraception?.renewal_due_date);
      if (due && due <= last && (contraception.renewal_reminder_due === true || due >= today)) items.push({ key: 'renewal', from: due, to: due });
      const day = (item) => (item.from < today ? today : item.from); // what has begun counts as today
      return items.sort((a, b) => (day(a) < day(b) ? -1 : (day(a) > day(b) ? 1 : 0)));
    }

    _renderWeekAhead(stateObj) {
      if (NON_CYCLE_STATES.includes(String(stateObj?.state || ''))) return '';
      const items = this._weekAheadItems(stateObj);
      if (!items.length) return `<div class="helper">${escapeHtml(this._t('dashboard_week_nothing'))}</div>`;
      const lang = this._lang || 'en';
      const at = (iso) => new Date(`${iso}T12:00:00`);
      const dayFormat = new Intl.DateTimeFormat(lang, { weekday: 'short', day: 'numeric', month: 'short' });
      const relative = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
      const today = this._todayIso();
      const rows = items.map((item) => {
        const when = item.to > item.from && typeof dayFormat.formatRange === 'function' ? dayFormat.formatRange(at(item.from), at(item.to)) : dayFormat.format(at(item.from));
        const start = item.from < today ? today : item.from;
        const days = Math.round((at(start) - at(today)) / 86400000);
        return `<li class="week-item week-${item.key}"><span class="week-dot" aria-hidden="true"></span><span class="week-label">${escapeHtml(this._t(`dashboard_week_${item.key}`))}</span><span class="week-when"><strong>${escapeHtml(when)}</strong> <span class="week-rel">${escapeHtml(relative.format(days, 'day'))}</span></span></li>`;
      }).join('');
      return `<ul class="week-list">${rows}</ul>`;
    }

    // ---- Widget "Search history": days with entries, filtered by text, category and period. ----
    _optionLabel(value) {
      const key = window.MenstruationFunctions ? window.MenstruationFunctions.normalizeOptionKey(value) : String(value);
      const prefixed = this._t(`opt_${key}`);
      return prefixed !== `opt_${key}` ? prefixed : (this._t(key) !== key ? this._t(key) : String(value));
    }

    _searchCategories(stateObj) {
      if (!window.MenstruationFunctions) return [];
      const mode = this._resolveContentMode(stateObj);
      const hidden = this._prefs?.categoryVisibility || {};
      return window.MenstruationFunctions.getSymptomConfig(mode, mode === 'pregnancy')
        .filter((cat) => !cat.hiddenInModal && hidden[cat.key] !== false)
        .map((cat) => {
          const prefixed = this._t(`cat_${cat.key}`);
          return { key: cat.key, label: prefixed !== `cat_${cat.key}` ? prefixed : this._t(cat.key) };
        });
    }

    // The logged values of one day as chips ({category, text}): categories, pain strength, basal temperature.
    _dayChips(entry, categories, unit) {
      const chips = [];
      if (!entry) return chips;
      categories.forEach((cat) => {
        const raw = entry[cat.key] ?? entry.symptom_data?.[cat.key];
        const values = (Array.isArray(raw) ? raw : [raw]).filter((v) => v !== undefined && v !== null && v !== '' && v !== 'none');
        if (values.length) {
          const parts = values.map((v) => this._optionLabel(v));
          chips.push({ category: cat.key, label: cat.label, parts, text: `${cat.label}: ${parts.join(', ')}` });
        }
      });
      const strength = entry.pain_intensity ?? entry.symptom_data?.pain_intensity;
      if (Number.isInteger(strength) && this._prefs?.categoryVisibility?.pain !== false) chips.push({ category: 'pain', strength: true, text: this._t('dashboard_hs_pain').replace('{n}', String(strength)) });
      const temp = entry.basal_temp ?? entry.symptom_data?.basal_temp;
      if (temp != null && temp !== '') chips.push({ category: 'basal_temp', text: `${this._displayTemperature(temp, unit, 2)} ${unit}` });
      return chips;
    }

    // ---- Widget "This cycle day before": what was logged on the same cycle day in the earlier cycles. ----
    _cycleDayEarlierRows(stateObj) {
      const attrs = stateObj?.attributes || {};
      const day = Number(attrs.cycle_day) || 0;
      const today = this._todayIso();
      const past = (Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts : []).filter((value) => typeof value === 'string').sort().filter((value) => value <= today);
      if (day < 1 || past.length < 2) return [];
      const history = this._getFullSymptomHistory(stateObj);
      const byDate = new Map((Array.isArray(history) ? history : []).filter((entry) => entry?.date).map((entry) => [entry.date, entry]));
      const categories = this._searchCategories(stateObj);
      const unit = this._temperatureUnit(attrs);
      const rows = [];
      // past.at(-1) is the running cycle; every earlier cycle counts if it lasted that many days
      for (let i = past.length - 2; i >= 0 && rows.length < 6; i -= 1) {
        const date = addDaysIso(past[i], day - 1);
        if (date >= past[i + 1]) continue;
        rows.push({ start: past[i], date, chips: this._dayChips(byDate.get(date), categories, unit) });
      }
      return rows;
    }

    _renderCycleDayEarlier(stateObj) {
      if (NON_CYCLE_STATES.includes(String(stateObj?.state || ''))) return '';
      const rows = this._cycleDayEarlierRows(stateObj);
      if (!rows.length) return `<div class="helper">${escapeHtml(this._t('dashboard_cde_empty'))}</div>`;
      const day = Number(stateObj.attributes.cycle_day);
      const dayFormat = new Intl.DateTimeFormat(this._lang || 'en', { day: 'numeric', month: 'short', year: 'numeric' });
      const at = (iso) => dayFormat.format(new Date(`${iso}T12:00:00`));
      const logged = rows.filter((row) => row.chips.length);
      if (!logged.length) return `<div class="helper">${escapeHtml(this._t('dashboard_cde_none'))}</div>`;
      // the value that came back most often (in at least two cycles) as one sentence on top
      const counts = new Map();
      logged.forEach((row) => new Set(row.chips.filter((chip) => chip.category !== 'basal_temp').map((chip) => chip.text)).forEach((text) => counts.set(text, (counts.get(text) || 0) + 1)));
      const top = [...counts.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1])[0];
      const summary = top
        ? this._t('dashboard_cde_common').replace('{day}', String(day)).replace('{text}', top[0]).replace('{n}', String(top[1])).replace('{total}', String(rows.length))
        : this._t('dashboard_cde_title').replace('{day}', String(day));
      const list = rows.map((row) => `<li class="cde-row"><span class="cde-when">${escapeHtml(this._t('dashboard_cde_row').replace('{date}', at(row.start)))}</span>${row.chips.length
        ? `<span class="hs-chips">${row.chips.map((chip) => `<span class="hs-chip">${escapeHtml(chip.text)}</span>`).join('')}</span>`
        : `<span class="cde-none">${escapeHtml(this._t('dashboard_cde_nothing'))}</span>`}</li>`).join('');
      return `<p class="helper cde-summary">${escapeHtml(summary)}</p><ul class="cde-list">${list}</ul>`;
    }

    // ---- Widget "Week in review": the last seven days in three lines. ----
    // What was logged on the given days: days with entries, pain strengths and the most frequent values.
    _daySummary(stateObj, days) {
      const history = this._getFullSymptomHistory(stateObj);
      const byDate = new Map((Array.isArray(history) ? history : []).filter((entry) => entry?.date).map((entry) => [entry.date, entry]));
      const categories = this._searchCategories(stateObj);
      const unit = this._temperatureUnit(stateObj?.attributes || {});
      const strengths = [];
      const counts = new Map();
      const perDay = days.map((date) => {
        const entry = byDate.get(date);
        const chips = this._dayChips(entry, categories, unit);
        const strength = entry?.pain_intensity ?? entry?.symptom_data?.pain_intensity;
        if (Number.isInteger(strength) && this._prefs?.categoryVisibility?.pain !== false) strengths.push(strength);
        chips.filter((chip) => chip.parts).forEach((chip) => chip.parts.forEach((part) => counts.set(`${chip.label}: ${part}`, (counts.get(`${chip.label}: ${part}`) || 0) + 1)));
        return { date, logged: chips.length > 0 };
      });
      const common = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
      return { perDay, strengths, common, loggedDays: perDay.filter((day) => day.logged).length };
    }

    _weekReviewData(stateObj) {
      const today = this._todayIso();
      return this._daySummary(stateObj, Array.from({ length: 7 }, (_, i) => addDaysIso(today, i - 6)));
    }

    // label/value pairs of the week review: shown in the card and shared as text
    _weekReviewRows(data) {
      const rows = [[this._t('dashboard_wr_days'), this._t('dashboard_wr_days_value').replace('{n}', String(data.loggedDays))]];
      if (data.strengths.length) {
        const avg = (data.strengths.reduce((sum, value) => sum + value, 0) / data.strengths.length).toLocaleString(this._lang || 'en', { maximumFractionDigits: 1 });
        rows.push([this._t('dashboard_wr_pain'), this._t('dashboard_wr_pain_value').replace('{avg}', avg).replace('{max}', String(Math.max(...data.strengths)))]);
      }
      if (data.common.length) rows.push([this._t('dashboard_wr_common'), data.common.map(([text, n]) => (n > 1 ? `${text} (${n}×)` : text)).join(', ')]);
      return rows;
    }

    // Looking back: for each recent cycle the day the period was predicted (from the history before it) next to the
    // day it really came. Data: prediction_accuracy of get_last_cycle_summary (diff > 0: later than predicted).
    _renderPredictionCheck(stateObj) {
      const accuracy = this._lastCycleSummary(stateObj)?.prediction_accuracy;
      const errors = Array.isArray(accuracy?.errors) ? accuracy.errors.filter((item) => item && typeof item.actual === 'string' && Number.isFinite(item.diff)) : [];
      if (!errors.length) return `<div class="helper">${escapeHtml(this._t('dashboard_pc_none'))}</div>`;
      const at = new Intl.DateTimeFormat(this._lang || 'en', { day: 'numeric', month: 'short', year: '2-digit' });
      const scale = Math.max(7, ...errors.map((item) => Math.abs(item.diff)));
      const text = (diff) => (diff === 0 ? this._t('dashboard_pc_on_time') : this._t(diff > 0 ? 'dashboard_pc_late' : 'dashboard_pc_early').replace('{n}', String(Math.abs(diff))));
      const rows = errors.slice().reverse().map((item) => {
        const width = Math.round((Math.abs(item.diff) / scale) * 50);
        const side = item.diff < 0 ? `right: 50%; width: ${width}%;` : `left: 50%; width: ${width}%;`;
        return `<li class="pc-row"><span class="pc-date">${escapeHtml(at.format(new Date(`${item.actual}T12:00:00`)))}</span><span class="pc-track" aria-hidden="true"><span class="pc-bar${Math.abs(item.diff) <= 2 ? ' ok' : ''}" style="${side}"></span></span><span class="pc-text">${escapeHtml(text(item.diff))}</span></li>`;
      }).join('');
      const summary = this._t('dashboard_pc_summary').replace('{mean}', String(accuracy.mean_abs_error_days)).replace('{within}', String(accuracy.within_2_days)).replace('{cycles}', String(accuracy.cycles));
      return `<ul class="pc-list">${rows}</ul><div class="helper">${escapeHtml(summary)}</div>`;
    }

    _renderWeekReview(stateObj) {
      const data = this._weekReviewData(stateObj);
      if (!data.loggedDays) return `<div class="helper">${escapeHtml(this._t('dashboard_wr_none'))}</div>`;
      const weekday = new Intl.DateTimeFormat(this._lang || 'en', { weekday: 'narrow' });
      const strip = data.perDay.map((day) => `<span class="wr-day${day.logged ? ' on' : ''}">${escapeHtml(weekday.format(new Date(`${day.date}T12:00:00`)))}</span>`).join('');
      const rows = this._weekReviewRows(data).map(([label, value]) => `<li><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></li>`);
      return `<div class="wr-strip" role="img" aria-label="${escapeHtml(this._t('dashboard_wr_days_value').replace('{n}', String(data.loggedDays)))}">${strip}</div><ul class="wr-list">${rows.join('')}</ul>
        <button type="button" class="wr-share" data-action="week-share">${escapeHtml(this._t('dashboard_wr_share'))}</button>`;
    }

    // Native share sheet where the browser has one, the clipboard otherwise.
    async _shareWeekReview() {
      const stateObj = this._selectedEntityId ? (this._hass?.states?.[this._selectedEntityId] || null) : null;
      const data = this._weekReviewData(stateObj);
      const text = [this._t('dashboard_widget_week_review'), ...this._weekReviewRows(data).map(([label, value]) => `${label}: ${value}`)].join('\n');
      try {
        if (navigator.share) await navigator.share({ text });
        else {
          await navigator.clipboard.writeText(text);
          this._message = this._t('dashboard_wr_copied');
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
        this._message = this._t('dashboard_wr_copy_failed');
      }
      this.render();
    }

    // One tooltip for every chart: the point or bar carries `data-tip`, hovering (mouse) or tapping (touch) shows it.
    _tip(date, text) {
      const day = date ? new Intl.DateTimeFormat(this._lang || 'en', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${String(date).slice(0, 10)}T12:00:00`)) : '';
      return ` data-tip="${escapeHtml(day ? `${day} · ${text}` : text)}"`;
    }

    _handleTip(event) {
      const root = this.shadowRoot;
      const el = event.type === 'pointerout' ? null : event.target?.closest?.('[data-tip]');
      if (event.type === 'pointerout' && event.pointerType === 'touch') return; // a tap keeps its tip until the next tap
      let tip = root.querySelector('.mc-tip');
      if (!el) {
        tip?.remove();
        return;
      }
      if (!tip) {
        tip = document.createElement('div');
        tip.className = 'mc-tip';
        tip.setAttribute('role', 'tooltip');
        root.appendChild(tip);
      }
      tip.textContent = el.dataset.tip;
      const box = el.getBoundingClientRect();
      const above = box.top > 48;
      tip.style.left = `${Math.min(Math.max(box.left + box.width / 2, 90), window.innerWidth - 90)}px`;
      tip.style.top = `${above ? box.top - 8 : box.bottom + 8}px`;
      tip.style.transform = above ? 'translate(-50%, -100%)' : 'translate(-50%, 0)';
    }

    // ---- Widget "Compare cycles": two cycles side by side. ----
    _compareCycles(stateObj) {
      const today = this._todayIso();
      const past = (Array.isArray(stateObj?.attributes?.grouped_starts) ? stateObj.attributes.grouped_starts : []).filter((value) => typeof value === 'string' && value <= today).sort();
      // newest first; the last one is still running and ends today
      return past.map((start, i) => {
        const running = i === past.length - 1;
        const end = running ? addDaysIso(today, 1) : past[i + 1];
        return { start, end, running, length: Math.round((new Date(`${end}T12:00:00`) - new Date(`${start}T12:00:00`)) / 86400000) };
      }).reverse();
    }

    // A finding about one cycle opens the comparison with the cycle before it (the one after it for the oldest).
    _compareWithPrevious(start) {
      const stateObj = this._selectedEntityId ? (this._hass?.states?.[this._selectedEntityId] || null) : null;
      const cycles = this._compareCycles(stateObj);
      const index = cycles.findIndex((cycle) => cycle.start === start);
      if (index < 0) return;
      this._loadCompare();
      this._compare.a = start;
      this._compare.b = (cycles[index + 1] || cycles[index - 1] || {}).start || '';
      this._saveCompare();
      this._message = '';
      this.render();
      const card = this.shadowRoot?.querySelector?.('[data-card="cycle_compare"]');
      if (card) card.scrollIntoView?.({ block: 'start', behavior: this._prefs?.animations === false ? 'auto' : 'smooth' });
      else {
        this._message = this._t('dashboard_anomaly_compare_hidden');
        this.render();
      }
    }

    // The choice (two cycles, curve) is remembered per profile in this browser, one entry each.
    // Only checked values are taken over from storage, and what is saved is never a stored value written back.
    _compareKey() {
      return `menstruation_cycle_compare.${this._activeProfile}`;
    }

    _loadCompare() {
      if (this._compareProfile === this._activeProfile) return;
      this._compareProfile = this._activeProfile;
      let saved = null;
      try {
        saved = safeJsonParse(localStorage.getItem(this._compareKey()));
      } catch (_error) {
        saved = null;
      }
      const day = (value) => (typeof value === 'string' ? (value.match(/^\d{4}-\d{2}-\d{2}$/) || [''])[0] : '');
      this._compare = { a: day(saved?.a), b: day(saved?.b), metric: ['temp', 'pain'].find((key) => key === saved?.metric) || '', valuesOnly: saved?.valuesOnly === true };
    }

    _saveCompare() {
      const { a, b, metric, valuesOnly } = this._compare;
      try {
        localStorage.setItem(this._compareKey(), JSON.stringify({ a, b, metric, valuesOnly }));
      } catch (_error) {
        // no storage: the choice just lasts for this session
      }
    }

    // The value of the curve for one logged day: pain strength (0 to 10) or temperature, null when not logged.
    _compareRead(entry, metric) {
      if (metric === 'pain') {
        const value = entry?.pain_intensity ?? entry?.symptom_data?.pain_intensity;
        return Number.isInteger(value) ? value : null;
      }
      const value = entry?.basal_temp ?? entry?.symptom_data?.basal_temp;
      return value !== undefined && value !== null && value !== '' && Number.isFinite(Number(value)) ? Number(value) : null;
    }

    // Temperature or pain strength of two cycles over the cycle day.
    _renderCompareChart(stateObj, cycleA, cycleB, metric, dateLabel, allCycles = []) {
      const history = this._getFullSymptomHistory(stateObj);
      const byDate = new Map((Array.isArray(history) ? history : []).filter((entry) => entry?.date).map((entry) => [entry.date, entry]));
      const unit = this._temperatureUnit(stateObj?.attributes || {});
      const read = (entry) => this._compareRead(entry, metric);
      const pointsOf = (cycle) => Array.from({ length: cycle.length }, (_, i) => {
        const date = addDaysIso(cycle.start, i);
        return { day: i + 1, date, value: read(byDate.get(date)) };
      }).filter((point) => point.value !== null);
      const series = [cycleA, cycleB].map(pointsOf);
      // mean of all cycles per cycle day (only days with a value in at least two cycles; pointless with just two cycles)
      const byDay = new Map();
      if (allCycles.length >= 3) allCycles.forEach((cycle) => pointsOf(cycle).forEach((point) => byDay.set(point.day, [...(byDay.get(point.day) || []), point.value])));
      const average = [...byDay].filter(([, list]) => list.length >= 2).sort((a, b) => a[0] - b[0]).map(([day, list]) => ({ day, value: list.reduce((x, y) => x + y, 0) / list.length }));
      // first positive LH test of each shown cycle
      const lhDays = [cycleA, cycleB].map((cycle) => {
        for (let i = 0; i < cycle.length; i += 1) {
          const date = addDaysIso(cycle.start, i);
          const tests = byDate.get(date)?.test;
          if (Array.isArray(tests) && tests.includes('positive_ovulation')) return { day: i + 1, date };
        }
        return null;
      });
      if (series.flat().length < 2) return `<div class="helper">${escapeHtml(this._t('dashboard_cc_chart_none'))}</div>`;
      // bleeding days of the two cycles (the sensor keeps the last six bleeding blocks), drawn as strips under the curve
      const bleeding = new Set((Array.isArray(stateObj?.attributes?.bleeding_blocks) ? stateObj.attributes.bleeding_blocks : []).flat());
      const bleedingDays = [cycleA, cycleB].map((cycle) => Array.from({ length: cycle.length }, (_, i) => i + 1).filter((day) => bleeding.has(addDaysIso(cycle.start, day - 1))));
      // Estimated fertile days and ovulation (calendar method: ovulation 14 days before the next period, fertile = the five days before it and that day).
      // A running cycle needs the predicted start of the next one; without it (or for a very short cycle) there is nothing to estimate.
      const nextStart = stateObj?.attributes?.next_predicted_start;
      // Measured is better than estimated, and the strip is drawn solid. A confirmed temperature rise (sensor attribute, as in the model's
      // strict mode: ovulation on the rise day) beats a positive LH test (ovulation the day after the test).
      const riseDays = stateObj?.attributes?.temperature_rise_days;
      const riseDay = (cycle) => {
        const iso = riseDays && typeof riseDays === 'object' ? riseDays[cycle.start] : null;
        const day = iso ? Math.round((new Date(`${iso}T12:00:00`) - new Date(`${cycle.start}T12:00:00`)) / 86400000) + 1 : 0;
        return day >= 1 && day <= cycle.length ? day : 0;
      };
      const phaseDays = [cycleA, cycleB].map((cycle, i) => {
        const byTemperature = riseDay(cycle);
        if (byTemperature || lhDays[i]) {
          const ovulation = byTemperature || lhDays[i].day + 1;
          return { ovulation: ovulation <= cycle.length ? ovulation : 0, measured: true, by: byTemperature ? 'temp' : 'lh', fertile: [ovulation - 5, ovulation - 4, ovulation - 3, ovulation - 2, ovulation - 1].filter((day) => day >= 1) };
        }
        const end = cycle.running ? nextStart : cycle.end;
        const length = end ? Math.round((new Date(`${end}T12:00:00`) - new Date(`${cycle.start}T12:00:00`)) / 86400000) : 0;
        const ovulation = length - 13;
        return ovulation >= 6 ? { ovulation, fertile: [ovulation - 5, ovulation - 4, ovulation - 3, ovulation - 2, ovulation - 1] } : { ovulation: 0, fertile: [] };
      });
      const hasPhases = phaseDays.some((phase) => phase.fertile.length);
      const hasLhOvulation = phaseDays.some((phase) => phase.by === 'lh' && phase.ovulation);
      const hasTempOvulation = phaseDays.some((phase) => phase.by === 'temp' && phase.ovulation);
      const hasEstimate = phaseDays.some((phase) => phase.ovulation && !phase.measured);
      const hasBleeding = bleedingDays.some((days) => days.length);
      const stripped = hasBleeding || hasPhases;
      const W = 560; const H = 180; const padL = 38; const padR = 10; const padT = 10; const padB = 24;
      const maxDay = Math.max(cycleA.length, cycleB.length, 2);
      const values = [...series.flat(), ...(average.length >= 2 ? average : [])].map((point) => point.value);
      const lo = metric === 'pain' ? 0 : Math.min(...values) - 0.1;
      const hi = metric === 'pain' ? 10 : Math.max(...values) + 0.1;
      const toX = (day) => padL + ((day - 1) / (maxDay - 1)) * (W - padL - padR);
      const toY = (value) => padT + (1 - (value - lo) / (hi - lo || 1)) * (H - padT - padB);
      const grid = [lo, (lo + hi) / 2, hi].map((value) => `<line x1="${padL}" x2="${W - padR}" y1="${Math.round(toY(value))}" y2="${Math.round(toY(value))}" stroke="var(--divider-color,#e5e7eb)" stroke-width="1"/><text x="4" y="${Math.round(toY(value)) + 3}" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${metric === 'pain' ? Math.round(value) : this._displayTemperature(value, unit)}</text>`).join('');
      const ticks = Array.from({ length: Math.floor(maxDay / 7) + 1 }, (_, i) => (i === 0 ? 1 : i * 7)).filter((day) => day <= maxDay);
      const xLabels = ticks.map((day) => `<text x="${Math.round(toX(day))}" y="${H - 8}" text-anchor="middle" font-size="9" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${day}</text>`).join('');
      const colors = ['var(--mc-rose-deep)', 'var(--mc-sage-deep,#3F5A47)'];
      const dashes = ['', ' stroke-dasharray="6 4"'];
      const lines = series.map((points, i) => {
        if (!points.length) return '';
        const path = points.map((point, j) => `${j === 0 ? 'M' : 'L'}${Math.round(toX(point.day))},${Math.round(toY(point.value))}`).join(' ');
        const dots = points.map((point) => {
          const text = metric === 'pain' ? `${point.value}/10` : `${this._displayTemperature(point.value, unit, 2)} ${unit}`;
          const x = Math.round(toX(point.day)); const y = Math.round(toY(point.value));
          return `<circle cx="${x}" cy="${y}" r="2.6" fill="${colors[i]}"/><circle cx="${x}" cy="${y}" r="9" fill="transparent"${this._tip(point.date, `${this._t('dashboard_cc_day').replace('{n}', String(point.day))} · ${text}`)}/>`;
        }).join('');
        return `<path d="${path}" fill="none" stroke="${colors[i]}" stroke-width="2"${dashes[i]} stroke-linecap="round" stroke-linejoin="round"/>${dots}`;
      }).join('');
      const strip = (day, i, fill, opacity = 0.75) => `<rect x="${(toX(day) - (W - padL - padR) / (maxDay - 1) / 2).toFixed(1)}" y="${H + 1 + i * 6}" width="${((W - padL - padR) / (maxDay - 1)).toFixed(1)}" height="4" fill="${fill}" opacity="${opacity}"/>`;
      const phaseFill = { fertile: 'var(--mc-sage,#7C9885)', ovulation: 'var(--mc-sage-deep,#3F5A47)' };
      const stripsSvg = [cycleA, cycleB].map((_cycle, i) => [
        ...phaseDays[i].fertile.filter((day) => !bleedingDays[i].includes(day)).map((day) => strip(day, i, phaseFill.fertile, 0.55)),
        ...(phaseDays[i].ovulation && !bleedingDays[i].includes(phaseDays[i].ovulation) ? [phaseDays[i].measured ? strip(phaseDays[i].ovulation, i, phaseFill.ovulation, 1) : strip(phaseDays[i].ovulation, i, phaseFill.ovulation, 0.55)] : []),
        ...bleedingDays[i].map((day) => strip(day, i, colors[i])),
      ].join('')).join('');
      const avgLine = average.length >= 2 ? `<path d="${average.map((point, j) => `${j === 0 ? 'M' : 'L'}${Math.round(toX(point.day))},${Math.round(toY(point.value))}`).join(' ')}" fill="none" stroke="var(--secondary-text-color,#9ca3af)" stroke-width="1.5" stroke-dasharray="2 3" stroke-linecap="round"/>` : '';
      const lhMarks = lhDays.map((lh, i) => {
        if (!lh) return '';
        const x = Math.round(toX(lh.day));
        return `<line x1="${x}" x2="${x}" y1="${padT}" y2="${H - padB}" stroke="${colors[i]}" stroke-width="1" opacity="0.55"/><text x="${x + 3}" y="${padT + 8}" font-size="9" font-family="IBM Plex Mono, monospace" fill="${colors[i]}">LH</text><rect x="${x - 6}" y="${padT}" width="12" height="${H - padT - padB}" fill="transparent"${this._tip(lh.date, `${this._t('dashboard_cc_day').replace('{n}', String(lh.day))} · ${this._t('dashboard_cc_lh')}`)}/>`;
      }).join('');
      const legend = [cycleA, cycleB].map((cycle, i) => `<span class="cc-key"><svg width="22" height="8" aria-hidden="true"><line x1="1" x2="21" y1="4" y2="4" stroke="${colors[i]}" stroke-width="2"${dashes[i]}/></svg>${escapeHtml(dateLabel(cycle.start))}</span>`).join('')
        + (hasBleeding ? `<span class="cc-key"><svg width="22" height="8" aria-hidden="true"><rect x="1" y="2" width="20" height="4" fill="var(--secondary-text-color,#9ca3af)" opacity="0.75"/></svg>${escapeHtml(this._t('dashboard_cc_bleeding_days'))}</span>` : '')
        + [[hasPhases, 'fertile', 'fertile_est', 0.55], [hasEstimate, 'ovulation', 'ovulation_est', 0.55], [hasLhOvulation, 'ovulation', 'ovulation_lh', 1], [hasTempOvulation, 'ovulation', 'ovulation_temp', 1]].filter((key) => key[0]).map(([, kind, text, opacity]) => `<span class="cc-key"><svg width="22" height="8" aria-hidden="true"><rect x="1" y="2" width="20" height="4" fill="${phaseFill[kind]}" opacity="${opacity}"/></svg>${escapeHtml(this._t(`dashboard_cc_${text}`))}</span>`).join('')
        + (avgLine ? `<span class="cc-key"><svg width="22" height="8" aria-hidden="true"><line x1="1" x2="21" y1="4" y2="4" stroke="var(--secondary-text-color,#9ca3af)" stroke-width="1.5" stroke-dasharray="2 3"/></svg>${escapeHtml(this._t('dashboard_cc_average'))}</span>` : '');
      const label = `${this._t(metric === 'pain' ? 'dashboard_cc_metric_pain' : 'dashboard_cc_metric_temp')}: ${dateLabel(cycleA.start)} / ${dateLabel(cycleB.start)}`;
      return `<div class="cc-chart" role="img" aria-label="${escapeHtml(label)}"><svg viewBox="0 0 ${W} ${H + (stripped ? 14 : 0)}" width="100%" height="${H + (stripped ? 14 : 0)}" aria-hidden="true" focusable="false" style="display:block;overflow:visible;">${grid}${xLabels}${avgLine}${lhMarks}${lines}${stripsSvg}</svg><div class="cc-legend">${legend}</div></div>`;
    }

    _renderCycleCompare(stateObj) {
      if (NON_CYCLE_STATES.includes(String(stateObj?.state || ''))) return '';
      const cycles = this._compareCycles(stateObj);
      if (cycles.length < 2) return `<div class="helper">${escapeHtml(this._t('dashboard_not_enough_data'))}</div>`;
      this._loadCompare();
      const painShown = this._prefs?.categoryVisibility?.pain !== false;
      const metrics = painShown ? ['temp', 'pain'] : ['temp'];
      const metric = metrics.includes(this._compare.metric) ? this._compare.metric : 'temp';
      // "only cycles with values": the selects offer just the cycles that have a value for the chosen curve
      // (with fewer than two of them the filter would leave nothing to compare, so all cycles stay)
      const history = this._getFullSymptomHistory(stateObj);
      const byDate = new Map((Array.isArray(history) ? history : []).filter((entry) => entry?.date).map((entry) => [entry.date, entry]));
      const hasValue = (cycle) => Array.from({ length: cycle.length }, (_, i) => this._compareRead(byDate.get(addDaysIso(cycle.start, i)), metric)).some((value) => value !== null);
      const withValues = this._compare.valuesOnly ? cycles.filter(hasValue) : cycles;
      const offered = withValues.length >= 2 ? withValues : cycles;
      const pick = (start, fallback) => offered.find((cycle) => cycle.start === start) || fallback;
      const a = pick(this._compare.a, offered[0]);
      const b = pick(this._compare.b, offered.find((cycle) => cycle !== a) || offered[1]);
      const at = new Intl.DateTimeFormat(this._lang || 'en', { day: 'numeric', month: 'short', year: '2-digit' });
      const date = (iso) => at.format(new Date(`${iso}T12:00:00`));
      const select = (which, chosen, label) => `<select data-action="cc-${which}" aria-label="${escapeHtml(label)}">${offered.map((cycle) => `<option value="${escapeHtml(cycle.start)}"${cycle === chosen ? ' selected' : ''}>${escapeHtml(cycle.running ? this._t('dashboard_cc_option_running').replace('{date}', date(cycle.start)) : date(cycle.start))}</option>`).join('')}</select>`;
      const column = (cycle) => {
        const days = Array.from({ length: cycle.length }, (_, i) => addDaysIso(cycle.start, i));
        const sum = this._daySummary(stateObj, days);
        const pain = sum.strengths.length
          ? this._t('dashboard_wr_pain_value').replace('{avg}', (sum.strengths.reduce((x, y) => x + y, 0) / sum.strengths.length).toLocaleString(this._lang || 'en', { maximumFractionDigits: 1 })).replace('{max}', String(Math.max(...sum.strengths)))
          : '–';
        return [
          cycle.running ? this._t('dashboard_cc_length_running').replace('{n}', String(cycle.length)) : String(cycle.length),
          this._t('dashboard_cc_logged_value').replace('{n}', String(sum.loggedDays)).replace('{total}', String(cycle.length)),
          pain,
          sum.common.length ? sum.common.map(([text, n]) => (n > 1 ? `${text} (${n}×)` : text)).join(', ') : '–',
        ];
      };
      const left = column(a);
      const right = column(b);
      const labels = ['dashboard_cc_length', 'dashboard_cc_logged', 'dashboard_wr_pain', 'dashboard_wr_common'];
      const rows = labels.map((key, i) => `<tr><th scope="row">${escapeHtml(this._t(key))}</th><td>${escapeHtml(left[i])}</td><td>${escapeHtml(right[i])}</td></tr>`).join('');
      const metricSelect = `<select data-action="cc-metric" aria-label="${escapeHtml(this._t('dashboard_cc_curve'))}">${metrics.map((key) => `<option value="${key}"${key === metric ? ' selected' : ''}>${escapeHtml(this._t(key === 'pain' ? 'dashboard_cc_metric_pain' : 'dashboard_cc_metric_temp'))}</option>`).join('')}</select>`;
      return `<div class="cc-pick">${select('a', a, this._t('dashboard_cc_first'))}${select('b', b, this._t('dashboard_cc_second'))}</div>
        <table class="cc-table"><tbody>${rows}</tbody></table>
        <div class="cc-metric">${metricSelect} <label class="cc-only"><input type="checkbox" data-action="cc-values-only"${this._compare.valuesOnly ? ' checked' : ''} /> ${escapeHtml(this._t('dashboard_cc_values_only'))}</label></div>${this._renderCompareChart(stateObj, a, b, metric, date, cycles)}`;
    }

    _historySearchRows(stateObj) {
      const search = this._historySearch;
      const attrs = stateObj?.attributes || {};
      const categories = this._searchCategories(stateObj);
      const unit = this._temperatureUnit(attrs);
      const today = this._todayIso();
      let cutoff = '';
      if (search.range !== 'all') {
        const since = new Date();
        since.setDate(since.getDate() - Number(search.range));
        cutoff = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}-${String(since.getDate()).padStart(2, '0')}`;
      }
      const query = String(search.q || '').trim().toLowerCase();
      const rows = [];
      (Array.isArray(this._getFullSymptomHistory(stateObj)) ? this._getFullSymptomHistory(stateObj) : []).forEach((entry) => {
        if (!entry?.date || entry.date > today || entry.date < cutoff) return;
        const chips = this._dayChips(entry, categories, unit);
        if (!chips.length) return;
        if (search.category && !chips.some((chip) => chip.category === search.category)) return;
        if (query && !chips.some((chip) => chip.text.toLowerCase().includes(query))) return;
        rows.push({ date: entry.date, chips });
      });
      return rows.sort((a, b) => (a.date < b.date ? 1 : -1));
    }

    _renderHistoryResults(stateObj) {
      const rows = this._historySearchRows(stateObj);
      const shown = rows.slice(0, this._historySearch.limit);
      const lang = this._lang || 'en';
      const dayFormat = new Intl.DateTimeFormat(lang, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
      // No aria-label on the row: its name is the visible date plus chips (WCAG 2.5.3); the edit hint is the tooltip.
      const list = shown.map((row) => {
        const label = dayFormat.format(new Date(`${row.date}T12:00:00`));
        return `<li><button type="button" class="hs-row" data-action="hs-open" data-date="${escapeHtml(row.date)}" title="${escapeHtml(this._t('dashboard_hs_edit_aria').replace('{date}', label))}"><span class="hs-date">${escapeHtml(label)}</span><span class="hs-chips">${row.chips.map((chip) => `<span class="hs-chip">${escapeHtml(chip.text)}</span>`).join('')}</span></button></li>`;
      }).join('');
      const more = rows.length > shown.length ? `<button type="button" class="hs-more" data-action="hs-more">${escapeHtml(this._t('dashboard_hs_more'))}</button>` : '';
      return `<p class="helper" aria-live="polite">${escapeHtml(rows.length ? this._t('dashboard_hs_count').replace('{count}', String(rows.length)) : this._t('dashboard_hs_none'))}</p>
        <ul class="hs-list">${list}</ul>${more}`;
    }

    _renderHistorySearch(stateObj) {
      const search = this._historySearch;
      const categories = this._searchCategories(stateObj);
      const categoryOptions = [`<option value="">${escapeHtml(this._t('dashboard_hs_all_categories'))}</option>`]
        .concat(categories.map((cat) => `<option value="${escapeHtml(cat.key)}"${search.category === cat.key ? ' selected' : ''}>${escapeHtml(cat.label)}</option>`)).join('');
      const rangeOptions = ['30', '90', '180'].map((n) => `<option value="${n}"${search.range === n ? ' selected' : ''}>${escapeHtml(this._t('dashboard_hs_days').replace('{n}', n))}</option>`)
        .concat(`<option value="all"${search.range === 'all' ? ' selected' : ''}>${escapeHtml(this._t('dashboard_hs_all_time'))}</option>`).join('');
      return `<div class="hs-controls">
          <input type="search" data-action="hs-query" value="${escapeHtml(search.q)}" placeholder="${escapeHtml(this._t('dashboard_hs_placeholder'))}" aria-label="${escapeHtml(this._t('dashboard_hs_placeholder'))}" />
          <select data-action="hs-category" aria-label="${escapeHtml(this._t('dashboard_hs_all_categories'))}">${categoryOptions}</select>
          <select data-action="hs-range" aria-label="${escapeHtml(this._t('dashboard_hs_days').replace('{n}', ''))}">${rangeOptions}</select>
        </div>
        <div data-hs-results>${this._renderHistoryResults(stateObj)}</div>`;
    }

    // Opens the quick log for an earlier day, filled with what is already logged there.
    async _openQuickLogForDate(date) {
      this._quickLogSelections = {};
      this._quickLogDate = date;
      this._quickLogEndDate = null;
      this._quickLogOpen = true;
      this.render();
      if (!this._selectedEntityId || !window.MenstruationFunctions) return;
      const { data } = await window.MenstruationFunctions.fetchFreshSymptomData(this._hass, this._selectedEntityId, date, '[menstruation-cycle-dashboard-panel]');
      if (!data || this._quickLogDate !== date || !this._quickLogOpen) return;
      const selections = {};
      Object.entries(data).forEach(([key, val]) => {
        if (key === 'date' || key === 'found' || val === undefined || val === null || val === '' || (Array.isArray(val) && !val.length)) return;
        selections[key] = val;
      });
      this._quickLogSelections = selections;
      this.render();
    }

    _renderPainMoodTrend(stateObj) {
      const symptomHistory = this._getFullSymptomHistory(stateObj);
      const entries = Array.isArray(symptomHistory) ? this._inChartRange(symptomHistory, (entry) => entry?.date, 14) : [];

      if (entries.length < 2) {
        return `<div class="helper">${this._t('dashboard_pain_no_data')}</div>`;
      }

      // Real data model: `pain` is a multi-select array of pain *types* (cramps,
      // headache, migraine, lower_back, mittelschmerz, tender_breasts, vulva) — not
      // a single severity value. Use the count of distinct types logged that day as
      // a severity proxy (more concurrent pain types ≈ a rougher day), rather than
      // trying to match it against 'light'/'medium'/'heavy' values that this field
      // never actually contains.
      const painCount = (entry) => {
        const raw = entry?.pain ?? entry?.symptom_data?.pain;
        if (Array.isArray(raw)) return raw.filter((v) => v && v !== 'none').length;
        if (typeof raw === 'string' && raw && raw !== 'none') return 1; // legacy/singular fallback
        return 0;
      };

      // `mood` has no defined value scale or logging UI anywhere in the app today —
      // it's reserved in the backend's attribute whitelist but nothing currently
      // writes a meaningful value to it. Rather than guessing "good/bad" from English
      // substring matches (meaningless for a German-first app, and fabricated either
      // way), only show it when it's an actual number (future-proof, if a numeric
      // 1-5 scale is ever wired up) or mark presence neutrally when it's some other
      // non-empty value, without pretending to know its meaning.
      const moodValue = (entry) => {
        const raw = entry?.mood ?? entry?.symptom_data?.mood;
        if (typeof raw === 'number' && Number.isFinite(raw)) return Math.max(0, raw);
        if (typeof raw === 'string' && raw.trim() && raw !== 'none') return 'logged';
        return 0;
      };

      // With pain strength (0-10) logged in the period the bars show it; days with pain types but no strength get a small marker.
      const strengthOf = (entry) => {
        const raw = entry?.pain_intensity ?? entry?.symptom_data?.pain_intensity;
        return Number.isInteger(raw) && raw >= 0 && raw <= 10 ? raw : null;
      };
      const useStrength = entries.some((entry) => strengthOf(entry) !== null);
      const painCounts = entries.map((entry) => (useStrength ? (strengthOf(entry) ?? 0) : painCount(entry)));
      const unrated = entries.map((entry) => useStrength && strengthOf(entry) === null && painCount(entry) > 0);
      const maxPain = useStrength ? 10 : Math.max(1, ...painCounts);
      const moodValues = entries.map(moodValue);
      const numericMoods = moodValues.filter((v) => typeof v === 'number' && v > 0);
      const maxMood = Math.max(1, ...(numericMoods.length ? numericMoods : [1]));
      const hasMoodData = moodValues.some((v) => v !== 0);

      const W = 400; const H = 70;
      const padL = 8; const padR = 8; const padT = 6; const padB = 18;
      const chartW = W - padL - padR;
      const chartH = H - padT - padB;
      const barW = Math.max(2, Math.floor(chartW / entries.length) - 2);
      const gap = entries.length > 1 ? (chartW - barW * entries.length) / (entries.length - 1) : 0;
      const halfW = Math.max(1, Math.floor(barW / 2));

      const bars = entries.map((entry, idx) => {
        const pain = painCounts[idx];
        const mood = moodValues[idx];
        const x = Math.round(padL + idx * (barW + gap));

        const painFrac = pain > 0 ? pain / maxPain : 0;
        const painH = pain > 0 ? Math.max(2, painFrac * chartH) : 0;
        const painY = padT + chartH - painH;
        const painTitle = useStrength ? `${pain}/10` : `${pain} ${pain === 1 ? this._t('dashboard_pain_type_singular') || 'Schmerzart' : this._t('dashboard_pain_type_plural') || 'Schmerzarten'}`;
        const painBar = painH > 0
          ? `<rect x="${x}" y="${painY}" width="${halfW}" height="${painH}" fill="#E8637D" opacity="0.8" rx="1"${this._tip(entry.date, painTitle)}/>`
          : (unrated[idx] ? `<rect x="${x}" y="${padT + chartH - 3}" width="${halfW}" height="3" fill="#E8637D" opacity="0.4" rx="1"${this._tip(entry.date, this._t('dashboard_pain_unrated'))}/>` : '');

        let moodBar = '';
        if (typeof mood === 'number' && mood > 0) {
          const moodH = Math.max(2, (mood / maxMood) * chartH);
          const moodY = padT + chartH - moodH;
          moodBar = `<rect x="${x + halfW}" y="${moodY}" width="${barW - halfW}" height="${moodH}" fill="#6B3654" opacity="0.8" rx="1"${this._tip(entry.date, `${this._t('mood')}: ${mood}`)}/>`;
        } else if (mood === 'logged') {
          // Presence-only marker: we know something was logged, not what it means.
          const moodH = 3;
          const moodY = padT + chartH - moodH;
          moodBar = `<rect x="${x + halfW}" y="${moodY}" width="${barW - halfW}" height="${moodH}" fill="#6B3654" opacity="0.4" rx="1"${this._tip(entry.date, this._t('mood'))}/>`;
        }

        return `${painBar}${moodBar}`;
      }).join('');

      // X-axis: first and last date
      const firstDate = entries[0]?.date ? String(entries[0].date).slice(5) : '';
      const lastDate = entries[entries.length - 1]?.date ? String(entries[entries.length - 1].date).slice(5) : '';
      const xLabels = `<text x="${padL}" y="${H - 2}" font-size="7" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)">${escapeHtml(firstDate)}</text>
                       <text x="${W - padR}" y="${H - 2}" font-size="7" font-family="IBM Plex Mono, monospace" fill="var(--secondary-text-color,#9ca3af)" text-anchor="end">${escapeHtml(lastDate)}</text>`;

      const legend = `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;font-size:0.7rem;color:var(--secondary-text-color,#5f6673);align-items:center;">
        <span><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#E8637D;margin-right:4px;vertical-align:middle"></span>${escapeHtml(useStrength ? this._t('pain_intensity_label') : (this._t('dashboard_pain_types_count') || 'Anzahl Schmerzarten'))}</span>
        ${unrated.some(Boolean) ? `<span><span style="display:inline-block;width:8px;height:3px;background:#E8637D;opacity:.4;margin-right:4px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_pain_unrated'))}</span>` : ''}
        ${hasMoodData ? `<span><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#6B3654;margin-right:4px;vertical-align:middle"></span>${escapeHtml(this._t('mood'))}</span>` : ''}
      </div>`;

      return `
        <div class="pain-mood-wrap" role="img" aria-label="${escapeHtml(this._t('dashboard_widget_pain_mood_trend'))}">
          <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="display:block;overflow:visible;">
            <title>${escapeHtml(this._t('dashboard_widget_pain_mood_trend'))}</title>
            ${bars}
            ${xLabels}
          </svg>
          ${legend}
        </div>
      `;
    }

    _renderYearOverview(stateObj) {
      const attrs = stateObj?.attributes || {};
      const allStarts = Array.isArray(attrs.grouped_starts) ? attrs.grouped_starts : [];
      const predictedStarts = Array.isArray(attrs.predicted_cycle_starts) ? attrs.predicted_cycle_starts : [];
      const fertility = attrs.fertility_forecast && typeof attrs.fertility_forecast === 'object' ? attrs.fertility_forecast : {};
      const fertileStart = fertility.fertile_window_start ?? attrs.fertile_window_start ?? null;
      const fertileEnd = fertility.fertile_window_end ?? attrs.fertile_window_end ?? null;
      const ovulationDay = fertility.ovulation_estimate ?? attrs.ovulation_day ?? null;

      const today = new Date();
      const selectedYear = this._yearOverviewYear || today.getFullYear();
      const isDe = this._lang === 'de';

      // Show the full period span (start day + following days), not just the start
      // day, using the best available average-duration source: actual measured
      // duration from bleeding-block history, falling back to the learned average,
      // then the configured default, then a generic fallback.
      const avgPeriodDuration = Math.round(
        attrs.cycle_statistics?.average_period_duration
        ?? attrs.period_duration_learned_avg_days
        ?? attrs.period_duration_default_days
        ?? 5
      );
      const periodDays = new Set();
      const predictedPeriodDays = new Set();
      allStarts.forEach((startIso) => {
        const start = new Date(startIso);
        if (Number.isNaN(start.getTime())) return;
        for (let off = 0; off < avgPeriodDuration; off++) {
          periodDays.add(new Date(start.getTime() + off * 86400000).toISOString().slice(0, 10));
        }
      });
      predictedStarts.forEach((startIso) => {
        const start = new Date(startIso);
        if (Number.isNaN(start.getTime())) return;
        for (let off = 0; off < avgPeriodDuration; off++) {
          const iso = new Date(start.getTime() + off * 86400000).toISOString().slice(0, 10);
          if (!periodDays.has(iso)) predictedPeriodDays.add(iso);
        }
      });

      // Fertile windows/ovulation days for cycles other than the current one aren't
      // tracked by the backend (it only computes fertility_forecast live for the
      // current cycle) — so estimate them here for every other known or predicted
      // cycle gap, using the standard ~14-day luteal-phase assumption (next period
      // start minus 14 days), the same convention already used for the current-cycle
      // ring visualization elsewhere on this page. Fertile window = the 5 days
      // leading up to and including ovulation day — sperm can survive several days,
      // so this is the widely-used calendar-method window, not a measured/confirmed
      // value. Combining real past starts with predicted future starts into one
      // sorted sequence lets the same gap-based loop cover both past and future
      // cycles uniformly.
      const estOvulationDays = new Set();
      const estFertileDays = new Set();
      const allKnownStarts = Array.from(new Set([...allStarts, ...predictedStarts])).sort();
      for (let i = 0; i < allKnownStarts.length - 1; i++) {
        const nextStart = new Date(allKnownStarts[i + 1]);
        if (Number.isNaN(nextStart.getTime())) continue;
        const cycleLen = Math.round((nextStart - new Date(allKnownStarts[i])) / 86400000);
        if (cycleLen < 15 || cycleLen > 60) continue; // skip implausible gaps (e.g. missed logging)
        const ovDate = new Date(nextStart.getTime() - 14 * 86400000);
        estOvulationDays.add(ovDate.toISOString().slice(0, 10));
        for (let off = 5; off >= 1; off--) {
          const fDate = new Date(ovDate.getTime() - off * 86400000);
          estFertileDays.add(fDate.toISOString().slice(0, 10));
        }
      }
      const hasEstimatedFertileData = estOvulationDays.size > 0;

      const isInFertileWindow = (isoDate) => {
        if (!fertileStart) return false;
        const d = new Date(isoDate);
        const ws = new Date(fertileStart);
        const we = fertileEnd ? new Date(fertileEnd) : ws;
        return d >= ws && d <= we;
      };

      const months = [];
      for (let mo = 0; mo < 12; mo++) {
        const monthDate = new Date(selectedYear, mo, 1);
        const yr = selectedYear;
        const daysInMonth = new Date(yr, mo + 1, 0).getDate();
        const monthLabel = monthDate.toLocaleDateString(isDe ? 'de-DE' : 'en-US', { month: 'short' });
        const isCurrentMonth = yr === today.getFullYear() && mo === today.getMonth();
        const firstWeekday = new Date(yr, mo, 1).getDay();
        const leadOffset = isDe ? (firstWeekday === 0 ? 6 : firstWeekday - 1) : firstWeekday;

        const dayCells = [];
        for (let i = 0; i < leadOffset; i++) dayCells.push('<div class="year-day-cell"></div>');
        for (let d = 1; d <= daysInMonth; d++) {
          const isoDate = `${yr}-${String(mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const isPeriodDay = periodDays.has(isoDate);
          const isPredictedPeriodDay = !isPeriodDay && predictedPeriodDays.has(isoDate);
          const isOvulation = (ovulationDay && isoDate === ovulationDay) || estOvulationDays.has(isoDate);
          const isFertile = !isOvulation && (isInFertileWindow(isoDate) || estFertileDays.has(isoDate));
          const isToday = isCurrentMonth && d === today.getDate();

          let bg = 'var(--divider-color,#e5e7eb)';
          if (isToday) bg = 'var(--mc-plum,#6B3654)';
          else if (isPeriodDay) bg = 'var(--mc-rose-deep)';
          else if (isOvulation) bg = 'var(--mc-sage-deep,#3F5A47)';
          else if (isFertile) bg = 'var(--mc-amber,#E3A23D)';
          else if (isPredictedPeriodDay) bg = 'rgba(232,99,125,0.32)';

          dayCells.push(`<div class="year-day-cell" style="background:${bg};" title="${escapeHtml(this._formatDate(isoDate))}"></div>`);
        }

        months.push(`
          <div class="year-month">
            <div class="year-month-label">${escapeHtml(monthLabel)}</div>
            <div class="year-month-days" ${isCurrentMonth ? "" : 'style="opacity:0.8"'}>${dayCells.join('')}</div>
          </div>
        `);
      }

      const legend = `
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;font-size:0.7rem;color:var(--secondary-text-color,#5f6673);align-items:center;">
          <span><span style="display:inline-block;width:8px;height:8px;border-radius:1px;background:var(--mc-rose-deep);margin-right:4px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_label_state'))} (Ø ${avgPeriodDuration}${this._t('dashboard_days_short') || 'T'})</span>
          ${predictedStarts.length ? `<span><span style="display:inline-block;width:8px;height:8px;border-radius:1px;background:rgba(232,99,125,0.32);margin-right:4px;vertical-align:middle"></span>${escapeHtml(this._t('period_forecast_window'))}</span>` : ''}
          ${(fertileStart || hasEstimatedFertileData) ? `<span><span style="display:inline-block;width:8px;height:8px;border-radius:1px;background:var(--mc-amber,#E3A23D);margin-right:4px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_fertility_window'))}</span>` : ''}
          ${(ovulationDay || hasEstimatedFertileData) ? `<span><span style="display:inline-block;width:8px;height:8px;border-radius:1px;background:var(--mc-sage-deep,#3F5A47);margin-right:4px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_fertility_ovulation'))}</span>` : ''}
          <span><span style="display:inline-block;width:8px;height:8px;border-radius:1px;background:var(--mc-plum,#6B3654);margin-right:4px;vertical-align:middle"></span>${escapeHtml(this._t('dashboard_today'))}</span>
        </div>
        ${hasEstimatedFertileData ? `<p class="helper" style="margin-top:6px;font-size:0.68rem;">${this._t('dashboard_past_fertile_disclaimer') || 'Fruchtbare Fenster außerhalb des aktuellen Zyklus sind geschätzt (Kalendermethode), keine gemessenen oder garantierten Werte.'}</p>` : ''}
        ${this._renderIcsSubscribeLink(attrs)}
      `;

      const yearNav = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <button type="button" data-action="year-overview-prev" aria-label="${this._t('dashboard_year_prev') || 'Vorheriges Jahr'}" style="border:1px solid var(--divider-color,#d1d5db);border-radius:8px;background:var(--card-background-color,#fff);padding:4px 10px;font-size:13px;cursor:pointer;color:var(--primary-text-color,inherit);">‹</button>
          <button type="button" data-action="year-overview-today" style="font-family:var(--mc-font-display);font-size:1rem;font-weight:500;border:none;background:transparent;cursor:pointer;color:var(--primary-text-color,inherit);">${selectedYear}</button>
          <button type="button" data-action="year-overview-next" aria-label="${this._t('dashboard_year_next') || 'Nächstes Jahr'}" style="border:1px solid var(--divider-color,#d1d5db);border-radius:8px;background:var(--card-background-color,#fff);padding:4px 10px;font-size:13px;cursor:pointer;color:var(--primary-text-color,inherit);">›</button>
        </div>
      `;

      return `
        <div class="year-overview-wrap" role="region" aria-label="${escapeHtml(this._t('dashboard_widget_year_overview'))}">
          ${yearNav}
          <div class="year-months-grid">${months.join('')}</div>
          ${legend}
        </div>
      `;
    }

    // The feed URL contains a secret token, so it is no longer a state
    // attribute (visible to every user via states/recorder/templates). Admins
    // fetch it over an admin-only websocket command; for everyone else, or when
    // the opt-in feed is off, the command errors / returns no URL -> no link.
    _fetchIcsUrl(profile) {
      this._icsUrls = this._icsUrls || {};
      if (profile in this._icsUrls || !this._hass?.connection?.sendMessagePromise) return;
      this._icsUrls[profile] = '';
      this._hass.connection.sendMessagePromise({ type: 'menstruation_cycle/ics_url', profile })
        .then((result) => {
          if (result && result.url) {
            this._storeIcsPayload(profile, result);
            this.render();
          }
        })
        .catch(() => {});
    }

    _storeIcsPayload(profile, result) {
      this._icsUrls = this._icsUrls || {};
      this._icsPartnerUrls = this._icsPartnerUrls || {};
      this._icsLastFetch = this._icsLastFetch || {};
      this._icsUrls[profile] = (result && result.url) || '';
      this._icsPartnerUrls[profile] = (result && result.partner_url) || '';
      this._icsLastFetch[profile] = (result && result.last_fetch) || {};
    }

    // Admin-only: a new token makes the old URL useless (e.g. after it was shared).
    _rotateIcsUrl(profile) {
      if (!profile || !this._hass?.connection?.sendMessagePromise) return Promise.resolve();
      if (typeof window.confirm === 'function' && !window.confirm(this._t('dashboard_ics_rotate_confirm'))) return Promise.resolve();
      return this._hass.connection.sendMessagePromise({ type: 'menstruation_cycle/rotate_ics_token', profile })
        .then((result) => {
          this._storeIcsPayload(profile, result);
          this.render();
        })
        .catch(() => {});
    }

    // Admin-only: renews just the partner link; the calendar feed link stays valid.
    _rotateIcsPartnerUrl(profile) {
      if (!profile || !this._hass?.connection?.sendMessagePromise) return Promise.resolve();
      if (typeof window.confirm === 'function' && !window.confirm(this._t('dashboard_ics_partner_rotate_confirm'))) return Promise.resolve();
      return this._hass.connection.sendMessagePromise({ type: 'menstruation_cycle/rotate_ics_partner_token', profile })
        .then((result) => {
          this._storeIcsPayload(profile, result);
          this.render();
        })
        .catch(() => {});
    }

    // "Last fetched" lines for the main feed and the partner link (only what has been fetched since the last restart).
    _renderIcsLastFetch(profile) {
      const fetched = this._icsLastFetch?.[profile] || {};
      const fmt = (iso) => {
        const d = new Date(iso);
        return Number.isNaN(d.getTime()) ? '' : d.toLocaleString(this._localeCode(), { dateStyle: 'medium', timeStyle: 'short' });
      };
      return ['full', 'partner']
        .filter((kind) => fetched[kind] && fmt(fetched[kind]))
        .map((kind) => this._t(`dashboard_ics_fetched_${kind}`).replace('{when}', fmt(fetched[kind])))
        .map((line) => `<span style="font-size:0.68rem;color:var(--secondary-text-color,#5f6673);">${escapeHtml(line)}</span>`)
        .join('');
    }

    // Reduced feed for a partner (periods + fertile window only): copied, not subscribed here, since it is meant for their device.
    _copyIcsPartnerUrl(profile, button) {
      const partnerUrl = this._icsPartnerUrls?.[profile];
      if (!partnerUrl || !navigator.clipboard?.writeText) return Promise.resolve();
      return navigator.clipboard.writeText(new URL(partnerUrl, window.location.origin).toString())
        .then(() => { if (button) button.textContent = this._t('dashboard_ics_partner_copied'); })
        .catch(() => {});
    }

    _renderIcsSubscribeLink(attrs) {
      if (!attrs.profile) return '';
      this._fetchIcsUrl(attrs.profile);
      const icsUrl = this._icsUrls?.[attrs.profile];
      if (!icsUrl) return '';
      let absoluteUrl;
      try {
        absoluteUrl = new URL(icsUrl, window.location.origin).toString();
      } catch (_err) {
        return '';
      }
      const webcalUrl = absoluteUrl.replace(/^https?:\/\//, 'webcal://');
      return `
        <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <a href="${escapeHtml(webcalUrl)}" style="font-size:0.72rem;color:var(--mc-rose-deep);text-decoration:none;font-weight:600;">
            📅 ${this._t('dashboard_ics_subscribe') || 'Kalender abonnieren'}
          </a>
          <span style="font-size:0.68rem;color:var(--secondary-text-color,#5f6673);">${this._t('dashboard_ics_hint') || '(als iCal-Feed, z. B. für Google/Apple Kalender)'}</span>
          <button type="button" data-action="rotate-ics-url" data-profile="${escapeHtml(attrs.profile)}" style="font-size:0.68rem;background:none;border:none;padding:0;color:var(--secondary-text-color,#5f6673);text-decoration:underline;cursor:pointer;">${escapeHtml(this._t('dashboard_ics_rotate'))}</button>
          ${this._icsPartnerUrls?.[attrs.profile] ? `<button type="button" data-action="copy-ics-partner-url" data-profile="${escapeHtml(attrs.profile)}" style="font-size:0.68rem;background:none;border:none;padding:0;color:var(--secondary-text-color,#5f6673);text-decoration:underline;cursor:pointer;">${escapeHtml(this._t('dashboard_ics_partner'))}</button><button type="button" data-action="rotate-ics-partner-url" data-profile="${escapeHtml(attrs.profile)}" style="font-size:0.68rem;background:none;border:none;padding:0;color:var(--secondary-text-color,#5f6673);text-decoration:underline;cursor:pointer;">${escapeHtml(this._t('dashboard_ics_partner_rotate'))}</button>` : ''}
          ${this._renderIcsLastFetch(attrs.profile)}
        </div>
      `;
    }

    _renderEditPanel(stateObj) {
      if (!this._editMode || !this._editDraft) return '';
      const draft = this._editDraft;
      // Hidden widgets that would be shown in this mode: put back with a click.
      const hiddenWidgets = this._widgetIdsForMode(this._resolveContentMode(stateObj), draft.widgetOrder)
        .filter((id) => draft.widgetVisibility[id] === false && WIDGET_DEFS.some((w) => w.id === id));
      const trayChips = hiddenWidgets.map((id) => {
        const title = this._t(WIDGET_DEFS.find((w) => w.id === id).title);
        const thumb = WIDGET_THUMBS[WIDGET_THUMB_KIND[id] || 'list'];
        return `<button type="button" class="edit-chip gallery-tile" data-action="widget-show" data-widget="${id}" aria-label="${escapeHtml(this._t('dashboard_show_widget_aria').replace('{widget}', title))}"><svg class="gallery-thumb" viewBox="0 0 48 32" aria-hidden="true">${thumb}</svg><span class="gallery-text"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(this._t(`dashboard_widget_desc_${id}`))}</small></span><span class="gallery-add" aria-hidden="true">＋</span></button>`;
      }).join('');
      const tray = `<div class="edit-tray" aria-label="${escapeHtml(this._t('dashboard_hidden_widgets'))}">${trayChips || `<span class="helper">${escapeHtml(this._t('dashboard_hidden_widgets_none'))}</span>`}</div>`;

      // Wunsch 01.10.2026: same show/hide + drag/up-down reordering as the
      // widget list above, for the quick-log modal's symptom categories.
      const catMode = this._resolveContentMode(stateObj);
      const categoryFields = window.MenstruationFunctions
        ? window.MenstruationFunctions.getSymptomConfig(catMode, catMode === 'pregnancy').filter((cat) => !cat.hiddenInModal)
        : [];
      const categoryByKey = {};
      categoryFields.forEach((cat) => { categoryByKey[cat.key] = cat; });
      const orderedCategoryKeys = [
        ...draft.categoryOrder.filter((key) => categoryByKey[key]),
        ...categoryFields.map((cat) => cat.key).filter((key) => !draft.categoryOrder.includes(key)),
      ];
      const tCategory = (key) => {
        const prefixed = this._t(`cat_${key}`);
        return prefixed !== `cat_${key}` ? prefixed : this._t(key);
      };
      // Wunsch 01.10.2026 ("weitere Ideen?", Idee 4): hint next to categories that
      // were never logged in the recent history, so a person notices a category
      // they could just hide. Reuses the same _getFullSymptomHistory cache every
      // other widget already relies on - no extra fetch. Skipped while there's
      // under two weeks of history, so a fresh install isn't flagged everywhere.
      const usageHistory = this._getFullSymptomHistory(stateObj);
      const usageCutoff = new Date();
      usageCutoff.setDate(usageCutoff.getDate() - 60);
      const usageCutoffIso = usageCutoff.toISOString().slice(0, 10);
      const recentUsageEntries = Array.isArray(usageHistory) ? usageHistory.filter((entry) => entry?.date >= usageCutoffIso) : [];
      const showUsageHints = Array.isArray(usageHistory) && usageHistory.length >= 14;
      const isCategoryUnused = (key) => recentUsageEntries.every((entry) => {
        const v = entry?.[key];
        return v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0);
      });

      const categoryRows = orderedCategoryKeys.map((key) => {
        const visible = draft.categoryVisibility[key] !== false;
        const idx = draft.categoryOrder.indexOf(key);
        const categoryLabel = tCategory(key);
        return `
          <div class="edit-row" data-drag-group="category" data-item-id="${key}">
            <span class="edit-drag-handle" data-drag-handle="true" aria-hidden="true" title="${this._t('dashboard_drag_to_reorder') || 'Ziehen zum Sortieren'}">⠿</span>
            <label>
              <input type="checkbox" data-category-visibility="${key}" ${visible ? 'checked' : ''}
                aria-label="${(this._t('dashboard_toggle_category_aria') || 'Sichtbarkeit der Kategorie {category} umschalten').replace('{category}', categoryLabel)}"/>
              ${categoryLabel}
              ${showUsageHints && isCategoryUnused(key) ? `<span class="helper" style="margin-left:6px;font-size:0.7rem;" title="${this._t('dashboard_category_unused_hint') || 'Seit 60 Tagen nicht genutzt'}">○ ${this._t('dashboard_category_unused_hint') || 'Seit 60 Tagen nicht genutzt'}</span>` : ''}
            </label>
            <div class="edit-buttons">
              <button type="button" data-action="category-up" data-category="${key}"
                ${idx <= 0 ? 'disabled' : ''}
                aria-label="${(this._t('dashboard_move_category_up_aria') || 'Kategorie {category} nach oben verschieben').replace('{category}', categoryLabel)}">↑</button>
              <button type="button" data-action="category-down" data-category="${key}"
                ${idx >= draft.categoryOrder.length - 1 ? 'disabled' : ''}
                aria-label="${(this._t('dashboard_move_category_down_aria') || 'Kategorie {category} nach unten verschieben').replace('{category}', categoryLabel)}">↓</button>
            </div>
          </div>
        `;
      }).join('');

      // Wunsch 01.10.2026 ("weitere Ideen?", Idee 3): let a multi-profile household
      // copy its dashboard layout/visibility settings to another profile instead of
      // re-clicking through the same checkboxes again - reuses the existing
      // get_available entities list (already synchronous, no extra fetch) and the
      // existing save_dashboard_prefs push helper (same one _savePrefs already uses).
      const otherProfiles = [];
      const seenProfiles = new Set([this._activeProfile]);
      this._getAvailableEntities().forEach((entity) => {
        if (entity?.profile && !seenProfiles.has(entity.profile)) {
          seenProfiles.add(entity.profile);
          otherProfiles.push(entity);
        }
      });
      const copyProfileSection = otherProfiles.length ? `
        <p class="helper">${this._t('dashboard_copy_prefs_label') || 'Einstellungen an ein anderes Profil übertragen'}</p>
        <div class="edit-actions">
          <select id="mc-copy-target-profile" aria-label="${this._t('dashboard_copy_prefs_target_aria') || 'Zielprofil wählen'}">
            ${otherProfiles.map((entity) => `<option value="${escapeHtml(entity.profile)}">${escapeHtml(entity.name)}</option>`).join('')}
          </select>
          <button type="button" data-action="copy-prefs-to-profile" aria-label="${this._t('dashboard_copy_prefs_aria') || 'Einstellungen übertragen'}">${this._t('dashboard_copy_prefs_button') || 'Übertragen'}</button>
        </div>
      ` : '';

      // Toolbar that stays at the top while the grid is edited (like the bar of the widget editor on macOS).
      const editBar = `
        <div class="edit-bar" role="toolbar" aria-label="${this._t('dashboard_edit_mode')}">
          <span class="edit-bar-hint">${escapeHtml(this._t('dashboard_edit_hint'))}</span>
          <span class="edit-bar-buttons">
            <button type="button" data-action="reset-preset" aria-label="${this._t('dashboard_reset_aria')}">${this._t('dashboard_reset_preset')}</button>
            <button type="button" data-action="cancel-edit" aria-label="${this._t('dashboard_cancel_aria')}">${this._t('cancel')}</button>
            <button type="button" class="edit-bar-primary" data-action="save-edit" aria-label="${this._t('dashboard_save_aria')}">${this._t('save')}</button>
          </span>
        </div>`;
      return `${editBar}
        <section class="edit-mode" aria-label="${this._t('dashboard_edit_mode')}">
          <h2>${this._t('dashboard_edit_mode')}</h2>
          <label class="toggle"><input type="checkbox" data-pref="discreetMode" ${draft.discreetMode ? 'checked' : ''}/> ${this._t('dashboard_discreet_mode')}</label>
          <label class="toggle"><input type="checkbox" data-pref="animations" ${draft.animations !== false ? 'checked' : ''}/> ${this._t('dashboard_animations')}</label>
          ${this._renderLookControls(draft)}
          <div class="view-code-row"><button type="button" data-action="look-export">${escapeHtml(this._t('dashboard_look_export'))}</button><button type="button" data-action="look-import">${escapeHtml(this._t('dashboard_look_import'))}</button></div>
          <textarea rows="1" data-pref="lookCode" placeholder="${escapeHtml(this._t('dashboard_look_code'))}" aria-label="${escapeHtml(this._t('dashboard_look_code'))}">${escapeHtml(this._lookCodeText || '')}</textarea>
          <label>${this._t('friendly_name')} <input type="text" data-pref="displayName" value="${escapeHtml(draft.myInfo.displayName)}"/></label>
          <label>${this._t('dashboard_pronouns')} <input type="text" data-pref="pronouns" value="${escapeHtml(draft.myInfo.pronouns)}"/></label>
          ${this._renderViewEditor()}
          <div class="edit-actions"><button type="button" data-action="wizard-start">${escapeHtml(this._t('dashboard_wizard_restart'))}</button></div>
          <p class="helper">${this._t('dashboard_hidden_widgets')}</p>
          ${tray}
          <p class="helper">${this._t('dashboard_category_order_label') || 'Reihenfolge und Sichtbarkeit der Symptom-Kategorien'}</p>
          <div class="edit-widget-list" data-drag-group="category">${categoryRows}</div>
          ${copyProfileSection}
        </section>
      `;
    }

    // One-time card after the first period was logged (exactly one start, at most 60 days ago); "Got it" hides it
    // for this profile in this browser. Nothing is stored on the server.
    _welcomeKey() {
      return `menstruation_cycle.welcome_dismissed.${this._activeProfile || 'default'}`;
    }

    _dismissWelcome() {
      try {
        localStorage.setItem(this._welcomeKey(), '1');
      } catch (_err) {
        // storage unavailable: the card then comes back after a reload
      }
      this._welcomeHidden = this._welcomeKey();
      this.render();
    }

    _renderFirstPeriodWelcome(stateObj, mode) {
      if (mode !== 'cycle' || this._welcomeHidden === this._welcomeKey()) return '';
      const starts = stateObj?.attributes?.grouped_starts;
      if (!Array.isArray(starts) || starts.length !== 1) return '';
      const ageDays = (Date.parse(`${this._todayIso()}T00:00:00`) - Date.parse(`${starts[0]}T00:00:00`)) / 86400000;
      if (!(ageDays >= 0 && ageDays <= 60)) return '';
      try {
        if (localStorage.getItem(this._welcomeKey()) === '1') return '';
      } catch (_err) {
        // storage unavailable: show the card
      }
      const points = ['next_log', 'irregular', 'kit', 'tell', 'fertile']
        .map((key) => `<li>${escapeHtml(this._t(`dashboard_welcome_${key}`))}</li>`).join('');
      return `<article class="card span-12" aria-label="${escapeHtml(this._t('dashboard_welcome_title'))}">
        <h2>${escapeHtml(this._t('dashboard_welcome_title'))}</h2>
        <p>${escapeHtml(this._t('dashboard_welcome_intro'))}</p>
        <ul>${points}</ul>
        <button type="button" data-action="dismiss-welcome">${escapeHtml(this._t('dashboard_welcome_dismiss'))}</button>
      </article>`;
    }

    // Edit mode: every card on the grid gets a hide button (top left), a grip (top middle, for touch)
    // and a resize handle (bottom right); its content is inert, like the widget editor on macOS.
    _decorateEditCard(widgetId, html) {
      const def = WIDGET_DEFS.find((widget) => widget.id === widgetId);
      const label = escapeHtml(this._t(def?.title || widgetId));
      const span = this._widgetSpan(widgetId);
      const controls = `<button type="button" class="edit-x" data-action="widget-hide" data-widget="${widgetId}" aria-label="${escapeHtml((this._t('dashboard_hide_widget_aria')).replace('{widget}', this._t(def?.title || widgetId)))}">✕</button>`
        + `<span class="edit-grip" aria-hidden="true">⠿</span>`
        + `<span class="edit-size" aria-hidden="true">${span}/${MAX_WIDGET_SPAN}</span>`
        + `<span class="edit-resize" data-resize-handle="true" aria-hidden="true"></span>`;
      return html
        .replace(/^<article class="([^"]*)"/, `<article class="$1 edit-card" data-widget-id="${widgetId}" tabindex="0" title="${label}"`)
        .replace(/^(<article[^>]*>)/, `$1${controls}`);
    }

    _hideWidget(widgetId) {
      if (!this._editDraft) return;
      this._editDraft.widgetVisibility[widgetId] = false;
      this.render();
    }

    _showWidget(widgetId) {
      if (!this._editDraft) return;
      this._editDraft.widgetVisibility[widgetId] = true;
      this.render();
    }

    _setWidgetSpan(widgetId, span) {
      const def = WIDGET_DEFS.find((widget) => widget.id === widgetId);
      if (!this._editDraft || !def) return;
      const draftSpans = { ...(this._editDraft.widgetSpan || {}) };
      if (span === def.span) delete draftSpans[widgetId];
      else draftSpans[widgetId] = span;
      this._editDraft.widgetSpan = draftSpans;
    }

    // Shown cards in their current order (only those on the grid right now, in the draft's sequence).
    _shownWidgetIds(stateObj) {
      const mode = this._resolveContentMode(stateObj);
      return this._widgetIdsForMode(mode, this._editDraft?.widgetOrder || WIDGET_IDS)
        .filter((id) => this._editDraft?.widgetVisibility?.[id] !== false);
    }

    _setWidgetOrderFromShown(newShownOrder, stateObj) {
      const shown = this._shownWidgetIds(stateObj);
      this._editDraft.widgetOrder = mergeVisibleOrder(this._editDraft.widgetOrder, shown, newShownOrder);
    }

    // Keyboard: arrows move the focused card, Shift+left/right resizes it, Delete hides it.
    _handleEditCardKey(event, card) {
      const id = card.dataset.widgetId;
      const stateObj = this._selectedEntityId ? (this._hass?.states?.[this._selectedEntityId] || null) : null;
      const shown = this._shownWidgetIds(stateObj);
      const idx = shown.indexOf(id);
      const key = event.key;
      let handled = true;
      if (event.shiftKey && (key === 'ArrowLeft' || key === 'ArrowRight')) {
        this._setWidgetSpan(id, spanFromDrag(this._widgetSpan(id), key === 'ArrowRight' ? 1 : -1, 1));
      } else if ((key === 'ArrowLeft' || key === 'ArrowUp') && idx > 0) {
        const next = [...shown];
        [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
        this._setWidgetOrderFromShown(next, stateObj);
      } else if ((key === 'ArrowRight' || key === 'ArrowDown') && idx >= 0 && idx < shown.length - 1) {
        const next = [...shown];
        [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
        this._setWidgetOrderFromShown(next, stateObj);
      } else if (key === 'Delete' || key === 'Backspace') {
        this._editDraft.widgetVisibility[id] = false;
      } else {
        handled = false;
      }
      if (!handled) return;
      event.preventDefault();
      this.render();
      this.shadowRoot?.querySelector(`.edit-card[data-widget-id="${id}"]`)?.focus?.();
    }

    // While editing, the grid shows the draft (order, hidden, widths), otherwise the saved settings.
    _layoutPrefs() {
      return this._editMode && this._editDraft ? this._editDraft : this._prefs;
    }

    _widgetSpan(widgetId) {
      const def = WIDGET_DEFS.find((widget) => widget.id === widgetId);
      return this._layoutPrefs()?.widgetSpan?.[widgetId] || def?.span || 6;
    }

    // Which of the given widgets make sense in the profile's current mode (pregnancy, before the first period, ...).
    _widgetIdsForMode(mode, order) {
      const without = (ids) => order.filter((id) => !ids.includes(id));
      if (mode === 'pregnancy') {
        const kept = without(['phase_donut', 'cycle_history', 'long_term_trend', 'pregnancy_prediction', 'calendar_card', 'statistics_card', 'cycle_card', 'week_ahead', 'cycle_day_earlier', 'cycle_compare', 'prediction_check']);
        if (kept.includes('fetal_development')) return kept;
        const idx = kept.indexOf('phase_timeline');
        return idx >= 0 ? [...kept.slice(0, idx), 'fetal_development', ...kept.slice(idx)] : [...kept, 'fetal_development'];
      }
      if (mode === 'menarche') {
        // Before the first period there's no cycle to analyze — hide everything
        // that depends on cycle history, phases, fertility, or temperature data.
        return without([
          'phase_donut', 'cycle_history', 'long_term_trend', 'pregnancy_prediction', 'basal_temp',
          'calendar_card', 'statistics_card', 'symptom_heatmap', 'anomaly_insights', 'symptom_insights', 'pain_mood_trend', 'year_overview',
          'fetal_development', 'cycle_card', 'week_ahead', 'cycle_day_earlier', 'cycle_compare', 'prediction_check',
        ]);
      }
      if (mode === 'menopause') {
        // No regular cycle to analyze anymore — hide phase/fertility/temperature
        // widgets and cycle-length anomaly detection, but keep general symptom
        // tracking (heatmap, pain/mood, year overview, calendar) since sporadic
        // bleeding and symptoms are still worth logging during perimenopause.
        return without(['phase_donut', 'cycle_history', 'long_term_trend', 'pregnancy_prediction', 'basal_temp', 'anomaly_insights', 'fetal_development', 'cycle_card', 'week_ahead', 'cycle_day_earlier', 'cycle_compare', 'prediction_check']);
      }
      if (mode === 'postpartum') {
        // No cycle to predict during the postpartum window — hide the same
        // cycle/fertility-dependent widgets as pregnancy, but keep symptom/product
        // tracking (recovery symptoms, bleeding, product usage are still relevant).
        return without([
          'phase_donut', 'cycle_history', 'long_term_trend', 'pregnancy_prediction', 'basal_temp',
          'anomaly_insights', 'fetal_development', 'symptom_insights', 'statistics_card', 'cycle_card', 'week_ahead', 'cycle_day_earlier', 'cycle_compare', 'prediction_check',
        ]);
      }
      return without(['fetal_development']);
    }

    _renderWidget(widgetId, stateObj, discreetMode) {
      if (this._layoutPrefs()?.widgetVisibility?.[widgetId] === false) return '';
      const def = WIDGET_DEFS.find((widget) => widget.id === widgetId);
      const collapsed = !this._editMode && this._prefs?.widgetCollapsed?.[widgetId] === true;
      const spanClass = `span-${this._widgetSpan(widgetId)}${collapsed ? ' collapsed' : ''}`;
      let body = '';
      if (widgetId === 'kpi_strip') {
        const strip = this._renderHeroWheel(stateObj, discreetMode);
        return `<article class="card ${spanClass} card--hero" aria-label="Cycle at a glance">${strip}</article>`;
      }
      if (widgetId === 'phase_timeline') {
        const timeline = this._renderPhaseTimeline(stateObj, discreetMode);
        const mode = this._resolveContentMode(stateObj);
        const titleKey = mode === 'pregnancy' ? 'dashboard_widget_pregnancy_prediction' : (mode === 'menarche' ? 'dashboard_widget_progress' : (mode === 'menopause' ? 'dashboard_widget_menopause_timeline' : 'dashboard_widget_cycle_phase_overview'));
        return `<article class="card ${spanClass}">${this._widgetHeading(widgetId, this._t(titleKey), collapsed)}${timeline}</article>`;
      }
      if (widgetId === 'cycle_history') body = this._renderCycleHistoryGraph(stateObj);
      if (widgetId === 'calendar_card') body = this._renderCalendarCard(stateObj);
      if (widgetId === 'product_usage') body = this._renderProductUsage(stateObj);
      if (widgetId === 'inventory_card') body = this._renderEmbeddedCardMount('inventory-card');
      if (widgetId === 'timer_card') body = this._renderEmbeddedCardMount('timer-card');
      if (widgetId === 'statistics_card') body = this._renderEmbeddedCardMount('statistics-card');
      if (widgetId === 'support_card') body = this._renderEmbeddedCardMount('support-card');
      // Only profiles whose current method is the pill have a pill_pack attribute; everyone else sees no widget.
      if (widgetId === 'pill_card') {
        if (!stateObj?.attributes?.pill_pack) {
          // While editing, say why the widget is missing instead of silently showing nothing.
          return this._editMode
            ? `<article class="card ${spanClass}"><h2>${this._t('dashboard_widget_pill_card')}</h2><p style="color:var(--secondary-text-color);">${escapeHtml(this._t('dashboard_pill_card_hidden_hint'))}</p></article>`
            : '';
        }
        body = this._renderEmbeddedCardMount('pill-card');
      }
      // The two compact Lovelace cards show the state in words, so discreet mode leaves them out.
      if (widgetId === 'status_card' || widgetId === 'cycle_card') {
        if (discreetMode || !stateObj) return '';
        body = this._renderEmbeddedCardMount(widgetId === 'status_card' ? 'status-card' : 'cycle-card');
      }
      if (widgetId === 'long_term_trend') body = this._renderLongTermTrendChart(stateObj);
      if (widgetId === 'pregnancy_prediction') body = this._renderPregnancyPredictionGraph(stateObj);
      if (widgetId === 'phase_donut') body = this._renderPhaseDonut(stateObj, discreetMode);
      if (widgetId === 'basal_temp') body = this._renderBasalTempChart(stateObj);
      if (widgetId === 'symptom_heatmap') body = this._renderSymptomHeatmap(stateObj);
      if (widgetId === 'anomaly_insights') body = this._renderAnomalyInsights(stateObj);
      if (widgetId === 'cycle_insights') body = this._renderCycleInsights(stateObj);
      if (widgetId === 'symptom_insights') body = this._renderSymptomInsights(stateObj);
      if (widgetId === 'progress_badges') body = this._renderProgressBadges(stateObj);
      if (widgetId === 'pain_mood_trend') body = this._renderPainMoodTrend(stateObj);
      // These two show what is planned or logged, so discreet mode leaves them out.
      if (['week_ahead', 'week_review', 'cycle_day_earlier', 'cycle_compare', 'prediction_check', 'history_search'].includes(widgetId)) {
        if (discreetMode || !stateObj) return '';
        body = { week_ahead: '_renderWeekAhead', week_review: '_renderWeekReview', cycle_day_earlier: '_renderCycleDayEarlier', cycle_compare: '_renderCycleCompare', prediction_check: '_renderPredictionCheck', history_search: '_renderHistorySearch' }[widgetId];
        body = this[body](stateObj);
        if (!body) return '';
      }
      if (widgetId === 'year_overview') body = this._renderYearOverview(stateObj);
      if (widgetId === 'fetal_development') body = this._renderFetalDevelopment(stateObj);

      const sensitiveClass = def?.sensitive ? 'sensitive' : '';
      // A card whose whole content is a note like "No data yet" shrinks to one line (nothing to fold, nothing to look at).
      const empty = !this._editMode && /^\s*<div class="helper">[^<]*<\/div>\s*$/.test(body);
      const syncing = HISTORY_WIDGETS.includes(widgetId) && this._fullHistoryFetching.has(this._historyKey(stateObj));
      const cardClasses = ['card', spanClass, sensitiveClass, empty ? 'is-empty' : '', syncing ? 'is-syncing' : ''].filter(Boolean).join(' ');
      const title = def?.title ? this._t(def.title) : widgetId;
      return `<article class="${cardClasses}"${syncing ? ' aria-busy="true"' : ''}>${empty ? `<h2>${this._teenSticker(widgetId)}${this._teenText(widgetId, title)}</h2>` : this._widgetHeading(widgetId, title, collapsed)}${body}</article>`;
    }

    // Title of a card; outside edit mode a click (or Enter / Space) folds the card up to its title. The state is saved per profile.
    _widgetHeading(widgetId, title, collapsed) {
      if (this._editMode) return `<h2>${title}</h2>`;
      const text = this._teenText(widgetId, title);
      const label = escapeHtml(this._t('dashboard_toggle_widget_aria').replace('{widget}', String(text)));
      return `<h2 class="collapsible" role="button" tabindex="0" aria-expanded="${!collapsed}" aria-label="${label}" data-action="widget-collapse" data-widget="${widgetId}">${this._teenSticker(widgetId)}${text}</h2>`;
    }

    _toggleCollapsed(widgetId) {
      if (!this._prefs) return;
      const next = { ...(this._prefs.widgetCollapsed || {}) };
      if (next[widgetId]) delete next[widgetId]; else next[widgetId] = true;
      this._prefs = { ...this._prefs, widgetCollapsed: next };
      this._savePrefs();
      this.render();
      this.shadowRoot?.querySelector(`[data-action="widget-collapse"][data-widget="${widgetId}"]`)?.focus?.();
    }

    // "Open today": what is still missing today. The rows with the buttons stay where they are, the strip only points at them
    // (the pill is logged right from here). Not shown in discreet mode, because it names the method and the cycle phase.
    _todayOpenItems(stateObj) {
      if (!stateObj || NON_CYCLE_STATES.includes(String(stateObj.state || ''))) return [];
      const items = [];
      if (this._recentTemperatures(stateObj).length && !this._recentTemperatures(stateObj).some((item) => item.date === this._todayIso())) {
        items.push({ key: 'temp', label: this._t('dashboard_todo_temp') });
      }
      if (this._lhTestOffered(stateObj) && !this._todaysLhTests(stateObj).some((value) => value === 'positive_ovulation' || value === 'negative_ovulation')) {
        items.push({ key: 'lh', label: this._t('dashboard_todo_lh') });
      }
      const pill = stateObj.attributes?.pill_pack;
      if (pill && !pill.in_pause && !pill.today_taken) items.push({ key: 'pill', label: this._t('dashboard_todo_pill') });
      const stock = this._hass?.states?.['sensor.household_product_stock']?.attributes;
      const used = new Set((Array.isArray(stock?.consumption_log) ? stock.consumption_log : []).map((entry) => String(entry?.product || '').toLowerCase()));
      const low = ['tampon', 'pad', 'liner']
        .filter((product) => used.has(product) && Number(stock?.inventory?.[product]) <= Number(stock?.thresholds?.[product]?.critical ?? 5))
        .map((product) => this._t(product));
      if (low.length) {
        items.push({ key: 'stock', label: this._t('dashboard_todo_stock').replace('{products}', low.join(', ')), plain: this._layoutPrefs()?.widgetVisibility?.inventory_card === false });
      }
      return items;
    }

    // One card for everything that is done day by day: period buttons, LH test, temperature, pill, stock note. Rows that apply
    // are shown, done ones get a check mark; the doctor report sits behind "More". Nothing applies (discreet mode): no card.
    _renderTodayCard(stateObj, discreetMode) {
      if (!stateObj) return '';
      const items = discreetMode ? [] : this._todayOpenItems(stateObj);
      const stock = items.find((item) => item.key === 'stock');
      const pill = stateObj.attributes?.pill_pack;
      const pillRow = !discreetMode && pill && !pill.in_pause && !NON_CYCLE_STATES.includes(String(stateObj.state || ''))
        ? `<div class="today-row${pill.today_taken ? ' done' : ''}"><span class="today-label">${escapeHtml(this._t('opt_pill'))}</span>${pill.today_taken ? '' : `<button type="button" class="primary" data-action="todo" data-todo="pill">${escapeHtml(this._t('dashboard_todo_pill'))}</button>`}</div>`
        : '';
      const stockRow = stock
        ? `<div class="today-row"><span class="today-label">${escapeHtml(stock.label)}</span>${stock.plain ? '' : `<button type="button" data-action="todo" data-todo="stock">${escapeHtml(this._t('dashboard_todo_stock_show'))}</button>`}</div>`
        : '';
      const rows = `${this._renderPeriodActions(stateObj, discreetMode)}
        ${this._renderLhTestActions(stateObj, discreetMode)}
        ${this._renderTemperatureAction(stateObj, discreetMode)}
        ${this._renderPainAction(stateObj, discreetMode)}
        ${this._renderCopyYesterday(stateObj, discreetMode)}
        ${pillRow}${stockRow}`.trim();
      const report = `${this._renderDoctorReportAction(discreetMode)}${this._renderExportActions(stateObj, discreetMode)}`.trim();
      if (!rows && !report) return '';
      const more = this._todayMore || this._doctorReportBusy || this._wallCalendarBusy;
      const badge = items.length
        ? `<span class="today-count">${escapeHtml(this._t('dashboard_today_open_count').replace('{count}', String(items.length)))}</span>`
        : '';
      const moreButton = report
        ? `<button type="button" class="today-more" data-action="toggle-today-more" aria-expanded="${!!more}">${escapeHtml(this._t('dashboard_today_more'))} ${more ? '▴' : '▾'}</button>`
        : '';
      return `<section class="card today-card" aria-label="${escapeHtml(this._t('dashboard_today'))}">
        <div class="today-head"><h2>${escapeHtml(this._t('dashboard_today'))}</h2>${badge}${moreButton}</div>
        ${rows}${more ? report : ''}
      </section>`;
    }

    _openTodo(key) {
      if (key === 'pill') {
        this._logPillTaken();
        return;
      }
      const el = key === 'stock' ? this.shadowRoot?.querySelector('[data-mount="inventory-card"]') : null;
      el?.scrollIntoView?.({ block: 'center', behavior: this._prefs?.animations === false ? 'auto' : 'smooth' });
    }

    // Same call as the pill card: today's contraception method "pill" is the intake.
    async _logPillTaken() {
      if (!this._hass || !this._selectedEntityId) return;
      const attrs = this._hass.states?.[this._selectedEntityId]?.attributes || {};
      try {
        await this._hass.callService('menstruation_cycle', 'add_symptom', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          date: this._todayIso(),
          symptom_data: { contraception_method: 'pill' },
        });
        this._message = this._t('dashboard_pill_done');
      } catch (_error) {
        this._message = this._t('pill_card_save_error');
      }
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    // Date and chart period in ONE chip: shows "8 Nov 2026 · Default" with a caret, the invisible select on top opens the period list.
    _renderRangePicker() {
      const current = CHART_RANGES.includes(this._prefs?.chartRange) ? this._prefs.chartRange : 'auto';
      const label = { auto: 'dashboard_range_auto', 3: 'months_3', 6: 'months_6', 12: 'months_12', all: 'dashboard_range_all' };
      const options = CHART_RANGES.map((value) => `<option value="${value}"${value === current ? ' selected' : ''}>${escapeHtml(`${this._t('dashboard_chart_range')}: ${this._t(label[value])}`)}</option>`).join('');
      const aria = escapeHtml(this._t('dashboard_chart_range'));
      return `<label class="chip-select range-chip" title="${aria}"><ha-icon icon="mdi:calendar-range"></ha-icon><span class="chip-text"><span class="chip-date">${escapeHtml(this._todayText('short'))} · </span>${escapeHtml(this._t(label[current]))}</span><ha-icon class="chip-caret" icon="mdi:chevron-down"></ha-icon><select class="range-picker" data-pref="chartRange" aria-label="${aria}">${options}</select></label>`;
    }

    // Jump bar: one chip per group that has a visible card (shown from three groups on, below that there is little to jump over).
    _renderJumpNav(shownIds) {
      const groups = NAV_GROUPS.filter(([, , ids]) => ids.some((id) => shownIds.includes(id)));
      if (groups.length < 3) return '';
      const aria = escapeHtml(this._t('dashboard_nav_aria'));
      const options = groups.map(([key, label]) => `<option value="${key}" data-group="${key}">${escapeHtml(this._t(label))}</option>`).join('');
      return `<nav class="jump-nav" aria-label="${aria}"><label class="chip-select jump-chip" title="${aria}"><ha-icon icon="mdi:format-list-bulleted"></ha-icon><span class="chip-text">${aria}</span><ha-icon class="chip-caret" icon="mdi:chevron-down"></ha-icon><select data-action="jump-select" aria-label="${aria}"><option value="" selected disabled hidden>${aria}</option>${options}</select></label></nav>`;
    }

    _jumpTo(group) {
      const ids = (NAV_GROUPS.find(([key]) => key === group) || [0, 0, []])[2];
      const card = Array.from(this.shadowRoot?.querySelectorAll?.('[data-card]') || []).find((el) => ids.includes(el.dataset.card));
      card?.scrollIntoView?.({ block: 'start', behavior: this._prefs?.animations === false ? 'auto' : 'smooth' });
    }

    _todayText(month = 'long') {
      try {
        return new Date().toLocaleDateString(this._localeCode(), { day: 'numeric', month, year: 'numeric' });
      } catch (_err) {
        return this._formatDate(this._todayIso());
      }
    }

    _renderTodayPill() {
      return `<div class="today-pill">${escapeHtml(this._todayText())}</div>`;
    }

    _renderLastUpdated(stateObj) {
      if (!stateObj) return '';
      const ts = stateObj.last_updated || stateObj.last_changed;
      const formatted = this._formatDateTime(ts);
      if (!formatted) return '';
      return `<p class="helper" style="margin:2px 0 -10px;font-size:0.7rem;">${this._t('dashboard_last_updated') || 'Zuletzt aktualisiert'}: ${escapeHtml(formatted)}</p>`;
    }

    /**
     * Warns when the current logged contraception method suppresses ovulation
     * (or can) — the whole prediction system (cycle length, fertile window,
     * ovulation, 3-over-6 rule) assumes a natural, unsuppressed cycle, so those
     * predictions are unreliable while such a method is active. Also surfaces a
     * renewal reminder for methods with a known typical validity period (IUD,
     * implant, injection) as they approach their estimated due date.
     *
     * Hidden entirely in discreet mode — current contraception method is itself
     * sensitive personal info, consistent with how other identifying details
     * are suppressed there.
     */
    _renderPeriodActions(stateObj, discreetMode) {
      if (discreetMode || !stateObj) return '';
      const state = String(stateObj.state || '');
      if (NON_CYCLE_STATES.includes(state)) return '';
      const running = state === 'period' || stateObj.attributes?.current_bleeding_block?.is_active === true;
      const button = (action, days, key) =>
        `<button type="button" data-action="${action}" data-days-ago="${days}">${escapeHtml(this._t(key))}</button>`;
      const pending = this._periodStartConfirm;
      if (!running && pending && pending.entityId === this._selectedEntityId) {
        const question = this._t('dashboard_period_start_confirm').replace('{days}', String(pending.gap));
        return `<div class="today-row today-confirm" role="group">
          <p style="margin:0 0 6px;">${escapeHtml(question)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${button('period-start-spotting', pending.daysAgo, 'dashboard_period_start_as_spotting')}
            ${button('period-start-confirm', pending.daysAgo, 'dashboard_period_start_new')}
            ${button('period-start-cancel', pending.daysAgo, 'dashboard_period_start_cancel')}
          </div>
        </div>`;
      }
      const buttons = running
        ? button('period-end', 0, 'dashboard_period_end_today')
        : `${button('period-start', 0, 'dashboard_period_start_today')} ${button('period-start', 1, 'dashboard_period_start_yesterday')}`;
      return `<div class="today-row">${buttons}</div>`;
    }

    // One-tap LH (ovulation) test for today, offered inside the fertile window. A positive test moves the ovulation estimate.
    _lhTestOffered(stateObj) {
      if (!stateObj) return false;
      const state = String(stateObj.state || '');
      if (state === 'period' || NON_CYCLE_STATES.includes(state)) return false;
      const attrs = stateObj.attributes || {};
      const today = this._todayIso();
      if (!attrs.fertile_window_start || !attrs.fertile_window_end) return false;
      return today >= attrs.fertile_window_start && today <= attrs.fertile_window_end;
    }

    _renderLhTestActions(stateObj, discreetMode) {
      if (discreetMode || !this._lhTestOffered(stateObj)) return '';
      const current = this._todaysLhTests(stateObj);
      const button = (value, key) =>
        `<button type="button" class="${current.includes(value) ? 'mode-btn active' : ''}" data-action="lh-test" data-value="${value}" aria-pressed="${current.includes(value)}">${escapeHtml(this._t(key))}</button>`;
      const done = current.some((value) => value === 'positive_ovulation' || value === 'negative_ovulation');
      return `<div class="today-row${done ? ' done' : ''}" role="group" aria-label="${escapeHtml(this._t('dashboard_lh_label'))}">
        <span class="today-label">${escapeHtml(this._t('dashboard_lh_label'))}</span>
        ${button('positive_ovulation', 'dashboard_lh_positive')} ${button('negative_ovulation', 'dashboard_lh_negative')}
      </div>`;
    }

    // Only the two LH values are looked up in the result, so other tests of the day do no harm.
    _todaysLhTests(stateObj) {
      const entry = this._getFullSymptomHistory(stateObj).find((item) => item?.date === this._todayIso());
      return Array.isArray(entry?.test) ? entry.test : (entry?.test ? [entry.test] : []);
    }

    // The service replaces the whole "test" field of a day, so keep today's other tests (e.g. a pregnancy test).
    async _logLhTest(value) {
      if (value !== 'positive_ovulation' && value !== 'negative_ovulation') return;
      if (!this._hass || !this._selectedEntityId) return;
      const stateObj = this._hass.states?.[this._selectedEntityId];
      const attrs = stateObj?.attributes || {};
      const entry = this._getFullSymptomHistory(stateObj).find((item) => item?.date === this._todayIso());
      const existing = Array.isArray(entry?.test) ? entry.test : (entry?.test ? [entry.test] : []);
      const others = existing.filter((item) => item !== 'positive_ovulation' && item !== 'negative_ovulation');
      try {
        await this._hass.callService('menstruation_cycle', 'add_symptom', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          date: this._todayIso(),
          symptom_data: { test: [...others, value] },
        });
        this._message = this._t('dashboard_lh_done');
      } catch (_error) {
        this._message = this._t('dashboard_period_action_error');
      }
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    // Quick entry for today's basal temperature, offered to people who logged one in the last 14 days.
    // The unit (°C/°F) is a profile option the panel does not know, so the service validates the value.
    // Temperature entries of the last 14 days; the row (and the "open today" chip) only exist for people who log one.
    _recentTemperatures(stateObj) {
      if (!stateObj || NON_CYCLE_STATES.includes(String(stateObj.state || ''))) return [];
      const since = new Date();
      since.setDate(since.getDate() - 14);
      const sinceIso = `${since.getFullYear()}-${String(since.getMonth() + 1).padStart(2, '0')}-${String(since.getDate()).padStart(2, '0')}`;
      const today = this._todayIso();
      return this._getFullSymptomHistory(stateObj)
        .filter((item) => item && item.basal_temp != null && item.date >= sinceIso && item.date <= today);
    }

    _renderTemperatureAction(stateObj, discreetMode) {
      if (discreetMode || !stateObj) return '';
      const today = this._todayIso();
      const logged = this._recentTemperatures(stateObj);
      if (!logged.length) return '';
      const current = logged.find((item) => item.date === today);
      const unit = this._temperatureUnit(stateObj.attributes);
      const label = this._t('dashboard_temp_label');
      return `<div class="today-row${current ? ' done' : ''}" role="group" aria-label="${escapeHtml(label)}">
        <span class="today-label">${escapeHtml(label)}</span>
        <input type="text" inputmode="decimal" size="6" data-action="temp-input" value="${escapeHtml(current ? this._displayTemperature(current.basal_temp, unit, 2) : '')}" aria-label="${escapeHtml(label)} ${escapeHtml(unit)}" />
        <span>${escapeHtml(unit)}</span>
        <button type="button" data-action="temp-save">${escapeHtml(this._t('dashboard_temp_save'))}</button>
      </div>`;
    }

    async _saveTemperature() {
      if (!this._hass || !this._selectedEntityId) return;
      const raw = String(this.shadowRoot?.querySelector('input[data-action="temp-input"]')?.value ?? '').trim().replace(',', '.');
      const value = Number(raw);
      if (raw === '' || !Number.isFinite(value)) {
        this._message = this._t('dashboard_temp_invalid');
        this.render();
        return;
      }
      const attrs = this._hass.states?.[this._selectedEntityId]?.attributes || {};
      try {
        await this._hass.callService('menstruation_cycle', 'add_symptom', {
          entity_id: this._selectedEntityId,
          ...(attrs.profile ? { profile: attrs.profile } : {}),
          date: this._todayIso(),
          symptom_data: { basal_temp: value },
        });
        this._message = this._t('dashboard_temp_done');
      } catch (error) {
        this._message = (error && error.message) || this._t('dashboard_period_action_error');
      }
      try {
        await this._hass.callService('homeassistant', 'update_entity', { entity_id: this._selectedEntityId });
      } catch (_error) {
        // update_entity may be unavailable in some environments — non-fatal.
      }
      this.render();
    }

    _renderContraceptionWarning(stateObj, discreetMode) {
      if (discreetMode) return '';
      const status = stateObj?.attributes?.contraception_status;
      if (!status || typeof status !== 'object') return '';

      const parts = [];
      if (status.is_hormonal) {
        parts.push(
          `<p style="margin:0;">⚠ ${escapeHtml(this._t('dashboard_contraception_accuracy_warning') || 'Hormonelle Verhütung kann den Eisprung unterdrücken — Zyklus- und Fruchtbarkeitsvorhersagen sind währenddessen nicht zuverlässig.')}</p>`
        );
      }
      if (status.renewal_reminder_due && status.renewal_due_date) {
        const dueLabel = this._formatDate(status.renewal_due_date);
        parts.push(
          `<p style="margin:${status.is_hormonal ? '4px' : '0'} 0 0;">🔔 ${escapeHtml(this._t('dashboard_contraception_renewal_due') || 'Verhütungsmethode könnte bald einen Wechsel benötigen')} (${escapeHtml(dueLabel)})</p>`
        );
      }
      const rhythm = status.rhythm && typeof status.rhythm === 'object' ? status.rhythm : null;
      if (rhythm && rhythm.event && rhythm.date) {
        const stepText = this._t(`dashboard_contraception_step_${rhythm.event}`);
        const nextText = this._t('dashboard_contraception_next_step').replace('{step}', stepText).replace('{date}', this._formatDate(rhythm.date));
        parts.push(`<p style="margin:${parts.length ? '4px' : '0'} 0 0;">&#128260; ${escapeHtml(nextText)}</p>`);
      }
      // A confirmation restarts the renewal period (IUD, implant, injection) or the patch/ring pack.
      const packDue = rhythm && (rhythm.event === 'patch_new' || rhythm.event === 'ring_insert') && rhythm.days_until <= 2;
      if (status.renewal_reminder_due || packDue) {
        parts.push(`<p style="margin:4px 0 0;"><button type="button" data-action="confirm-contraception-renewal">${escapeHtml(this._t('dashboard_contraception_renewed_button'))}</button></p>`);
      }
      if (status.current_method === 'pill' && status.pill_streak_days > 0 && status.pill_last_taken) {
        const streakText = (this._t('dashboard_contraception_pill_streak') || 'Pillen-Serie: {days} Tage in Folge (zuletzt eingetragen: {date})')
          .replace('{days}', String(status.pill_streak_days))
          .replace('{date}', this._formatDate(status.pill_last_taken));
        parts.push(`<p style="margin:${parts.length ? '4px' : '0'} 0 0;">💊 ${escapeHtml(streakText)}</p>`);
      }
      if (!parts.length) return '';

      return `
        <div class="helper" style="margin:6px 0 0;padding:10px 12px;border-radius:10px;background:var(--mc-amber-tint,#FBEEDC);color:var(--mc-amber-deep,#8a5a12);font-size:0.78rem;">
          ${parts.join('')}
        </div>`;
    }

    // Profile switcher, compact like in the macOS app: one round avatar (profile colour as ring, small arrow badge),
    // a tap opens a short list of all profiles. Shown for a single profile too (it carries the identity).
    _renderEntityPicker(availableEntities) {
      let entities = (Array.isArray(availableEntities) ? availableEntities : []).filter((entity) => entity?.entityId);
      const selectedId = this._selectedEntityId;
      if (!entities.length && selectedId && this._hass?.states?.[selectedId]) {
        entities = [{ entityId: selectedId, name: this._hass.states[selectedId].attributes?.friendly_name || selectedId }];
      }
      if (!entities.length) return '';
      const nameOf = (entity) => String(entity.name ?? entity.entityId);
      const identityOf = (entity) => {
        const attrs = this._hass?.states?.[entity.entityId]?.attributes || {};
        return { profile: attrs.profile || entity.profile || entity.name, friendly_name: attrs.friendly_name || entity.name, profile_picture: attrs.profile_picture };
      };
      const current = entities.find((entity) => entity.entityId === selectedId) || entities[0];
      const open = this._profileMenuOpen === true && entities.length > 0;
      const label = `${this._t('dashboard_entity_picker_aria')}: ${nameOf(current)}`;
      const button = `<button type="button" class="profile-avatar" data-action="profile-menu-toggle" aria-haspopup="menu" aria-expanded="${open}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">${this._avatarHtml(identityOf(current), 34)}<svg class="profile-chevron" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
      const items = entities.map((entity) => {
        const active = entity.entityId === current.entityId;
        return `<button type="button" role="menuitemradio" aria-checked="${active}" class="profile-item${active ? ' active' : ''}" data-action="select-entity" data-entity-id="${escapeHtml(entity.entityId)}">${this._avatarHtml(identityOf(entity), 26)}<span class="profile-name">${escapeHtml(nameOf(entity))}</span>${active ? '<span class="profile-check" aria-hidden="true">✓</span>' : ''}</button>`;
      }).join('');
      return `<div class="profile-switcher">${button}${open ? `<div class="profile-menu" role="menu" aria-label="${escapeHtml(this._t('dashboard_entity_picker_aria'))}">${items}</div>` : ''}</div>`;
    }

    _toggleProfileMenu(force) {
      this._profileMenuOpen = typeof force === 'boolean' ? force : !this._profileMenuOpen;
      this.render();
      const root = this.shadowRoot;
      if (this._profileMenuOpen) root?.querySelector?.('.profile-menu [aria-checked="true"]')?.focus?.();
      else if (force === false) root?.querySelector?.('.profile-avatar')?.focus?.();
    }

    render() {
      if (!this.shadowRoot) return;
      try {
        this._renderContent();
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[menstruation-cycle] Dashboard render error:', err);
        this.shadowRoot.innerHTML = `
          <style>:host { display: block; padding: 16px; }</style>
          <main>
            <h1>Cycle Dashboard</h1>
            <p style="color:var(--error-color,#dc2626)">Dashboard failed to render. Please reload the page.</p>
          </main>
        `;
      }
    }

    _renderUnavailableState(stateObj, availableEntities) {
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block; height: 100%;
            color: var(--primary-text-color, #1f2937);
            font-family: 'Inter', var(--paper-font-body1_-_font-family, sans-serif);
          }
          .mc-unavailable-page { padding: 16px; display: grid; gap: 16px; }
          .mc-unavailable-card {
            background: var(--card-background-color, #fff);
            border: 1px solid var(--divider-color, #e5e7eb);
            border-radius: 20px;
            padding: 40px 24px;
            text-align: center;
          }
          .mc-unavailable-icon { font-size: 2rem; margin-bottom: 10px; }
          .mc-unavailable-title { font-family: var(--mc-font-display, serif); font-size: 1.1rem; font-weight: 500; margin: 0 0 8px; }
          .mode-switch { display: flex; gap: 3px; background: var(--mc-sand, #f3ebe7); border: 1px solid var(--divider-color, #e5e7eb); border-radius: 999px; padding: 3px; flex-wrap: wrap; }
          .mode-btn { border: none; background: transparent; cursor: pointer; font-size: 0.78rem; font-weight: 600; color: var(--secondary-text-color, #5f6673); padding: 7px 14px; border-radius: 999px; white-space: nowrap; }
          .mode-btn.active { background: var(--card-background-color, #fff); color: var(--mc-rose-deep, #C43F5E); box-shadow: 0 1px 2px rgba(0,0,0,.08); }
          .entity-picker { border: 1px solid var(--divider-color, #d1d5db); border-radius: 999px; padding: 7px 12px; background: var(--card-background-color, #fff); color: inherit; font-size: 0.875rem; }
        </style>
        <div class="mc-unavailable-page">
          <header class="toolbar" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <h1 style="margin:0;font-size:1.25rem;">${this._t('dashboard_page_title')}</h1>
            ${this._renderEntityPicker(availableEntities)}
          </header>
          <div class="mc-unavailable-card">
            <div class="mc-unavailable-icon" aria-hidden="true">⚠️</div>
            <p class="mc-unavailable-title">${this._t('dashboard_sensor_unavailable') || 'Sensor gerade nicht verfügbar'}</p>
            <p class="helper">${this._t('dashboard_sensor_unavailable_hint') || 'Die Entity meldet aktuell "nicht verfügbar" — das passiert z. B. kurz nach einem Neustart oder während die Integration neu lädt. Meist behebt sich das von selbst innerhalb weniger Sekunden.'}</p>
          </div>
        </div>
      `;
    }

    _renderLoadingState() {
      const skeletonCards = Array.from({ length: 4 }).map((_, i) => `
        <div class="mc-skel-card" style="animation-delay:${i * 80}ms;"></div>
      `).join('');
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block; height: 100%;
            color: var(--primary-text-color, #1f2937);
            font-family: 'Inter', var(--paper-font-body1_-_font-family, sans-serif);
          }
          .mc-loading-page { padding: 16px; display: grid; gap: 16px; }
          .mc-loading-spin {
            display: flex; align-items: center; gap: 10px;
            font-size: 0.875rem; color: var(--secondary-text-color, #5f6673);
          }
          .mc-spinner {
            width: 16px; height: 16px; border-radius: 50%;
            border: 2px solid var(--divider-color, #e5e7eb);
            border-top-color: var(--mc-rose-deep, #C43F5E);
            animation: mc-spin 0.8s linear infinite;
          }
          @keyframes mc-spin { to { transform: rotate(360deg); } }
          .mc-skel-grid {
            display: grid; gap: 16px;
            grid-template-columns: repeat(12, 1fr);
          }
          @media (max-width: 900px) { .mc-skel-grid { grid-template-columns: 1fr; } }
          .mc-skel-card {
            grid-column: span 6;
            height: 140px; border-radius: 20px;
            background: linear-gradient(90deg, var(--divider-color, #e5e7eb) 25%, var(--card-background-color, #f3f4f6) 50%, var(--divider-color, #e5e7eb) 75%);
            background-size: 200% 100%;
            animation: mc-shimmer 1.4s ease-in-out infinite;
          }
          @media (max-width: 900px) { .mc-skel-card { grid-column: span 1; } }
          @keyframes mc-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
          @media (prefers-reduced-motion: reduce) {
            .mc-spinner, .mc-skel-card { animation: none; }
          }
        </style>
        <div class="mc-loading-page">
          <div class="mc-loading-spin"><span class="mc-spinner"></span><span>${this._t('dashboard_loading')}</span></div>
          <div class="mc-skel-grid">${skeletonCards}</div>
        </div>
      `;
    }

    _renderContent() {
      if (!this.shadowRoot) return;
      if (!this._hass) {
        this._renderLoadingState();
        return;
      }
      const stateObj = this._selectedEntityId ? (this._hass?.states?.[this._selectedEntityId] || null) : null;
      const availableEntities = this._availableEntities || this._getAvailableEntitiesFallback();

      if (stateObj && stateObj.state === 'unavailable') {
        this._renderUnavailableState(stateObj, availableEntities);
        return;
      }

      const discreetMode = !!this._prefs?.discreetMode;
      const mode = this._resolveContentMode(stateObj);
      const order = this._widgetIdsForMode(mode, this._layoutPrefs()?.widgetOrder || WIDGET_IDS);
      const shown = [];
      const cards = order
        .map((widgetId) => {
          const html = this._renderWidget(widgetId, stateObj, discreetMode);
          if (!html) return html;
          if (this._editMode) return this._decorateEditCard(widgetId, html);
          shown.push(widgetId);
          return html.replace(/^<article class=/, `<article data-card="${widgetId}" class=`);
        })
        .filter(Boolean);

      const attrsForEmptyCheck = stateObj?.attributes || {};
      const hasAnyHistory = (Array.isArray(attrsForEmptyCheck.history) && attrsForEmptyCheck.history.length > 0)
        || (Array.isArray(attrsForEmptyCheck.grouped_starts) && attrsForEmptyCheck.grouped_starts.length > 0);
      const isFreshProfile = mode === 'cycle' && stateObj && !hasAnyHistory && !attrsForEmptyCheck.cycle_day;

      // Opening animation: once per open / profile switch, never on later updates (every update re-renders everything).
      const animations = this._prefs?.animations !== false; // dashboard setting "Animations"
      const enter = animations && !this._enterPlayed && cards.length > 0 && !isFreshProfile;
      const messagePop = animations && this._message && this._messageShown !== this._message;

      let cardHtml;
      if (isFreshProfile) {
        cardHtml = `
          <div class="empty-state mc-onboarding" role="status">
            <div class="mc-onboarding-icon" aria-hidden="true">🌱</div>
            <p class="mc-onboarding-title">${this._t('dashboard_onboarding_title') || 'Willkommen! Noch keine Daten erfasst.'}</p>
            <p class="helper">${this._t('dashboard_onboarding_hint') || 'Trage deinen ersten Zyklustag ein, um Vorhersagen, Diagramme und Auswertungen zu sehen.'}</p>
          </div>`;
      } else {
        cardHtml = cards.length
          ? this._renderFirstPeriodWelcome(stateObj, mode) + cards.join('')
          : `<div class="empty-state" role="status">
              <p>${this._t('dashboard_empty_state')}</p>
              <p class="helper">${this._t('dashboard_empty_state_hint')}</p>
              <button type="button" data-action="toggle-edit">${this._t('dashboard_edit_mode')}</button>
            </div>`;
      }

      this.shadowRoot.innerHTML = `
        <style>
          /* No runtime font download (privacy): installed fonts are used, system fonts otherwise. */
          :host {
            display: block; height: 100%;
            color: var(--primary-text-color, #1f2937);
            font-family: 'Inter', var(--paper-font-body1_-_font-family, sans-serif);
            /* Base hues stay fixed (brand identity); "-deep" text variants blend toward
               --primary-text-color and "-tint" backgrounds blend toward
               --card-background-color, so both automatically adapt to the active HA
               theme (light or dark) instead of being fixed light-mode pastels. */
            --mc-rose: var(--mc-accent, #E8637D);
            --mc-rose-deep: color-mix(in srgb, var(--mc-accent-deep, #C43F5E) 52%, var(--primary-text-color, #000) 48%);
            /* Fill behind white text (buttons, active tabs): dark enough for 4.5:1 in every accent colour and in light and dark. */
            --mc-accent-solid: color-mix(in srgb, var(--mc-accent, #E8637D) 70%, #000);
            --mc-rose-tint: color-mix(in srgb, var(--card-background-color, #fff) 84%, var(--mc-accent, #E8637D) 16%);
            --mc-plum: color-mix(in srgb, #6B3654 78%, var(--primary-text-color, #000) 22%);
            --mc-plum-tint: color-mix(in srgb, var(--card-background-color, #fff) 88%, #6B3654 12%);
            --mc-sage: #7C9885;
            --mc-sage-deep: color-mix(in srgb, #3F5A47 78%, var(--primary-text-color, #000) 22%);
            --mc-sage-tint: color-mix(in srgb, var(--card-background-color, #fff) 88%, #7C9885 12%);
            --mc-amber: #E3A23D;
            --mc-amber-deep: color-mix(in srgb, #8a5a12 78%, var(--primary-text-color, #000) 22%);
            --mc-amber-tint: color-mix(in srgb, var(--card-background-color, #fff) 88%, #E3A23D 12%);
            --mc-sand: color-mix(in srgb, var(--card-background-color, #fff) 88%, var(--mc-rose) 12%);
            --mc-font-display: 'Fraunces', Georgia, 'Times New Roman', serif;
            --mc-font-mono: 'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
          }
          /* Look chosen in the panel (per profile); "auto" leaves everything to Home Assistant. */
          :host([data-theme="dark"]) {
            color-scheme: dark; background: var(--primary-background-color);
            --primary-text-color: #e7e7ea; --secondary-text-color: #a3a3ad; --primary-background-color: #16171a;
            --card-background-color: #212226; --ha-card-background: #212226; --divider-color: #3b3c42;
          }
          :host([data-theme="light"]) {
            color-scheme: light; background: var(--primary-background-color);
            --primary-text-color: #1f2937; --secondary-text-color: #5f6673; --primary-background-color: #f5f5f7;
            --card-background-color: #fff; --ha-card-background: #fff; --divider-color: #e5e7eb;
          }
          .accent-picker { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
          .accent-swatch { width: 28px; height: 28px; padding: 0; border-radius: 50%; border: 3px solid transparent; cursor: pointer; box-shadow: 0 0 0 1px var(--divider-color, #d1d5db); }
          .accent-swatch[aria-pressed="true"] { border-color: var(--card-background-color, #fff); box-shadow: 0 0 0 2px var(--primary-text-color, #1f2937); }
          .view-code-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
          .view-code-row button { border: 1px solid var(--divider-color, #d1d5db); border-radius: 10px; background: var(--card-background-color, #fff); color: inherit; padding: 6px 12px; cursor: pointer; font-size: .85rem; }
          textarea[data-pref="viewCode"] { width: 100%; box-sizing: border-box; margin-top: 6px; border-radius: 8px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; font: .75rem var(--mc-font-mono); padding: 6px 8px; resize: vertical; }
          .pain-scale { display: flex; gap: 4px; flex-wrap: wrap; }
          .pain-scale button { min-width: 30px; height: 30px; padding: 0; border-radius: 50%; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; cursor: pointer; font: inherit; font-size: .8rem; }
          .pain-scale button[aria-pressed="true"] { background: var(--mc-accent-solid); border-color: transparent; color: #fff; font-weight: 600; }
          .week-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
          .week-item { display: grid; grid-template-columns: 10px 1fr auto; align-items: baseline; gap: 10px; }
          .week-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--mc-rose); align-self: center; }
          .week-fertile .week-dot { background: var(--mc-sage); }
          .week-ovulation .week-dot { background: var(--mc-amber); }
          .week-pill_pause .week-dot, .week-pill_new .week-dot { background: var(--mc-plum); }
          .week-renewal .week-dot { background: var(--secondary-text-color, #5f6673); }
          .week-when { text-align: right; font-size: .85rem; }
          .week-rel { color: var(--secondary-text-color); font-size: .78rem; }
          .hs-controls { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
          .hs-controls input, .hs-controls select { padding: 7px 10px; border-radius: 8px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; font: inherit; font-size: .85rem; }
          .hs-controls input { flex: 1 1 14rem; min-width: 0; }
          .hs-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
          .hs-row { width: 100%; display: grid; grid-template-columns: 9.5rem 1fr; gap: 10px; align-items: baseline; text-align: left; padding: 8px 10px; border-radius: 10px; border: 1px solid transparent; background: transparent; color: inherit; cursor: pointer; font: inherit; }
          .hs-row:hover, .hs-row:focus-visible { background: var(--mc-sand); border-color: var(--divider-color, #e5e7eb); }
          .hs-date { font-size: .82rem; color: var(--secondary-text-color); }
          .hs-chips { display: flex; gap: 6px; flex-wrap: wrap; }
          .hs-chip { padding: 2px 8px; border-radius: 999px; background: var(--mc-rose-tint); font-size: .78rem; }
          .hs-more { margin-top: 8px; padding: 6px 16px; border-radius: 999px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; cursor: pointer; font: inherit; font-size: .85rem; }
          @media (max-width: 700px) { .hs-row { grid-template-columns: 1fr; gap: 4px; } }
          .profile-switcher { position: relative; flex: none; }
          .profile-avatar { position: relative; width: 42px; height: 42px; padding: 0; border: none; border-radius: 50%; background: transparent; cursor: pointer; display: grid; place-items: center; color: var(--primary-text-color, #1f2937); }
          .profile-avatar > img { display: block; }
          .profile-chevron { position: absolute; right: -2px; bottom: -1px; width: 15px; height: 15px; padding: 2px; box-sizing: border-box; border-radius: 50%; background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #d1d5db); }
          .profile-menu { position: absolute; z-index: 960; top: calc(100% + 8px); left: 0; min-width: 190px; max-width: 80vw; display: grid; gap: 2px; padding: 6px; border-radius: 14px; background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #e5e7eb); box-shadow: 0 12px 32px -10px rgba(0,0,0,.35); }
          .profile-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 7px 10px; border: none; border-radius: 10px; background: transparent; color: inherit; cursor: pointer; font: inherit; font-size: .9rem; text-align: left; }
          .profile-item:hover, .profile-item:focus-visible { background: var(--mc-sand); }
          .profile-item.active { font-weight: 600; }
          .profile-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .profile-check { color: var(--mc-rose-deep); }
          .status-banner { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 14px; border-radius: 12px; background: var(--mc-sand); border-left: 4px solid var(--mc-amber); font-size: .88rem; }
          .status-banner.warn { border-left-color: var(--error-color, #dc2626); }
          .status-banner button { flex: none; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; cursor: pointer; font: inherit; font-size: .82rem; }
          .card.is-syncing { opacity: .62; transition: opacity .2s; }
          .load-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; overflow: hidden; border-radius: 3px; background: color-mix(in srgb, var(--mc-rose-deep) 18%, transparent); }
          .load-bar span { display: block; height: 100%; width: 40%; border-radius: 3px; background: var(--mc-accent-solid, #C43F5E); animation: mc-load 1.1s ease-in-out infinite; }
          @keyframes mc-load { from { transform: translateX(-100%); } to { transform: translateX(250%); } }
          .cde-list, .wr-list { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 6px; }
          .cde-row { display: grid; gap: 4px; }
          .cde-when, .cde-none { font-size: .8rem; color: var(--secondary-text-color); }
          .wr-strip { display: flex; gap: 6px; }
          .mc-tip { position: fixed; z-index: 30; max-width: 180px; padding: 4px 8px; border-radius: 8px; background: var(--primary-text-color, #1f2937); color: var(--card-background-color, #fff); font-size: .75rem; line-height: 1.3; pointer-events: none; text-align: center; }
          [data-tip] { cursor: default; }
          .cc-pick { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-left: 28%; }
          .cc-pick select { min-width: 0; padding: 4px 6px; border-radius: 8px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; font: inherit; font-size: .82rem; }
          .cc-table { width: 100%; margin-top: 8px; border-collapse: collapse; font-size: .85rem; table-layout: fixed; }
          .cc-table th { width: 28%; text-align: left; font-weight: 400; color: var(--secondary-text-color); }
          .cc-table th, .cc-table td { padding: 5px 6px 5px 0; border-top: 1px solid var(--divider-color, #e5e7eb); vertical-align: top; overflow-wrap: anywhere; }
          .cc-table td { padding-left: 6px; font-weight: 600; }
          .cc-metric { margin-top: 10px; }
          .cc-metric select { padding: 4px 6px; border-radius: 8px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; font: inherit; font-size: .82rem; }
          .pc-list { list-style: none; margin: 0 0 6px; padding: 0; display: grid; gap: 4px; }
          .pc-row { display: grid; grid-template-columns: 5.5rem 1fr 7rem; gap: 8px; align-items: center; font-size: .8rem; }
          .pc-date { color: var(--secondary-text-color); }
          .pc-track { position: relative; height: 10px; border-radius: 5px; background: var(--divider-color, #e5e7eb); }
          .pc-track::after { content: ''; position: absolute; left: 50%; top: -2px; bottom: -2px; width: 1px; background: var(--secondary-text-color); }
          .pc-bar { position: absolute; top: 0; bottom: 0; border-radius: 5px; background: var(--mc-rose-deep); }
          .pc-bar.ok { background: var(--mc-sage-deep, #3F5A47); }
          .cc-only { display: inline-flex; align-items: center; gap: 5px; margin-left: 10px; font-size: .8rem; color: var(--secondary-text-color); }
          .cc-chart { margin-top: 8px; }
          .cc-legend { display: flex; flex-wrap: wrap; gap: 4px 14px; margin-top: 4px; font-size: .75rem; color: var(--secondary-text-color); }
          .cc-key { display: inline-flex; align-items: center; gap: 5px; }
          .wr-share { align-self: flex-start; margin-top: 8px; padding: 4px 14px; border-radius: 999px; border: 1px solid var(--divider-color, #d1d5db); background: transparent; color: inherit; cursor: pointer; font: inherit; font-size: .8rem; }
          .wr-day { flex: 1; text-align: center; padding: 5px 0; border-radius: 8px; background: var(--mc-sand); font-size: .75rem; color: var(--secondary-text-color); }
          .wr-day.on { background: var(--mc-accent-solid); color: #fff; font-weight: 600; }
          .wr-list li { display: flex; justify-content: space-between; gap: 12px; font-size: .88rem; }
          .wr-list li span { color: var(--secondary-text-color); }
          .wr-list li strong { text-align: right; font-weight: 600; }
          .wizard { max-width: 460px; }
          .wizard-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 10px; }
          .wizard-head h2 { margin: 0; font-family: var(--mc-font-display); font-size: 1.15rem; font-weight: 500; }
          .wizard h3 { margin: 6px 0 10px; font-size: 1rem; }
          .wizard-controls { display: grid; gap: 12px; }
          .wizard-controls label { display: grid; gap: 4px; }
          .wizard-controls label.toggle { display: flex; align-items: center; gap: 8px; }
          .wizard-controls select { padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; }
          .wizard-choices { display: grid; gap: 8px; }
          .wizard-choice { display: grid; gap: 2px; text-align: left; padding: 10px 14px; border-radius: 12px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; cursor: pointer; font: inherit; }
          .wizard-choice span { font-size: .8rem; color: var(--secondary-text-color); }
          .wizard-choice[aria-pressed="true"] { border-color: var(--mc-rose); background: var(--mc-rose-tint); }
          .wizard input[type="text"] { width: 100%; box-sizing: border-box; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: inherit; }
          .wizard-actions { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 16px; }
          .wizard-nav { display: flex; gap: 8px; }
          .wizard-actions button { border: 1px solid var(--divider-color, #d1d5db); border-radius: 999px; background: var(--card-background-color, #fff); color: inherit; padding: 6px 16px; cursor: pointer; font: inherit; font-size: .85rem; }
          .wizard-actions .mode-btn.active { background: var(--mc-accent-solid); color: #fff; border-color: transparent; }
          .ptr { position: fixed; top: 12px; left: 50%; transform: translateX(-50%); z-index: 40; padding: 6px 14px; border-radius: 999px; background: var(--card-background-color, #fff); border: 1px solid var(--divider-color, #d1d5db); box-shadow: 0 2px 8px rgba(0,0,0,.15); font-size: .8rem; pointer-events: none; }
          .page { padding: 16px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
          /* The header stays in view while scrolling (not in edit mode, where the edit bar is the sticky one). */
          .toolbar {
            display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;
            position: sticky; top: 0; z-index: 15; padding: 8px 0; margin: -8px 0;
            background: color-mix(in srgb, var(--primary-background-color, #f5f5f5) 85%, transparent);
            -webkit-backdrop-filter: saturate(180%) blur(12px); backdrop-filter: saturate(180%) blur(12px);
          }
          .page.editing .toolbar { position: static; }
          .subnav { flex: 1 1 100%; display: flex; align-items: center; gap: 12px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; }
          .subnav::-webkit-scrollbar { display: none; }
          .jump-nav, .view-switch { display: flex; gap: 6px; flex: none; }
          .view-switch { padding: 3px; border-radius: 999px; background: var(--mc-sand); border: 1px solid var(--divider-color, #e5e7eb); }
          .toolbar .view-switch button { height: 28px; padding: 0 14px; font-size: .78rem; white-space: nowrap; border: none; background: transparent; }
          .toolbar .view-switch button[aria-pressed="true"] { background: var(--card-background-color, #fff); color: var(--mc-rose-deep); box-shadow: 0 1px 2px rgba(0,0,0,.1); }
          .view-switch + .jump-nav { padding-left: 12px; border-left: 1px solid var(--divider-color, #e5e7eb); }
          .edit-chip.active { background: var(--mc-rose-tint); border-color: var(--mc-rose); color: var(--mc-rose-deep); font-weight: 600; }
          .edit-view-name { display: inline-flex; align-items: center; gap: 8px; }
          .edit-view-name input { width: 12rem; }
          .toolbar .jump-nav button { height: 30px; padding: 0 12px; font-size: .78rem; white-space: nowrap; flex: none; }
          [data-card] { scroll-margin-top: 112px; }
          .toolbar h1 { margin: 0; font-family: var(--mc-font-display); font-weight: 500; font-size: 1.4rem; letter-spacing: -0.01em; }
          .toolbar button {
            border: 1px solid var(--divider-color, #d1d5db);
            border-radius: 999px;
            background: var(--mc-sand);
            color: inherit;
            padding: 0 16px;
            height: 42px;
            box-sizing: border-box;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 0.875rem;
            font-weight: 600;
            transition: background 0.15s, border-color 0.15s;
          }
          .toolbar button:hover { background: var(--mc-rose-tint); border-color: var(--mc-rose); }
          .toolbar button ha-icon { --mdc-icon-size: 20px; display: block; }
          .toolbar button.icon-only { width: 42px; padding: 0; }
          .entity-picker, .range-picker {
            width: auto;
            border: 1px solid var(--divider-color, #d1d5db);
            border-radius: 999px;
            padding: 0 12px;
            height: 42px;
            box-sizing: border-box;
            background: var(--mc-sand);
            color: inherit;
            cursor: pointer;
            font-size: 0.875rem;
          }
          .brand { display: flex; align-items: center; gap: 14px; }
          .brand-mark { width: 38px; height: 38px; flex: none; display: block; }
          .header-right { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
          /* Pill-style entity switcher — used instead of the dropdown when there are
             5 or fewer available entities, matching the mockup's mode-switch look. */
          .mode-switch {
            display: flex; gap: 3px;
            background: var(--mc-sand);
            border: 1px solid var(--divider-color, #e5e7eb);
            border-radius: 999px;
            padding: 3px;
            height: 42px;
            box-sizing: border-box;
            flex-wrap: wrap;
            align-items: center;
          }
          .mode-btn {
            border: none; background: transparent; cursor: pointer;
            font-family: 'Inter', sans-serif; font-size: 0.78rem; font-weight: 600;
            color: var(--secondary-text-color, #5f6673);
            padding: 7px 14px;
            border-radius: 999px;
            transition: background .15s ease, color .15s ease;
            white-space: nowrap;
          }
          /* Scoped to .mode-switch specifically — this is the one context
             where .mode-btn sits inside a fixed-height (42px) container and
             needs to fill it exactly. Padding-based sizing here could
             overflow the container depending on font line-height rendering,
             so it's centered via flex instead, which isn't sensitive to
             that. The other four .mode-btn usages (chat suggestions,
             quick-log options, save button) are NOT inside a fixed-height
             parent and rely on the base class's natural padding-based
             sizing above — this override must stay scoped, not applied to
             .mode-btn globally, or those would collapse to near-zero height. */
          .mode-switch .mode-btn {
            line-height: 1;
            padding: 0 14px;
            height: 100%;
            box-sizing: border-box;
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }
          .mc-chat-fab-button {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 950;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            border: none;
            background: var(--mc-accent-solid, #C43F5E);
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 16px rgba(0,0,0,0.25);
            cursor: pointer;
            transition: transform .15s ease;
          }
          .mc-chat-fab-button:hover { transform: scale(1.05); }
          .mc-chat-fab-button ha-icon { --mdc-icon-size: 26px; }
          .mc-chat-fab-panel {
            position: fixed;
            bottom: 88px;
            right: 20px;
            z-index: 950;
            width: min(400px, calc(100vw - 32px));
            max-height: min(640px, calc(100vh - 120px));
            background: var(--card-background-color, #fff);
            border-radius: 16px;
            box-shadow: 0 12px 40px rgba(0,0,0,0.3);
            display: flex;
            flex-direction: column;
            overflow: hidden;
          }
          .mc-chat-fab-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 16px;
            background: var(--mc-accent-solid, #C43F5E);
            color: #fff;
            font-family: var(--mc-font-display);
            font-weight: 500;
            flex: none;
          }
          .mc-chat-fab-close {
            border: none; background: none; color: #fff;
            display: flex; align-items: center; justify-content: center;
            cursor: pointer; padding: 4px; border-radius: 50%;
          }
          .mc-chat-fab-close:hover { background: rgba(255,255,255,0.15); }
          .mc-chat-fab-disclaimer {
            display: flex; align-items: flex-start; gap: 8px;
            padding: 10px 16px;
            background: var(--mc-sand);
            border-bottom: 1px solid var(--divider-color, #e5e7eb);
            font-size: 0.72rem;
            color: var(--secondary-text-color, #5f6673);
            flex: none;
          }
          .mc-chat-fab-disclaimer ha-icon { --mdc-icon-size: 16px; flex: none; margin-top: 1px; }
          .mc-chat-fab-body {
            padding: 14px 16px;
            overflow-y: auto;
            flex: 1;
          }
          .mc-chat-fab-body .mc-chat-history { max-height: none; }
          .sym-cat-head { display: flex; align-items: center; gap: 6px; font-size: .82rem; font-weight: 600; opacity: .85; margin-bottom: 6px; }
          .sym-cat-head ha-icon { --mdc-icon-size: 18px; color: var(--mc-rose-deep, #C43F5E); flex: none; }
          .sym-cat-head img { flex: none; }
          .sym-row { display: grid; gap: 6px; min-width: 0; }
          /* Icon-tile options, ported from the calendar/gauge symptom-logging UI so the
             quick-log modal matches instead of using its own plain-text pills. */
          .sym-options { display: flex; flex-wrap: wrap; gap: 8px; overflow: visible; padding: 2px 2px 6px; }
          .sym-opt-btn {
            display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px;
            flex: 0 0 82px; width: 82px; min-height: 100px; border: 1px solid rgba(128,128,128,.35);
            border-radius: 12px; padding: 8px 4px 6px; cursor: pointer; font-size: .8rem;
            background: transparent; color: inherit;
            transition: background 120ms, border-color 120ms;
          }
          .sym-opt-btn:hover { border-color: var(--primary-color); }
          .sym-opt-btn.sym-selected { background: var(--error-color, #be123c); color: #fff; border-color: var(--error-color, #be123c); }
          .sym-opt-btn.sym-quick-chip { flex: 0 0 auto; width: auto; min-height: 0; flex-direction: row; padding: 7px 14px; border-radius: 999px; }
          .sym-quick-chip .sym-opt-text { max-width: none; font-size: .8rem; }
          .sym-opt-icon, .sym-opt-btn img { width: 64px; height: 64px; object-fit: contain; flex: 0 0 auto; border-radius: 12px; }
          .sym-opt-text { font-size: .72rem; line-height: 1.15; text-align: center; max-width: 74px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .sym-options-wrap { position: relative; min-width: 0; }
          @media (prefers-reduced-motion: reduce) { .sym-opt-btn { transition: none !important; } }
          .mc-chat-history {
            display: flex; flex-direction: column; gap: 8px;
            max-height: 280px; overflow-y: auto;
            margin-bottom: 12px; padding-right: 4px;
          }
          .chat-bubble {
            padding: 9px 14px; border-radius: 14px;
            font-size: 0.85rem; line-height: 1.4;
            max-width: 85%;
          }
          .chat-bubble--user {
            align-self: flex-end;
            background: var(--mc-rose-tint);
            color: var(--primary-text-color, #2B1B24);
            border-bottom-right-radius: 4px;
          }
          .chat-bubble--bot {
            align-self: flex-start;
            background: var(--mc-sand);
            color: var(--primary-text-color, #2B1B24);
            border-bottom-left-radius: 4px;
          }
          .mc-modal-backdrop {
            position: fixed; inset: 0; z-index: 1000;
            background: rgba(0,0,0,0.5);
            display: flex; align-items: center; justify-content: center;
            padding: 16px;
          }
          .mc-modal {
            background: var(--card-background-color, #fff);
            border-radius: 16px;
            padding: 20px;
            width: 100%;
            max-width: min(1200px, 80vw);
            max-height: 85vh;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            box-shadow: 0 12px 40px rgba(0,0,0,0.25);
          }
          .mc-modal button[data-action="quick-log-close"]:not(.mode-btn) {
            border: 1px solid var(--divider-color, #d1d5db);
            border-radius: 999px;
            background: var(--card-background-color, #fff);
            color: inherit;
            padding: 8px 16px;
            cursor: pointer;
            font-size: 0.8rem;
            font-weight: 600;
          }
          .mode-btn.active {
            background: var(--card-background-color, #fff);
            color: var(--mc-rose-deep);
            box-shadow: 0 1px 2px rgba(0,0,0,.08);
          }
          .today-pill {
            font-family: var(--mc-font-mono);
            font-size: 1rem;
            padding: 0 16px;
            height: 42px;
            box-sizing: border-box;
            display: inline-flex;
            align-items: center;
            border-radius: 999px;
            background: var(--mc-sand);
            border: 1px solid var(--divider-color, #e5e7eb);
            color: var(--secondary-text-color, #5f6673);
            white-space: nowrap;
          }
          /* Discreet-mode quick toggle — now a bordered pill matching the other
             header controls' height/color instead of floating borderless. */
          .toolbar button.discreet-toggle {
            display: flex; align-items: center; gap: 9px;
            font-size: 0.8125rem; color: var(--secondary-text-color, #5f6673);
            font-weight: 400;
            background: var(--mc-sand);
            border: 1px solid var(--divider-color, #e5e7eb);
            padding: 0 14px;
            height: 42px;
            box-sizing: border-box;
          }
          .toolbar button.discreet-toggle:hover { background: var(--mc-rose-tint); border-color: var(--mc-rose); }
          .switch {
            width: 34px; height: 20px; border-radius: 999px;
            background: var(--mc-plum-tint); position: relative;
            border: 1px solid var(--divider-color, #e5e7eb);
            flex: none;
          }
          .switch::after {
            content: ''; position: absolute; top: 2px; left: 2px;
            width: 14px; height: 14px; border-radius: 50%;
            background: var(--mc-plum); transition: left .18s ease;
          }
          .switch.on { background: var(--mc-rose-tint); }
          .switch.on::after { left: 16px; background: var(--mc-rose-deep); }
          .grid {
            display: grid;
            gap: 16px;
            grid-template-columns: repeat(12, 1fr);
          }
          @media (max-width: 900px) {
            .grid { grid-template-columns: minmax(0, 1fr); }
          }
          .card {
            background: var(--card-background-color, #fff);
            border: 1px solid var(--divider-color, #e5e7eb);
            border-radius: 20px;
            padding: 26px 26px 22px;
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            min-width: 0;
            gap: 10px;
            box-shadow: 0 1px 2px rgba(43,27,36,.04), 0 8px 24px -14px rgba(43,27,36,.22);
            transition: box-shadow 0.15s;
            grid-column: span 12;
          }
          .card:hover { box-shadow: 0 2px 8px rgba(43,27,36,.08), 0 12px 28px -12px rgba(43,27,36,.16); }
          .card h2.collapsible { cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 8px; border-radius: 8px; }
          .card h2.collapsible::after { content: '▾'; font-size: .8em; color: var(--secondary-text-color, #9ca3af); transition: transform .15s; }
          .card.collapsed h2.collapsible::after { transform: rotate(-90deg); }
          .card h2.collapsible:focus-visible { outline: 2px solid var(--primary-color, #2563eb); outline-offset: 2px; }
          .card.collapsed, .card.is-empty { align-self: start; }
          .card.is-empty { padding: 14px 22px; grid-template-columns: auto 1fr; align-items: center; column-gap: 16px; }
          .card.is-empty .helper { margin: 0; }
          @media screen { .card.collapsed > :not(h2) { display: none; } }
          /* Card "Today": every daily action in one place, with the look of the other cards. */
          .today-card { grid-column: auto; gap: 4px; padding: 16px 22px 12px; }
          .today-head { display: flex; align-items: center; gap: 10px; }
          .today-head h2 { margin-right: auto; }
          .today-count { font-size: .75rem; padding: 2px 10px; border-radius: 999px; background: var(--mc-amber-tint); color: var(--mc-amber-deep); }
          .today-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 40px; padding: 6px 0; border-top: 1px solid var(--divider-color, #ececec); font-size: .875rem; }
          .today-row p { margin: 0; flex: 1 1 100%; }
          .today-label { flex: 0 1 12rem; min-width: 7rem; color: var(--secondary-text-color, #5f6673); }
          .today-row.done .today-label { color: var(--mc-sage-deep); }
          .today-row.done .today-label::before { content: '✓ '; font-weight: 700; }
          .today-card button {
            font: inherit; font-size: .8125rem; padding: 5px 14px; min-height: 32px; border-radius: 999px; cursor: pointer;
            border: 1px solid var(--divider-color, #d1d5db); background: var(--card-background-color, #fff); color: var(--primary-text-color, #1f2937);
          }
          .today-card button:hover { background: var(--mc-rose-tint); border-color: var(--mc-rose); }
          .today-card button.primary, .today-card button.mode-btn.active { background: var(--mc-rose-tint); border-color: var(--mc-rose); color: var(--mc-rose-deep); font-weight: 600; }
          .today-card button:disabled { opacity: .55; cursor: default; }
          .today-card .today-more { border: none; background: none; color: var(--secondary-text-color, #5f6673); padding: 4px 8px; }
          .today-card input[type="text"] { width: 6.5rem; }
          .today-card input[data-action="doctor-report-name"] { width: min(14rem, 100%); }
          .today-card select { width: auto; }
          @media print {
            :host, .page { background: #fff; }
            .page { padding: 0; }
            * { -webkit-print-color-adjust: exact; print-color-adjust: exact; animation: none !important; transition: none !important; }
            .toolbar { position: static; background: none; -webkit-backdrop-filter: none; backdrop-filter: none; margin: 0; }
            .toolbar button, .toolbar select, .subnav, .mc-log-fab, .chip-select, .today-card, .edit-bar, .page > div.helper, .mc-modal-backdrop, .mc-chat-fab-button, .mc-chat-fab-panel, .message { display: none !important; }
            .card { break-inside: avoid; box-shadow: none; }
            .card h2.collapsible::after { content: none; }
          }
          .card h2 {
            margin: 0;
            font-size: 0.9375rem;
            font-weight: 600;
            color: var(--primary-text-color, #1f2937);
            letter-spacing: -0.005em;
          }
          .span-3 { grid-column: span 3; }
          .span-4 { grid-column: span 4; }
          .span-5 { grid-column: span 5; }
          .span-6 { grid-column: span 6; }
          .span-7 { grid-column: span 7; }
          .span-8 { grid-column: span 8; }
          .span-9 { grid-column: span 9; }
          .span-10 { grid-column: span 10; }
          .span-11 { grid-column: span 11; }
          .span-12 { grid-column: span 12; }
          @media (max-width: 900px) {
            .span-3, .span-4, .span-5, .span-6, .span-7, .span-8, .span-9, .span-10, .span-11, .span-12 { grid-column: span 1; }
          }
          /* Hero card */
          .card--hero { padding: 26px 26px 22px; }
          .hero-layout { display: grid; grid-template-columns: 280px 1fr; gap: 8px; align-items: center; }
          @media (max-width: 920px) { .hero-layout { grid-template-columns: 1fr; justify-items: center; text-align: center; } }
          .hero-wheel-holder { position: relative; width: 280px; height: 280px; flex: none; }
          @media (max-width: 920px) { .hero-wheel-holder { width: 220px; height: 220px; } }
          .hero-wheel-center {
            position: absolute; inset: 0; display: flex; flex-direction: column;
            align-items: center; justify-content: center; text-align: center;
          }
          .hero-wheel-center .hw-num { font-family: var(--mc-font-display); font-size: 34px; font-weight: 500; line-height: 1; color: var(--mc-rose-deep); }
          .hero-wheel-center .hw-sub { font-family: var(--mc-font-mono); font-size: 10px; letter-spacing: .04em; color: var(--secondary-text-color,#5f6673); margin-top: 3px; }
          .hero-wheel-center .hw-tag { margin-top: 8px; font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 999px; background: var(--mc-sage-tint); color: var(--mc-sage-deep); }
          .kpi-strip {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            align-items: stretch;
          }
          .kpi-item {
            display: flex;
            flex-direction: column;
            gap: 3px;
            padding: 12px 14px;
            border-radius: 14px;
            background: var(--mc-sand);
            border: 1px solid var(--divider-color, #e5e7eb);
            min-width: 96px;
            flex: 1 1 96px;
          }
          .kpi-item.mc-rose { background: var(--mc-rose-tint); }
          .kpi-item.mc-plum { background: var(--mc-plum-tint); }
          .kpi-icon { font-size: 1.1rem; line-height: 1; }
          .kpi-value {
            font-family: var(--mc-font-display);
            font-size: 1.5rem;
            font-weight: 500;
            color: var(--primary-text-color, #1f2937);
            line-height: 1.15;
          }
          .kpi-item.mc-rose .kpi-value { color: var(--mc-rose-deep); }
          .kpi-item.mc-plum .kpi-value { color: var(--mc-plum); }
          .kpi-label {
            font-size: 0.7rem;
            text-transform: uppercase;
            letter-spacing: .04em;
            color: var(--secondary-text-color, #5f6673);
            line-height: 1.2;
          }
          /* Hero stat tiles (3-up) + confidence bars, matching the original mockup */
          .stat-stack {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }
          @media (max-width: 640px) {
            .stat-stack { grid-template-columns: 1fr; }
          }
          .stat {
            padding: 18px 18px 16px;
            border-radius: 16px;
            background: var(--mc-sand);
          }
          .stat .stat-label {
            font-size: 11.5px; color: var(--secondary-text-color, #5f6673);
            text-transform: uppercase; letter-spacing: .06em;
            margin-bottom: 8px;
          }
          .stat .stat-value {
            font-family: var(--mc-font-display); font-size: 28px; font-weight: 500;
            color: var(--primary-text-color, #1f2937); line-height: 1.1;
          }
          .stat .stat-value small { font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 500; color: var(--secondary-text-color, #5f6673); }
          .stat .stat-foot { font-size: 12px; color: var(--secondary-text-color, #5f6673); margin-top: 6px; }
          .stat.mc-rose { background: var(--mc-rose-tint); }
          .stat.mc-rose .stat-value { color: var(--mc-rose-deep); }
          .stat.mc-plum { background: var(--mc-plum-tint); }
          .stat.mc-plum .stat-value { color: var(--mc-plum); }
          .confidence-row {
            display: flex; align-items: center; gap: 14px; padding: 10px 4px;
            flex-wrap: wrap;
          }
          .confidence-row .confidence-label-col { flex: 0 0 auto; min-width: 130px; }
          .confidence-row .stat-label { margin-bottom: 1px; }
          .confidence-row .stat-foot { margin-top: 1px; }
          .confidence-bar {
            flex: 1 1 100px; min-width: 60px; height: 6px; border-radius: 999px;
            background: var(--divider-color, #e5e7eb); overflow: hidden;
          }
          .confidence-bar span {
            display: block; height: 100%; border-radius: 999px;
            background: linear-gradient(90deg, var(--mc-sage), var(--mc-sage-deep, #3F5A47));
          }
          .confidence-row .confidence-pct {
            font-family: var(--mc-font-mono); font-size: 0.8rem;
            color: var(--secondary-text-color, #5f6673); flex: 0 0 auto; min-width: 34px; text-align: right;
          }
          /* Status icon badge on the hero wheel — deliberately outside the ring's
             center content (not overlapping the day number/label), small by default,
             growing on hover for anyone using a mouse without needing it enlarged. */
          .hero-status-badge {
            position: absolute; top: 2px; right: 2px;
            width: 30px; height: 30px; border-radius: 50%;
            background: var(--card-background-color, #fff);
            border: 1px solid var(--divider-color, #e5e7eb);
            display: flex; align-items: center; justify-content: center;
            overflow: hidden; cursor: default;
            transition: transform 0.15s ease, width 0.15s ease, height 0.15s ease;
            z-index: 2;
          }
          .hero-status-badge:hover {
            width: 64px; height: 64px; transform: translate(6px, -6px);
            box-shadow: 0 4px 14px rgba(0,0,0,0.18);
          }
          /* Phase timeline / overview */
          .phase-timeline-wrap {
            width: 100%;
            overflow: visible;
            padding: 8px 0 4px;
          }
          .phase-overview-wrap {
            width: 100%;
            overflow-x: auto;
            padding: 8px 0 4px;
          }
          .trend-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 2px;
          }
          .trend-chip {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 4px 10px;
            border-radius: 20px;
            background: var(--mc-sand);
            border: 1px solid var(--divider-color, #e5e7eb);
            font-size: 0.8125rem;
            color: var(--secondary-text-color, #4b5563);
            position: relative;
            overflow: hidden;
          }
          .trend-chip strong { color: var(--primary-text-color, #1f2937); font-weight: 600; }
          .trend-chip__bar {
            display: block;
            position: absolute;
            left: 0; top: 0; bottom: 0;
            width: var(--p, 0%);
            background: var(--primary-color, #2563eb);
            opacity: 0.12;
            border-radius: 20px;
            pointer-events: none;
          }
          .kv { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 4px 0; border-bottom: 1px solid var(--divider-color, #f3f4f6); }
          .kv:last-child { border-bottom: none; }
          .kv span { font-size: 0.875rem; color: var(--secondary-text-color, #4b5563); }
          .kv strong { font-size: 0.875rem; font-weight: 600; }
          .helper { font-size: .85rem; color: var(--secondary-text-color, #5f6673); line-height: 1.5; }
          .quick-log { display: grid; gap: 10px; }
          label { font-size: 0.875rem; color: var(--secondary-text-color, #4b5563); display: grid; gap: 4px; }
          select, input[type="text"], textarea {
            width: 100%;
            box-sizing: border-box;
            border: 1px solid var(--divider-color, #d1d5db);
            border-radius: 8px;
            padding: 7px 10px;
            background: var(--card-background-color, #fff);
            color: var(--primary-text-color, #1f2937);
            font-size: 0.875rem;
            transition: border-color 0.15s;
          }
          select:hover, input[type="text"]:hover, textarea:hover { border-color: var(--primary-color, #2563eb); }
          .quick-log button[type="submit"] {
            border: none;
            border-radius: 10px;
            background: var(--primary-color, #2563eb);
            color: #fff;
            padding: 9px 16px;
            cursor: pointer;
            font-size: 0.875rem;
            font-weight: 600;
            transition: opacity 0.15s;
          }
          .quick-log button[type="submit"]:disabled { opacity: 0.55; cursor: not-allowed; }
          button:focus-visible, select:focus-visible, input:focus-visible, textarea:focus-visible { outline: 2px solid var(--primary-color, #2563eb); outline-offset: 2px; }
          .edit-mode {
            border: 1px dashed var(--divider-color, #d1d5db);
            border-radius: 16px;
            padding: 16px;
            display: grid;
            gap: 10px;
            background: var(--secondary-background-color, #f9fafb);
          }
          .edit-mode h2 { margin: 0; font-size: 1rem; font-weight: 600; }
          /* Edit mode on the grid: cards can be moved, resized and hidden (macOS widget editor as the model). */
          .edit-bar {
            position: sticky; top: 8px; z-index: 20;
            display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
            padding: 8px 12px; border-radius: 14px;
            background: color-mix(in srgb, var(--card-background-color, #fff) 82%, transparent);
            -webkit-backdrop-filter: saturate(180%) blur(14px); backdrop-filter: saturate(180%) blur(14px);
            border: 1px solid var(--divider-color, #d1d5db);
            box-shadow: 0 6px 24px rgba(0,0,0,0.12);
          }
          .edit-bar-hint { font-size: .8rem; color: var(--secondary-text-color, #5f6673); flex: 1 1 260px; }
          .edit-bar-buttons { display: flex; gap: 8px; }
          .edit-bar-buttons button {
            border: 1px solid var(--divider-color, #d1d5db); border-radius: 8px; padding: 5px 14px;
            background: var(--card-background-color, #fff); color: inherit; font: inherit; font-size: .85rem; cursor: pointer;
          }
          .edit-bar-buttons .edit-bar-primary { background: var(--primary-color, #6b3654); color: #fff; border-color: transparent; font-weight: 600; }
          .edit-tray { display: flex; flex-wrap: wrap; gap: 8px; }
          .edit-chip {
            border: 1px dashed var(--divider-color, #9ca3af); border-radius: 999px; padding: 5px 12px;
            background: var(--card-background-color, #fff); color: inherit; font: inherit; font-size: .85rem; cursor: pointer;
          }
          .edit-tray:has(.gallery-tile) { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); }
          .gallery-tile { display: flex; align-items: center; gap: 12px; text-align: left; padding: 10px 12px; border-radius: 12px; }
          .gallery-thumb { flex: none; width: 56px; height: 38px; padding: 4px; border-radius: 8px; background: var(--mc-sand); color: var(--mc-rose-deep); box-sizing: border-box; }
          .gallery-text { flex: 1; min-width: 0; display: grid; gap: 2px; }
          .gallery-text small { color: var(--secondary-text-color); font-size: .74rem; line-height: 1.25; }
          .gallery-add { flex: none; font-size: 1.1rem; color: var(--mc-rose-deep); }
          .edit-chip:hover { border-style: solid; background: var(--secondary-background-color, #f3f4f6); }
          .edit-card { position: relative; cursor: grab; outline: 1.5px dashed color-mix(in srgb, var(--primary-color, #6b3654) 45%, transparent); outline-offset: -1px; user-select: none; -webkit-user-select: none; }
          .edit-card:focus-visible { outline: 2px solid var(--primary-color, #2563eb); }
          .edit-card > :not(.edit-x):not(.edit-grip):not(.edit-size):not(.edit-resize) { pointer-events: none; }
          .edit-card.dragging { z-index: 30; opacity: .92; cursor: grabbing; box-shadow: 0 18px 44px rgba(0,0,0,0.28); transition: none !important; }
          .edit-x {
            position: absolute; top: -9px; left: -9px; z-index: 6; width: 22px; height: 22px; padding: 0; line-height: 20px;
            border-radius: 50%; border: 1px solid rgba(0,0,0,0.18); background: var(--card-background-color, #fff);
            color: var(--secondary-text-color, #4b5563); font-size: 11px; cursor: pointer; box-shadow: 0 1px 4px rgba(0,0,0,0.2);
          }
          .edit-x:hover { background: #e5484d; color: #fff; border-color: transparent; }
          .edit-grip { position: absolute; top: 4px; left: 50%; transform: translateX(-50%); z-index: 6; padding: 0 10px; font-size: 14px; line-height: 1; color: var(--secondary-text-color, #9ca3af); touch-action: none; cursor: grab; }
          .edit-size {
            position: absolute; right: 12px; bottom: 10px; z-index: 6; font-size: .7rem; padding: 1px 7px; border-radius: 999px;
            background: rgba(0,0,0,0.55); color: #fff; opacity: 0; transition: opacity .15s;
          }
          .edit-card:hover .edit-size, .edit-card:focus-visible .edit-size { opacity: 1; }
          .edit-resize {
            position: absolute; right: 0; bottom: 0; z-index: 6; width: 24px; height: 24px; cursor: nwse-resize; touch-action: none;
            background: linear-gradient(135deg, transparent 55%, var(--secondary-text-color, #9ca3af) 55%, var(--secondary-text-color, #9ca3af) 62%, transparent 62%, transparent 72%, var(--secondary-text-color, #9ca3af) 72%, var(--secondary-text-color, #9ca3af) 79%, transparent 79%);
            border-bottom-right-radius: 12px;
          }
          @media (max-width: 900px) { .edit-resize, .edit-size { display: none; } }
          .edit-widget-list { position: relative; }
          .edit-row {
            display: flex; justify-content: space-between; gap: 8px; align-items: center;
            padding: 6px 0; border-bottom: 1px solid var(--divider-color, #f3f4f6);
            background: var(--card-background-color, #fff);
          }
          .edit-row:last-of-type { border-bottom: none; }
          .edit-row label { display: flex; align-items: center; gap: 8px; font-size: 0.875rem; cursor: pointer; flex: 1; min-width: 0; }
          .edit-drag-handle {
            flex: none; cursor: grab; font-size: 16px; line-height: 1;
            color: var(--secondary-text-color, #9ca3af); padding: 4px 6px;
            touch-action: none; user-select: none; -webkit-user-select: none;
          }
          .edit-row.dragging {
            opacity: 0.85; box-shadow: 0 4px 14px rgba(0,0,0,0.15); border-radius: 10px;
            position: relative; z-index: 5; cursor: grabbing;
          }
          .edit-row.dragging .edit-drag-handle { cursor: grabbing; }
          .edit-buttons { display: flex; gap: 6px; }
          .edit-buttons button {
            border: 1px solid var(--divider-color, #d1d5db);
            border-radius: 8px;
            background: var(--card-background-color, #fff);
            color: inherit;
            padding: 4px 10px;
            cursor: pointer;
            font-size: 1rem;
            line-height: 1;
          }
          .edit-buttons button:disabled { opacity: 0.35; cursor: not-allowed; }
          .edit-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
          .edit-actions button {
            border: 1px solid var(--divider-color, #d1d5db);
            border-radius: 10px;
            background: var(--card-background-color, #fff);
            color: inherit;
            padding: 8px 14px;
            cursor: pointer;
            font-size: 0.875rem;
          }
          .edit-actions button:first-child { background: var(--primary-color, #2563eb); color: #fff; border-color: transparent; font-weight: 600; }
          .empty-state { text-align: center; padding: 32px 16px; }
          .empty-state p { margin: 0 0 8px; }
          .mc-onboarding {
            grid-column: 1 / -1;
            background: var(--card-background-color, #fff);
            border: 1px solid var(--divider-color, #e5e7eb);
            border-radius: 20px;
            padding: 48px 24px;
          }
          .mc-onboarding-icon { font-size: 2.5rem; margin-bottom: 12px; }
          .mc-onboarding-title {
            font-family: var(--mc-font-display, serif);
            font-size: 1.25rem; font-weight: 500;
            color: var(--mc-rose-deep, #C43F5E);
            margin: 0 0 8px;
          }
          .empty-state button {
            border: 1px solid var(--divider-color, #d1d5db);
            border-radius: 10px;
            background: var(--card-background-color, #fff);
            color: inherit;
            padding: 9px 16px;
            cursor: pointer;
            margin-top: 8px;
            font-size: 0.875rem;
          }
          .message { min-height: 1.4rem; font-size: .875rem; color: var(--secondary-text-color, #4b5563); }
          ul { margin: 4px 0 0; padding: 0 0 0 18px; }
          ul li { font-size: 0.875rem; padding: 3px 0; }
          /* Statistics card native layout */
          .stats-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
          }
          .stat-tile {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 3px;
            padding: 12px 14px;
            border-radius: 14px;
            background: var(--mc-sand);
            border: 1px solid var(--divider-color, #e5e7eb);
            min-width: 76px;
            flex: 1 1 76px;
          }
          .stat-icon { font-size: 1rem; line-height: 1; }
          .stat-value { font-family: var(--mc-font-display); font-size: 1.3rem; font-weight: 500; color: var(--mc-rose-deep); }
          .stat-label { font-size: 0.68rem; text-transform: uppercase; letter-spacing: .03em; color: var(--secondary-text-color, #5f6673); text-align: center; }
          /* Cycle history graph */
          .cycle-history-wrap { width: 100%; }
          .cycle-history-legend {
            display: flex;
            align-items: center;
            gap: 10px;
            flex-wrap: wrap;
            margin-top: 6px;
            font-size: 0.75rem;
            color: var(--secondary-text-color, #5f6673);
          }
          .legend-dot {
            display: inline-block;
            width: 10px; height: 10px;
            border-radius: 50%;
            flex-shrink: 0;
          }
          .legend-dash {
            display: inline-block;
            width: 16px; height: 3px;
            border-radius: 2px;
            flex-shrink: 0;
          }
          /* Pregnancy prediction graph */
          .pred-wrap { width: 100%; }
          .pred-meta {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
            margin-top: 6px;
          }
          .pred-badge {
            display: inline-block;
            padding: 3px 10px;
            border-radius: 20px;
            background: var(--secondary-background-color, #f3f4f6);
            border: 1px solid var(--divider-color, #e5e7eb);
            font-size: 0.75rem;
            color: var(--secondary-text-color, #4b5563);
          }
          .pred-disclaimer {
            margin: 6px 0 0;
            font-style: italic;
          }
          /* Phase donut */
          .phase-donut-wrap {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            flex-wrap: wrap;
          }
          .phase-donut-legend {
            display: flex;
            flex-direction: column;
            gap: 6px;
            flex: 0 0 auto;
          }
          /* Basal temperature */
          .bbt-wrap { width: 100%; }
          /* Symptom heatmap fallback */
          /* Anomaly insights */
          .anomaly-list {
            display: grid;
            gap: 10px;
          }
          .anomaly-item {
            display: flex;
            gap: 12px;
            align-items: flex-start;
            padding: 12px 14px;
            border-radius: 14px;
            background: var(--mc-sand);
            border: 1px solid var(--divider-color, #e5e7eb);
          }
          .anomaly-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 5px; flex: none; background: var(--mc-sage); }
          .anomaly-item.alert .anomaly-dot { background: var(--mc-rose-deep); }
          .anomaly-body { flex: 1; }
          .anomaly-tag {
            font-family: var(--mc-font-mono);
            font-size: 10px; text-transform: uppercase; letter-spacing: .06em;
            color: var(--secondary-text-color, #5f6673); display: block; margin-bottom: 3px;
          }
          .anomaly-text { margin: 0; font-size: 0.8125rem; line-height: 1.45; }
          button.anomaly-link { all: unset; display: block; cursor: pointer; font-size: 0.8125rem; line-height: 1.45; text-decoration: underline dotted; text-underline-offset: 3px; }
          button.anomaly-link:focus-visible { outline: 2px solid var(--mc-accent, currentColor); outline-offset: 2px; border-radius: 4px; }
          .cycle-bars { display: flex; align-items: flex-end; gap: 4px; height: 36px; margin-top: 8px; }
          .cycle-bar { flex: 1 1 0; max-width: 28px; border-radius: 3px 3px 0 0; background: var(--mc-sage); opacity: .55; }
          .cycle-bar.latest { opacity: 1; background: var(--primary-color, #2563eb); }
          /* Pain & mood trend */
          .pain-mood-wrap { width: 100%; }
          .calendar-card-mount { width: 100%; min-height: 40px; }
          .calendar-card-mount ha-card { box-shadow: none; border: none; background: transparent; }
          /* Year overview */
          .year-overview-wrap { width: 100%; }
          .year-months-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 18px 20px;
          }
          @media (max-width: 700px) {
            .year-months-grid { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 420px) {
            .year-months-grid { grid-template-columns: 1fr; }
          }
          .year-month {
            display: flex;
            flex-direction: column;
            gap: 6px;
          }
          .year-month-label {
            font-family: var(--mc-font-mono);
            font-size: 0.7rem;
            color: var(--secondary-text-color, #5f6673);
            white-space: nowrap;
          }
          .year-month-days {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 3px;
          }
          .year-day-cell {
            aspect-ratio: 1 / 1;
            border-radius: 3px;
            min-width: 10px;
          }
          .household-summary {
            display: flex; flex-direction: column; gap: 10px;
            background: var(--card-background-color, #fff);
            border: 1px solid var(--divider-color, #e5e7eb);
            border-radius: 16px; padding: 14px 16px; font-size: 0.8rem;
          }
          .household-summary-title {
            font-family: var(--mc-font-display, inherit);
            font-size: 0.72rem; font-weight: 600; letter-spacing: 0.04em;
            text-transform: uppercase;
            color: var(--secondary-text-color, #5f6673);
          }
          .household-counters { display: flex; flex-wrap: wrap; gap: 10px; }
          .household-stat {
            display: flex; flex-direction: column; gap: 8px; flex: 1 1 170px;
            padding: 10px 16px; border-radius: 16px;
          }
          .household-stat-header { display: flex; align-items: center; gap: 12px; }
          .household-stat-header img { flex: none; }
          .household-stat-value {
            font-family: var(--mc-font-display); font-size: 30px; font-weight: 600; line-height: 1;
          }
          .household-stat-label {
            font-size: 0.72rem; text-transform: uppercase; letter-spacing: .04em;
            color: var(--secondary-text-color, #5f6673); margin-top: 2px;
          }
          .household-stat--period { background: var(--mc-rose-tint, #FBE3E8); }
          .household-stat--period .household-stat-value { color: var(--mc-rose-deep, #C43F5E); }
          .household-stat--fertile { background: var(--mc-sage-tint, #E6EDE7); }
          .household-stat--fertile .household-stat-value { color: var(--mc-sage-deep, #3F5A47); }
          .household-stat--pms { background: var(--mc-amber-tint, #FBEEDC); }
          .household-stat--pms .household-stat-value { color: var(--mc-amber-deep, #8a5a12); }
          .household-stat--pregnant { background: var(--mc-plum-tint, #EFE3EA); }
          .household-stat--pregnant .household-stat-value { color: var(--mc-plum, #6B3654); }
          .household-stat--neutral { background: var(--mc-sand, #EDE6DB); }
          .household-stat-members { display: flex; flex-wrap: wrap; gap: 6px; }
          .household-member {
            display: inline-flex; align-items: center; gap: 5px;
            padding: 3px 10px 3px 4px; border-radius: 999px; font-size: 0.78rem;
            background: rgba(0, 0, 0, 0.15);
          }
          .household-member strong { color: var(--primary-text-color, #1f2937); font-weight: 600; }
          .household-member-point { color: var(--secondary-text-color, #5f6673); }
          .household-member-detail { display: none; }
          @media (hover: hover) {
            .household-member { position: relative; transition: transform 0.15s ease; }
            .household-member:hover, .household-member:focus-within { transform: scale(1.12); z-index: 5; }
            .household-member-detail {
              display: flex; flex-direction: column; align-items: center; gap: 5px;
              position: absolute; top: calc(100% + 10px); left: 50%;
              min-width: 180px; padding: 12px 16px 14px; border-radius: 14px;
              background: var(--mc-sand, #EDE6DB);
              border: 1px solid transparent;
              box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
              opacity: 0; pointer-events: none; visibility: hidden;
              transform: translateX(-50%) translateY(-4px);
              transition: opacity 0.15s ease, transform 0.15s ease;
              z-index: 10;
              --mc-tip-accent: var(--primary-text-color, #1f2937);
            }
            /* Small caret linking the popover back to the bubble it belongs to, so it reads as
               a tooltip instead of an unrelated card floating underneath (Nachfrage 30.09.2026). */
            .household-member-detail::before {
              content: ''; position: absolute; bottom: 100%; left: 50%;
              transform: translateX(-50%);
              border: 6px solid transparent; border-bottom-color: var(--mc-sand, #EDE6DB);
            }
            .household-member-detail--period { background: var(--mc-rose-tint, #FBE3E8); border-color: color-mix(in srgb, var(--mc-rose-deep, #C43F5E) 25%, transparent); --mc-tip-accent: var(--mc-rose-deep, #C43F5E); }
            .household-member-detail--period::before { border-bottom-color: var(--mc-rose-tint, #FBE3E8); }
            .household-member-detail--fertile { background: var(--mc-sage-tint, #E6EDE7); border-color: color-mix(in srgb, var(--mc-sage-deep, #3F5A47) 25%, transparent); --mc-tip-accent: var(--mc-sage-deep, #3F5A47); }
            .household-member-detail--fertile::before { border-bottom-color: var(--mc-sage-tint, #E6EDE7); }
            .household-member-detail--pms { background: var(--mc-amber-tint, #FBEEDC); border-color: color-mix(in srgb, var(--mc-amber-deep, #8a5a12) 25%, transparent); --mc-tip-accent: var(--mc-amber-deep, #8a5a12); }
            .household-member-detail--pms::before { border-bottom-color: var(--mc-amber-tint, #FBEEDC); }
            .household-member-detail--pregnant { background: var(--mc-plum-tint, #EFE3EA); border-color: color-mix(in srgb, var(--mc-plum, #6B3654) 25%, transparent); --mc-tip-accent: var(--mc-plum, #6B3654); }
            .household-member-detail--pregnant::before { border-bottom-color: var(--mc-plum-tint, #EFE3EA); }
            .household-member:hover .household-member-detail,
            .household-member:focus-within .household-member-detail {
              opacity: 1; visibility: visible; transform: translateX(-50%) translateY(0);
            }
            .household-member-detail-name { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; color: var(--primary-text-color, #1f2937); }
            .household-member-detail-state {
              font-family: var(--mc-font-display, inherit);
              font-size: 1.1rem; font-weight: 700; letter-spacing: .01em;
              color: var(--mc-tip-accent); margin: 1px 0 3px;
            }
            .household-member-detail-line {
              font-size: 0.8rem; line-height: 1.35; color: var(--primary-text-color, #1f2937);
            }
            .household-member-detail-line:not(:first-of-type) {
              font-size: 0.74rem; color: var(--secondary-text-color, #5f6673);
            }
          }
          .household-synchrony { font-size: 0.72rem; color: var(--secondary-text-color, #5f6673); }
          .household-timeline { display: flex; flex-direction: column; gap: 6px; margin-top: 4px; }
          .household-timeline-title {
            font-family: var(--mc-font-display, inherit); font-size: 0.72rem; font-weight: 600;
            letter-spacing: 0.04em; text-transform: uppercase; color: var(--secondary-text-color, #5f6673);
          }
          .household-timeline-row { display: flex; align-items: center; gap: 8px; }
          .household-timeline-label {
            display: inline-flex; align-items: center; gap: 6px; flex: 0 0 110px;
            font-size: 0.76rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
          }
          .household-timeline-bar { display: flex; gap: 2px; flex: 1 1 auto; }
          .household-timeline-cell {
            flex: 1 1 auto; height: 12px; border-radius: 3px; background: var(--mc-sand, #EDE6DB);
          }
          .household-timeline-cell--period { background: var(--mc-rose, #E8637D); }
          .household-timeline-cell--fertile { background: var(--mc-sage, #7C9885); }
          .toolbar button.log-icon { background: var(--mc-accent-solid, #C43F5E); border-color: transparent; color: #fff; }
          .mc-log-fab {
            display: none; position: fixed; bottom: 20px; right: 20px; z-index: 950; width: 56px; height: 56px; border-radius: 50%; border: none; padding: 0;
            background: var(--mc-accent-solid, #C43F5E); color: #fff; align-items: center; justify-content: center;
            box-shadow: 0 4px 16px rgba(0,0,0,0.25); cursor: pointer; transition: transform .15s ease;
          }
          .mc-log-fab:hover { transform: scale(1.05); }
          .mc-log-fab ha-icon { --mdc-icon-size: 30px; }
          .chip-select { position: relative; display: inline-flex; align-items: center; gap: 6px; height: 42px; box-sizing: border-box; padding: 0 10px 0 14px; border-radius: 999px; border: 1px solid var(--divider-color, #d1d5db); background: var(--mc-sand); cursor: pointer; font-size: .875rem; white-space: nowrap; }
          .chip-select ha-icon { --mdc-icon-size: 18px; flex: none; color: var(--secondary-text-color, #5f6673); }
          .chip-select:focus-within { outline: 2px solid var(--mc-rose-deep); outline-offset: 2px; }
          .chip-select select { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; border: 0; font-size: 1rem; }
          .chip-date { font-family: var(--mc-font-mono); color: var(--secondary-text-color, #5f6673); }
          .toolbar .jump-chip { height: 32px; font-size: .78rem; }
          @media (max-width: 700px) {
            .page { padding-bottom: 88px; }
            .toolbar .today-pill, .toolbar button[data-action="print"], .toolbar button.discreet-toggle span:first-child, .range-chip .chip-date, .jump-chip .chip-text { display: none; }
            .toolbar button.log-icon { display: none; }
            .mc-log-fab { display: flex; width: 52px; height: 52px; right: 14px; bottom: 16px; }
            .mc-chat-fab-button { bottom: 78px; right: 14px; width: 48px; height: 48px; }
            .mc-chat-fab-panel { bottom: 136px; right: 14px; }
          }
          @media (max-width: 480px) {
            .page { padding: 10px; gap: 10px; padding-bottom: 88px; }
            .grid { grid-template-columns: minmax(0, 1fr); gap: 10px; }
            .kpi-strip { gap: 8px; }
            .kpi-item { min-width: 60px; padding: 8px 10px; }
            .household-stat { flex: 1 1 calc(50% - 5px); box-sizing: border-box; }
          }
@keyframes mc-card-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
          @keyframes mc-wheel-in { from { opacity: 0; transform: rotate(-25deg) scale(.94); } to { opacity: 1; transform: none; } }
          @keyframes mc-bar-in { from { transform: scaleX(0); } to { transform: scaleX(1); } }
          @keyframes mc-pop-in { from { opacity: 0; transform: translateY(6px) scale(.98); } to { opacity: 1; transform: none; } }
          @keyframes mc-fade-in { from { opacity: 0; } to { opacity: 1; } }
          .mc-enter > .card { animation: mc-card-in .32s ease-out backwards; }
          .mc-enter > .card:nth-child(n+9) { animation-delay: 320ms; }
          .mc-enter > .card:nth-child(2) { animation-delay: 40ms; }
          .mc-enter > .card:nth-child(3) { animation-delay: 80ms; }
          .mc-enter > .card:nth-child(4) { animation-delay: 120ms; }
          .mc-enter > .card:nth-child(5) { animation-delay: 160ms; }
          .mc-enter > .card:nth-child(6) { animation-delay: 200ms; }
          .mc-enter > .card:nth-child(7) { animation-delay: 240ms; }
          .mc-enter > .card:nth-child(8) { animation-delay: 280ms; }
          .mc-enter .card--hero svg { animation: mc-wheel-in .4s ease-out backwards; }
          .mc-enter .confidence-bar span { transform-origin: left center; animation: mc-bar-in .4s ease-out backwards; }
          .mc-modal-backdrop.mc-pop { animation: mc-fade-in .18s ease-out backwards; }
          .mc-modal-backdrop.mc-pop .mc-modal { animation: mc-pop-in .22s ease-out backwards; }
          .message.mc-pop { animation: mc-pop-in .2s ease-out backwards; }
          .no-motion, .no-motion * { transition: none !important; animation: none !important; }
          @media (prefers-reduced-motion: reduce) {
            * { transition: none !important; animation: none !important; }
          }
          /* Teen design: pastel cards with a dashed edge, round shapes, a sticker in front of the titles. The accent colour the user picked still wins. */
          :host([data-teen]) { --mc-accent: #E36BAE; font-family: ui-rounded, 'Nunito', 'Quicksand', 'Inter', system-ui, sans-serif; }
          :host([data-teen]) .grid > .card { --teen-c: #F4A6CF; }
          :host([data-teen]) .grid > .card:nth-child(4n+2) { --teen-c: #C9B3F2; }
          :host([data-teen]) .grid > .card:nth-child(4n+3) { --teen-c: #8FDDBE; }
          :host([data-teen]) .grid > .card:nth-child(4n+4) { --teen-c: #FFC592; }
          :host([data-teen]) .card { position: relative; border: 2px dashed color-mix(in srgb, var(--teen-c, #F4A6CF) 75%, transparent); border-radius: 30px; background: color-mix(in srgb, var(--card-background-color, #fff) 88%, var(--teen-c, #F4A6CF) 12%); }
          /* a pastel on a dark card gets lighter and the accent text loses contrast: a paler tint there */
          :host([data-theme="dark"][data-teen]) .card { background: color-mix(in srgb, var(--card-background-color, #fff) 94%, var(--teen-c, #F4A6CF) 6%); }
          @media (prefers-color-scheme: dark) { :host([data-teen]:not([data-theme="light"])) .card { background: color-mix(in srgb, var(--card-background-color, #fff) 94%, var(--teen-c, #F4A6CF) 6%); } }
          :host([data-teen]) .card::after { content: '✦'; position: absolute; right: 18px; bottom: 10px; color: var(--teen-c, #F4A6CF); font-size: 1rem; pointer-events: none; }
          :host([data-teen]) .card h2 { font-size: 1.125rem; font-weight: 800; letter-spacing: 0; }
          :host([data-teen]) .card h2.collapsible { justify-content: flex-start; }
          :host([data-teen]) .card h2.collapsible::after { margin-left: auto; }
          :host([data-teen]) .badge-sticker { flex: none; width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20px; background: var(--card-background-color, #fff); box-shadow: 0 2px 6px -2px var(--mc-accent); transform: rotate(-8deg); }
          :host([data-teen]) .badge-sticker.pop { animation: mc-sticker-pop .7s cubic-bezier(.2, 1.4, .4, 1); }
          :host([data-teen]) .badge-new { display: inline-block; margin-left: 6px; padding: 1px 8px; border-radius: 999px; font-size: 10px; font-weight: 800; background: var(--mc-accent-solid, #C43F5E); color: #fff; }
          @keyframes mc-sticker-pop { 0% { transform: scale(0) rotate(-40deg); } 60% { transform: scale(1.25) rotate(8deg); } 100% { transform: scale(1) rotate(-8deg); } }
          :host([data-teen]) .sticker { display: inline-block; margin-right: .35em; transform: rotate(-8deg); font-size: 1.15em; }
          :host([data-teen]) button, :host([data-teen]) .toolbar button { border-radius: 999px; }
          :host([data-teen]) .mc-log-fab { border-radius: 999px; box-shadow: 0 6px 18px -6px var(--mc-accent); }
        </style>
        <main class="page${animations ? '' : ' no-motion'}${this._editMode ? ' editing' : ''}">
          <header class="toolbar">
            <div class="brand">
              <img src="/menstruation_cycle/assets/brands/calendar.svg" class="brand-mark" alt="" width="38" height="38" loading="lazy" onerror="this.style.display='none';"/>
              <h1>${this._t('dashboard_page_title')}</h1>
            </div>
            <div class="header-right">
              ${this._renderEntityPicker(availableEntities)}
              ${this._editMode ? this._renderTodayPill() : this._renderRangePicker()}
              ${!this._editMode ? `
                <button type="button" class="discreet-toggle" data-action="toggle-discreet-quick" role="switch" aria-checked="${discreetMode}" aria-label="${discreetMode ? (this._t('dashboard_discreet_quick_off_aria') || 'Diskreten Modus ausschalten') : (this._t('dashboard_discreet_quick_on_aria') || 'Diskreten Modus einschalten')}">
                  <span>${this._t('dashboard_discreet_mode')}</span>
                  <div class="switch${discreetMode ? ' on' : ''}"></div>
                </button>` : ''}
              ${!this._editMode ? `<button type="button" class="icon-only log-icon" data-action="open-quick-log" aria-label="${escapeHtml(this._t('dashboard_log_today') || 'Heute loggen')}" title="${escapeHtml(this._t('dashboard_log_today') || 'Heute loggen')}"><ha-icon icon="mdi:plus"></ha-icon></button>` : ''}
              ${!this._editMode ? `<button type="button" class="icon-only" data-action="theme-cycle" aria-label="${escapeHtml(this._t('dashboard_theme_cycle_aria').replace('{mode}', this._t(`dashboard_theme_${this._prefs?.theme || 'auto'}`)))}" title="${escapeHtml(this._t('dashboard_theme'))}"><ha-icon icon="mdi:theme-light-dark"></ha-icon></button>` : ''}
              ${!this._editMode ? `<button type="button" class="icon-only" data-action="print" aria-label="${this._t('dashboard_print')}" title="${this._t('dashboard_print')}"><ha-icon icon="mdi:printer-outline"></ha-icon></button>` : ''}
              ${!this._editMode ? `<button type="button" class="icon-only" data-action="toggle-edit" aria-label="${this._t('dashboard_edit_mode')}" title="${this._t('dashboard_edit_mode')}"><ha-icon icon="mdi:pencil"></ha-icon></button>` : ''}
            </div>
            ${this._editMode || isFreshProfile ? '' : this._renderSubnav(shown)}
            ${this._renderLoadBar(stateObj)}
          </header>
          ${this._renderStatusBanner(stateObj)}
          ${this._renderHouseholdSummary(availableEntities, discreetMode)}
          ${this._renderLastUpdated(stateObj)}
          ${this._renderOpenIssues(discreetMode)}
          ${this._editMode ? '' : this._renderTodayCard(stateObj, discreetMode)}
          ${this._renderContraceptionWarning(stateObj, discreetMode)}
          ${this._message ? `<div class="message${messagePop ? ' mc-pop' : ''}" aria-live="polite">${escapeHtml(this._message)}${this._quickLogUndo ? `<button type="button" data-action="quick-log-undo" style="margin-left:8px;border:none;background:none;color:var(--primary-color,#6b3654);font:inherit;font-weight:600;text-decoration:underline;cursor:pointer;padding:0;">${escapeHtml(this._t('dashboard_undo') || 'Rückgängig')}</button>` : ''}</div>` : ''}
          ${this._renderEditPanel(stateObj)}
          ${this._renderQuickLogModal(stateObj)}
          ${this._renderWizard()}
          ${this._renderChatFab(stateObj)}
          <section class="grid${enter ? ' mc-enter' : ''}" aria-label="${this._t('dashboard_page_title')}">${cardHtml}</section>
          ${this._editMode ? '' : `<button type="button" class="mc-log-fab" data-action="open-quick-log" aria-label="${escapeHtml(this._t('dashboard_log_today') || 'Heute loggen')}" title="${escapeHtml(this._t('dashboard_log_today') || 'Heute loggen')}"><ha-icon icon="mdi:plus"></ha-icon></button>`}
        </main>
      `;
      this._applyLook(this._look());
      this._mountEmbeddedCards();
      this._restoreScroll();
      this._messageShown = this._message || null;
      if (enter) {
        this._enterPlayed = true;
        this._countUp();
      }
    }

    // Numbers in the top area count up once while the cards fade in (about 0.4 s); skipped for "reduce motion".
    _countUp() {
      if (this._prefs?.animations === false) return;
      if (typeof requestAnimationFrame !== 'function' || window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
      const items = [];
      this.shadowRoot?.querySelectorAll('.hw-num, .kpi-value, .confidence-pct').forEach((el) => {
        const m = /^(\d+)(%?)$/.exec(el.textContent.trim());
        if (m && Number(m[1]) > 0) items.push({ el, to: Number(m[1]), suffix: m[2] });
      });
      if (!items.length) return;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 400);
        const eased = 1 - (1 - p) ** 3;
        items.forEach(({ el, to, suffix }) => { if (el.isConnected) el.textContent = `${Math.round(to * eased)}${suffix}`; });
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    /**
     * Attaches real Lovelace-style child card elements to their mount-point
     * placeholders via DOM APIs. These cards require `.hass` and `.setConfig()` to
     * be assigned as JS properties — they have no HTML-attribute fallback — so they
     * cannot be embedded as innerHTML strings. Runs after every render() since the
     * whole shadow DOM is rebuilt each time.
     */
    _mountEmbeddedCards() {
      if (!this._hass) return;
      const mounts = [
        {
          selector: '[data-mount="calendar-card"]', tag: 'menstruation-calendar-card',
          config: () => (this._selectedEntityId ? { entity: this._selectedEntityId } : null),
        },
        {
          selector: '[data-mount="heatmap-card"]', tag: 'menstruation-cycle-heatmap-card',
          config: () => (this._selectedEntityId ? { entity: this._selectedEntityId } : null),
        },
        {
          // Entity is now optional-but-used: powers the age-aware reassurance card
          // and the kit-check proximity badge when available, while everything else
          // in this card (glossary, hygiene guides, other reassurance topics) stays
          // general educational content independent of any specific profile's data.
          selector: '[data-mount="support-card"]', tag: 'menstruation-support-card',
          config: () => (this._selectedEntityId ? { entity: this._selectedEntityId } : {}),
        },
        {
          // Household-wide inventory; defaults to the fixed global stock entity, so
          // no per-profile entity is needed here either.
          selector: '[data-mount="inventory-card"]', tag: 'menstruation-product-inventory-card',
          config: () => ({}),
        },
        {
          // The card is configured with the main profile sensor (its state picks the mode: period,
          // pregnancy, ...). It finds the saved timer state (menstruation_cycle_timer.{profile},
          // written by save_timer_state) through the sensor's profile attribute itself.
          selector: '[data-mount="timer-card"]', tag: 'menstruation-countdown-timer',
          config: () => (this._selectedEntityId ? { entity: this._selectedEntityId } : null),
        },
        {
          selector: '[data-mount="statistics-card"]', tag: 'menstruation-statistics-card',
          config: () => (this._selectedEntityId ? { entity: this._selectedEntityId } : null),
        },
        {
          // The widget title is the panel's own <h2>, so the card's title is left empty.
          selector: '[data-mount="pill-card"]', tag: 'menstruation-pill-card',
          config: () => (this._selectedEntityId ? { entity: this._selectedEntityId, title: '' } : null),
        },
        {
          selector: '[data-mount="status-card"]', tag: 'menstruation-cycle-compact-status',
          config: () => (this._selectedEntityId ? { entity: this._selectedEntityId } : null),
        },
        {
          selector: '[data-mount="cycle-card"]', tag: 'menstruation-cycle-card',
          config: () => (this._selectedEntityId ? { entity: this._selectedEntityId } : null),
        },
      ];

      mounts.forEach(({ selector, tag, config }) => {
        const host = this.shadowRoot?.querySelector(selector);
        if (!host || typeof customElements === 'undefined' || !customElements.get(tag)) return;
        const cfg = config();
        if (cfg === null) return;
        try {
          const el = document.createElement(tag);
          el.setConfig(cfg);
          el.hass = this._hass;
          host.innerHTML = '';
          host.appendChild(el);
        } catch (err) {
          // eslint-disable-next-line no-console
          console.error(`[menstruation-cycle] Failed to mount ${tag}:`, err);
        }
      });
    }
  }

  if (!customElements.get('menstruation-cycle-dashboard-panel')) {
    customElements.define('menstruation-cycle-dashboard-panel', MenstruationCycleDashboardPanel);
  }
})();
