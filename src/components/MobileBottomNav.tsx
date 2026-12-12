import { BookOpen, Compass, FileSpreadsheet, GraduationCap, Home } from 'lucide-react';

export type MobileNavTab = 'accueil' | 'programme' | 'cours' | 'examens' | 'decouvertes';

interface MobileBottomNavProps {
  activeTab: MobileNavTab;
  onSelectTab: (tab: MobileNavTab) => void;
}

export function MobileBottomNav({ activeTab, onSelectTab }: MobileBottomNavProps) {
  const items: Array<{ id: MobileNavTab; label: string; icon: typeof Home }> = [
    { id: 'accueil', label: 'Accueil', icon: Home },
    { id: 'programme', label: 'Programme', icon: GraduationCap },
    { id: 'cours', label: 'Cours', icon: BookOpen },
    { id: 'examens', label: 'Examens', icon: FileSpreadsheet },
    { id: 'decouvertes', label: 'Découvertes', icon: Compass },
  ];

  return (
    <nav
      aria-label="Navigation mobile"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 flex items-center justify-around px-1 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`flex-1 min-w-0 flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
              active ? 'text-[#0B3D2E] font-bold' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap truncate max-w-full px-0.5">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
