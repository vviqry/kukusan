import { useEffect, useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';

const DISMISS_KEY = 'kukusan_batang_agam_v1_install_dismissed';

function isStandaloneMode() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function isIosSafari() {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  return isIos && isSafari;
}

export default function InstallPwaBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showIosTip, setShowIosTip] = useState(false);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.localStorage.getItem(DISMISS_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [installed, setInstalled] = useState(() => isStandaloneMode());

  useEffect(() => {
    if (installed) return;

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setShowIosTip(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    if (isIosSafari()) {
      setShowIosTip(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [installed]);

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (installed || dismissed || (!deferredPrompt && !showIosTip)) {
    return null;
  }

  return (
    <div className="mx-auto max-w-lg px-4 pt-3">
      <div className="flex items-start gap-3 rounded-2xl border border-[#2D4739]/20 bg-[#EEF3EF] p-3 shadow-[0_1px_2px_rgba(45,71,57,0.05)]">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2D4739] text-[#F59E0B]">
          <Smartphone className="h-4.5 w-4.5" strokeWidth={2.2} />
        </div>

        <div className="min-w-0 flex-1">
          {deferredPrompt ? (
            <>
              <p className="text-[12.5px] font-bold text-[#1C2620]">
                Pasang di Layar Utama
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[#55645B]">
                Buka lebih cepat &amp; tetap jalan tanpa kuota di Pasar Ibuh atau lapak.
              </p>
              <div className="mt-2">
                <button
                  type="button"
                  onClick={handleInstall}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#2D4739] px-3 py-1.5 text-[11.5px] font-bold text-white shadow-sm transition-colors hover:bg-[#21362B] active:scale-[0.98]"
                >
                  <Download className="h-3.5 w-3.5 text-[#F59E0B]" />
                  <span>Install</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-[12.5px] font-bold text-[#1C2620]">
                Tambahkan ke Layar Utama (iPhone)
              </p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-[#55645B]">
                Buka di Safari → ketuk{' '}
                <Share className="mx-0.5 inline h-3 w-3 align-text-bottom text-[#2D4739]" />{' '}
                <strong>Bagikan</strong> → <strong>Tambah ke Layar Utama</strong> untuk akses
                offline.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Tutup saran install aplikasi"
          className="cursor-pointer rounded-lg p-1 text-[#6A7870] transition-colors hover:bg-[#2D4739]/10 hover:text-[#1C2620]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
