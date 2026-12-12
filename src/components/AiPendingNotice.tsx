import { Loader2, Sparkles } from 'lucide-react';
import type { AiRetryStatus } from '../utils/aiRetry';

interface AiPendingNoticeProps {
  status: AiRetryStatus | null;
  fallbackLabel?: string;
}

export function AiPendingNotice({ status, fallbackLabel }: AiPendingNoticeProps) {
  const isWaiting503 = status?.phase === 'waiting_503';
  const writingLabel = status?.writingLabel ?? "En train d'écrire...";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-xl border p-5 sm:p-6 space-y-3 transition-colors ${
        isWaiting503
          ? 'border-amber-200 bg-amber-50/70 text-amber-950'
          : 'border-teal-200 bg-teal-50/60 text-teal-950'
      }`}
    >
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <Loader2
            className={`h-4 w-4 animate-spin shrink-0 ${
              isWaiting503 ? 'text-amber-700' : 'text-teal-700'
            }`}
            aria-hidden="true"
          />
          <span className="text-sm font-semibold">{writingLabel}</span>
        </div>

        {isWaiting503 && status.attempt > 0 && (
          <span className="font-mono text-xs font-medium text-amber-800 tabular-nums">
            Tentative {status.attempt} / {status.maxRetries}
            {status.secondsRemaining > 0 ? ` · ${status.secondsRemaining}s` : ''}
          </span>
        )}
      </div>

      {isWaiting503 && status.detailMessage ? (
        <p className="text-sm text-amber-900 leading-relaxed flex items-start gap-2">
          <Sparkles className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{status.detailMessage}</span>
        </p>
      ) : fallbackLabel ? (
        <p className="text-xs text-teal-800/90">{fallbackLabel}</p>
      ) : null}

      <div className="space-y-2 animate-pulse pt-1" aria-hidden="true">
        <div
          className={`h-3 w-3/4 rounded ${
            isWaiting503 ? 'bg-amber-200/60' : 'bg-teal-200/60'
          }`}
        />
        <div
          className={`h-3 w-full rounded ${
            isWaiting503 ? 'bg-amber-200/45' : 'bg-teal-200/45'
          }`}
        />
      </div>
    </div>
  );
}
