import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || "Une erreur inattendue s'est produite.",
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('BioMentor UI error:', error, info.componentStack);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetLocalCache = () => {
    try {
      window.localStorage.removeItem('biomentor_offline_courses_v1');
      window.localStorage.removeItem('biomentor_recent_courses_v1');
      window.localStorage.removeItem('biomentor_self_study_v1');
      window.localStorage.removeItem('biomentor_ai_diagrams_v1');
    } catch {
      // Ignore storage errors
    }
    if ('caches' in window) {
      void window.caches
        .keys()
        .then((keys) => Promise.all(keys.map((key) => window.caches.delete(key))))
        .finally(() => {
          globalThis.location.reload();
        });
      return;
    }
    globalThis.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4 text-center">
            <h1 className="text-xl font-bold text-slate-900">
              BioMentor Académie — Chargement interrompu
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Une erreur temporaire ou un cache ancien a empêché l&apos;affichage de la page.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="flex-1 rounded-xl bg-[#0B3D2E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-950 transition-colors cursor-pointer"
              >
                Recharger la page
              </button>
              <button
                type="button"
                onClick={this.handleResetLocalCache}
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Vider le cache
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
