export const AI_WRITING_MESSAGE = "En train d'écrire...";
export const AI_503_RETRY_MESSAGE =
  'Je prépare ta réponse détaillée... Je réessaie tout seul dans 15 secondes...';
export const AI_503_MAX_RETRIES = 3;
export const AI_503_RETRY_DELAY_MS = 15000;

export interface AiRetryStatus {
  phase: 'writing' | 'waiting_503';
  writingLabel: string;
  detailMessage: string | null;
  attempt: number;
  maxRetries: number;
  secondsRemaining: number;
}

export class AiQuotaOrBusyError extends Error {
  status: number;
  isBusy503: boolean;

  constructor(message: string, status: number, isBusy503 = false) {
    super(message);
    this.name = 'AiQuotaOrBusyError';
    this.status = status;
    this.isBusy503 = isBusy503;
  }
}

export function is503Response(status: number, errorMessage?: string): boolean {
  if (status === 503 || status === 429) return true;
  if (!errorMessage) return false;
  const normalized = errorMessage.toLowerCase();
  return (
    normalized.includes('503') ||
    normalized.includes('429') ||
    normalized.includes('unavailable') ||
    normalized.includes('resource_exhausted') ||
    normalized.includes('high demand') ||
    normalized.includes('overloaded') ||
    normalized.includes('momentanément très sollicité') ||
    normalized.includes('quota temporairement atteint') ||
    normalized.includes('beaucoup de demandes')
  );
}

function sleepWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      cleanup();
      resolve();
    }, ms);

    const onAbort = () => {
      clearTimeout(timer);
      cleanup();
      reject(new DOMException('Aborted', 'AbortError'));
    };

    const cleanup = () => {
      signal?.removeEventListener('abort', onAbort);
    };

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

export interface FetchWith503RetryOptions {
  maxRetries?: number;
  retryDelayMs?: number;
  signal?: AbortSignal;
  fallbackErrorMessage?: string;
  onStatusChange?: (status: AiRetryStatus | null) => void;
  onQuotaUpdate?: (usedToday: number, limit: number | null) => void;
}

export interface ApiQuotaPayload {
  error?: string;
  aiUsedToday?: number;
  aiDailyLimit?: number | null;
}

export async function fetchJsonWith503Retry<T extends ApiQuotaPayload>(
  executeRequest: (signal?: AbortSignal) => Promise<Response>,
  options: FetchWith503RetryOptions = {}
): Promise<T> {
  const maxRetries = options.maxRetries ?? AI_503_MAX_RETRIES;
  const retryDelayMs = options.retryDelayMs ?? AI_503_RETRY_DELAY_MS;
  const fallbackError =
    options.fallbackErrorMessage ?? "L'IA n'a pas pu répondre pour le moment.";

  let inRetryCycle = false;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    if (options.signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    options.onStatusChange?.({
      phase: inRetryCycle ? 'waiting_503' : 'writing',
      writingLabel: AI_WRITING_MESSAGE,
      detailMessage: inRetryCycle ? AI_503_RETRY_MESSAGE : null,
      attempt,
      maxRetries,
      secondsRemaining: 0,
    });

    const response = await executeRequest(options.signal);
    let data: T;
    try {
      data = (await response.json()) as T;
    } catch {
      data = {} as T;
    }

    if (typeof data.aiUsedToday === 'number') {
      options.onQuotaUpdate?.(data.aiUsedToday, data.aiDailyLimit ?? null);
    }

    if (response.ok) {
      options.onStatusChange?.(null);
      return data;
    }

    const busyTransient = is503Response(response.status, data.error);
    if (busyTransient && attempt < maxRetries) {
      inRetryCycle = true;
      const nextAttempt = attempt + 1;
      const totalSeconds = Math.max(1, Math.ceil(retryDelayMs / 1000));

      if (retryDelayMs >= 1000) {
        for (let remaining = totalSeconds; remaining > 0; remaining -= 1) {
          options.onStatusChange?.({
            phase: 'waiting_503',
            writingLabel: AI_WRITING_MESSAGE,
            detailMessage: AI_503_RETRY_MESSAGE,
            attempt: nextAttempt,
            maxRetries,
            secondsRemaining: remaining,
          });
          await sleepWithAbort(1000, options.signal);
        }
      } else {
        options.onStatusChange?.({
          phase: 'waiting_503',
          writingLabel: AI_WRITING_MESSAGE,
          detailMessage: AI_503_RETRY_MESSAGE,
          attempt: nextAttempt,
          maxRetries,
          secondsRemaining: totalSeconds,
        });
        await sleepWithAbort(retryDelayMs, options.signal);
      }
      continue;
    }

    options.onStatusChange?.(null);

    if (busyTransient) {
      throw new AiQuotaOrBusyError(
        'Le serveur prépare encore ta réponse. Clique sur réessayer dans quelques instants.',
        response.status || 503,
        true
      );
    }

    throw new AiQuotaOrBusyError(
      data.error || fallbackError,
      response.status || 500,
      false
    );
  }

  options.onStatusChange?.(null);
  throw new AiQuotaOrBusyError(
    'Le serveur prépare encore ta réponse. Clique sur réessayer dans quelques instants.',
    503,
    true
  );
}
