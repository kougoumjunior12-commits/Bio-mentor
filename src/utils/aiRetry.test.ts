import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AI_503_MAX_RETRIES,
  AI_503_RETRY_DELAY_MS,
  AI_503_RETRY_MESSAGE,
  AI_WRITING_MESSAGE,
  AiQuotaOrBusyError,
  fetchJsonWith503Retry,
  is503Response,
  type AiRetryStatus,
} from './aiRetry.ts';

test('is503Response detects HTTP 503 and HTTP 429 transient overload messages', () => {
  assert.equal(is503Response(503), true);
  assert.equal(is503Response(429), true);
  assert.equal(is503Response(500, 'Error 503 UNAVAILABLE'), true);
  assert.equal(is503Response(500, 'Quota temporairement atteint (429).'), true);
  assert.equal(is503Response(500, 'Le serveur de génération est momentanément très sollicité'), true);
  assert.equal(is503Response(403, 'Limite de 5 questions atteinte'), false);
  assert.equal(is503Response(400, 'Paramètre manquant'), false);
});

test('fetchJsonWith503Retry retries automatically up to 3 times on 503 and 429 and succeeds on 3rd retry', async () => {
  assert.equal(AI_503_MAX_RETRIES, 3);
  assert.equal(AI_503_RETRY_DELAY_MS, 15000);

  let callCount = 0;
  const statuses: Array<AiRetryStatus | null> = [];
  let latestUsedToday = -1;

  const result = await fetchJsonWith503Retry<{
    answer?: string;
    error?: string;
    aiUsedToday?: number;
    aiDailyLimit?: number | null;
  }>(
    async () => {
      callCount += 1;
      if (callCount === 1) {
        return new Response(
          JSON.stringify({ error: 'Le serveur de génération est momentanément très sollicité (503).' }),
          { status: 503, headers: { 'Content-Type': 'application/json' } }
        );
      }
      if (callCount <= 3) {
        return new Response(
          JSON.stringify({ error: 'Quota temporairement atteint (429).' }),
          { status: 429, headers: { 'Content-Type': 'application/json' } }
        );
      }
      return new Response(
        JSON.stringify({ answer: 'Réponse détaillée réussie', aiUsedToday: 2, aiDailyLimit: 5 }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      );
    },
    {
      retryDelayMs: 5,
      onStatusChange: (status) => statuses.push(status),
      onQuotaUpdate: (used) => {
        latestUsedToday = used;
      },
    }
  );

  assert.equal(callCount, 4);
  assert.equal(result.answer, 'Réponse détaillée réussie');
  assert.equal(latestUsedToday, 2);

  const waitingStatuses = statuses.filter((s) => s?.phase === 'waiting_503');
  assert.ok(waitingStatuses.length >= 3);
  assert.equal(waitingStatuses[0]?.writingLabel, AI_WRITING_MESSAGE);
  assert.equal(waitingStatuses[0]?.detailMessage, AI_503_RETRY_MESSAGE);
  assert.equal(statuses.at(-1), null);
});

test('fetchJsonWith503Retry stops after 3 retries if 429/503 persists and marks error as isBusy503', async () => {
  let callCount = 0;

  await assert.rejects(
    () =>
      fetchJsonWith503Retry(
        async () => {
          callCount += 1;
          return new Response(JSON.stringify({ error: '429 RESOURCE_EXHAUSTED' }), { status: 429 });
        },
        { retryDelayMs: 5 }
      ),
    (err: unknown) => {
      assert.ok(err instanceof AiQuotaOrBusyError);
      assert.equal(err.status, 429);
      assert.equal(err.isBusy503, true);
      return true;
    }
  );

  assert.equal(callCount, 4);
});

test('fetchJsonWith503Retry does not retry non-busy errors like 403 quota', async () => {
  let callCount = 0;

  await assert.rejects(
    () =>
      fetchJsonWith503Retry(
        async () => {
          callCount += 1;
          return new Response(JSON.stringify({ error: 'Limite de 5 questions atteinte.' }), {
            status: 403,
          });
        },
        { retryDelayMs: 5 }
      ),
    (err: unknown) => {
      assert.ok(err instanceof AiQuotaOrBusyError);
      assert.equal(err.status, 403);
      assert.equal(err.isBusy503, false);
      assert.equal(err.message, 'Limite de 5 questions atteinte.');
      return true;
    }
  );

  assert.equal(callCount, 1);
});
