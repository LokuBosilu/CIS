import test from 'node:test';
import assert from 'node:assert/strict';
import { getSafeExternalUrl } from './externalLinks';

test('getSafeExternalUrl returns trimmed https/http URLs and rejects empty or unsafe values', () => {
  assert.equal(getSafeExternalUrl(undefined), '');
  assert.equal(getSafeExternalUrl('   '), '');
  assert.equal(getSafeExternalUrl('not-a-url'), '');
  assert.equal(getSafeExternalUrl('javascript:alert(1)'), '');
  assert.equal(
    getSafeExternalUrl('  https://forms.gle/ExampleJoinForm123  '),
    'https://forms.gle/ExampleJoinForm123'
  );
  assert.equal(
    getSafeExternalUrl('https://docs.google.com/forms/d/e/1FAIpQLSdTest/viewform'),
    'https://docs.google.com/forms/d/e/1FAIpQLSdTest/viewform'
  );
  assert.equal(
    getSafeExternalUrl(' "https://forms.gle/gTU9rAbLiLJhyHig8" '),
    'https://forms.gle/gTU9rAbLiLJhyHig8'
  );
});
