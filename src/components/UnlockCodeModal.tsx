import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, KeyRound, Loader2, LockOpen, Mail, ShieldCheck, X } from 'lucide-react';
import {
  formatTierLabel,
  isAdminEmail,
  isValidEmail,
  normalizeEmail,
  normalizeUnlockCode,
  resolveTierFromUnlockCode,
  WHATSAPP_NUMBER_DISPLAY,
  type AuthSessionUser,
} from '../utils/accessControl';

interface UnlockCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AuthSessionUser;
  onCodeUnlocked: (code: string) => void;
  onEmailAuthenticated: (payload: { token: string; user: AuthSessionUser }) => void;
  onLogout: () => void;
  onOpenAdminPanel?: () => void;
}

export function UnlockCodeModal({
  isOpen,
  onClose,
  currentUser,
  onCodeUnlocked,
  onEmailAuthenticated,
  onLogout,
  onOpenAdminPanel,
}: UnlockCodeModalProps) {
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [codeSuccess, setCodeSuccess] = useState(false);

  const [email, setEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminStep, setAdminStep] = useState<'none' | 'login' | 'claim'>('none');
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [emailNotice, setEmailNotice] = useState<string | null>(null);

  const codeInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setCode('');
      setCodeError(null);
      setCodeSuccess(currentUser.unlockedByCode);
      setEmail(currentUser.email || '');
      setAdminPassword('');
      setAdminStep('none');
      setEmailError(null);
      setEmailNotice(null);
      setTimeout(() => codeInputRef.current?.focus(), 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeUnlockCode(code);
    const tier = resolveTierFromUnlockCode(normalized);

    if (!tier) {
      setCodeSuccess(false);
      setCodeError(`Code incorrect. Contacte-nous sur WhatsApp ${WHATSAPP_NUMBER_DISPLAY}`);
      return;
    }

    setCodeError(null);
    setCodeSuccess(true);
    onCodeUnlocked(normalized);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedEmail = normalizeEmail(email);
    if (!isValidEmail(normalizedEmail)) {
      setEmailError('Veuillez saisir une adresse email valide.');
      return;
    }

    setEmailLoading(true);
    setEmailError(null);
    setEmailNotice(null);

    try {
      if (isAdminEmail(normalizedEmail)) {
        if (adminStep === 'none') {
          const statusRes = await fetch('/api/auth/admin-status');
          const statusData = (await statusRes.json()) as { requiresClaim?: boolean };
          setAdminStep(statusData.requiresClaim ? 'claim' : 'login');
          setEmailLoading(false);
          return;
        }

        const endpoint =
          adminStep === 'claim' ? '/api/auth/claim-admin' : '/api/auth/login-admin';
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: normalizedEmail, password: adminPassword }),
        });
        const data = (await res.json()) as {
          token?: string;
          user?: AuthSessionUser;
          error?: string;
        };
        if (!res.ok || !data.token || !data.user) {
          throw new Error(data.error || 'Connexion Admin refusée.');
        }
        onEmailAuthenticated({ token: data.token, user: data.user });
        onClose();
        if (onOpenAdminPanel) {
          onOpenAdminPanel();
        }
        return;
      }

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail }),
      });
      const data = (await res.json()) as {
        token?: string;
        user?: AuthSessionUser;
        error?: string;
      };
      if (!res.ok || !data.token || !data.user) {
        throw new Error(data.error || "Impossible d'envoyer la demande de validation.");
      }

      onEmailAuthenticated({ token: data.token, user: data.user });
      if (data.user.tier === 'premium' || data.user.tier === 'vip') {
        setCodeSuccess(true);
      } else {
        setEmailNotice(
          `Demande envoyée pour ${data.user.email}. L'administrateur validera votre accès depuis le panneau Admin.`
        );
      }
    } catch (err) {
      setEmailError(err instanceof Error ? err.message : 'Erreur réseau inattendue.');
    } finally {
      setEmailLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 overflow-y-auto"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5 shadow-xl my-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-900 shrink-0">
              <LockOpen className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 id="unlock-modal-title" className="text-lg font-bold text-slate-900">
                Débloquer Premium
              </h2>
              <p className="text-xs text-slate-500">
                Statut actuel : {formatTierLabel(currentUser.role, currentUser.tier)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {(codeSuccess || currentUser.tier === 'premium' || currentUser.tier === 'vip') && (
          <div
            role="status"
            className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 text-sm font-bold text-emerald-950">
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>Bravo ! Accès Premium débloqué ✅</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 shrink-0 cursor-pointer"
            >
              Continuer
            </button>
          </div>
        )}

        {/* CHOIX 1 - PAR CODE WHATSAPP */}
        <form
          onSubmit={handleCodeSubmit}
          className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-3"
        >
          <label
            htmlFor="whatsapp-unlock-code"
            className="block text-sm font-semibold text-slate-900"
          >
            Entre ton code reçu sur WhatsApp après paiement
          </label>

          <div className="flex gap-2">
            <input
              ref={codeInputRef}
              id="whatsapp-unlock-code"
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                if (codeError) setCodeError(null);
              }}
              placeholder="Ex : BIOMENTOR-01"
              className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono font-semibold uppercase tracking-wider text-slate-900 placeholder:normal-case placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:border-[#0B3D2E] focus:outline-none focus:ring-2 focus:ring-[#0B3D2E]/20"
            />
            <button
              type="submit"
              className="rounded-lg bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Valider
            </button>
          </div>

          {codeError && (
            <p role="alert" className="text-xs font-semibold text-rose-700">
              {codeError}
            </p>
          )}
        </form>

        <div className="relative flex items-center py-0.5">
          <div className="flex-grow border-t border-slate-200" />
          <span className="mx-3 shrink text-xs font-medium text-slate-400">ou</span>
          <div className="flex-grow border-t border-slate-200" />
        </div>

        {/* CHOIX 2 - PAR EMAIL */}
        <form
          onSubmit={handleEmailSubmit}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
        >
          <label
            htmlFor="email-validation-input"
            className="flex items-center gap-2 text-sm font-semibold text-slate-900"
          >
            <Mail className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
            <span>Ou valide par Email</span>
          </label>

          <input
            id="email-validation-input"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (adminStep !== 'none') setAdminStep('none');
              if (emailError) setEmailError(null);
            }}
            placeholder="votre@email.com"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
          />

          {adminStep !== 'none' && (
            <div className="space-y-2 rounded-lg border border-teal-200 bg-teal-50 p-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-950">
                <ShieldCheck className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>
                  {adminStep === 'claim'
                    ? 'Configuration initiale du mot de passe Admin'
                    : 'Mot de passe propriétaire Admin requis'}
                </span>
              </div>
              <div className="relative">
                <KeyRound
                  className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder={
                    adminStep === 'claim'
                      ? 'Choisir un mot de passe (min. 6 caractères)'
                      : 'Mot de passe Admin'
                  }
                  aria-label="Mot de passe Admin"
                  className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
                />
              </div>
            </div>
          )}

          {emailError && (
            <p role="alert" className="text-xs font-semibold text-rose-700">
              {emailError}
            </p>
          )}

          {emailNotice && (
            <p role="status" className="text-xs font-medium text-teal-900 bg-teal-50 border border-teal-200 rounded-lg p-2.5">
              {emailNotice}
            </p>
          )}

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={emailLoading}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer"
            >
              {emailLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              <span>
                {adminStep !== 'none'
                  ? adminStep === 'claim'
                    ? 'Créer et ouvrir le panneau Admin'
                    : 'Connexion Admin'
                  : 'Demander la validation'}
              </span>
            </button>

            {currentUser.email && (
              <button
                type="button"
                onClick={onLogout}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Déconnexion
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
