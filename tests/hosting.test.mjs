import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scannerUrl } from '../src/hosting.js';

test('QR links preserve GitHub Pages repository path', () => {
  assert.equal(scannerUrl('B', 'https://nakacy0919-git.github.io/scangame/?old=1#menu'), 'https://nakacy0919-git.github.io/scangame/?mode=scanner&team=B');
});
test('custom domain and explicit index work', () => {
  assert.equal(scannerUrl(undefined, 'https://example.org/?mode=scanner&team=A'), 'https://example.org/?mode=scanner');
  assert.equal(scannerUrl('D', 'https://example.org/scangame/index.html'), 'https://example.org/scangame/index.html?mode=scanner&team=D');
});
