import { Flame, RotateCcw, Sparkles } from 'lucide-react';

export default function Header({ completedCount, totalCount, progressPercent, onOpenReset }) {
  const isComplete = progressPercent === 100;

  return (
    <header className="sticky top-0 z-30 border-b border-[#E3E7DF] bg-[#F8F9F5]/95 backdrop-blur-md">
      <div className="mx-auto max-w-lg px-4 pt-3.5 pb-3">
        {/* Top Row: Brand & Reset Harian */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2D4739] text-[#F8F9F5] shadow-sm shadow-[#2D4739]/20">
              <Flame className="h-5 w-5 text-[#F59E0B]" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-[16px] font-extrabold leading-tight tracking-tight text-[#1C2620]">
                Kukusan Batang Agam
              </h1>
              <p className="text-[10.5px] font-medium leading-snug text-[#55645B]">
                Execution &amp; Gacor Playbook
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenReset}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D97706]/40 bg-[#FEF3C7]/60 px-2.5 py-1.5 text-[11.5px] font-semibold text-[#92400E] transition-colors hover:border-[#D97706] hover:bg-[#FDE68A]/70 active:scale-[0.98]"
            title="Reset checklist operasional harian (Fase 2)"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#D97706]" strokeWidth={2.25} />
            <span>Reset Harian</span>
          </button>
        </div>

        {/* Bottom Row: Overall Progress Bar */}
        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
            <div className="flex items-center gap-1.5 font-semibold text-[#3C4D43]">
              {isComplete ? (
                <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              ) : null}
              <span>{isComplete ? 'Semua Langkah Selesai!' : 'Progres Keseluruhan'}</span>
              <span className="rounded-full bg-[#E8EDE8] px-1.5 py-0.5 text-[10.5px] font-bold text-[#2D4739]">
                {completedCount}/{totalCount}
              </span>
            </div>
            <span
              className={`font-extrabold tabular-nums ${
                isComplete ? 'text-[#D97706]' : 'text-[#2D4739]'
              }`}
            >
              {progressPercent}%
            </span>
          </div>

          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-[#E3E7DF]"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres Keseluruhan Playbook"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                isComplete
                  ? 'bg-gradient-to-r from-[#2D4739] via-[#3E604D] to-[#D97706]'
                  : 'bg-[#2D4739]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
