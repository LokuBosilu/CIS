import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_RECIPIENT_EMAIL,
  buildContactBody,
  buildContactPayload,
  buildMailtoHref,
  isGoogleAppsScriptEndpoint,
  submitContactInquiry,
  validateContactInput,
} from './contactSubmission';

test('validateContactInput rejects missing fields and invalid email', () => {
  const missing = validateContactInput({
    name: 'Kasun',
    email: '',
    subject: 'Workshop',
    message: 'Hello',
  });
  assert.equal(missing.valid, false);

  const badEmail = validateContactInput({
    name: 'Kasun',
    email: 'not-an-email',
    subject: 'Workshop',
    message: 'Hello',
  });
  assert.equal(badEmail.valid, false);
});

test('buildContactPayload and buildMailtoHref target ieeecis@iit.ac.lk with all 4 fields', () => {
  const input = {
    name: 'Kasun Perera',
    email: 'kasun@iit.ac.lk',
    subject: 'ModelX Partnership',
    message: 'We would like to sponsor ModelX.',
  };

  const body = buildContactBody(input);
  assert.match(body, /YOUR NAME: Kasun Perera/);
  assert.match(body, /YOUR EMAIL: kasun@iit\.ac\.lk/);
  assert.match(body, /SUBJECT: ModelX Partnership/);
  assert.match(body, /We would like to sponsor ModelX\./);

  const payload = buildContactPayload(input);
  assert.equal(payload.to, CONTACT_RECIPIENT_EMAIL);
  assert.equal(payload.to, 'ieeecis@iit.ac.lk');
  assert.equal(payload.replyTo, 'kasun@iit.ac.lk');
  assert.equal(payload.subject, 'ModelX Partnership');

  const href = buildMailtoHref(input);
  assert.ok(href.startsWith('mailto:ieeecis@iit.ac.lk?'));
  assert.ok(href.includes(encodeURIComponent('ModelX Partnership')));
  assert.ok(href.includes(encodeURIComponent('kasun@iit.ac.lk')));
});

test('submitContactInquiry routes to configured endpoint and falls back to mailto on failure', async () => {
  let capturedUrl = '';
  let capturedBody = '';
  const okResult = await submitContactInquiry({
    input: {
      name: 'Nethmi',
      email: 'nethmi@iit.ac.lk',
      subject: 'PRESTIGE Query',
      message: 'When is Vol 3?',
    },
    endpoint: 'https://example.test/contact',
    fetchImpl: (async (url: string | URL | Request, init?: RequestInit) => {
      capturedUrl = String(url);
      capturedBody = String(init?.body ?? '');
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }) as typeof fetch,
  });

  assert.equal(okResult.status, 'success');
  assert.equal(okResult.delivery, 'endpoint');
  assert.equal(capturedUrl, 'https://example.test/contact');
  assert.match(capturedBody, /ieeecis@iit\.ac\.lk/);
  assert.match(capturedBody, /Nethmi/);

  let fallbackHref = '';
  const fallbackResult = await submitContactInquiry({
    input: {
      name: 'Nethmi',
      email: 'nethmi@iit.ac.lk',
      subject: 'PRESTIGE Query',
      message: 'When is Vol 3?',
    },
    endpoint: 'https://example.test/contact',
    fetchImpl: (async () => {
      throw new Error('network down');
    }) as typeof fetch,
    openMailto: (href) => {
      fallbackHref = href;
      return true;
    },
  });

  assert.equal(fallbackResult.status, 'error');
  assert.equal(fallbackResult.delivery, 'mailto-fallback');
  assert.ok(fallbackHref.startsWith('mailto:ieeecis@iit.ac.lk?'));
});

test('submitContactInquiry handles Google Apps Script /exec with no-cors, text/plain, and opaque responses', async () => {
  const gasUrl =
    'https://script.google.com/macros/s/AKfycbz8TJRvrlc0uaylFAvU_bVF-4EiBKMXZVUUZvsMZaxdH2U_qg-ISTHuvlFSP_ai4x11/exec';
  assert.equal(isGoogleAppsScriptEndpoint(gasUrl), true);
  assert.equal(isGoogleAppsScriptEndpoint('https://example.test/contact'), false);

  let capturedInit: RequestInit | undefined;
  const opaqueResult = await submitContactInquiry({
    input: {
      name: 'Bosilu',
      email: 'bosilu@iit.ac.lk',
      subject: 'Apps Script Test',
      message: 'Testing GAS submission',
    },
    endpoint: `  ${gasUrl}  `,
    fetchImpl: (async (_url: string | URL | Request, init?: RequestInit) => {
      capturedInit = init;
      return {
        type: 'opaque',
        ok: false,
        status: 0,
      } as Response;
    }) as typeof fetch,
  });

  assert.equal(opaqueResult.status, 'success');
  assert.equal(opaqueResult.delivery, 'endpoint');
  assert.equal(capturedInit?.mode, 'no-cors');
  assert.deepEqual(capturedInit?.headers, {
    'Content-Type': 'text/plain;charset=utf-8',
  });
  const parsedBody = JSON.parse(String(capturedInit?.body ?? '{}'));
  assert.equal(parsedBody.to, 'ieeecis@iit.ac.lk');
  assert.equal(parsedBody.name, 'Bosilu');

  let fallbackTriggered = false;
  const networkFailResult = await submitContactInquiry({
    input: {
      name: 'Bosilu',
      email: 'bosilu@iit.ac.lk',
      subject: 'Apps Script Test',
      message: 'Testing GAS network failure',
    },
    endpoint: gasUrl,
    fetchImpl: (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch,
    openMailto: () => {
      fallbackTriggered = true;
      return true;
    },
  });

  assert.equal(networkFailResult.status, 'error');
  assert.equal(networkFailResult.delivery, 'mailto-fallback');
  assert.equal(fallbackTriggered, true);
});

test('submitContactInquiry uses mailto:ieeecis@iit.ac.lk directly when no endpoint is configured', async () => {
  let openedHref = '';
  const result = await submitContactInquiry({
    input: {
      name: 'Dineth',
      email: 'dineth@iit.ac.lk',
      subject: 'BotWars',
      message: 'Team registration details?',
    },
    endpoint: '',
    openMailto: (href) => {
      openedHref = href;
      return true;
    },
  });

  assert.equal(result.status, 'success');
  assert.equal(result.delivery, 'mailto');
  assert.equal(result.recipient, 'ieeecis@iit.ac.lk');
  assert.ok(openedHref.startsWith('mailto:ieeecis@iit.ac.lk?'));
});
