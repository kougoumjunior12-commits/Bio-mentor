import { Crown, Lock } from 'lucide-react';

interface LockedChapterCardProps {
  niveau: string;
  matiere: string;
  chapitre: string;
  onOpenUnlockModal: () => void;
  onGoToSubscriptions: () => void;
}

export function LockedChapterCard({
  niveau,
  matiere,
  chapitre,
  onOpenUnlockModal,
  onGoToSubscriptions,
}: LockedChapterCardProps) {
  return (
    <div className="rounded-2xl border border-amber-300 bg-amber-50/70 p-7 sm:p-8 space-y-5 max-w-2xl">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 border border-amber-300 text-amber-900 shrink-0">
          <Lock className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-bold tracking-wider text-amber-900">PREMIUM</p>
          <h2 className="text-xl font-bold text-slate-950">
            Ce cours est bloqué en offre Gratuit
          </h2>
          <p className="text-xs text-slate-600">
            {niveau} · {matiere} · {chapitre}
          </p>
        </div>
      </div>

      <p className="text-sm text-slate-800 leading-relaxed">
        L&apos;offre <strong>Gratuit (0 DH)</strong> donne accès aux 3 premiers cours de votre niveau et à 5 questions IA par jour. Débloquez l&apos;offre <strong>Premium (49 DH / mois)</strong> avec votre code WhatsApp pour accéder à tous les cours et questions IA illimitées.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onOpenUnlockModal}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
        >
          <span>🔓 Débloquer Premium</span>
        </button>

        <button
          type="button"
          onClick={onGoToSubscriptions}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <Crown className="h-4 w-4 text-amber-700" aria-hidden="true" />
          <span>Voir les offres</span>
        </button>
      </div>
    </div>
  );
}
