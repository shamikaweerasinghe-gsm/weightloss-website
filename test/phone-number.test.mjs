import test from 'node:test';
import assert from 'node:assert/strict';
import { callingCountries, parseMobile } from '../phone-number.js';

test('Sri Lankan national numbers normalize with or without the trunk zero', () => {
  assert.equal(parseMobile('77 123 4567', 'LK').international, '+94771234567');
  assert.equal(parseMobile('077 123 4567', 'LK').international, '+94771234567');
});

test('UK and North American numbers use the selected calling code', () => {
  assert.equal(parseMobile('07911 123456', 'GB').international, '+447911123456');
  assert.equal(parseMobile('(202) 555-0123', 'US').international, '+12025550123');
  assert.equal(parseMobile('416 555 0123', 'CA').international, '+14165550123');
});

test('Invalid numbers and country codes repeated inside the number are rejected', () => {
  assert.equal(parseMobile('123', 'LK'), null);
  assert.equal(parseMobile('letters', 'US'), null);
  assert.equal(parseMobile('+94 77 123 4567', 'LK'), null);
});

test('Calling-country choices have unique codes and correct prefixes', () => {
  assert.equal(new Set(callingCountries.map(country => country.code)).size, callingCountries.length);
  for (const [code, prefix] of [['LK', '+94'], ['US', '+1'], ['CA', '+1'], ['GB', '+44'], ['IN', '+91']]) {
    assert.equal(callingCountries.find(country => country.code === code).prefix, prefix);
  }
});
