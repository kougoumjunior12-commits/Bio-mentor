import { useState } from 'react';
import { Check, Crown, ExternalLink, GraduationCap, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppPaymentUrl,
  formatTierLabel,
  WHATSAPP_NUMBER_DISPLAY,
  type SubscriptionTier,
  type UserRole,
} from '../utils/accessControl';

interface SubscriptionPageProps {
  userEmail: string;
  userRole: UserRole;
  userTier: SubscriptionTier;
  onChooseFree: () => void;
  onOpenUnlockModal: () => void;
}

export function SubscriptionPage({
  userEmail,
  userRole,
  userTier,
  onChooseFree,
  onOpenUnlockModal,
}: SubscriptionPageProps) {
  const [selectedCheckout, setSelectedCheckout] = useState<'premium' | 'vip' | null>(null);

  const currentLabel = formatTierLabel(userRole, userTier);

  return (
    <section aria-labelledby="subscription-heading" className="space-y-8">
      <div className="border-b border-slate-200 pb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500">
            <span>Offres BioMentor Académie</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>Statut actuel : {currentLabel}</span>
          </p>
          <h1 id="subscription-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Choisissez votre abonnement
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenUnlockModal}
          className="rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
        >
          🔓 Débloquer Premium
        </button>
      </div>

      {/* 3 offres : Gratuit, Premium (jaune, plus grand, LE PLUS CHOISI), VIP Doctorat */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center pt-2">
        {/* 1. GRATUIT */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-6">
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-slate-900">GRATUIT</h2>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                0 DH
              </span>
            </div>
            <p className="text-xs text-slate-500">Pour découvrir la plateforme à votre rythme</p>
          </div>

          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>3 cours gratuits</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>5 questions à l&apos;IA par jour</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={onChooseFree}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Commencer Gratuit
          </button>
        </article>

        {/* 2. PREMIUM - en jaune, en plus grand, avec écrit LE PLUS CHOISI */}
        <article className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-7 sm:p-9 lg:py-11 space-y-6 shadow-sm">
          <div className="space-y-3">
            <p className="text-xs font-bold tracking-wider text-amber-900">
              LE PLUS CHOISI
            </p>
            <h2 className="text-2xl font-bold text-slate-950">PREMIUM</h2>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-bold font-mono tabular-nums text-slate-950">
                49 DH
              </span>
              <span className="text-sm font-medium text-amber-950">/ mois</span>
            </div>
            <p className="text-xs text-amber-950">
              L&apos;offre idéale pour réussir votre année scolaire ou universitaire
            </p>
          </div>

          <ul className="space-y-3 text-sm text-slate-900 font-medium">
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Tous les cours de mon niveau</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Questions à l&apos;IA illimitées</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Exercices + Correction BAC et Examens</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Suivi de progression</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setSelectedCheckout('premium')}
            className="w-full rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer"
          >
            Passer Premium
          </button>
        </article>

        {/* 3. VIP DOCTORAT */}
        <article className="rounded-2xl border border-slate-300 bg-white p-6 sm:p-7 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">VIP DOCTORAT</h2>
              <Crown className="h-5 w-5 text-teal-700" aria-hidden="true" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                299 DH
              </span>
              <span className="text-sm text-slate-500">/ mois</span>
            </div>
            <p className="text-xs text-slate-500">Accompagnement avancé Master, Doctorat &amp; Recherche</p>
          </div>

          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Tout ce qu&apos;il y a dans Premium</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Aide pour Mémoire et Thèse</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Aide pour trouver des articles scientifiques</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Aide pour préparer la Soutenance</span>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => setSelectedCheckout('vip')}
            className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Passer VIP
          </button>
        </article>
      </div>

      {/* Panneau Payer par WhatsApp */}
      {selectedCheckout && (
        <div
          role="region"
          aria-labelledby="whatsapp-checkout-heading"
          className="rounded-xl border border-emerald-300 bg-emerald-50 p-6 sm:p-7 space-y-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 id="whatsapp-checkout-heading" className="text-lg font-bold text-emerald-950">
                {selectedCheckout === 'premium'
                  ? 'Activation Offre Premium — 49 DH / mois'
                  : 'Activation Offre VIP Doctorat — 299 DH / mois'}
              </h2>
              <p className="text-sm text-emerald-900 leading-relaxed">
                Le paiement s&apos;effectue directement via WhatsApp ({WHATSAPP_NUMBER_DISPLAY}). Cliquez ci-dessous pour envoyer votre demande et recevoir votre code WhatsApp ou faire valider votre email.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCheckout(null)}
              aria-label="Fermer la fenêtre WhatsApp"
              className="rounded-md p-1.5 text-emerald-800 hover:bg-emerald-100 cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppPaymentUrl(selectedCheckout, userEmail)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Payer par WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <div className="text-xs text-emerald-900">
              <span className="font-medium">Message envoyé :</span>{' '}
              <span className="font-mono">
                {selectedCheckout === 'premium'
                  ? 'Bonjour, je veux passer Premium BioMentor'
                  : 'Bonjour, je veux passer VIP BioMentor'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Information sur l'activation par code ou email */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 flex items-start gap-3 text-sm text-slate-600">
        <GraduationCap className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Après paiement, cliquez sur{' '}
          <button
            type="button"
            onClick={onOpenUnlockModal}
            className="font-bold text-slate-900 underline cursor-pointer"
          >
            🔓 Débloquer Premium
          </button>{' '}
          pour entrer votre code reçu sur WhatsApp ou demander la validation de votre email.
        </p>
      </div>
    </section>
  );
}
