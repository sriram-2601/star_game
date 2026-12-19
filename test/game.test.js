const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('star_game HTML contains canvas, gameLoop, and restart button', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(html.includes('<canvas id="gameCanvas"'));
  assert.ok(html.includes('function gameLoop'));
  assert.ok(html.includes('id="restartBtn"'));
});
