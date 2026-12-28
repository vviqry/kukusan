import { RotateCcw, X } from 'lucide-react';

export default function ResetModal({ open, onClose, onConfirm, phase2DoneCount }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2620]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-sm rounded-2xl border border-[#E3E7DF] bg-white p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
            <RotateCcw className="h-5 w-5" strokeWidth={2.2} />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="cursor-pointer rounded-lg p-1 text-[#6A7870] transition-colors hover:bg-[#F3F5F0] hover:text-[#1C2620]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <h3
          id="reset-modal-title"
          className="mt-3 text-[16px] font-extrabold text-[#1C2620]"
        >
          Reset Checklist Harian (Fase 2)?
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#55645B]">
          Hanya <strong>{phase2DoneCount} item selesai</strong> (dari 5 item) di{' '}
          <strong>Fase 2 — SOP Dapur &amp; Persiapan Harian</strong> yang akan
          dikosongkan. Progres <strong>Fase 1 (Setup Modal)</strong> dan{' '}
          <strong>Fase 3 (Strategi Gacor)</strong> tetap tersimpan aman.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-[#D8DDD4] bg-white px-3 py-2.5 text-[13px] font-bold text-[#3C4D43] transition-colors hover:bg-[#F3F5F0]"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-xl bg-[#D97706] px-3 py-2.5 text-[13px] font-bold text-white shadow-sm shadow-[#D97706]/25 transition-colors hover:bg-[#B45309]"
          >
            Ya, Reset Harian
          </button>
        </div>
      </div>
    </div>
  );
}
