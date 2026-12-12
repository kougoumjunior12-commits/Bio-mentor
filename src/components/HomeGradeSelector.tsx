import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Crown,
  Dna,
  FileSpreadsheet,
  GraduationCap,
  Microscope,
  School,
  Search,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { GRADE_CATEGORIES, type GradeCategoryId } from '../data/curriculum';
import {
  POPULAR_COURSES,
  searchCurriculumCourses,
  type CourseReference,
} from '../utils/offlineCache';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeGradeSelectorProps {
  onSelectCategory: (categoryId: GradeCategoryId) => void;
  onSelectCourse: (course: CourseReference) => void;
  onOpenProgramme: () => void;
  onOpenExamens: () => void;
  onOpenDiscoveries: () => void;
  globalMastery?: { completed: number; total: number; percentage: number };
  onSelectAllAdmin?: () => void;
  onOpenSubscriptions: () => void;
  onOpenUnlockModal: () => void;
  isPremiumUnlocked: boolean;
  isAdmin: boolean;
  userEmail: string;
  recentCourses: CourseReference[];
  cachedCourseKeys: Set<string>;
}

const CARD_STYLES: Record<
  GradeCategoryId,
  {
    container: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    icon: typeof School;
  }
> = {
  lycee: {
    container: 'bg-emerald-50 border-emerald-200 hover:border-emerald-400',
    eyebrow: 'text-emerald-800',
    title: 'text-emerald-950',
    subtitle: 'text-emerald-900',
    cta: 'text-emerald-900',
    icon: School,
  },
  licence: {
    container: 'bg-sky-50 border-sky-200 hover:border-sky-400',
    eyebrow: 'text-sky-800',
    title: 'text-sky-950',
    subtitle: 'text-sky-900',
    cta: 'text-sky-900',
    icon: GraduationCap,
  },
  master: {
    container: 'bg-indigo-50 border-indigo-200 hover:border-indigo-400',
    eyebrow: 'text-indigo-800',
    title: 'text-indigo-950',
    subtitle: 'text-indigo-900',
    cta: 'text-indigo-900',
    icon: Microscope,
  },
  doctorat: {
    container: 'bg-amber-50 border-amber-200 hover:border-amber-400',
    eyebrow: 'text-amber-900',
    title: 'text-amber-950',
    subtitle: 'text-amber-900',
    cta: 'text-amber-950',
    icon: Dna,
  },
};

export function HomeGradeSelector({
  onSelectCategory,
  onSelectCourse,
  onOpenProgramme,
  onOpenExamens,
  onOpenDiscoveries,
  globalMastery,
  onSelectAllAdmin,
  onOpenSubscriptions,
  onOpenUnlockModal,
  isPremiumUnlocked,
  isAdmin,
  userEmail,
  recentCourses,
  cachedCourseKeys,
}: HomeGradeSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = useMemo(
    () => searchCurriculumCourses(searchQuery, 8),
    [searchQuery]
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B3D2E] text-white shrink-0">
              <Dna className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="font-display text-sm sm:text-base font-bold tracking-tight text-slate-900 whitespace-nowrap truncate">
              BioMentor Académie
            </span>
          </div>

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenProgramme}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Programme
            </button>
            <button
              type="button"
              onClick={onOpenExamens}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Examens
            </button>
            <button
              type="button"
              onClick={onOpenDiscoveries}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Découvertes
            </button>
            <button
              type="button"
              onClick={onOpenSubscriptions}
              className="text-sm font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Abonnements
            </button>
            {isAdmin && onSelectAllAdmin && (
              <button
                type="button"
                onClick={onSelectAllAdmin}
                className="text-sm font-medium text-teal-800 hover:text-teal-950 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Admin
              </button>
            )}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="header" />
            {isPremiumUnlocked ? (
              <button
                type="button"
                onClick={onOpenUnlockModal}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 whitespace-nowrap max-w-[130px] sm:max-w-[210px] truncate cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span className="truncate">{isAdmin ? 'Admin actif' : 'Premium actif'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenUnlockModal}
                className="rounded-lg bg-amber-400 px-3 sm:px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap max-w-[140px] sm:max-w-none truncate cursor-pointer"
              >
                <span className="sm:hidden">🔓 Premium</span>
                <span className="hidden sm:inline">
                  {userEmail ? userEmail : '🔓 Débloquer Premium'}
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12 pb-24 md:pb-14 space-y-10">
        {/* En-tête + Gros bouton Débloquer Premium à côté de Passer Premium + Recherche */}
        <div className="space-y-6 max-w-3xl">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#0B3D2E]">
              Bonjour · Du Lycée jusqu&apos;au Doctorat
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Choisissez votre niveau d&apos;études pour accéder aux cours
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sélectionnez votre parcours ci-dessous ou recherchez directement un chapitre pour ouvrir votre cours, vos exercices et votre assistant IA.
            </p>
          </div>

          {!isPremiumUnlocked ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={onOpenSubscriptions}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0B3D2E] px-6 py-4 text-base font-bold text-white shadow-sm hover:bg-emerald-950 transition-colors cursor-pointer"
              >
                <Crown className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
                <span>Passer Premium</span>
              </button>

              <button
                type="button"
                onClick={onOpenUnlockModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-amber-400 px-7 py-4 text-base sm:text-lg font-extrabold text-slate-950 shadow-sm hover:bg-amber-300 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>🔓 Débloquer Premium</span>
              </button>
            </div>
          ) : (
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-950">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>Bravo ! Accès Premium débloqué ✅ — Tous les cours et questions IA sont illimités.</span>
            </div>
          )}

          {isAdmin && onSelectAllAdmin && (
            <div className="rounded-xl border border-teal-200 bg-teal-50 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3 text-teal-950">
                <ShieldCheck className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
                <div className="text-sm">
                  <span className="font-semibold">Mode Admin Propriétaire actif</span>
                  <span className="text-teal-800"> — Validez les emails des clients et accédez à tous les niveaux.</span>
                </div>
              </div>
              <button
                type="button"
                onClick={onSelectAllAdmin}
                className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ouvrir le panneau Admin
              </button>
            </div>
          )}

          <div className="relative">
            <Search
              className="h-4 w-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Que veux-tu comprendre aujourd'hui ?"
              placeholder="Que veux-tu comprendre aujourd'hui ? (ex: glycolyse, ADN, CRISPR...)"
              className="w-full rounded-2xl border border-slate-300 bg-white pl-11 pr-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#0B3D2E]/20 shadow-xs"
            />
          </div>

          {searchQuery.trim().length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden shadow-xs">
              {searchResults.length === 0 ? (
                <p className="px-4 py-3 text-sm text-slate-500">
                  Aucun chapitre trouvé pour &laquo; {searchQuery} &raquo;. Essayez un autre mot-clé ou choisissez un niveau ci-dessous.
                </p>
              ) : (
                searchResults.map((course) => {
                  const key = `${course.niveau}::${course.matiere}::${course.chapitre}`;
                  const isCached = cachedCourseKeys.has(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {course.chapitre}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {course.niveau} · {course.matiere}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-800 shrink-0">
                        {isCached && (
                          <WifiOff className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        )}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* 4 grandes cartes de niveaux */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {GRADE_CATEGORIES.map((category, idx) => {
            const style = CARD_STYLES[category.id];
            const Icon = style.icon;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`group text-left rounded-2xl border p-6 sm:p-8 transition-all duration-150 flex flex-col justify-between gap-5 cursor-pointer ${style.container}`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-mono font-semibold ${style.eyebrow}`}>
                      0{idx + 1}. Parcours
                    </span>
                    <Icon className={`h-6 w-6 ${style.eyebrow}`} aria-hidden="true" />
                  </div>

                  <div className="space-y-1">
                    <h2 className={`text-2xl font-bold tracking-tight ${style.title}`}>
                      {category.title}
                    </h2>
                    <p className={`text-sm font-semibold ${style.subtitle}`}>
                      {category.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className={`inline-flex items-center gap-2 text-sm font-semibold ${style.cta}`}>
                  <span>Accéder à ce niveau</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Bibliothèque complète pour apprendre en autonomie */}
        <section aria-labelledby="self-study-library-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h2 id="self-study-library-heading" className="text-lg sm:text-xl font-bold text-slate-900">
                Apprendre de zéro à la maison sans rien rater
              </h2>
              <p className="text-sm text-slate-600">
                Accédez au cursus entier année par année, aux examens officiels sur 20 et à l&apos;histoire des découvertes.
              </p>
            </div>
            {globalMastery && globalMastery.total > 0 && (
              <span className="font-mono text-xs font-semibold text-teal-800 tabular-nums shrink-0">
                Maîtrise globale : {globalMastery.completed} / {globalMastery.total} ({globalMastery.percentage}%)
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={onOpenProgramme}
              className="group text-left rounded-2xl border border-slate-200 bg-white p-5 hover:border-teal-500 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-teal-800">
                  <span className="text-xs font-mono font-semibold">10 années · 110 cours</span>
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Programme complet</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Tous les cours complets structurés du Tronc Commun au Doctorat &amp; Chercheur avec suivi de maîtrise.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800">
                <span>Explorer le programme</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenExamens}
              className="group text-left rounded-2xl border border-slate-200 bg-white p-5 hover:border-teal-500 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-teal-800">
                  <span className="text-xs font-mono font-semibold">20 épreuves /20 · Corrigés</span>
                  <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Examens par année</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Partiels, synthèses annuelles et sujets de recherche avec barème et corrections officielles pas à pas.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800">
                <span>Passer un examen</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenDiscoveries}
              className="group text-left rounded-2xl border border-slate-200 bg-white p-5 hover:border-teal-500 transition-colors flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-teal-800">
                  <span className="text-xs font-mono font-semibold">Antiquité → Aujourd&apos;hui</span>
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">Grandes découvertes</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Les grandes trouvailles et expériences des chercheurs (d’Hippocrate à CRISPR et AlphaFold) liées aux cours.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800">
                <span>Découvrir la chronologie</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </span>
            </button>
          </div>
        </section>

        {/* Mes cours récents */}
        {recentCourses.length > 0 && (
          <section aria-labelledby="recent-courses-heading" className="space-y-3.5">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-teal-700" aria-hidden="true" />
              <h2 id="recent-courses-heading" className="text-lg font-bold text-slate-900">
                Mes cours récents
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {recentCourses.map((course) => {
                const key = `${course.niveau}::${course.matiere}::${course.chapitre}`;
                const isCached = cachedCourseKeys.has(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-400 transition-colors space-y-1.5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-slate-500">
                      <span className="truncate">{course.niveau}</span>
                      {isCached && (
                        <span className="text-emerald-700 font-semibold shrink-0">
                          Hors-ligne OK
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-slate-900 line-clamp-2">
                      {course.chapitre}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{course.matiere}</p>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Cours populaires */}
        <section aria-labelledby="popular-courses-heading" className="space-y-3.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <h2 id="popular-courses-heading" className="text-lg font-bold text-slate-900">
              Cours populaires
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {POPULAR_COURSES.map((course) => {
              const key = `${course.niveau}::${course.matiere}::${course.chapitre}`;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectCourse(course)}
                  className="flex items-start gap-3 text-left rounded-xl border border-slate-200 bg-white p-4 hover:border-teal-400 transition-colors cursor-pointer"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-teal-800 shrink-0 mt-0.5">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-medium text-teal-800 truncate">
                      {course.niveau} · {course.matiere}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 line-clamp-2">
                      {course.chapitre}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-600">
          <p>
            Vous souhaitez débloquer tous les cours et poser des questions illimitées à l&apos;IA ?
          </p>
          <button
            type="button"
            onClick={onOpenSubscriptions}
            className="font-semibold text-teal-800 hover:underline cursor-pointer"
          >
            Découvrir les offres d&apos;abonnement
          </button>
        </div>
      </main>
    </div>
  );
}
