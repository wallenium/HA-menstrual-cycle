'use strict';
// The confidence letter on predicted days comes from the translation files: three different letters in every language.
const assert = require('assert');
const fs = require('fs');
const path = require('path');

const www = path.join(__dirname, '../custom_components/menstruation_cycle/www');
for (const file of fs.readdirSync(path.join(www, 'translations'))) {
  const t = JSON.parse(fs.readFileSync(path.join(www, 'translations', file), 'utf8'));
  const letters = ['high', 'medium', 'low'].map((k) => t[`confidence_letter_${k}`]);
  assert.ok(letters.every((l) => typeof l === 'string' && [...l].length === 1), file);
  assert.strictEqual(new Set(letters).size, 3, file);
}
const source = fs.readFileSync(path.join(www, 'menstruation-calendar-card.js'), 'utf8');
assert.ok(!/\? 'H' :/.test(source), 'no hard-coded letter');
console.log('calendar-confidence-letters: ok');
