import { Check } from 'lucide-react';

export default function ChecklistItem({
  checked,
  onToggle,
  title,
  badge,
  badgeTone = 'amber',
  secondaryTag,
  index,
}) {
  const badgeClasses =
    badgeTone === 'amber'
      ? checked
        ? 'bg-[#D97706]/10 text-[#92400E]/80 border-[#D97706]/20'
        : 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]/30'
      : badgeTone === 'forest'
      ? checked
        ? 'bg-[#2D4739]/10 text-[#2D4739]/75 border-[#2D4739]/15'
        : 'bg-[#EBF2EE] text-[#2D4739] border-[#2D4739]/20'
      : checked
      ? 'bg-[#ECEFE9] text-[#647369] border-[#DFE3DB]'
      : 'bg-[#F3F5F0] text-[#4B5B51] border-[#E1E5DD]';

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onToggle}
      className={`group flex min-h-[64px] w-full cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-150 active:scale-[0.99] ${
        checked
          ? 'border-[#2D4739]/20 bg-[#EEF3EF]/85 shadow-none'
          : 'border-[#E3E7DF] bg-white shadow-[0_1px_3px_rgba(45,71,57,0.04)] hover:border-[#2D4739]/35'
      }`}
    >
      {/* Custom Checkbox */}
      <span
        aria-hidden="true"
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-150 ${
          checked
            ? 'border-[#2D4739] bg-[#2D4739] text-white shadow-sm shadow-[#2D4739]/20'
            : 'border-[#BFC8C1] bg-white text-transparent group-hover:border-[#2D4739]/60'
        }`}
      >
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>

      {/* Content */}
      <div className="min-w-0 flex-1">
        {(badge || secondaryTag) && (
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
            {typeof index === 'number' && (
              <span className="text-[10.5px] font-bold tabular-nums text-[#7B8880]">
                #{index + 1}
              </span>
            )}
            {badge && (
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10.5px] font-bold tracking-tight ${badgeClasses}`}
              >
                {badge}
              </span>
            )}
            {secondaryTag && (
              <span className="inline-flex items-center rounded-md bg-[#F3F5F0] px-2 py-0.5 text-[10.5px] font-semibold text-[#5A6A60]">
                {secondaryTag}
              </span>
            )}
          </div>
        )}

        <p
          className={`text-[13.5px] leading-relaxed transition-colors ${
            checked
              ? 'font-medium text-[#5A6A60] line-through decoration-[#2D4739]/45 decoration-[1.5px]'
              : 'font-semibold text-[#1C2620]'
          }`}
        >
          {title}
        </p>
      </div>
    </button>
  );
}
