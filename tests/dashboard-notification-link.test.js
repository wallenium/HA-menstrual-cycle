'use strict';
// A notification links to /cycle-dashboard?profile=<slug>; the panel must open exactly that profile (once per link).
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const www = path.join(__dirname, '../custom_components/menstruation_cycle/www');
const source = fs.readFileSync(path.join(www, 'menstruation-cycle-dashboard-panel.js'), 'utf8');
global.HTMLElement = class HTMLElement { attachShadow() { return this.shadowRoot; } };
global.HTMLInputElement = class HTMLInputElement extends global.HTMLElement {};
global.HTMLFormElement = class HTMLFormElement extends global.HTMLElement {};
Object.defineProperty(global, 'navigator', { value: { language: 'en' }, configurable: true });
const store = new Map();
global.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem() {}, clear() {} };
const defined = {};
global.customElements = { define: (n, c) => { defined[n] = c; }, get: (n) => defined[n] };
const en = JSON.parse(fs.readFileSync(path.join(www, 'translations/en.json'), 'utf8'));
global.window = { location: { origin: 'http://localhost', search: '' }, menstruationCycleI18n: { cache: { en }, fallback: { en }, loading: {} } };
global.document = { scripts: [], querySelectorAll: () => [], createElement: () => ({}), head: {}, body: {}, documentElement: {} };
eval(source); // eslint-disable-line no-eval

(async () => {
  const panel = new defined['menstruation-cycle-dashboard-panel']();
  panel.render = () => {};
  panel._lang = 'en';
  panel._registryLoaded = true;
  panel._availableEntities = [
    { entityId: 'sensor.menstruation_anna', name: 'Anna', profile: 'anna' },
    { entityId: 'sensor.menstruation_berta', name: 'Berta', profile: 'berta' },
  ];
  panel._hass = { user: { id: 'u1' }, states: {}, language: 'en' };
  const open = async (search) => { window.location.search = search; await panel._processUpdate(); return panel._selectedEntityId; };

  assert.strictEqual(await open(''), 'sensor.menstruation_anna'); // default: first profile
  assert.strictEqual(await open('?profile=berta'), 'sensor.menstruation_berta'); // link wins over the current choice
  panel._selectedEntityId = 'sensor.menstruation_anna'; // user switches by hand afterwards ...
  assert.strictEqual(await open('?profile=berta'), 'sensor.menstruation_anna'); // ... the same link is not applied again
  assert.strictEqual(await open('?profile=unknown'), 'sensor.menstruation_anna'); // unknown profile: nothing changes
  console.log('dashboard-notification-link: ok');
})();
