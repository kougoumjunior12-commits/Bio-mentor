import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Dna, Menu } from 'lucide-react';
import {
  getCategoryForNiveau,
  getChapitres,
  getGradeCategory,
  getMatieres,
  getNiveauxForCategory,
  type GradeCategoryId,
} from './data/curriculum';
import type { WorkspaceId } from './components/Sidebar';
import { HomeGradeSelector } from './components/HomeGradeSelector';
import { OfflineBanner } from './components/OfflineBanner';
import { MobileBottomNav, type MobileNavTab } from './components/MobileBottomNav';
import { PWAInstallButton } from './components/PWAInstallButton';

const Sidebar = lazy(() =>
  import('./components/Sidebar').then((m) => ({ default: m.Sidebar }))
);
const ProgrammeWorkspace = lazy(() =>
  import('./components/ProgrammeWorkspace').then((m) => ({ default: m.ProgrammeWorkspace }))
);
const CourseWorkspace = lazy(() =>
  import('./components/CourseWorkspace').then((m) => ({ default: m.CourseWorkspace }))
);
const QuizWorkspace = lazy(() =>
  import('./components/QuizWorkspace').then((m) => ({ default: m.QuizWorkspace }))
);
const ExerciseWorkspace = lazy(() =>
  import('./components/ExerciseWorkspace').then((m) => ({ default: m.ExerciseWorkspace }))
);
const ExamensWorkspace = lazy(() =>
  import('./components/ExamensWorkspace').then((m) => ({ default: m.ExamensWorkspace }))
);
const DiscoveriesWorkspace = lazy(() =>
  import('./components/DiscoveriesWorkspace').then((m) => ({ default: m.DiscoveriesWorkspace }))
);
const SchemasWorkspace = lazy(() =>
  import('./components/SchemasWorkspace').then((m) => ({ default: m.SchemasWorkspace }))
);
const DashboardWorkspace = lazy(() =>
  import('./components/DashboardWorkspace').then((m) => ({ default: m.DashboardWorkspace }))
);
const PubMedWorkspace = lazy(() =>
  import('./components/PubMedWorkspace').then((m) => ({ default: m.PubMedWorkspace }))
);
const PlanWorkspace = lazy(() =>
  import('./components/PlanWorkspace').then((m) => ({ default: m.PlanWorkspace }))
);
const SubscriptionPage = lazy(() =>
  import('./components/SubscriptionPage').then((m) => ({ default: m.SubscriptionPage }))
);
const UnlockCodeModal = lazy(() =>
  import('./components/UnlockCodeModal').then((m) => ({ default: m.UnlockCodeModal }))
);
const AdminPanel = lazy(() =>
  import('./components/AdminPanel').then((m) => ({ default: m.AdminPanel }))
);
const VipThesisSection = lazy(() =>
  import('./components/VipThesisSection').then((m) => ({ default: m.VipThesisSection }))
);
import {
  clearSavedUnlockCode,
  FREE_AI_DAILY_LIMIT,
  getRemainingDailyAiQuestions,
  hasUnlimitedAccess,
  hasVipAccess,
  isChapterLocked,
  loadSavedUnlockCode,
  resolveTierFromUnlockCode,
  saveUnlockCode,
  type AuthSessionUser,
} from './utils/accessControl';
import {
  loadOfflineCourses,
  loadRecentCourses,
  mergeRecentCourses,
  saveOfflineCourses,
  saveRecentCourses,
  type CourseReference,
} from './utils/offlineCache';
import type { ProgressionEntry } from './utils/academie';
import type { ActionPlan, DailyCompletionRecord } from './utils/dailyPlan';
import {
  computeGlobalMasteryStats,
  loadSelfStudyProgress,
  saveSelfStudyProgress,
  toggleCompletedExamInState,
  toggleMasteredChapterInState,
  type SelfStudyProgressState,
} from './utils/selfStudyProgress';
import {
  loadSavedAiDiagrams,
  saveAiDiagrams,
  type BiologyDiagramSpec,
} from './utils/diagrams';

const HEADER_WORKSPACE_LINKS: Array<{ id: WorkspaceId; label: string }> = [
  { id: 'programme', label: 'Programme' },
  { id: 'cours', label: 'Cours' },
  { id: 'schemas', label: 'Schémas' },
  { id: 'examens', label: 'Examens' },
  { id: 'decouvertes', label: 'Découvertes' },
  { id: 'abonnement', label: 'Abonnement' },
];

function createDefaultUser(savedCode: string): AuthSessionUser {
  const codeTier = resolveTierFromUnlockCode(savedCode);
  return {
    email: '',
    role: 'guest',
    tier: codeTier ?? 'gratuit',
    unlockedByCode: Boolean(codeTier),
    aiUsedToday: 0,
    aiDailyLimit: codeTier ? null : FREE_AI_DAILY_LIMIT,
  };
}

function WorkspaceLoader() {
  return (
    <div className="py-12 flex items-center justify-center text-sm text-slate-500">
      Chargement de l&apos;espace BioMentor...
    </div>
  );
}

export default function App() {
  const isAutostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [selectedGradeCategory, setSelectedGradeCategory] = useState<
    GradeCategoryId | 'all' | null
  >(() => (isAutostart ? 'licence' : null));

  const [showPreGradeSubscriptions, setShowPreGradeSubscriptions] = useState(false);

  const niveaux = getNiveauxForCategory(selectedGradeCategory ?? 'licence');
  const [niveau, setNiveau] = useState<string>(() => niveaux[0] ?? 'L1 (Licence 1)');
  const matieres = getMatieres(niveau);
  const [matiere, setMatiere] = useState<string>(() => matieres[0] ?? '');
  const chapitres = getChapitres(niveau, matiere);
  const [chapitre, setChapitre] = useState<string>(() => chapitres[0] ?? '');

  const [workspace, setWorkspace] = useState<WorkspaceId>(() => (isAutostart ? 'cours' : 'plan'));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [unlockCode, setUnlockCode] = useState<string>(() => loadSavedUnlockCode());
  const [authToken, setAuthToken] = useState<string>('');
  const [currentUser, setCurrentUser] = useState<AuthSessionUser>(() =>
    createDefaultUser(loadSavedUnlockCode())
  );
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);

  const [coursesByChapter, setCoursesByChapter] = useState<Record<string, string>>(() =>
    loadOfflineCourses()
  );
  const [recentCourses, setRecentCourses] = useState<CourseReference[]>(() =>
    loadRecentCourses()
  );
  const [exercisesByChapter, setExercisesByChapter] = useState<
    Record<string, { enonce: string; correction: string }>
  >({});

  const [progression, setProgression] = useState<ProgressionEntry[]>([]);
  const [loadingProgression, setLoadingProgression] = useState(true);

  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null);
  const [dailyCompletions, setDailyCompletions] = useState<DailyCompletionRecord[]>([]);
  const [loadingPlanState, setLoadingPlanState] = useState(true);

  const [pubmedExternalSearch, setPubmedExternalSearch] = useState<{
    term: string;
    nonce: number;
  } | null>(null);

  const [selfStudyProgress, setSelfStudyProgress] = useState<SelfStudyProgressState>(() =>
    loadSelfStudyProgress()
  );
  const [aiDiagramsByChapter, setAiDiagramsByChapter] = useState<
    Record<string, BiologyDiagramSpec[]>
  >(() => loadSavedAiDiagrams());

  const allSavedAiDiagrams = useMemo(
    () => Object.values(aiDiagramsByChapter).flat(),
    [aiDiagramsByChapter]
  );

  const cachedCourseKeys = useMemo(
    () => new Set(Object.keys(coursesByChapter)),
    [coursesByChapter]
  );

  const globalMastery = useMemo(
    () => computeGlobalMasteryStats(selfStudyProgress.masteredChapters),
    [selfStudyProgress.masteredChapters]
  );

  useEffect(() => {
    let active = true;
    const headers: Record<string, string> = {};
    if (authToken) {
      headers.Authorization = `Bearer ${authToken}`;
    }
    if (unlockCode) {
      headers['x-unlock-code'] = unlockCode;
    }
    fetch('/api/auth/session', { headers })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { user?: AuthSessionUser } | null) => {
        if (active && data?.user && typeof data.user.tier === 'string') {
          setCurrentUser(data.user);
        }
      })
      .catch(() => {
        // Offline or network unavailable: keep saved local unlock state
      });

    return () => {
      active = false;
    };
  }, [authToken, unlockCode]);

  useEffect(() => {
    let active = true;
    fetch('/api/progression')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { entries?: ProgressionEntry[] } | null) => {
        if (active && data && Array.isArray(data.entries)) {
          setProgression(data.entries);
        }
      })
      .catch(() => {
        // Keep empty list if offline
      })
      .finally(() => {
        if (active) setLoadingProgression(false);
      });

    fetch('/api/study-plan')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { plan?: ActionPlan | null; dailyCompletions?: DailyCompletionRecord[] } | null) => {
        if (active && data) {
          setActionPlan(data.plan ?? null);
          setDailyCompletions(Array.isArray(data.dailyCompletions) ? data.dailyCompletions : []);
        }
      })
      .catch(() => {
        // Keep clean defaults
      })
      .finally(() => {
        if (active) setLoadingPlanState(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const recordRecentCourse = (course: CourseReference) => {
    setRecentCourses((prev) => {
      const next = mergeRecentCourses(prev, course);
      saveRecentCourses(next);
      return next;
    });
  };

  const applyGradeSelection = (
    categoryId: GradeCategoryId | 'all',
    initialWorkspace: WorkspaceId = 'cours'
  ) => {
    setSelectedGradeCategory(categoryId);
    setShowPreGradeSubscriptions(false);
    const categoryNiveaux = getNiveauxForCategory(categoryId);
    const firstNiveau = categoryNiveaux[0] ?? '';
    const firstMatieres = getMatieres(firstNiveau);
    const firstMatiere = firstMatieres[0] ?? '';
    const firstChapitres = getChapitres(firstNiveau, firstMatiere);
    setNiveau(firstNiveau);
    setMatiere(firstMatiere);
    setChapitre(firstChapitres[0] ?? '');
    setWorkspace(initialWorkspace);
  };

  const handleOpenCourseReference = (
    course: CourseReference,
    targetWorkspace: WorkspaceId = 'cours'
  ) => {
    setSelectedGradeCategory(course.categoryId);
    setShowPreGradeSubscriptions(false);
    setNiveau(course.niveau);
    setMatiere(course.matiere);
    setChapitre(course.chapitre);
    setWorkspace(targetWorkspace);
    if (targetWorkspace === 'cours') {
      recordRecentCourse(course);
    }
  };

  const handleSelectCurriculumYear = (nextNiveau: string) => {
    const categoryId = getCategoryForNiveau(nextNiveau);
    if (selectedGradeCategory !== 'all') {
      setSelectedGradeCategory(categoryId);
    }
    setNiveau(nextNiveau);
    const nextMatieres = getMatieres(nextNiveau);
    const nextMatiere = nextMatieres[0] ?? '';
    setMatiere(nextMatiere);
    const nextChapitres = getChapitres(nextNiveau, nextMatiere);
    setChapitre(nextChapitres[0] ?? '');
  };

  const handleToggleMasteredChapter = (key: string) => {
    setSelfStudyProgress((prev) => {
      const next = toggleMasteredChapterInState(prev, key);
      saveSelfStudyProgress(next);
      return next;
    });
  };

  const handleToggleCompletedExam = (examId: string) => {
    setSelfStudyProgress((prev) => {
      const next = toggleCompletedExamInState(prev, examId);
      saveSelfStudyProgress(next);
      return next;
    });
  };

  const handleSaveChapterDiagram = (targetKey: string, diagram: BiologyDiagramSpec) => {
    setAiDiagramsByChapter((prev) => {
      const existing = prev[targetKey] ?? [];
      const next = {
        ...prev,
        [targetKey]: [diagram, ...existing.filter((d) => d.id !== diagram.id)].slice(0, 8),
      };
      saveAiDiagrams(next);
      return next;
    });
  };

  const handleNiveauChange = (nextNiveau: string) => {
    setNiveau(nextNiveau);
    const nextMatieres = getMatieres(nextNiveau);
    const nextMatiere = nextMatieres[0] ?? '';
    setMatiere(nextMatiere);
    const nextChapitres = getChapitres(nextNiveau, nextMatiere);
    setChapitre(nextChapitres[0] ?? '');
  };

  const handleMatiereChange = (nextMatiere: string) => {
    setMatiere(nextMatiere);
    const nextChapitres = getChapitres(niveau, nextMatiere);
    setChapitre(nextChapitres[0] ?? '');
  };

  const handleAiQuotaUpdate = (usedToday: number, limit: number | null) => {
    setCurrentUser((prev) => ({
      ...prev,
      aiUsedToday: usedToday,
      aiDailyLimit: limit,
    }));
  };

  const handleCodeUnlocked = (code: string) => {
    saveUnlockCode(code);
    setUnlockCode(code);
    setCurrentUser((prev) => ({
      ...prev,
      tier: prev.tier === 'vip' ? 'vip' : 'premium',
      unlockedByCode: true,
      aiUsedToday: 0,
      aiDailyLimit: null,
    }));

    fetch('/api/unlock-code', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      body: JSON.stringify({ code }),
    }).catch(() => {
      // Offline mode keeps Premium unlocked via localStorage
    });
  };

  const handleEmailAuthenticated = (payload: { token: string; user: AuthSessionUser }) => {
    setAuthToken(payload.token);
    setCurrentUser((prev) => ({
      ...payload.user,
      tier:
        payload.user.tier === 'vip'
          ? 'vip'
          : prev.unlockedByCode
          ? 'premium'
          : payload.user.tier,
      unlockedByCode: prev.unlockedByCode || payload.user.unlockedByCode,
      aiDailyLimit:
        prev.unlockedByCode || payload.user.tier !== 'gratuit' || payload.user.role === 'admin'
          ? null
          : payload.user.aiDailyLimit,
    }));
    if (payload.user.role === 'admin' && selectedGradeCategory === null) {
      setShowPreGradeSubscriptions(false);
    }
  };

  const handleLogout = () => {
    setAuthToken('');
    clearSavedUnlockCode();
    setUnlockCode('');
    setCurrentUser(createDefaultUser(''));
    if (workspace === 'admin') {
      setWorkspace('plan');
    }
    if (selectedGradeCategory === 'all') {
      setSelectedGradeCategory(null);
    }
  };

  const handleOpenAdminPanel = () => {
    if (selectedGradeCategory === null) {
      applyGradeSelection('all', 'admin');
    } else {
      setWorkspace('admin');
    }
  };

  const handleResetGrade = () => {
    setSelectedGradeCategory(null);
    setShowPreGradeSubscriptions(false);
  };

  const handleResetProgression = async () => {
    const res = await fetch('/api/progression', { method: 'DELETE' });
    if (res.ok) {
      setProgression([]);
    }
  };

  const handleOpenDailyTarget = (
    target: { matiere: string; chapitre: string },
    targetWorkspace: WorkspaceId
  ) => {
    setMatiere(target.matiere);
    setChapitre(target.chapitre);
    setWorkspace(targetWorkspace);
  };

  const handleOpenPubMedSearch = (term: string) => {
    setPubmedExternalSearch({ term, nonce: Date.now() });
    setWorkspace('pubmed');
  };

  const handleMobileNavTab = (tab: MobileNavTab) => {
    if (tab === 'accueil') {
      handleResetGrade();
      return;
    }
    if (selectedGradeCategory === null) {
      applyGradeSelection('lycee', tab);
      return;
    }
    setWorkspace(tab);
  };

  const chapterKey = `${niveau}::${matiere}::${chapitre}`;
  const currentChapterLocked = isChapterLocked({
    niveau,
    matiere,
    chapitre,
    role: currentUser.role,
    tier: currentUser.tier,
  });

  const aiRemaining = getRemainingDailyAiQuestions({
    role: currentUser.role,
    tier: currentUser.tier,
    usedToday: currentUser.aiUsedToday,
  });

  const isPremiumUnlocked = hasUnlimitedAccess(currentUser.role, currentUser.tier);
  const vipAllowed = hasVipAccess(currentUser.role, currentUser.tier);

  if (selectedGradeCategory === null) {
    const mobileTab: MobileNavTab = 'accueil';
    return (
      <>
        <OfflineBanner />
        {showPreGradeSubscriptions ? (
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

                <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                  <PWAInstallButton variant="header" />
                  <button
                    type="button"
                    onClick={() => setShowPreGradeSubscriptions(false)}
                    className="text-xs sm:text-sm font-medium text-teal-800 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Niveaux
                  </button>
                  {isPremiumUnlocked ? (
                    <button
                      type="button"
                      onClick={() => setUnlockModalOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 whitespace-nowrap cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                      <span>{currentUser.role === 'admin' ? 'Admin actif' : 'Premium actif'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setUnlockModalOpen(true)}
                      className="rounded-lg bg-amber-400 px-3 sm:px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 whitespace-nowrap cursor-pointer"
                    >
                      <span className="sm:hidden">🔓 Premium</span>
                      <span className="hidden sm:inline">🔓 Débloquer Premium</span>
                    </button>
                  )}
                </div>
              </div>
            </header>

            <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-10 pb-24 md:pb-12">
              <Suspense fallback={<WorkspaceLoader />}>
                <SubscriptionPage
                  userEmail={currentUser.email}
                  userRole={currentUser.role}
                  userTier={currentUser.tier}
                  onChooseFree={() => setShowPreGradeSubscriptions(false)}
                  onOpenUnlockModal={() => setUnlockModalOpen(true)}
                />
              </Suspense>
            </main>
          </div>
        ) : (
          <HomeGradeSelector
            onSelectCategory={(cat) => applyGradeSelection(cat, 'programme')}
            onSelectCourse={handleOpenCourseReference}
            onOpenProgramme={() => applyGradeSelection('lycee', 'programme')}
            onOpenExamens={() => applyGradeSelection('lycee', 'examens')}
            onOpenDiscoveries={() => applyGradeSelection('lycee', 'decouvertes')}
            globalMastery={globalMastery}
            onSelectAllAdmin={
              currentUser.role === 'admin' ? handleOpenAdminPanel : undefined
            }
            onOpenSubscriptions={() => setShowPreGradeSubscriptions(true)}
            onOpenUnlockModal={() => setUnlockModalOpen(true)}
            isPremiumUnlocked={isPremiumUnlocked}
            isAdmin={currentUser.role === 'admin'}
            userEmail={currentUser.email}
            recentCourses={recentCourses}
            cachedCourseKeys={cachedCourseKeys}
          />
        )}

        <MobileBottomNav activeTab={mobileTab} onSelectTab={handleMobileNavTab} />

        {unlockModalOpen && (
          <Suspense fallback={null}>
            <UnlockCodeModal
              isOpen={unlockModalOpen}
              onClose={() => setUnlockModalOpen(false)}
              currentUser={currentUser}
              onCodeUnlocked={handleCodeUnlocked}
              onEmailAuthenticated={handleEmailAuthenticated}
              onLogout={handleLogout}
              onOpenAdminPanel={handleOpenAdminPanel}
            />
          </Suspense>
        )}
      </>
    );
  }

  const selectedGradeLabel =
    selectedGradeCategory === 'all'
      ? 'TOUS LES NIVEAUX (ADMIN)'
      : getGradeCategory(selectedGradeCategory).title;

  const activeMobileTab: MobileNavTab =
    workspace === 'programme'
      ? 'programme'
      : workspace === 'examens'
      ? 'examens'
      : workspace === 'decouvertes'
      ? 'decouvertes'
      : 'cours';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <OfflineBanner />

      <div className="flex-1 flex">
        <Suspense fallback={null}>
          <Sidebar
            selectedGradeLabel={selectedGradeLabel}
            niveaux={niveaux}
            matieres={matieres}
            chapitres={chapitres}
            niveau={niveau}
            matiere={matiere}
            chapitre={chapitre}
            onNiveauChange={handleNiveauChange}
            onMatiereChange={handleMatiereChange}
            onChapitreChange={setChapitre}
            activeWorkspace={workspace}
            onWorkspaceChange={setWorkspace}
            onChangeGradeLevel={handleResetGrade}
            onOpenUnlockModal={() => setUnlockModalOpen(true)}
            currentUser={currentUser}
            isOpenMobile={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />
        </Suspense>

        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
            <div className="max-w-5xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Ouvrir le menu de navigation"
                  className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 shrink-0"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </button>
                <span className="font-display text-sm font-semibold text-slate-900 whitespace-nowrap truncate">
                  {selectedGradeLabel} · {matiere}
                </span>
              </div>

              <nav aria-label="Navigation rapide" className="hidden lg:flex items-center gap-4 xl:gap-5">
                {HEADER_WORKSPACE_LINKS.map((link) => {
                  const isActive = workspace === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => setWorkspace(link.id)}
                      className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                        isActive
                          ? 'border-teal-700 text-teal-800'
                          : 'border-transparent text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <PWAInstallButton variant="header" />
                {currentUser.role === 'admin' ? (
                  <button
                    type="button"
                    onClick={() => setWorkspace('admin')}
                    className="rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Compte Admin
                  </button>
                ) : isPremiumUnlocked ? (
                  <button
                    type="button"
                    onClick={() => setUnlockModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>Premium actif</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setUnlockModalOpen(true)}
                    className="rounded-lg bg-amber-400 px-3 sm:px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span className="sm:hidden">🔓 Premium</span>
                    <span className="hidden sm:inline">🔓 Débloquer Premium</span>
                  </button>
                )}
              </div>
            </div>
          </header>

          <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-8 pb-24 md:pb-10">
            <Suspense fallback={<WorkspaceLoader />}>
              {workspace === 'programme' && (
                <ProgrammeWorkspace
                  selectedYear={niveau}
                  onSelectYear={handleSelectCurriculumYear}
                  masteredChapters={selfStudyProgress.masteredChapters}
                  onToggleMasteredChapter={handleToggleMasteredChapter}
                  cachedCourseKeys={cachedCourseKeys}
                  role={currentUser.role}
                  tier={currentUser.tier}
                  onOpenChapterWorkspace={(target, ws) => handleOpenCourseReference(target, ws)}
                  onOpenYearExams={(yr) => {
                    handleSelectCurriculumYear(yr);
                    setWorkspace('examens');
                  }}
                  onOpenUnlockModal={() => setUnlockModalOpen(true)}
                />
              )}

              {workspace === 'plan' && (
                <PlanWorkspace
                  niveau={niveau}
                  matiere={matiere}
                  chapitre={chapitre}
                  plan={actionPlan}
                  dailyCompletions={dailyCompletions}
                  loadingState={loadingPlanState}
                  onPlanStateUpdate={(next) => {
                    setActionPlan(next.plan);
                    setDailyCompletions(next.dailyCompletions);
                  }}
                  onOpenDailyCourse={(target) => handleOpenDailyTarget(target, 'cours')}
                  onOpenDailyExercise={(target) => handleOpenDailyTarget(target, 'exercice')}
                  onOpenPubMedSearch={handleOpenPubMedSearch}
                  unlockCode={unlockCode}
                  authToken={authToken}
                  isCurrentChapterLocked={currentChapterLocked}
                  onAiQuotaUpdate={handleAiQuotaUpdate}
                  onOpenUnlockModal={() => setUnlockModalOpen(true)}
                  onGoToSubscriptions={() => setWorkspace('abonnement')}
                  onOpenVipWorkspace={() => setWorkspace('vip')}
                />
              )}

              {workspace === 'cours' && (
                <CourseWorkspace
                  niveau={niveau}
                  matiere={matiere}
                  chapitre={chapitre}
                  courseContent={coursesByChapter[chapterKey] ?? null}
                  onCourseGenerated={(content) => {
                    setCoursesByChapter((prev) => {
                      const next = { ...prev, [chapterKey]: content };
                      saveOfflineCourses(next);
                      return next;
                    });
                    recordRecentCourse({
                      categoryId:
                        selectedGradeCategory === 'all' ? 'licence' : selectedGradeCategory,
                      niveau,
                      matiere,
                      chapitre,
                    });
                  }}
                  isMastered={selfStudyProgress.masteredChapters.includes(chapterKey)}
                  onToggleMastered={() => handleToggleMasteredChapter(chapterKey)}
                  aiDiagrams={aiDiagramsByChapter[chapterKey] ?? []}
                  onDiagramGenerated={(diagram) => handleSaveChapterDiagram(chapterKey, diagram)}
                  isLocked={currentChapterLocked}
                  unlockCode={unlockCode}
                  authToken={authToken}
                  aiRemaining={aiRemaining}
                  onAiQuotaUpdate={handleAiQuotaUpdate}
                  onOpenUnlockModal={() => setUnlockModalOpen(true)}
                  onGoToSubscriptions={() => setWorkspace('abonnement')}
                />
              )}

              {workspace === 'schemas' && (
                <SchemasWorkspace
                  niveau={niveau}
                  matiere={matiere}
                  chapitre={chapitre}
                  unlockCode={unlockCode}
                  authToken={authToken}
                  aiRemaining={aiRemaining}
                  onAiQuotaUpdate={handleAiQuotaUpdate}
                  onGoToSubscriptions={() => setWorkspace('abonnement')}
                  savedAiDiagrams={allSavedAiDiagrams}
                  onDiagramGenerated={(diagram) => handleSaveChapterDiagram(chapterKey, diagram)}
                />
              )}

              {workspace === 'quiz' && (
                <QuizWorkspace
                  key={chapterKey}
                  niveau={niveau}
                  matiere={matiere}
                  chapitre={chapitre}
                  onScoreSaved={(entries) => setProgression(entries)}
                  isLocked={currentChapterLocked}
                  unlockCode={unlockCode}
                  authToken={authToken}
                  onAiQuotaUpdate={handleAiQuotaUpdate}
                  onOpenUnlockModal={() => setUnlockModalOpen(true)}
                  onGoToSubscriptions={() => setWorkspace('abonnement')}
                />
              )}

              {workspace === 'exercice' && (
                <ExerciseWorkspace
                  niveau={niveau}
                  matiere={matiere}
                  chapitre={chapitre}
                  exercise={exercisesByChapter[chapterKey] ?? null}
                  onExerciseGenerated={(data) =>
                    setExercisesByChapter((prev) => ({ ...prev, [chapterKey]: data }))
                  }
                  isLocked={currentChapterLocked}
                  unlockCode={unlockCode}
                  authToken={authToken}
                  onAiQuotaUpdate={handleAiQuotaUpdate}
                  onOpenUnlockModal={() => setUnlockModalOpen(true)}
                  onGoToSubscriptions={() => setWorkspace('abonnement')}
                />
              )}

              {workspace === 'vip' && (
                <VipThesisSection
                  niveau={niveau}
                  hasVipAccess={vipAllowed}
                  unlockCode={unlockCode}
                  authToken={authToken}
                  onGoToSubscriptions={() => setWorkspace('abonnement')}
                  onOpenPubMedSearch={handleOpenPubMedSearch}
                />
              )}

              {workspace === 'examens' && (
                <ExamensWorkspace
                  selectedYear={niveau}
                  onSelectYear={handleSelectCurriculumYear}
                  completedExams={selfStudyProgress.completedExams}
                  onToggleCompletedExam={handleToggleCompletedExam}
                  role={currentUser.role}
                  tier={currentUser.tier}
                  unlockCode={unlockCode}
                  authToken={authToken}
                  aiRemaining={aiRemaining}
                  onAiQuotaUpdate={handleAiQuotaUpdate}
                  onOpenUnlockModal={() => setUnlockModalOpen(true)}
                  onGoToSubscriptions={() => setWorkspace('abonnement')}
                />
              )}

              {workspace === 'decouvertes' && (
                <DiscoveriesWorkspace
                  unlockCode={unlockCode}
                  authToken={authToken}
                  onAiQuotaUpdate={handleAiQuotaUpdate}
                  onOpenLinkedCourse={(course) => handleOpenCourseReference(course, 'cours')}
                  onOpenPubMedSearch={handleOpenPubMedSearch}
                  onGoToSubscriptions={() => setWorkspace('abonnement')}
                />
              )}

              {workspace === 'dashboard' && (
                <DashboardWorkspace
                  entries={progression}
                  loading={loadingProgression}
                  onResetProgression={handleResetProgression}
                  onGoToQuiz={() => setWorkspace('quiz')}
                />
              )}

              {workspace === 'pubmed' && (
                <PubMedWorkspace
                  chapitre={chapitre}
                  matiere={matiere}
                  externalSearchTerm={pubmedExternalSearch}
                />
              )}

              {workspace === 'abonnement' && (
                <SubscriptionPage
                  userEmail={currentUser.email}
                  userRole={currentUser.role}
                  userTier={currentUser.tier}
                  onChooseFree={() => setWorkspace('cours')}
                  onOpenUnlockModal={() => setUnlockModalOpen(true)}
                />
              )}

              {workspace === 'admin' && currentUser.role === 'admin' && (
                <AdminPanel authToken={authToken} adminEmail={currentUser.email} />
              )}
            </Suspense>
          </main>
        </div>
      </div>

      <MobileBottomNav activeTab={activeMobileTab} onSelectTab={handleMobileNavTab} />

      {unlockModalOpen && (
        <Suspense fallback={null}>
          <UnlockCodeModal
            isOpen={unlockModalOpen}
            onClose={() => setUnlockModalOpen(false)}
            currentUser={currentUser}
            onCodeUnlocked={handleCodeUnlocked}
            onEmailAuthenticated={handleEmailAuthenticated}
            onLogout={handleLogout}
            onOpenAdminPanel={handleOpenAdminPanel}
          />
        </Suspense>
      )}
    </div>
  );
}
