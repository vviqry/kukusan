import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, HardDrive, WifiOff } from 'lucide-react';
import {
  ALL_CHECKLIST_ITEMS,
  PHASE_1_ITEMS,
  PHASE_2_ITEMS,
  PHASE_3_ITEMS,
  STORAGE_KEYS,
} from './data/playbookData';
import Header from './components/Header';
import TabNav from './components/TabNav';
import Phase1Setup from './components/Phase1Setup';
import Phase2Daily from './components/Phase2Daily';
import Phase3Growth from './components/Phase3Growth';
import BepCalculator from './components/BepCalculator';
import ResetModal from './components/ResetModal';
import InstallPwaBanner from './components/InstallPwaBanner';

const VALID_TABS = new Set(['phase1', 'phase2', 'phase3', 'calculator']);

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [checks, setChecks] = useState(() => loadJson(STORAGE_KEYS.checks, {}));
  const [activeTab, setActiveTab] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.tab);
      return saved && VALID_TABS.has(saved) ? saved : 'phase1';
    } catch {
      return 'phase1';
    }
  });
  const [calc, setCalc] = useState(() => {
    const saved = loadJson(STORAGE_KEYS.calc, {});
    return {
      satuan: Number(saved.satuan) || 0,
      mix: Number(saved.mix) || 0,
      dailyCost: Number(saved.dailyCost) || 0,
    };
  });
  const [isResetOpen, setIsResetOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const toastTimerRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(checks));
    } catch {
      // Ignore storage quota errors
    }
  }, [checks]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tab, activeTab);
    } catch {
      // Ignore storage quota errors
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.calc, JSON.stringify(calc));
    } catch {
      // Ignore storage quota errors
    }
  }, [calc]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleOfflineReady = () => {
      showToast('Siap dipakai offline! Playbook tersimpan di perangkat.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('pwa-offline-ready', handleOfflineReady);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('pwa-offline-ready', handleOfflineReady);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3200);
  };

  const handleToggleItem = (id) => {
    setChecks((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleConfirmResetDaily = () => {
    setChecks((prev) => {
      const next = { ...prev };
      PHASE_2_ITEMS.forEach((item) => {
        delete next[item.id];
      });
      return next;
    });
    setIsResetOpen(false);
    showToast('Checklist harian di-reset! Progres Fase 1 & 3 tetap aman.');
  };

  const counts = useMemo(() => {
    const p1Done = PHASE_1_ITEMS.filter((item) => checks[item.id]).length;
    const p2Done = PHASE_2_ITEMS.filter((item) => checks[item.id]).length;
    const p3Done = PHASE_3_ITEMS.filter((item) => checks[item.id]).length;
    return {
      phase1: { done: p1Done, total: PHASE_1_ITEMS.length },
      phase2: { done: p2Done, total: PHASE_2_ITEMS.length },
      phase3: { done: p3Done, total: PHASE_3_ITEMS.length },
      totalDone: p1Done + p2Done + p3Done,
      totalItems: ALL_CHECKLIST_ITEMS.length,
    };
  }, [checks]);

  const progressPercent =
    counts.totalItems > 0
      ? Math.round((counts.totalDone / counts.totalItems) * 100)
      : 0;

  return (
    <div className="min-h-screen bg-[#F8F9F5] pb-12 text-[#1C2620]">
      <Header
        completedCount={counts.totalDone}
        totalCount={counts.totalItems}
        progressPercent={progressPercent}
        onOpenReset={() => setIsResetOpen(true)}
      />

      <TabNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        counts={counts}
      />

      <main className="mx-auto max-w-lg px-4 pt-3.5 pb-6">
        {activeTab === 'phase1' && (
          <Phase1Setup checks={checks} onToggle={handleToggleItem} />
        )}
        {activeTab === 'phase2' && (
          <Phase2Daily
            checks={checks}
            onToggle={handleToggleItem}
            onOpenReset={() => setIsResetOpen(true)}
          />
        )}
        {activeTab === 'phase3' && (
          <Phase3Growth checks={checks} onToggle={handleToggleItem} />
        )}
        {activeTab === 'calculator' && (
          <BepCalculator calc={calc} onChangeCalc={setCalc} />
        )}
      </main>

      <InstallPwaBanner />

      {/* Subtle Offline / Auto-Save Footer */}
      <footer className="mx-auto max-w-lg px-4 pt-3 text-center">
        <div
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium ${
            isOnline
              ? 'border-[#E3E7DF] bg-white/80 text-[#647369]'
              : 'border-[#D97706]/40 bg-[#FEF3C7]/80 text-[#92400E]'
          }`}
        >
          {isOnline ? (
            <>
              <HardDrive className="h-3 w-3 text-[#2D4739]" />
              <span>PWA Offline-Ready • Tersimpan otomatis di browser</span>
            </>
          ) : (
            <>
              <WifiOff className="h-3 w-3 text-[#D97706]" />
              <span>Mode Offline • Progres tetap tersimpan lokal</span>
            </>
          )}
        </div>
        <p className="mt-2 text-[10.5px] font-medium text-[#85928A]">
          Kukusan Batang Agam • Payakumbuh, Sumatera Barat
        </p>
      </footer>

      {/* Reset Harian Confirmation Modal */}
      <ResetModal
        open={isResetOpen}
        onClose={() => setIsResetOpen(false)}
        onConfirm={handleConfirmResetDaily}
        phase2DoneCount={counts.phase2.done}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-center gap-2 rounded-xl border border-[#2D4739]/20 bg-[#2D4739] px-3.5 py-2.5 text-[12.5px] font-semibold text-white shadow-lg shadow-[#1C2620]/25"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F59E0B]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
