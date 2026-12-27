const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const ctx = vm.createContext({ document: { addEventListener() {} }, localStorage: { getItem() { return '{invalid'; } } });
vm.runInContext(fs.readFileSync('js/script.js','utf8'), ctx);
test('dashboard escapes untrusted registration values', () => {
  assert.equal(ctx.escapeHtml('<img src=x onerror="alert(1)">'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
});
test('corrupt storage safely returns empty list', () => assert.equal(ctx.getRegistrations().length, 0));
test('valid stored registrations recovered', () => {
  ctx.localStorage.getItem = () => '[{"fullName":"Demo"}]';
  assert.equal(ctx.getRegistrations()[0].fullName,'Demo');
});
test('invalid event dates do not crash', () => {
  assert.equal(ctx.formatDate('invalid'), 'Unknown date');
  assert.equal(ctx.getCountdownText('invalid'), 'Date unavailable');
});
test('validation rules', () => {
  assert.equal(ctx.validateEmail('demo@example.com'), true);
  assert.equal(ctx.validatePhone('1234567890'), false);
  assert.equal(ctx.validatePhone('9876543210'), true);
});
