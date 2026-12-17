'use strict';
// "Heute loggen": the end date ("bis") is drawn with min = start date = today and max = today. Picking an earlier start
// date must lower that min on the live input, otherwise the end date can only ever be today.
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const www = path.join(__dirname, '../custom_components/menstruation_cycle/www');
const source = fs.readFileSync(path.join(www, 'menstruation-cycle-dashboard-panel.js'), 'utf8');
global.HTMLElement = class HTMLElement { attachShadow() { return this.shadowRoot; } };
global.HTMLInputElement = class HTMLInputElement extends global.HTMLElement {};
global.HTMLFormElement = class HTMLFormElement extends global.HTMLElement {};
Object.defineProperty(global, 'navigator', { value: { language: 'en' }, configurable: true });
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {}, clear() {} };
const defined = {};
global.customElements = { define: (n, c) => { defined[n] = c; }, get: (n) => defined[n] };
const en = JSON.parse(fs.readFileSync(path.join(www, 'translations/en.json'), 'utf8'));
global.window = { location: { origin: 'http://localhost' }, menstruationCycleI18n: { cache: { en }, fallback: { en }, loading: {} } };
global.document = { scripts: [], querySelectorAll: () => [], createElement: () => ({}), head: {}, body: {}, documentElement: {} };
eval(source); // eslint-disable-line no-eval

const panel = new defined['menstruation-cycle-dashboard-panel']();
const endInput = new global.HTMLInputElement();
endInput.min = '2026-12-17'; endInput.value = '2026-12-17';
panel.shadowRoot = { querySelector: (s) => (s.includes('quick-log-end-date-change') ? endInput : null) };
const pick = (value) => {
  const t = new global.HTMLInputElement();
  t.dataset = { action: 'quick-log-date-change' }; t.value = value;
  panel._handleChange({ target: t });
};

panel._quickLogEndDate = '2026-12-17';
pick('2026-12-10'); // earlier start: the end date may stay, its lower bound follows the start
assert.strictEqual(endInput.min, '2026-12-10');
assert.strictEqual(endInput.value, '2026-12-17');
assert.strictEqual(panel._quickLogEndDate, '2026-12-17');
pick('2026-12-17'); // start equal to the end date is fine
assert.strictEqual(endInput.value, '2026-12-17');
endInput.value = '2026-12-12'; panel._quickLogEndDate = '2026-12-12';
pick('2026-12-15'); // end before the new start: cleared
assert.strictEqual(endInput.value, '');
assert.strictEqual(panel._quickLogEndDate, null);
console.log('dashboard-quicklog-end-date: ok');
