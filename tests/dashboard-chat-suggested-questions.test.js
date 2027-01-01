'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');

const source = fs.readFileSync(
  path.join(__dirname, '../custom_components/menstruation_cycle/www/menstruation-cycle-dashboard-panel.js'),
  'utf8',
);

const storage = new Map();
const localStorage = {
  getItem: (key) => (storage.has(key) ? storage.get(key) : null),
  setItem: (key, value) => storage.set(key, String(value)),
  removeItem: (key) => storage.delete(key),
  clear: () => storage.clear(),
};

class FakeElement {
  constructor() {
    this.dataset = {};
  }
}

global.HTMLElement = class HTMLElement {
  attachShadow() {
    this.shadowRoot = {
      innerHTML: '',
      addEventListener: () => {},
      querySelector: () => null,
      querySelectorAll: () => [],
    };
    return this.shadowRoot;
  }
};

global.HTMLInputElement = FakeElement;
global.HTMLFormElement = FakeElement;
Object.defineProperty(global, 'navigator', {
  value: { language: 'pl' },
  configurable: true,
});
global.localStorage = localStorage;

const defined = {};
global.customElements = {
  define: (name, cls) => { defined[name] = cls; },
  get: (name) => defined[name],
};

const translations = JSON.parse(fs.readFileSync(
  path.join(__dirname, '../custom_components/menstruation_cycle/www/translations/pl.json'),
  'utf8',
));

global.window = {
  location: { origin: 'http://localhost' },
  menstruationCycleI18n: { cache: { pl: translations }, fallback: { en: translations }, loading: {} },
};

eval(source);

// The suggested questions are shown in the user's language; each one must reach an intent, not the fallback.
const Panel = defined['menstruation-cycle-dashboard-panel'];
const panel = new Panel();
panel._lang = 'pl';
const state = { state: 'period', attributes: {} };
['next_period', 'cycle_length', 'fertile', 'phase', 'wellness', 'help'].forEach((key) => {
  const answer = panel._answerCycleQuestion(translations[`dashboard_chat_q_${key}`], state);
  assert.ok(answer, key);
  assert.notStrictEqual(answer, translations.dashboard_chat_fallback, `${key} must be understood`);
});
assert.strictEqual(panel._answerCycleQuestion(translations.dashboard_chat_q_help, state), translations.dashboard_chat_help);
console.log('ok');
