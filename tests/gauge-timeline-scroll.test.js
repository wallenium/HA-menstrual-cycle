'use strict';
// The month strip of the gauge card has `scroll-behavior: smooth`. Programmatic positioning must be instant: with 'auto' the
// strip is still at its old position when the month is read right afterwards, the remembered month drifts back on every redraw
// (a redraw every few hundred ms made the strip run through the years).
const assert = require('assert');
const fs = require('fs');
const path = require('path');

global.window = { customCards: [] };
global.HTMLElement = class HTMLElement {};
const defined = {};
global.customElements = { define: (n, c) => { defined[n] = c; }, get: (n) => defined[n] };
global.document = undefined;
global.ResizeObserver = class { observe() {} disconnect() {} };
const www = path.join(__dirname, '../custom_components/menstruation_cycle/www');
for (const f of ['menstruation-functions.js', 'menstruation-gauge-card.js']) eval(fs.readFileSync(path.join(www, f), 'utf8')); // eslint-disable-line no-eval
const Card = defined['menstruation-gauge-card'];

const calls = [];
const month = { offsetLeft: 500, offsetWidth: 190, classList: { toggle() {} }, getAttribute: () => '2026-12-01' };
const strip = {
  scrollLeft: 0, clientWidth: 400, scrollWidth: 2400,
  scrollTo(o) { calls.push(o); },
  querySelector: () => month, querySelectorAll: () => [month],
  addEventListener() {},
};
const card = Object.create(Card.prototype);
Object.defineProperty(card, 'shadowRoot', { get: () => ({ querySelector: (s) => (String(s).includes('data-timeline-strip') ? strip : null) }) });
card._todayDate = () => new Date(2026, 11, 17, 12);

card._pendingTimelineState = { anchorMonthStart: '2026-12-01', anchorOffset: 10, scrollLeft: 100 };
card._restoreTimelineState();
card._centerTimelineStrip();
card._focusTimelineOnTodayMonth();
assert.ok(calls.length >= 3, `expected 3 programmatic scrolls, got ${calls.length}`);
for (const c of calls) assert.strictEqual(c.behavior, 'instant', `scrollTo must be instant, got ${c.behavior}`);
console.log('gauge-timeline-scroll: ok');
