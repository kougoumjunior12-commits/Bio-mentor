import {
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  CreditCard,
  Crown,
  Dna,
  FileSpreadsheet,
  FlaskConical,
  Globe,
  GraduationCap,
  Layers,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  formatTierLabel,
  getRemainingDailyAiQuestions,
  hasUnlimitedAccess,
  isChapterLocked,
  type AuthSessionUser,
} from '../utils/accessControl';

export type WorkspaceId =
  | 'programme'
  | 'plan'
  | 'cours'
  | 'schemas'
  | 'quiz'
  | 'exercice'
  | 'examens'
  | 'decouvertes'
  | 'pubmed'
  | 'vip'
  | 'dashboard'
  | 'abonnement'
  | 'admin';

interface WorkspaceOption {
  id: WorkspaceId;
  label: string;
  description: string;
  icon: typeof BookOpen;
}

export const WORKSPACES: WorkspaceOption[] = [
  {
    id: 'programme',
    label: 'Programme Complet',
    description: 'Lycée → Doctorat (10 ans)',
    icon: GraduationCap,
  },
  {
    id: 'cours',
    label: 'Cours Magistral',
    description: 'Cours complet & PDF',
    icon: BookOpen,
  },
  {
    id: 'schemas',
    label: 'Schémas en couleur',
    description: 'Atlas & générateur IA',
    icon: Layers,
  },
  {
    id: 'exercice',
    label: 'Exercice / TD',
    description: 'Cas expérimental & PDF',
    icon: FlaskConical,
  },
  {
    id: 'quiz',
    label: 'Quiz Interactif',
    description: 'QCM noté avec correction',
    icon: ClipboardCheck,
  },
  {
    id: 'examens',
    label: 'Examens par Année',
    description: 'Épreuves /20 & corrigés',
    icon: FileSpreadsheet,
  },
  {
    id: 'decouvertes',
    label: 'Grandes Découvertes',
    description: 'Histoire & grands experts',
    icon: Compass,
  },
  {
    id: 'plan',
    label: "Plan d'action & Jour",
    description: 'Cours quotidien & planning',
    icon: CalendarDays,
  },
  {
    id: 'pubmed',
    label: 'Littérature PubMed',
    description: 'Base scientifique NCBI',
    icon: Globe,
  },
  {
    id: 'vip',
    label: 'Mémoire & Soutenance',
    description: 'Accompagnement VIP',
    icon: Crown,
  },
  {
    id: 'dashboard',
    label: 'Tableau de Bord',
    description: 'Suivi & statistiques',
    icon: BarChart3,
  },
  {
    id: 'abonnement',
    label: 'Abonnement',
    description: 'Gratuit, Premium, VIP',
    icon: CreditCard,
  },
];

interface SidebarProps {
  selectedGradeLabel: string;
  niveaux: string[];
  matieres: string[];
  chapitres: string[];
  niveau: string;
  matiere: string;
  chapitre: string;
  onNiveauChange: (value: string) => void;
  onMatiereChange: (value: string) => void;
  onChapitreChange: (value: string) => void;
  activeWorkspace: WorkspaceId;
  onWorkspaceChange: (id: WorkspaceId) => void;
  onChangeGradeLevel: () => void;
  onOpenUnlockModal: () => void;
  currentUser: AuthSessionUser;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  selectedGradeLabel,
  niveaux,
  matieres,
  chapitres,
  niveau,
  matiere,
  chapitre,
  onNiveauChange,
  onMatiereChange,
  onChapitreChange,
  activeWorkspace,
  onWorkspaceChange,
  onChangeGradeLevel,
  onOpenUnlockModal,
  currentUser,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  const aiRemaining = getRemainingDailyAiQuestions({
    role: currentUser.role,
    tier: currentUser.tier,
    usedToday: currentUser.aiUsedToday,
  });

  const unlocked = hasUnlimitedAccess(currentUser.role, currentUser.tier);

  const visibleWorkspaces: WorkspaceOption[] =
    currentUser.role === 'admin'
      ? [
          ...WORKSPACES,
          {
            id: 'admin',
            label: 'Compte Admin',
            description: 'Valider un client par email',
            icon: ShieldCheck,
          },
        ]
      : WORKSPACES;

  const sidebarBody = (
    <div className="flex h-full flex-col bg-white border-r border-slate-200">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white shrink-0">
            <Dna className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap">
            BioMentor Académie
          </span>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Fermer le menu latéral"
          className="lg:hidden rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        <section aria-labelledby="curriculum-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2
              id="curriculum-heading"
              className="text-xs font-semibold tracking-wide text-slate-500 truncate"
            >
              {selectedGradeLabel}
            </h2>
            <button
              type="button"
              onClick={() => {
                onChangeGradeLevel();
                onCloseMobile();
              }}
              className="text-xs font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Changer de niveau
            </button>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="select-niveau" className="block text-sm font-medium text-slate-800">
              1. Niveau d&apos;études
            </label>
            <select
              id="select-niveau"
              value={niveau}
              onChange={(e) => onNiveauChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            >
              {niveaux.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="select-matiere" className="block text-sm font-medium text-slate-800">
              2. Matière
            </label>
            <select
              id="select-matiere"
              value={matiere}
              onChange={(e) => onMatiereChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            >
              {matieres.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="select-chapitre" className="block text-sm font-medium text-slate-800">
              3. Chapitre
            </label>
            <select
              id="select-chapitre"
              value={chapitre}
              onChange={(e) => onChapitreChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
            >
              {chapitres.map((c) => {
                const locked = isChapterLocked({
                  niveau,
                  matiere,
                  chapitre: c,
                  role: currentUser.role,
                  tier: currentUser.tier,
                });
                return (
                  <option key={c} value={c}>
                    {locked ? `🔒 Premium — ${c}` : c}
                  </option>
                );
              })}
            </select>

            <div className="space-y-1 pt-1" role="list" aria-label="Liste des cours du chapitre">
              {chapitres.map((c) => {
                const locked = isChapterLocked({
                  niveau,
                  matiere,
                  chapitre: c,
                  role: currentUser.role,
                  tier: currentUser.tier,
                });
                const isSelected = c === chapitre;
                return (
                  <button
                    key={c}
                    type="button"
                    role="listitem"
                    onClick={() => onChapitreChange(c)}
                    className={`w-full flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-slate-100 text-slate-950 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="truncate">{c}</span>
                    {locked && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 shrink-0">
                        <Lock className="h-3 w-3" aria-hidden="true" />
                        <span>Premium</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        <nav aria-label="Espace de travail" className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wide text-slate-500 pb-1">
            4. Espace de travail
          </p>
          {visibleWorkspaces.map((ws) => {
            const Icon = ws.icon;
            const isActive = activeWorkspace === ws.id;
            return (
              <button
                key={ws.id}
                type="button"
                onClick={() => {
                  onWorkspaceChange(ws.id);
                  onCloseMobile();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-teal-50 text-teal-900 border border-teal-200'
                    : 'text-slate-700 border border-transparent hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-teal-700' : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="text-sm font-medium leading-tight whitespace-nowrap truncate">
                    {ws.label}
                  </div>
                  <div className="text-xs text-slate-500 leading-tight mt-0.5 truncate">
                    {ws.description}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Pied latéral : Statut offre & déblocage */}
      <div className="border-t border-slate-200 px-5 py-3.5 bg-slate-50/80 space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-slate-900 truncate">
            {formatTierLabel(currentUser.role, currentUser.tier)}
          </span>
          <span className="font-mono text-slate-600 tabular-nums whitespace-nowrap">
            {aiRemaining === null ? 'IA illimitée' : `IA : ${aiRemaining}/5`}
          </span>
        </div>
        {!unlocked ? (
          <button
            type="button"
            onClick={() => {
              onOpenUnlockModal();
              onCloseMobile();
            }}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
          >
            <span className="truncate">
              {currentUser.email ? currentUser.email : '🔓 Débloquer Premium'}
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onOpenUnlockModal();
              onCloseMobile();
            }}
            className="w-full flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 cursor-pointer"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {currentUser.email ? currentUser.email : 'Tous les cours débloqués'}
            </span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-80 shrink-0 h-screen sticky top-0">
        {sidebarBody}
      </aside>

      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] h-full">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
