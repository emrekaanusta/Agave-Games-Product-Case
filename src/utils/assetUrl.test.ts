import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAssetUrl } from './assetUrl';

test('resolveAssetUrl prefixes root-relative public asset paths with configured base URL', () => {
  assert.equal(
    resolveAssetUrl('/assets/aistudio/findemall_main_f80af9d6.jpeg', '/Agave-Games-Product-Case/'),
    '/Agave-Games-Product-Case/assets/aistudio/findemall_main_f80af9d6.jpeg'
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/findemall_main_f80af9d6.jpeg', '/Agave-Games-Product-Case'),
    '/Agave-Games-Product-Case/assets/aistudio/findemall_main_f80af9d6.jpeg'
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/findemall_main_f80af9d6.jpeg', '/'),
    '/assets/aistudio/findemall_main_f80af9d6.jpeg'
  );
});

test('resolveAssetUrl preserves external, protocol-relative, data, and blob URLs', () => {
  assert.equal(
    resolveAssetUrl('https://example.com/image.png', '/Agave-Games-Product-Case/'),
    'https://example.com/image.png'
  );
  assert.equal(
    resolveAssetUrl('data:image/png;base64,abc', '/Agave-Games-Product-Case/'),
    'data:image/png;base64,abc'
  );
});
