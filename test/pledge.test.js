const assert = require('assert');
const { pledge } = require('../index.js');

// Test successful pledge
assert.strictEqual(pledge(10), 'Pledged $10', 'Pledge of 10 should return correct message');

// Test invalid amount (zero)
assert.throws(() => pledge(0), /Invalid amount/, 'Zero amount should throw');

// Test invalid amount (negative)
assert.throws(() => pledge(-5), /Invalid amount/, 'Negative amount should throw');

// Test invalid amount (non-number)
assert.throws(() => pledge('5'), /Invalid amount/, 'Non-number amount should throw');

console.log('All pledge tests passed.');
