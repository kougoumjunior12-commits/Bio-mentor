import { ArrowRight, Dna } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface SplashScreenProps {
  onStart: () => void;
}

export function SplashScreen({ onStart }: SplashScreenProps) {
  return (
    <div
      className="min-h-dvh w-full flex flex-col items-center justify-center px-6 py-12 text-center text-white"
      style={{ backgroundColor: '#0B3D2E' }}
    >
      <div className="max-w-md w-full flex flex-col items-center gap-5">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/12 border border-white/20 text-emerald-200 shadow-lg">
          <Dna className="h-11 w-11" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            BioMentor Académie
          </h1>
          <p className="text-base sm:text-lg text-emerald-100/90">
            Du Lycée jusqu&apos;au Doctorat
          </p>
        </div>

        <div className="w-full pt-4 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onStart}
            className="w-full max-w-xs inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-[#0B3D2E] hover:bg-emerald-50 transition-colors shadow-md cursor-pointer"
          >
            <span>Commencer</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <PWAInstallButton variant="splash" />
        </div>
      </div>
    </div>
  );
}
