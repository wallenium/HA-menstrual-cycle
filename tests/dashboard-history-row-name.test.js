'use strict';
// The rows of the history search are buttons whose visible text is the date and the chips. An aria-label that does not
// contain that text fails WCAG 2.5.3 (axe label-content-name-mismatch), so the row must be named by its content.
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
global.window = { location: { origin: 'http://localhost', search: '' }, menstruationCycleI18n: { cache: { en }, fallback: { en }, loading: {} } };
global.document = { scripts: [], querySelectorAll: () => [], createElement: () => ({}), head: {}, body: {}, documentElement: {} };
eval(source); // eslint-disable-line no-eval

const panel = new defined['menstruation-cycle-dashboard-panel']();
panel._lang = 'en';
panel._historySearch = { limit: 10 };
panel._historySearchRows = () => [{ date: '2026-12-17', chips: [{ text: 'Pain 3/10' }, { text: 'Cramps' }] }];
const html = panel._renderHistoryResults({});
const row = html.match(/<button[^>]*class="hs-row"[^>]*>/)[0];
assert.ok(!/aria-label=/.test(row), `the row is named by its content, not by an aria-label: ${row}`);
assert.ok(/title="Edit [^"]+"/.test(row), `the edit hint stays as the tooltip: ${row}`);
assert.ok(html.includes('Pain 3/10') && html.includes('Cramps'), 'the chips are the visible text');
console.log('dashboard-history-row-name: ok');
