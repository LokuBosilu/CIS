import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCommentPayload,
  submitComment,
  validateCommentInput,
} from './commentSubmission';

test('validateCommentInput trims inputs and rejects empty name or comment', () => {
  const missingName = validateCommentInput({ name: '   ', comment: 'Great talk!' });
  assert.equal(missingName.valid, false);

  const missingComment = validateCommentInput({ name: 'Kavindu', comment: '' });
  assert.equal(missingComment.valid, false);

  const valid = validateCommentInput({
    name: '  Kavindu Perera  ',
    comment: '  Loved PRESTIGE Vol 2!  ',
  });
  assert.equal(valid.valid, true);
  if (valid.valid) {
    assert.equal(valid.data.name, 'Kavindu Perera');
    assert.equal(valid.data.comment, 'Loved PRESTIGE Vol 2!');
  }
});

test('buildCommentPayload creates the expected JSON shape', () => {
  const payload = buildCommentPayload(
    { name: 'Nethmi', comment: 'Awesome ConnectX visit.' },
    '2026-12-04T12:00:00.000Z'
  );
  assert.deepEqual(payload, {
    type: 'comment',
    name: 'Nethmi',
    comment: 'Awesome ConnectX visit.',
    timestamp: '2026-12-04T12:00:00.000Z',
  });
});

test('submitComment returns clear error when VITE_COMMENTS_ENDPOINT is missing', async () => {
  const result = await submitComment({
    input: { name: 'Dineth', comment: 'BotWars was intense!' },
    endpoint: '   ',
  });
  assert.equal(result.status, 'error');
  assert.equal(result.delivery, 'unconfigured');
  assert.match(result.text, /endpoint is not configured/i);
});

test('submitComment posts JSON as text/plain with mode no-cors to Google Apps Script /macros/ URLs and accepts opaque response', async () => {
  const gasUrl =
    'https://script.google.com/macros/s/AKfycbzDemoCommentsScriptId/exec';
  let capturedUrl = '';
  let capturedInit: RequestInit | undefined;

  const result = await submitComment({
    input: { name: 'Tharushi', comment: 'ModelX 2.0 workshops helped a lot.' },
    endpoint: `  ${gasUrl}  `,
    timestamp: '2026-12-04T12:30:00.000Z',
    fetchImpl: (async (url: string | URL | Request, init?: RequestInit) => {
      capturedUrl = String(url);
      capturedInit = init;
      return {
        type: 'opaque',
        ok: false,
        status: 0,
      } as Response;
    }) as typeof fetch,
  });

  assert.equal(result.status, 'success');
  assert.equal(result.delivery, 'endpoint');
  assert.equal(result.text, 'Submitted for review—thanks for sharing!');
  assert.equal(capturedUrl, gasUrl);
  assert.equal(capturedInit?.method, 'POST');
  assert.equal(capturedInit?.mode, 'no-cors');
  assert.deepEqual(capturedInit?.headers, {
    'Content-Type': 'text/plain;charset=utf-8',
  });
  assert.deepEqual(JSON.parse(String(capturedInit?.body ?? '{}')), {
    type: 'comment',
    name: 'Tharushi',
    comment: 'ModelX 2.0 workshops helped a lot.',
    timestamp: '2026-12-04T12:30:00.000Z',
  });
});

test('submitComment handles network failure gracefully without throwing', async () => {
  const result = await submitComment({
    input: { name: 'Ashan', comment: 'Proud of CIS11!' },
    endpoint: 'https://script.google.com/macros/s/AKfycbzDemoCommentsScriptId/exec',
    fetchImpl: (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch,
  });

  assert.equal(result.status, 'error');
  assert.equal(result.delivery, 'network-error');
  assert.match(result.text, /try again/i);
});
