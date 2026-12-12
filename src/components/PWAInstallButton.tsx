import { useState } from 'react';
import { Download, Monitor, MoreVertical, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'splash' | 'header';
}

export function PWAInstallButton({ variant = 'header' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const isAndroid =
    typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent);

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          void handleClick();
        }}
        className={
          variant === 'splash'
            ? 'w-full max-w-xs inline-flex items-center justify-center gap-2 rounded-full border border-emerald-200/45 bg-emerald-500/20 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500/35 transition-colors cursor-pointer'
            : 'inline-flex items-center gap-1.5 rounded-lg border border-teal-300 bg-teal-50 px-2.5 sm:px-3 py-2 text-xs font-semibold text-teal-900 hover:bg-teal-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer'
        }
      >
        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        {variant === 'splash' ? (
          <span>Installer l&apos;application</span>
        ) : (
          <>
            <span className="sm:hidden">Installer</span>
            <span className="hidden sm:inline">Installer l&apos;app</span>
          </>
        )}
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-guide-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 space-y-4 shadow-xl text-left"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 border border-teal-200 text-teal-800 shrink-0">
                  {isIOS || isAndroid ? (
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Monitor className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <h3
                    id="pwa-install-guide-title"
                    className="text-base font-bold text-slate-900"
                  >
                    Installer BioMentor Académie
                  </h3>
                  <p className="text-xs text-slate-500">
                    Accès rapide sur votre écran d&apos;accueil
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Fermer"
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="list-decimal pl-5 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li>
                  Touchez le bouton{' '}
                  <strong className="inline-flex items-center gap-1 text-slate-900">
                    <Share className="h-3.5 w-3.5" aria-hidden="true" /> Partager
                  </strong>{' '}
                  dans Safari.
                </li>
                <li>
                  Faites défiler et choisissez{' '}
                  <strong className="text-slate-900">Sur l&apos;écran d&apos;accueil</strong>.
                </li>
                <li>
                  Appuyez sur <strong className="text-slate-900">Ajouter</strong>.
                </li>
              </ol>
            ) : isAndroid ? (
              <ol className="list-decimal pl-5 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li>
                  Si vous êtes dans l&apos;aperçu, ouvrez le lien directement dans{' '}
                  <strong className="text-slate-900">Chrome</strong>.
                </li>
                <li>
                  Appuyez sur le menu{' '}
                  <strong className="inline-flex items-center gap-0.5 text-slate-900">
                    <MoreVertical className="h-3.5 w-3.5" aria-hidden="true" /> (3 points)
                  </strong>{' '}
                  en haut à droite.
                </li>
                <li>
                  Touchez{' '}
                  <strong className="text-slate-900">Installer l&apos;application</strong> ou{' '}
                  <strong className="text-slate-900">Ajouter à l&apos;écran d&apos;accueil</strong>.
                </li>
              </ol>
            ) : (
              <ol className="list-decimal pl-5 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                <li>
                  Ouvrez l&apos;application dans un onglet{' '}
                  <strong className="text-slate-900">Chrome</strong> ou{' '}
                  <strong className="text-slate-900">Edge</strong>.
                </li>
                <li>
                  Cliquez sur l&apos;icône d&apos;installation dans la barre d&apos;adresse (ou menu{' '}
                  <strong className="text-slate-900">⋮ → Installer BioMentor Académie</strong>).
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full rounded-xl bg-[#0B3D2E] py-2.5 text-sm font-semibold text-white hover:bg-emerald-950 transition-colors cursor-pointer"
            >
              Compris
            </button>
          </div>
        </div>
      )}
    </>
  );
}
