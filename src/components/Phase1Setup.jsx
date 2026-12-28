import { CheckCircle2, Wallet } from 'lucide-react';
import {
  BUDGET_ALLOCATION,
  INITIAL_CAPITAL,
  PHASE_1_ITEMS,
  formatRupiah,
} from '../data/playbookData';
import ChecklistItem from './ChecklistItem';

export default function Phase1Setup({ checks, onToggle }) {
  const doneCount = PHASE_1_ITEMS.filter((item) => checks[item.id]).length;
  const spentAmount = PHASE_1_ITEMS.reduce(
    (sum, item) => (checks[item.id] ? sum + item.estimatedCost : sum),
    0
  );
  const remainingAmount = INITIAL_CAPITAL - spentAmount;
  const plannedItemTotal = PHASE_1_ITEMS.reduce((sum, item) => sum + item.estimatedCost, 0);

  return (
    <section aria-labelledby="phase1-heading" className="space-y-4">
      {/* Section Title */}
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#D97706]">
            Tab 1 • Persiapan Awal
          </span>
          <h2 id="phase1-heading" className="text-[17px] font-extrabold text-[#1C2620]">
            FASE 1 — Setup &amp; Belanja Modal
          </h2>
        </div>
        <span className="shrink-0 rounded-full bg-[#E8EDE8] px-2.5 py-1 text-[11.5px] font-bold text-[#2D4739]">
          {doneCount}/{PHASE_1_ITEMS.length}
        </span>
      </div>

      {/* Budget Summary Card */}
      <div className="overflow-hidden rounded-2xl border border-[#2D4739]/15 bg-[#2D4739] p-4 text-[#F8F9F5] shadow-md shadow-[#2D4739]/15">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#C8D8CE]">
              <Wallet className="h-3.5 w-3.5 text-[#F59E0B]" />
              <span>Ringkasan Alokasi Modal Awal</span>
            </div>
            <p className="mt-1 text-[24px] font-extrabold leading-tight tracking-tight tabular-nums text-white">
              ±{formatRupiah(INITIAL_CAPITAL)}
            </p>
          </div>
          <span className="rounded-lg bg-white/10 px-2 py-1 text-[10.5px] font-semibold text-[#FDE68A]">
            Checklist: {formatRupiah(plannedItemTotal)}
          </span>
        </div>

        {/* Stacked Allocation Bar */}
        <div className="mt-3.5 flex h-2.5 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full bg-[#F59E0B]"
            style={{ width: '65%' }}
            title="Peralatan & Banner Rp650.000 (65%)"
          />
          <div
            className="h-full bg-[#FDE68A]"
            style={{ width: '10%' }}
            title="Modal Kembalian Rp100.000 (10%)"
          />
          <div
            className="h-full bg-[#86B397]"
            style={{ width: '25%' }}
            title="Bahan Awal & Buffer Rp250.000 (25%)"
          />
        </div>

        {/* Allocation Legend */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {BUDGET_ALLOCATION.map((bucket, idx) => {
            const swatch =
              idx === 0 ? 'bg-[#F59E0B]' : idx === 1 ? 'bg-[#FDE68A]' : 'bg-[#86B397]';
            return (
              <div
                key={bucket.id}
                className="rounded-xl bg-white/8 px-2 py-2 backdrop-blur-sm"
              >
                <div className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${swatch}`} />
                  <span className="truncate text-[10.5px] font-semibold text-[#D6E2DB]">
                    {idx === 0 ? 'Peralatan' : idx === 1 ? 'Kembalian' : 'Bahan'}
                  </span>
                </div>
                <p className="mt-0.5 text-[11.5px] font-bold tabular-nums text-white">
                  {formatRupiah(bucket.amount)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Live Spent vs Remaining */}
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/15 pt-3">
          <div>
            <span className="text-[10.5px] font-medium text-[#C8D8CE]">
              Sudah Siap / Terbeli
            </span>
            <p className="text-[15px] font-extrabold tabular-nums text-[#FDE68A]">
              {formatRupiah(spentAmount)}
            </p>
          </div>
          <div className="text-right">
            <span className="text-[10.5px] font-medium text-[#C8D8CE]">
              Sisa dari Rp1.000.000
            </span>
            <p className="text-[15px] font-extrabold tabular-nums text-white">
              {formatRupiah(remainingAmount)}
            </p>
          </div>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2.5">
        {PHASE_1_ITEMS.map((item, idx) => (
          <ChecklistItem
            key={item.id}
            index={idx}
            checked={Boolean(checks[item.id])}
            onToggle={() => onToggle(item.id)}
            title={item.title}
            badge={item.priceLabel}
            badgeTone={item.estimatedCost > 0 ? 'amber' : 'forest'}
            secondaryTag={item.tag}
          />
        ))}
      </div>

      {doneCount === PHASE_1_ITEMS.length && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#2D4739]/20 bg-[#EBF2EE] p-3.5 text-[#2D4739]">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2D4739]" />
          <p className="text-[12.5px] font-semibold">
            Mantap! Peralatan, QRIS, dan lokasi Batang Agam sudah siap. Lanjut ke Fase 2!
          </p>
        </div>
      )}
    </section>
  );
}
