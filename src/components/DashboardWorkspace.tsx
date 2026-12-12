import { useState } from 'react';
import { BarChart3, ClipboardCheck, Trash2 } from 'lucide-react';
import { computeDashboardSummary, type ProgressionEntry } from '../utils/academie';

interface DashboardWorkspaceProps {
  entries: ProgressionEntry[];
  loading: boolean;
  onResetProgression: () => Promise<void>;
  onGoToQuiz: () => void;
}

export function DashboardWorkspace({
  entries,
  loading,
  onResetProgression,
  onGoToQuiz,
}: DashboardWorkspaceProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  const summary = computeDashboardSummary(entries);

  const handleConfirmReset = async () => {
    setResetting(true);
    try {
      await onResetProgression();
      setConfirmingReset(false);
    } finally {
      setResetting(false);
    }
  };

  return (
    <section aria-labelledby="dashboard-heading" className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500">
            <span>Progression étudiante</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>Historique sauvegardé</span>
          </p>
          <h1 id="dashboard-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Suivi académique et performance
          </h1>
        </div>

        {entries.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            {!confirmingReset ? (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span>Réinitialiser l&apos;historique</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5">
                <span className="text-xs text-rose-900 whitespace-nowrap">Confirmer ?</span>
                <button
                  type="button"
                  disabled={resetting}
                  onClick={handleConfirmReset}
                  className="rounded bg-rose-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-rose-700 disabled:opacity-60 cursor-pointer"
                >
                  Effacer
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Annuler
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-sm text-slate-600">
          Chargement de l&apos;historique des évaluations...
        </div>
      ) : entries.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 space-y-4">
          <div className="flex items-center gap-3 text-slate-900">
            <BarChart3 className="h-5 w-5 text-teal-700" aria-hidden="true" />
            <h2 className="text-lg font-semibold">Aucune évaluation enregistrée</h2>
          </div>
          <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
            Passez un quiz interactif sur le chapitre de votre choix pour initialiser votre suivi statistique et visualiser votre moyenne par matière.
          </p>
          <button
            type="button"
            onClick={onGoToQuiz}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 transition-colors cursor-pointer"
          >
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            <span>Démarrer un quiz</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-1">
              <p className="text-xs font-medium text-slate-500">Quiz complétés</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                {summary.totalQuizzes}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-1">
              <p className="text-xs font-medium text-slate-500">Moyenne générale</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-teal-700">
                {summary.averagePercentage.toFixed(1)} %
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-1">
              <p className="text-xs font-medium text-slate-500">Chapitres étudiés</p>
              <p className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                {summary.uniqueChapters}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">Moyenne par matière (%)</h2>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                {summary.subjectAverages.length} matière(s)
              </span>
            </div>

            <div className="space-y-3.5" role="list" aria-label="Moyenne par matière">
              {summary.subjectAverages.map((item) => (
                <div key={item.matiere} role="listitem" className="space-y-1.5">
                  <div className="flex items-center justify-between gap-4 text-sm">
                    <span className="font-medium text-slate-800 truncate">{item.matiere}</span>
                    <span className="font-mono text-xs text-slate-600 tabular-nums shrink-0">
                      {item.moyenne.toFixed(1)} % · {item.count} quiz
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-teal-700 transition-all duration-300"
                      style={{ width: `${Math.max(2, Math.min(100, item.moyenne))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-900">
                Historique détaillé des évaluations
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-5 py-3 whitespace-nowrap">Date</th>
                    <th className="px-5 py-3 whitespace-nowrap">Niveau</th>
                    <th className="px-5 py-3 whitespace-nowrap">Matière</th>
                    <th className="px-5 py-3">Chapitre</th>
                    <th className="px-5 py-3 text-right whitespace-nowrap">Score</th>
                    <th className="px-5 py-3 text-right whitespace-nowrap">Pourcentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {entries.map((entry) => (
                    <tr key={entry.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3 font-mono text-xs text-slate-500 whitespace-nowrap tabular-nums">
                        {entry.date}
                      </td>
                      <td className="px-5 py-3 text-slate-700 whitespace-nowrap">
                        {entry.niveau}
                      </td>
                      <td className="px-5 py-3 text-slate-800 font-medium whitespace-nowrap">
                        {entry.matiere}
                      </td>
                      <td className="px-5 py-3 text-slate-700 min-w-[220px]">
                        {entry.chapitre}
                      </td>
                      <td className="px-5 py-3 text-right font-mono text-slate-800 whitespace-nowrap tabular-nums">
                        {entry.score} / {entry.total}
                      </td>
                      <td className="px-5 py-3 text-right font-mono font-semibold text-teal-800 whitespace-nowrap tabular-nums">
                        {entry.pourcentage.toFixed(1)} %
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
