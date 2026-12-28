import { ClipboardList, Flame, ShoppingBag, Sparkles } from 'lucide-react';

export default function TabNav({ activeTab, onChangeTab, counts }) {
  const tabs = [
    {
      id: 'phase1',
      label: 'Fase 1',
      sub: `${counts.phase1.done}/${counts.phase1.total}`,
      icon: ShoppingBag,
      isDone: counts.phase1.done === counts.phase1.total,
    },
    {
      id: 'phase2',
      label: 'Fase 2',
      sub: `${counts.phase2.done}/${counts.phase2.total}`,
      icon: Flame,
      isDone: counts.phase2.done === counts.phase2.total,
    },
    {
      id: 'phase3',
      label: 'Fase 3',
      sub: `${counts.phase3.done}/${counts.phase3.total}`,
      icon: Sparkles,
      isDone: counts.phase3.done === counts.phase3.total,
    },
    {
      id: 'sales',
      label: 'Catatan',
      sub: 'Bulanan',
      icon: ClipboardList,
      isDone: false,
    },
  ];

  return (
    <nav
      aria-label="Navigasi Fase Playbook"
      className="mx-auto max-w-lg px-4 pt-3 pb-1"
    >
      <div className="grid grid-cols-4 gap-1.5 rounded-2xl border border-[#E3E7DF] bg-white p-1 shadow-[0_1px_2px_rgba(45,71,57,0.04)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-2 transition-all duration-150 ${
                isActive
                  ? 'bg-[#2D4739] text-[#F8F9F5] shadow-sm shadow-[#2D4739]/25'
                  : 'text-[#55645B] hover:bg-[#F3F5F0] hover:text-[#2D4739]'
              }`}
            >
              <div className="flex items-center gap-1">
                <Icon
                  className={`h-3.5 w-3.5 ${
                    isActive
                      ? 'text-[#F59E0B]'
                      : tab.isDone
                      ? 'text-[#2D4739]'
                      : 'text-[#6A7870]'
                  }`}
                  strokeWidth={2.2}
                />
                <span className="text-[12px] font-bold leading-none">
                  {tab.label}
                </span>
              </div>
              <span
                className={`text-[10.5px] font-semibold tabular-nums leading-tight ${
                  isActive
                    ? 'text-[#D6E2DB]'
                    : tab.isDone
                    ? 'text-[#2D4739]'
                    : 'text-[#7B8880]'
                }`}
              >
                {tab.sub}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
