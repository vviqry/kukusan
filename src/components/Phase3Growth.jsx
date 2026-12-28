import { CheckCircle2, Sparkles, TrendingUp } from 'lucide-react';
import { PHASE_3_ITEMS } from '../data/playbookData';
import ChecklistItem from './ChecklistItem';

export default function Phase3Growth({ checks, onToggle }) {
  const doneCount = PHASE_3_ITEMS.filter((item) => checks[item.id]).length;
  const isAllDone = doneCount === PHASE_3_ITEMS.length;

  return (
    <section aria-labelledby="phase3-heading" className="space-y-4">
      {/* Section Title */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#D97706]">
            Tab 3 • Growth &amp; Repeat Order
          </span>
          <h2 id="phase3-heading" className="text-[17px] font-extrabold text-[#1C2620]">
            FASE 3 — Strategi Bikin Gacor &amp; Scalable
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-[#E8EDE8] px-2.5 py-1 text-[11.5px] font-bold text-[#2D4739]">
          {doneCount}/{PHASE_3_ITEMS.length}
        </span>
      </div>

      {/* Growth Info Card */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#D97706]/25 bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7]/60 p-3.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#D97706] text-white shadow-sm">
          <TrendingUp className="h-4.5 w-4.5" strokeWidth={2.25} />
        </div>
        <div>
          <p className="text-[12.5px] font-bold text-[#78350F]">
            Dari Lapak Ramai Jadi Mesin Repeat Order
          </p>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#92400E]">
            Fokus pada aroma uap panas, tester hangat, harga ramah Rp2.000–Rp2.500/porsi
            (atau Paket Mix Rp4.500), dan komunitas olahraga sore Batang Agam.
          </p>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2.5">
        {PHASE_3_ITEMS.map((item, idx) => (
          <ChecklistItem
            key={item.id}
            index={idx}
            checked={Boolean(checks[item.id])}
            onToggle={() => onToggle(item.id)}
            title={item.title}
            badge={item.strategyTag}
            badgeTone="amber"
          />
        ))}
      </div>

      {isAllDone && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#2D4739]/25 bg-[#EBF2EE] p-3.5 text-[#2D4739]">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2D4739]" />
          <div className="flex items-center gap-1.5 text-[12.5px] font-bold">
            <Sparkles className="h-4 w-4 text-[#D97706]" />
            <span>Semua strategi gacor sudah dijalankan! Catat omzet harian di Tab Catatan.</span>
          </div>
        </div>
      )}
    </section>
  );
}
