import { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  FlaskConical,
  GraduationCap,
  Lock,
} from 'lucide-react';
import {
  getCategoryForNiveau,
  getChapitres,
  getMatieres,
  getNiveaux,
  getYearMetadata,
  type GradeCategoryId,
} from '../data/curriculum';
import { hasBuiltInCourse } from '../utils/courseLibrary';
import {
  hasUnlimitedAccess,
  isChapterLocked,
  type SubscriptionTier,
  type UserRole,
} from '../utils/accessControl';
import {
  buildChapterKey,
  computeGlobalMasteryStats,
  computeYearMasteryStats,
} from '../utils/selfStudyProgress';

interface ProgrammeWorkspaceProps {
  selectedYear: string;
  onSelectYear: (niveau: string) => void;
  masteredChapters: string[];
  onToggleMasteredChapter: (chapterKey: string) => void;
  cachedCourseKeys: Set<string>;
  role: UserRole;
  tier: SubscriptionTier;
  onOpenChapterWorkspace: (
    target: {
      categoryId: GradeCategoryId;
      niveau: string;
      matiere: string;
      chapitre: string;
    },
    workspace: 'cours' | 'exercice' | 'quiz'
  ) => void;
  onOpenYearExams: (niveau: string) => void;
  onOpenUnlockModal: () => void;
}

export function ProgrammeWorkspace({
  selectedYear,
  onSelectYear,
  masteredChapters,
  onToggleMasteredChapter,
  cachedCourseKeys,
  role,
  tier,
  onOpenChapterWorkspace,
  onOpenYearExams,
  onOpenUnlockModal,
}: ProgrammeWorkspaceProps) {
  const allYears = useMemo(() => getNiveaux(), []);
  const activeYear = allYears.includes(selectedYear) ? selectedYear : allYears[0];
  const yearMeta = useMemo(() => getYearMetadata(activeYear), [activeYear]);
  const matieres = useMemo(() => getMatieres(activeYear), [activeYear]);
  const yearStats = useMemo(
    () => computeYearMasteryStats(activeYear, masteredChapters),
    [activeYear, masteredChapters]
  );
  const globalStats = useMemo(
    () => computeGlobalMasteryStats(masteredChapters),
    [masteredChapters]
  );

  const masteredSet = useMemo(() => new Set(masteredChapters), [masteredChapters]);
  const isUnlockedAll = hasUnlimitedAccess(role, tier);

  return (
    <section aria-labelledby="programme-heading" className="space-y-6">
      {/* En-tête global du programme complet */}
      <div className="border-b border-slate-200 pb-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-teal-800">
            Cursus intégral autodidacte · 10 années du Lycée au Doctorat &amp; Chercheur
          </p>
          <h1
            id="programme-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
          >
            Programme Complet &amp; Cours Intégraux
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            Suivez chaque année dans l&apos;ordre depuis zéro, lisez chaque cours complet directement hors-ligne, cochez vos chapitres maîtrisés et passez les examens de fin d&apos;année.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 min-w-[230px] shrink-0 space-y-1.5">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-slate-700">Progression totale</span>
            <span className="font-mono font-bold text-teal-800 tabular-nums">
              {globalStats.completed} / {globalStats.total} ({globalStats.percentage}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-teal-700 transition-all duration-300"
              style={{ width: `${globalStats.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Sélecteur des 10 années */}
      <div aria-label="Sélection de l'année académique" className="space-y-2">
        <p className="text-xs font-semibold tracking-wide text-slate-500">
          Choisissez une année du cursus ({allYears.length} niveaux complets)
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {allYears.map((yr, idx) => {
            const active = yr === activeYear;
            const stats = computeYearMasteryStats(yr, masteredChapters);
            return (
              <button
                key={yr}
                type="button"
                onClick={() => onSelectYear(yr)}
                aria-pressed={active}
                className={`text-left rounded-xl border px-3 py-2.5 transition-colors cursor-pointer ${
                  active
                    ? 'border-teal-700 bg-teal-50 text-teal-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[11px] font-mono text-slate-500">
                  <span>Année {idx + 1}</span>
                  <span className="tabular-nums">
                    {stats.completed}/{stats.total}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold truncate mt-0.5">{yr}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fiche pédagogique de l'année sélectionnée */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-teal-800">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{yearMeta.cycleLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {yearMeta.estimatedHours} h estimées
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-600 tabular-nums">
                {yearStats.completed}/{yearStats.total} chapitres maîtrisés
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">{activeYear}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{yearMeta.overview}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenYearExams(activeYear)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B3D2E] px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-950 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>Examens de cette année</span>
            </button>

            {!isUnlockedAll && (
              <button
                type="button"
                onClick={onOpenUnlockModal}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
              >
                <span>🔓 Débloquer tout</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 text-sm">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">Prérequis conseillés</p>
            <p className="text-slate-700 leading-relaxed">{yearMeta.prerequisites}</p>
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-slate-500">Compétences maîtrisées en fin d&apos;année</p>
            <ul className="space-y-1 text-slate-700">
              {yearMeta.keyOutcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Liste détaillée des matières et chapitres avec accès direct */}
      <div className="space-y-5">
        {matieres.map((matiere, mIndex) => {
          const chapitres = getChapitres(activeYear, matiere);
          return (
            <div
              key={matiere}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden"
            >
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-mono font-semibold text-teal-800">
                    Unité {mIndex + 1}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                    {matiere}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-600 shrink-0 tabular-nums">
                  {chapitres.length} chapitres
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {chapitres.map((chapitre, cIndex) => {
                  const key = buildChapterKey(activeYear, matiere, chapitre);
                  const isMastered = masteredSet.has(key);
                  const isCached = cachedCourseKeys.has(key);
                  const builtInReady = hasBuiltInCourse(activeYear, matiere, chapitre);
                  const locked = isChapterLocked({
                    niveau: activeYear,
                    matiere,
                    chapitre,
                    role,
                    tier,
                  });
                  const categoryId = getCategoryForNiveau(activeYear);
                  const target = { categoryId, niveau: activeYear, matiere, chapitre };

                  return (
                    <div
                      key={key}
                      className="p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleMasteredChapter(key)}
                          aria-label={
                            isMastered
                              ? `Retirer ${chapitre} des chapitres maîtrisés`
                              : `Marquer ${chapitre} comme maîtrisé`
                          }
                          className="mt-0.5 text-slate-400 hover:text-teal-700 transition-colors shrink-0 cursor-pointer"
                        >
                          {isMastered ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
                          ) : (
                            <Circle className="h-5 w-5" aria-hidden="true" />
                          )}
                        </button>

                        <div className="min-w-0 space-y-1">
                          <p
                            className={`text-sm sm:text-base font-semibold ${
                              isMastered ? 'text-slate-700' : 'text-slate-900'
                            }`}
                          >
                            {cIndex + 1}. {chapitre}
                          </p>
                          <p className="text-xs text-slate-500">
                            {locked ? (
                              <span className="inline-flex items-center gap-1 font-medium text-amber-800">
                                <Lock className="h-3 w-3" aria-hidden="true" />
                                Premium requis (ou code WhatsApp)
                              </span>
                            ) : isCached ? (
                              <span className="text-emerald-700 font-medium">
                                Cours approfondi enregistré hors-ligne
                              </span>
                            ) : builtInReady ? (
                              <span className="text-teal-800 font-medium">
                                Cours complet du programme prêt à lire
                              </span>
                            ) : (
                              <span>Disponible à la génération</span>
                            )}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pl-8 lg:pl-0 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenChapterWorkspace(target, 'cours')}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-800 transition-colors cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Lire le cours</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenChapterWorkspace(target, 'exercice')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <FlaskConical className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                          <span>TD</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenChapterWorkspace(target, 'quiz')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <ClipboardCheck className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                          <span>Quiz</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
