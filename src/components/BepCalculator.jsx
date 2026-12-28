import {
  AlertTriangle,
  Calculator,
  Minus,
  Plus,
  RotateCcw,
  Target,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  CALC_PRESETS,
  INITIAL_CAPITAL,
  PRICE_MIX,
  PRICE_SATUAN,
  formatRupiah,
} from '../data/playbookData';

function sanitizeNonNegativeInt(raw) {
  const digits = String(raw).replace(/[^\d]/g, '');
  if (!digits) return 0;
  return Math.min(Number.parseInt(digits, 10) || 0, 100000000);
}

export default function BepCalculator({ calc, onChangeCalc }) {
  const satuan = sanitizeNonNegativeInt(calc.satuan);
  const mix = sanitizeNonNegativeInt(calc.mix);
  const dailyCost = sanitizeNonNegativeInt(calc.dailyCost);

  const revenueSatuan = satuan * PRICE_SATUAN;
  const revenueMix = mix * PRICE_MIX;
  const totalRevenue = revenueSatuan + revenueMix;
  const totalPortions = satuan + mix;
  const netProfit = totalRevenue - dailyCost;
  const marginPercent =
    totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;

  const hasAnyInput = satuan > 0 || mix > 0 || dailyCost > 0;
  const isProfitable = netProfit > 0;
  const bepDaysCeil = isProfitable ? Math.ceil(INITIAL_CAPITAL / netProfit) : null;
  const bepDaysExact = isProfitable ? (INITIAL_CAPITAL / netProfit).toFixed(1) : null;
  const dailySharePercent = isProfitable
    ? Math.min(100, Math.round((netProfit / INITIAL_CAPITAL) * 1000) / 10)
    : 0;
  const projected30Days = netProfit * 30;

  const updateField = (field, value) => {
    onChangeCalc({
      ...calc,
      [field]: sanitizeNonNegativeInt(value),
    });
  };

  return (
    <section aria-labelledby="calc-heading" className="space-y-4">
      {/* Section Header */}
      <div className="flex items-start justify-between gap-2 px-0.5">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#D97706]">
            Tab 4 • Simulasi Harian
          </span>
          <h2 id="calc-heading" className="text-[17px] font-extrabold text-[#1C2620]">
            Kalkulator Omzet &amp; Balik Modal (BEP)
          </h2>
          <p className="mt-0.5 text-[11.5px] font-medium text-[#55645B]">
            Target Modal Awal: <strong className="text-[#2D4739]">{formatRupiah(INITIAL_CAPITAL)}</strong>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onChangeCalc({ satuan: 0, mix: 0, dailyCost: 0 })}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#E3E7DF] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#55645B] transition-colors hover:border-[#2D4739]/30 hover:text-[#2D4739]"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Quick Presets */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
        <span className="shrink-0 text-[11px] font-semibold text-[#647369]">
          Simulasi:
        </span>
        {CALC_PRESETS.map((preset) => {
          const isMatch =
            satuan === preset.satuan &&
            mix === preset.mix &&
            dailyCost === preset.dailyCost;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() =>
                onChangeCalc({
                  satuan: preset.satuan,
                  mix: preset.mix,
                  dailyCost: preset.dailyCost,
                })
              }
              className={`shrink-0 cursor-pointer rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-all ${
                isMatch
                  ? 'border-[#2D4739] bg-[#2D4739] text-white'
                  : 'border-[#E3E7DF] bg-white text-[#3C4D43] hover:border-[#D97706]/50 hover:bg-[#FFFBEB]'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Inputs Card */}
      <div className="space-y-4 rounded-2xl border border-[#E3E7DF] bg-white p-4 shadow-[0_1px_3px_rgba(45,71,57,0.04)]">
        {/* Porsi Satuan */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="input-satuan"
              className="text-[12.5px] font-bold text-[#1C2620]"
            >
              Porsi Satuan{' '}
              <span className="font-semibold text-[#D97706]">({formatRupiah(PRICE_SATUAN)})</span>
            </label>
            <span className="text-[11.5px] font-semibold tabular-nums text-[#55645B]">
              {satuan} × Rp7rb = <strong className="text-[#2D4739]">{formatRupiah(revenueSatuan)}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Kurangi porsi satuan"
              onClick={() => updateField('satuan', Math.max(0, satuan - 1))}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E3E7DF] bg-[#F8F9F5] text-[#2D4739] transition-colors hover:bg-[#EBF2EE] active:scale-95"
            >
              <Minus className="h-4 w-4" strokeWidth={2.5} />
            </button>
            <input
              id="input-satuan"
              type="text"
              inputMode="numeric"
              value={satuan === 0 ? '' : String(satuan)}
              placeholder="0"
              onChange={(e) => updateField('satuan', e.target.value)}
              className="h-11 w-full rounded-xl border border-[#D8DDD4] bg-[#F8F9F5] px-3 text-center text-[17px] font-extrabold tabular-nums text-[#1C2620] outline-none transition-colors focus:border-[#2D4739] focus:bg-white focus:ring-2 focus:ring-[#2D4739]/15"
            />
            <button
              type="button"
              aria-label="Tambah porsi satuan"
              onClick={() => updateField('satuan', satuan + 1)}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#2D4739] text-white transition-colors hover:bg-[#21362B] active:scale-95"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Paket Mix */}
        <div className="border-t border-[#EFF2EC] pt-3.5">
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="input-mix"
              className="text-[12.5px] font-bold text-[#1C2620]"
            >
              Paket Mix Komplit{' '}
              <span className="font-semibold text-[#D97706]">({formatRupiah(PRICE_MIX)})</span>
            </label>
            <span className="text-[11.5px] font-semibold tabular-nums text-[#55645B]">
              {mix} × Rp15rb = <strong className="text-[#2D4739]">{formatRupiah(revenueMix)}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Kurangi paket mix"
              onClick={() => updateField('mix', Math.max(0, mix - 1))}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E3E7DF] bg-[#F8F9F5] text-[#2D4739] transition-colors hover:bg-[#EBF2EE] active:scale-95"
            >
              <Minus className="h-4 w-4" strokeWidth={2.5} />
            </button>
            <input
              id="input-mix"
              type="text"
              inputMode="numeric"
              value={mix === 0 ? '' : String(mix)}
              placeholder="0"
              onChange={(e) => updateField('mix', e.target.value)}
              className="h-11 w-full rounded-xl border border-[#D8DDD4] bg-[#F8F9F5] px-3 text-center text-[17px] font-extrabold tabular-nums text-[#1C2620] outline-none transition-colors focus:border-[#2D4739] focus:bg-white focus:ring-2 focus:ring-[#2D4739]/15"
            />
            <button
              type="button"
              aria-label="Tambah paket mix"
              onClick={() => updateField('mix', mix + 1)}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#D97706] text-white transition-colors hover:bg-[#B45309] active:scale-95"
            >
              <Plus className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Belanja Bahan Hari Ini */}
        <div className="border-t border-[#EFF2EC] pt-3.5">
          <label
            htmlFor="input-cost"
            className="mb-1.5 block text-[12.5px] font-bold text-[#1C2620]"
          >
            Total Belanja Bahan Hari Ini
          </label>
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-3.5 text-[14px] font-bold text-[#55645B]">
              Rp
            </span>
            <input
              id="input-cost"
              type="text"
              inputMode="numeric"
              value={
                dailyCost === 0
                  ? ''
                  : new Intl.NumberFormat('id-ID').format(dailyCost)
              }
              placeholder="0"
              onChange={(e) => updateField('dailyCost', e.target.value)}
              className="h-11 w-full rounded-xl border border-[#D8DDD4] bg-[#F8F9F5] pl-10 pr-3 text-[16px] font-extrabold tabular-nums text-[#1C2620] outline-none transition-colors focus:border-[#2D4739] focus:bg-white focus:ring-2 focus:ring-[#2D4739]/15"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[25000, 50000, 100000].map((addVal) => (
              <button
                key={addVal}
                type="button"
                onClick={() => updateField('dailyCost', dailyCost + addVal)}
                className="cursor-pointer rounded-lg border border-[#E3E7DF] bg-[#F8F9F5] px-2.5 py-1 text-[11px] font-semibold text-[#3C4D43] transition-colors hover:border-[#2D4739]/30 hover:bg-[#EBF2EE]"
              >
                +Rp{addVal / 1000}rb
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-[#E3E7DF] bg-white p-3.5 shadow-[0_1px_2px_rgba(45,71,57,0.04)]">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#55645B]">
            <Wallet className="h-3.5 w-3.5 text-[#D97706]" />
            <span>Total Omzet Hari Ini</span>
          </div>
          <p className="mt-1.5 text-[19px] font-extrabold leading-tight tracking-tight tabular-nums text-[#1C2620]">
            {formatRupiah(totalRevenue)}
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#6A7870]">
            {totalPortions} porsi terjual
          </p>
        </div>

        <div
          className={`rounded-2xl border p-3.5 shadow-[0_1px_2px_rgba(45,71,57,0.04)] ${
            netProfit > 0
              ? 'border-[#2D4739]/25 bg-[#EBF2EE]'
              : netProfit < 0
              ? 'border-[#DC2626]/25 bg-[#FEF2F2]'
              : 'border-[#E3E7DF] bg-white'
          }`}
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#55645B]">
            <TrendingUp
              className={`h-3.5 w-3.5 ${
                netProfit > 0
                  ? 'text-[#2D4739]'
                  : netProfit < 0
                  ? 'text-[#DC2626]'
                  : 'text-[#6A7870]'
              }`}
            />
            <span>Laba Bersih Hari Ini</span>
          </div>
          <p
            className={`mt-1.5 text-[19px] font-extrabold leading-tight tracking-tight tabular-nums ${
              netProfit > 0
                ? 'text-[#2D4739]'
                : netProfit < 0
                ? 'text-[#B91C1C]'
                : 'text-[#1C2620]'
            }`}
          >
            {formatRupiah(netProfit)}
          </p>
          <p className="mt-1 text-[11px] font-medium text-[#55645B]">
            {totalRevenue > 0 ? `Margin ${marginPercent}%` : 'Belum ada omzet'}
          </p>
        </div>
      </div>

      {/* BEP Featured Card */}
      <div
        className={`overflow-hidden rounded-2xl border p-4 shadow-md ${
          isProfitable
            ? 'border-[#2D4739]/20 bg-[#2D4739] text-white shadow-[#2D4739]/15'
            : hasAnyInput
            ? 'border-[#D97706]/40 bg-[#FFFBEB] text-[#78350F] shadow-amber-900/5'
            : 'border-[#E3E7DF] bg-white text-[#1C2620] shadow-black/5'
        }`}
      >
        <div className="flex items-center gap-2 text-[11.5px] font-semibold">
          {isProfitable ? (
            <>
              <Target className="h-4 w-4 text-[#F59E0B]" />
              <span className="text-[#C8D8CE]">
                Estimasi Balik Modal (BEP {formatRupiah(INITIAL_CAPITAL)})
              </span>
            </>
          ) : hasAnyInput ? (
            <>
              <AlertTriangle className="h-4 w-4 text-[#D97706]" />
              <span className="text-[#92400E]">Status Balik Modal</span>
            </>
          ) : (
            <>
              <Calculator className="h-4 w-4 text-[#2D4739]" />
              <span className="text-[#55645B]">
                Estimasi Balik Modal (BEP {formatRupiah(INITIAL_CAPITAL)})
              </span>
            </>
          )}
        </div>

        {isProfitable ? (
          <div className="mt-2">
            <div className="flex items-baseline gap-2">
              <span className="text-[32px] font-extrabold leading-none tracking-tight tabular-nums text-[#FDE68A]">
                {bepDaysCeil} Hari
              </span>
              <span className="text-[12.5px] font-semibold text-[#C8D8CE]">
                ({bepDaysExact} hari exact)
              </span>
            </div>

            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-[#C8D8CE]">
                <span>Kontribusi laba 1 hari ke modal</span>
                <span className="tabular-nums text-white">{dailySharePercent}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#F59E0B] transition-all duration-300"
                  style={{ width: `${dailySharePercent}%` }}
                />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-[11.5px]">
              <span className="text-[#D6E2DB]">Proyeksi laba 30 hari (konsisten):</span>
              <strong className="tabular-nums text-white">
                {formatRupiah(projected30Days)}
              </strong>
            </div>
          </div>
        ) : hasAnyInput ? (
          <div className="mt-2">
            <p className="text-[16px] font-extrabold text-[#92400E]">
              {netProfit === 0 ? 'Impas (Belum Untung)' : 'Masih Minus Hari Ini'}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-[#78350F]">
              Tambah penjualan porsi satuan / dorong upselling{' '}
              <strong>Paket Mix Rp15.000</strong> atau hemat belanja bahan agar lapak
              segera cetak laba dan balik modal.
            </p>
          </div>
        ) : (
          <div className="mt-2">
            <p className="text-[13px] font-medium leading-relaxed text-[#55645B]">
              Masukkan jumlah porsi terjual &amp; belanja bahan hari ini, atau pilih
              tombol simulasi <strong>Hari Santai / Target Normal / Hari Gacor</strong>{' '}
              di atas untuk melihat estimasi balik modal.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
