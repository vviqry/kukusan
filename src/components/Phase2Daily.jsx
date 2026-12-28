import { CalendarDays, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import { PHASE_2_ITEMS } from '../data/playbookData';
import ChecklistItem from './ChecklistItem';

export default function Phase2Daily({ checks, onToggle, onOpenReset }) {
  const doneCount = PHASE_2_ITEMS.filter((item) => checks[item.id]).length;
  const isAllDone = doneCount === PHASE_2_ITEMS.length;

  const todayLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <section aria-labelledby="phase2-heading" className="space-y-4">
      {/* Section Title */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#D97706]">
            Tab 2 • Rutinitas Harian
          </span>
          <h2 id="phase2-heading" className="text-[17px] font-extrabold text-[#1C2620]">
            FASE 2 — SOP Dapur &amp; Persiapan Harian
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-[#E8EDE8] px-2.5 py-1 text-[11.5px] font-bold text-[#2D4739]">
          {doneCount}/{PHASE_2_ITEMS.length}
        </span>
      </div>

      {/* Daily SOP Info Banner */}
      <div className="rounded-2xl border border-[#E3E7DF] bg-white p-3.5 shadow-[0_1px_2px_rgba(45,71,57,0.04)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-[#2D4739]">
            <CalendarDays className="h-4 w-4 text-[#D97706]" />
            <span>{todayLabel}</span>
          </div>
          <button
            type="button"
            onClick={onOpenReset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-[#B45309] transition-colors hover:bg-[#FEF3C7]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Kosongkan</span>
          </button>
        </div>

        <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-[#F8F9F5] p-2.5 text-[11.5px] leading-relaxed text-[#55645B]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D4739]" />
          <p>
            Checklist ini bisa di-reset setiap pagi lewat tombol{' '}
            <strong className="text-[#1C2620]">Reset Harian</strong> tanpa menghapus progres
            setup modal (Fase 1) maupun strategi jualan (Fase 3).
          </p>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2.5">
        {PHASE_2_ITEMS.map((item, idx) => (
          <ChecklistItem
            key={item.id}
            index={idx}
            checked={Boolean(checks[item.id])}
            onToggle={() => onToggle(item.id)}
            title={item.title}
            badge={item.timeTag}
            badgeTone="forest"
          />
        ))}
      </div>

      {isAllDone && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#D97706]/30 bg-[#FEF3C7]/75 p-3.5 text-[#78350F]">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D97706]" />
          <p className="text-[12.5px] font-bold">
            Lapak siap tempur! Uap hangat sudah mengepul di Batang Agam. Semoga laris manis!
          </p>
        </div>
      )}
    </section>
  );
}
