import { useMemo, useRef, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Minus,
  Pencil,
  Plus,
  Save,
  Trash2,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import {
  PRICE_SINGKONG,
  PRICE_UBI,
  formatMonthPeriod,
  formatRupiah,
  formatShortDateId,
  getCurrentMonthKey,
  getTodayDateString,
  shiftMonthKey,
} from '../data/playbookData';

function sanitizeNonNegativeInt(raw) {
  const digits = String(raw).replace(/[^\d]/g, '');
  if (!digits) return 0;
  return Math.min(Number.parseInt(digits, 10) || 0, 100000000);
}

function calcEntryOmzet(entry) {
  return entry.singkong * PRICE_SINGKONG + entry.ubi * PRICE_UBI;
}

function calcEntryPortions(entry) {
  return entry.singkong + entry.ubi;
}

const ITEM_CONFIG = [
  {
    key: 'singkong',
    label: 'Singkong Kukus',
    price: PRICE_SINGKONG,
    priceText: 'Rp2.000',
    shortPrice: 'Rp2rb',
    plusBg: 'bg-[#2D4739] hover:bg-[#21362B]',
  },
  {
    key: 'ubi',
    label: 'Ubi Kukus',
    price: PRICE_UBI,
    priceText: 'Rp2.500',
    shortPrice: 'Rp2,5rb',
    plusBg: 'bg-[#D97706] hover:bg-[#B45309]',
  },
];

export default function MonthlySalesLog({
  salesLogs,
  onSaveLog,
  onDeleteLog,
  onShowToast,
}) {
  const currentMonthKey = getCurrentMonthKey();
  const [selectedMonth, setSelectedMonth] = useState(currentMonthKey);
  const [date, setDate] = useState(() => getTodayDateString());
  const [singkong, setSingkong] = useState(0);
  const [ubi, setUbi] = useState(0);
  const [dailyCost, setDailyCost] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const formRef = useRef(null);

  const countsMap = { singkong, ubi };
  const setterMap = {
    singkong: setSingkong,
    ubi: setUbi,
  };

  // Monthly filtered logs sorted newest -> oldest
  const monthlyLogs = useMemo(() => {
    return salesLogs
      .filter((log) => typeof log.date === 'string' && log.date.startsWith(selectedMonth))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [salesLogs, selectedMonth]);

  const summary = useMemo(() => {
    return monthlyLogs.reduce(
      (acc, log) => {
        const omzet = calcEntryOmzet(log);
        const portions = calcEntryPortions(log);
        const cost = Number(log.dailyCost) || 0;
        acc.omzet += omzet;
        acc.cost += cost;
        acc.profit += omzet - cost;
        acc.portions += portions;
        acc.days += 1;
        return acc;
      },
      { omzet: 0, cost: 0, profit: 0, portions: 0, days: 0 }
    );
  }, [monthlyLogs]);

  // Live daily preview
  const todayOmzet = singkong * PRICE_SINGKONG + ubi * PRICE_UBI;
  const todayPortions = singkong + ubi;
  const todayProfit = todayOmzet - dailyCost;

  const existingDateMatch = useMemo(() => {
    if (editingId) return null;
    return salesLogs.find((log) => log.date === date) || null;
  }, [salesLogs, date, editingId]);

  const resetForm = () => {
    setDate(getTodayDateString());
    setSingkong(0);
    setUbi(0);
    setDailyCost(0);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date) {
      onShowToast('Pilih tanggal penjualan terlebih dahulu.');
      return;
    }
    if (singkong === 0 && ubi === 0 && dailyCost === 0) {
      onShowToast('Masukkan minimal 1 porsi terjual atau belanja bahan terlebih dahulu.');
      return;
    }

    onSaveLog({
      id: editingId,
      date,
      singkong,
      ubi,
      dailyCost,
    });

    setSelectedMonth(date.slice(0, 7));
    resetForm();
  };

  const handleStartEdit = (log) => {
    setEditingId(log.id);
    setDate(log.date);
    setSingkong(log.singkong);
    setUbi(log.ubi);
    setDailyCost(log.dailyCost);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (editingId === deleteTarget.id) {
      resetForm();
    }
    onDeleteLog(deleteTarget.id);
    setDeleteTarget(null);
  };

  const isViewingCurrentMonth = selectedMonth === currentMonthKey;

  return (
    <section aria-labelledby="sales-heading" className="space-y-4">
      {/* Header & Month Period Selector */}
      <div className="space-y-2.5 px-0.5">
        <div>
          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#D97706]">
            Tab 4 • Pembukuan Harian
          </span>
          <h2 id="sales-heading" className="text-[17px] font-extrabold text-[#1C2620]">
            Catatan Penjualan Bulanan
          </h2>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#E3E7DF] bg-white px-2.5 py-2 shadow-[0_1px_2px_rgba(45,71,57,0.04)]">
          <button
            type="button"
            aria-label="Bulan sebelumnya"
            onClick={() => setSelectedMonth((prev) => shiftMonthKey(prev, -1))}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E3E7DF] bg-[#F8F9F5] text-[#2D4739] transition-colors hover:bg-[#EBF2EE] active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
          </button>

          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-center">
            <span className="text-[12.5px] font-bold text-[#1C2620]">
              Periode: {formatMonthPeriod(selectedMonth)}
            </span>
            {!isViewingCurrentMonth && (
              <button
                type="button"
                onClick={() => setSelectedMonth(currentMonthKey)}
                className="cursor-pointer rounded-md bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold text-[#B45309] transition-colors hover:bg-[#FDE68A]"
              >
                Bulan Ini
              </button>
            )}
          </div>

          <button
            type="button"
            aria-label="Bulan berikutnya"
            onClick={() => setSelectedMonth((prev) => shiftMonthKey(prev, 1))}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E3E7DF] bg-[#F8F9F5] text-[#2D4739] transition-colors hover:bg-[#EBF2EE] active:scale-95"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* 3 Monthly Summary Cards */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          {/* Card 1: Total Omzet */}
          <div className="rounded-2xl border border-[#E3E7DF] bg-white p-3.5 shadow-[0_1px_2px_rgba(45,71,57,0.04)]">
            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#55645B]">
              <Wallet className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
              <span className="truncate">Total Omzet Bulan Ini</span>
            </div>
            <p className="mt-1.5 text-[18px] font-extrabold leading-tight tracking-tight tabular-nums text-[#1C2620]">
              {formatRupiah(summary.omzet)}
            </p>
          </div>

          {/* Card 2: Total Belanja Bahan */}
          <div className="rounded-2xl border border-[#E3E7DF] bg-white p-3.5 shadow-[0_1px_2px_rgba(45,71,57,0.04)]">
            <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#55645B]">
              <ClipboardList className="h-3.5 w-3.5 shrink-0 text-[#6A7870]" />
              <span className="truncate">Belanja Bahan Bulan Ini</span>
            </div>
            <p className="mt-1.5 text-[18px] font-extrabold leading-tight tracking-tight tabular-nums text-[#1C2620]">
              {formatRupiah(summary.cost)}
            </p>
          </div>
        </div>

        {/* Card 3: Total Laba Bersih Bulan Ini + Total Porsi */}
        <div
          className={`overflow-hidden rounded-2xl border p-4 shadow-md ${
            summary.profit < 0
              ? 'border-[#DC2626]/30 bg-[#FEF2F2] text-[#7F1D1D] shadow-red-900/5'
              : 'border-[#2D4739]/15 bg-[#2D4739] text-[#F8F9F5] shadow-[#2D4739]/15'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div
                className={`flex items-center gap-1.5 text-[11.5px] font-semibold ${
                  summary.profit < 0 ? 'text-[#991B1B]' : 'text-[#C8D8CE]'
                }`}
              >
                <TrendingUp
                  className={`h-3.5 w-3.5 ${
                    summary.profit < 0 ? 'text-[#DC2626]' : 'text-[#F59E0B]'
                  }`}
                />
                <span>Total Laba Bersih Bulan Ini</span>
              </div>
              <p
                className={`mt-1 text-[26px] font-extrabold leading-tight tracking-tight tabular-nums ${
                  summary.profit < 0 ? 'text-[#B91C1C]' : 'text-white'
                }`}
              >
                {formatRupiah(summary.profit)}
              </p>
            </div>

            <div className="flex flex-col items-end gap-1">
              <span
                className={`rounded-lg px-2 py-1 text-[11px] font-bold tabular-nums ${
                  summary.profit < 0
                    ? 'bg-[#DC2626]/10 text-[#991B1B]'
                    : 'bg-white/12 text-[#FDE68A]'
                }`}
              >
                {summary.portions} porsi terjual
              </span>
              <span
                className={`text-[10.5px] font-semibold ${
                  summary.profit < 0 ? 'text-[#991B1B]/80' : 'text-[#C8D8CE]'
                }`}
              >
                {summary.days} hari tercatat
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Input Form & Calculator */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className={`scroll-mt-36 space-y-4 rounded-2xl border bg-white p-4 shadow-[0_1px_3px_rgba(45,71,57,0.04)] ${
          editingId ? 'border-[#D97706]/60 ring-2 ring-[#D97706]/15' : 'border-[#E3E7DF]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[13.5px] font-extrabold text-[#1C2620]">
            {editingId ? 'Edit Catatan Penjualan' : 'Input Penjualan Harian'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D97706]/40 bg-[#FEF3C7]/70 px-2 py-1 text-[11px] font-bold text-[#92400E] transition-colors hover:bg-[#FDE68A]"
            >
              <X className="h-3 w-3" />
              <span>Batal</span>
            </button>
          )}
        </div>

        {editingId && (
          <div className="rounded-xl border border-[#D97706]/30 bg-[#FFFBEB] px-3 py-2 text-[11.5px] font-semibold text-[#92400E]">
            Mode Edit • {formatShortDateId(date)}
          </div>
        )}

        {/* Date Input */}
        <div>
          <label
            htmlFor="input-sale-date"
            className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-[#1C2620]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#2D4739]" />
            <span>Tanggal Penjualan</span>
          </label>
          <input
            id="input-sale-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="h-11 w-full min-w-0 rounded-xl border border-[#D8DDD4] bg-[#F8F9F5] px-3 text-[13.5px] font-bold text-[#1C2620] outline-none transition-colors focus:border-[#2D4739] focus:bg-white focus:ring-2 focus:ring-[#2D4739]/15"
          />
          {existingDateMatch && (
            <p className="mt-1.5 text-[11px] font-semibold text-[#B45309]">
              Tanggal ini sudah tercatat — menyimpan akan memperbarui data tanggal ini.
            </p>
          )}
        </div>

        {/* 3 Kukusan Steppers */}
        <div className="space-y-3.5 border-t border-[#EFF2EC] pt-3.5">
          {ITEM_CONFIG.map((item) => {
            const val = countsMap[item.key];
            const setVal = setterMap[item.key];
            const subtotal = val * item.price;

            return (
              <div key={item.key}>
                <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                  <label
                    htmlFor={`input-${item.key}`}
                    className="text-[12.5px] font-bold text-[#1C2620]"
                  >
                    {item.label}{' '}
                    <span className="font-semibold text-[#D97706]">({item.priceText})</span>
                  </label>
                  <span className="text-[11.5px] font-semibold tabular-nums text-[#55645B]">
                    {val} x {item.shortPrice} ={' '}
                    <strong className="text-[#2D4739]">{formatRupiah(subtotal)}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Kurangi ${item.label}`}
                    onClick={() => setVal((prev) => Math.max(0, prev - 1))}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#E3E7DF] bg-[#F8F9F5] text-[#2D4739] transition-colors hover:bg-[#EBF2EE] active:scale-95"
                  >
                    <Minus className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                  <input
                    id={`input-${item.key}`}
                    type="text"
                    inputMode="numeric"
                    value={val === 0 ? '' : String(val)}
                    placeholder="0"
                    onChange={(e) => setVal(sanitizeNonNegativeInt(e.target.value))}
                    className="h-11 w-full rounded-xl border border-[#D8DDD4] bg-[#F8F9F5] px-3 text-center text-[17px] font-extrabold tabular-nums text-[#1C2620] outline-none transition-colors focus:border-[#2D4739] focus:bg-white focus:ring-2 focus:ring-[#2D4739]/15"
                  />
                  <button
                    type="button"
                    aria-label={`Tambah ${item.label}`}
                    onClick={() => setVal((prev) => prev + 1)}
                    className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white transition-colors active:scale-95 ${item.plusBg}`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Daily Material Cost Input */}
        <div className="border-t border-[#EFF2EC] pt-3.5">
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="input-daily-cost"
              className="text-[12.5px] font-bold text-[#1C2620]"
            >
              Total Belanja Bahan Hari Ini
            </label>
            {dailyCost > 0 && (
              <button
                type="button"
                onClick={() => setDailyCost(0)}
                className="cursor-pointer text-[11px] font-semibold text-[#6A7870] hover:text-[#B91C1C]"
              >
                Nolkan
              </button>
            )}
          </div>
          <div className="relative flex items-center">
            <span className="pointer-events-none absolute left-3.5 text-[14px] font-bold text-[#55645B]">
              Rp
            </span>
            <input
              id="input-daily-cost"
              type="text"
              inputMode="numeric"
              value={
                dailyCost === 0
                  ? ''
                  : new Intl.NumberFormat('id-ID').format(dailyCost)
              }
              placeholder="0"
              onChange={(e) => setDailyCost(sanitizeNonNegativeInt(e.target.value))}
              className="h-11 w-full rounded-xl border border-[#D8DDD4] bg-[#F8F9F5] pl-10 pr-3 text-[16px] font-extrabold tabular-nums text-[#1C2620] outline-none transition-colors focus:border-[#2D4739] focus:bg-white focus:ring-2 focus:ring-[#2D4739]/15"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[10000, 25000, 50000].map((addVal) => (
              <button
                key={addVal}
                type="button"
                onClick={() => setDailyCost((prev) => prev + addVal)}
                className="cursor-pointer rounded-lg border border-[#E3E7DF] bg-[#F8F9F5] px-2.5 py-1 text-[11.5px] font-semibold text-[#3C4D43] transition-colors hover:border-[#2D4739]/30 hover:bg-[#EBF2EE] active:scale-95"
              >
                +Rp{addVal / 1000}rb
              </button>
            ))}
          </div>
        </div>

        {/* Live Preview Cards */}
        <div className="grid grid-cols-2 gap-2.5 border-t border-[#EFF2EC] pt-3.5">
          <div className="rounded-xl border border-[#E3E7DF] bg-[#F8F9F5] p-3">
            <span className="text-[10.5px] font-semibold text-[#55645B]">
              Omzet Hari Ini
            </span>
            <p className="mt-0.5 text-[16.5px] font-extrabold tabular-nums text-[#1C2620]">
              {formatRupiah(todayOmzet)}
            </p>
            <span className="text-[10.5px] font-medium text-[#6A7870]">
              {todayPortions} porsi
            </span>
          </div>
          <div
            className={`rounded-xl border p-3 ${
              todayProfit > 0
                ? 'border-[#2D4739]/25 bg-[#EBF2EE]'
                : todayProfit < 0
                ? 'border-[#DC2626]/25 bg-[#FEF2F2]'
                : 'border-[#E3E7DF] bg-[#F8F9F5]'
            }`}
          >
            <span className="text-[10.5px] font-semibold text-[#55645B]">
              Laba Bersih Hari Ini
            </span>
            <p
              className={`mt-0.5 text-[16.5px] font-extrabold tabular-nums ${
                todayProfit > 0
                  ? 'text-[#2D4739]'
                  : todayProfit < 0
                  ? 'text-[#B91C1C]'
                  : 'text-[#1C2620]'
              }`}
            >
              {formatRupiah(todayProfit)}
            </p>
            <span className="text-[10.5px] font-medium text-[#6A7870]">
              {todayProfit > 0
                ? 'Untung'
                : todayProfit < 0
                ? 'Minus'
                : 'Impas'}
            </span>
          </div>
        </div>

        {/* Primary Submit Button */}
        <button
          type="submit"
          className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2D4739] px-4 py-3 text-[13.5px] font-extrabold text-white shadow-sm shadow-[#2D4739]/20 transition-colors hover:bg-[#21362B] active:scale-[0.99]"
        >
          <Save className="h-4 w-4 text-[#F59E0B]" strokeWidth={2.25} />
          <span>{editingId ? 'Update Catatan' : 'Simpan Catatan Hari Ini'}</span>
        </button>
      </form>

      {/* Daily Sales History */}
      <div className="space-y-2.5 pt-1">
        <div className="flex items-center justify-between px-0.5">
          <h3 className="text-[14px] font-extrabold text-[#1C2620]">
            Riwayat Penjualan Harian
          </h3>
          <span className="rounded-full bg-[#E8EDE8] px-2.5 py-0.5 text-[11px] font-bold text-[#2D4739]">
            {monthlyLogs.length} catatan
          </span>
        </div>

        {monthlyLogs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D3D9CE] bg-white/70 p-6 text-center">
            <ClipboardList className="mx-auto h-7 w-7 text-[#8A978F]" strokeWidth={1.75} />
            <p className="mt-2 text-[13px] font-bold text-[#3C4D43]">
              Belum ada catatan untuk {formatMonthPeriod(selectedMonth)}
            </p>
            <p className="mt-0.5 text-[11.5px] text-[#6A7870]">
              Isi form di atas lalu tekan{' '}
              <strong>Simpan Catatan Hari Ini</strong> untuk mulai merekap omzet.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {monthlyLogs.map((log) => {
              const logOmzet = calcEntryOmzet(log);
              const logCost = Number(log.dailyCost) || 0;
              const logProfit = logOmzet - logCost;
              const logPortions = calcEntryPortions(log);
              const isBeingEdited = editingId === log.id;
              const dateLabel = formatShortDateId(log.date);

              return (
                <article
                  key={log.id}
                  className={`rounded-2xl border bg-white p-3.5 shadow-[0_1px_2px_rgba(45,71,57,0.04)] transition-colors ${
                    isBeingEdited
                      ? 'border-[#D97706] bg-[#FFFBEB]/60'
                      : 'border-[#E3E7DF]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h4 className="text-[13.5px] font-extrabold text-[#1C2620]">
                          {dateLabel}
                        </h4>
                        {isBeingEdited && (
                          <span className="rounded-md bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-bold text-[#B45309]">
                            Sedang diedit
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[11.5px] font-semibold text-[#55645B]">
                        Singkong: <span className="text-[#1C2620]">{log.singkong}</span>{' '}
                        <span className="text-[#BFC8C1]">|</span> Ubi:{' '}
                        <span className="text-[#1C2620]">{log.ubi}</span>
                        <span className="ml-1.5 inline-block whitespace-nowrap rounded bg-[#F3F5F0] px-1.5 py-0.5 text-[10px] font-bold text-[#2D4739]">
                          {logPortions} porsi
                        </span>
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleStartEdit(log)}
                        aria-label={`Edit catatan ${dateLabel}`}
                        title="Edit catatan"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E3E7DF] bg-[#F8F9F5] text-[#2D4739] transition-colors hover:border-[#2D4739]/40 hover:bg-[#EBF2EE]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(log)}
                        aria-label={`Hapus catatan ${dateLabel}`}
                        title="Hapus catatan"
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E3E7DF] bg-[#F8F9F5] text-[#B91C1C] transition-colors hover:border-[#DC2626]/40 hover:bg-[#FEF2F2]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-[#EFF2EC] pt-2.5 text-[11px]">
                    <div>
                      <span className="block font-medium text-[#6A7870]">Omzet</span>
                      <strong className="font-bold tabular-nums text-[#1C2620]">
                        {formatRupiah(logOmzet)}
                      </strong>
                    </div>
                    <div>
                      <span className="block font-medium text-[#6A7870]">Belanja</span>
                      <strong className="font-bold tabular-nums text-[#1C2620]">
                        {formatRupiah(logCost)}
                      </strong>
                    </div>
                    <div className="text-right">
                      <span className="block font-medium text-[#6A7870]">Laba Bersih</span>
                      <strong
                        className={`font-extrabold tabular-nums ${
                          logProfit < 0 ? 'text-[#B91C1C]' : 'text-[#2D4739]'
                        }`}
                      >
                        {formatRupiah(logProfit)}
                      </strong>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2620]/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-log-title"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="animate-modal-in w-full max-w-sm rounded-2xl border border-[#E3E7DF] bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
                <Trash2 className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                aria-label="Tutup dialog"
                className="cursor-pointer rounded-lg p-1 text-[#6A7870] transition-colors hover:bg-[#F3F5F0] hover:text-[#1C2620]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <h3
              id="delete-log-title"
              className="mt-3 text-[16px] font-extrabold text-[#1C2620]"
            >
              Hapus Catatan Penjualan?
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[#55645B]">
              Catatan tanggal{' '}
              <strong className="text-[#1C2620]">
                {formatShortDateId(deleteTarget.date)}
              </strong>{' '}
              akan dihapus permanen dari penyimpanan perangkat ini.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="cursor-pointer rounded-xl border border-[#D8DDD4] bg-white px-3 py-2.5 text-[13px] font-bold text-[#3C4D43] transition-colors hover:bg-[#F3F5F0]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="cursor-pointer rounded-xl bg-[#DC2626] px-3 py-2.5 text-[13px] font-bold text-white shadow-sm shadow-[#DC2626]/25 transition-colors hover:bg-[#B91C1C]"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
