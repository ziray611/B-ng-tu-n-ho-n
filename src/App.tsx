import { useEffect, useState } from 'react';
import { Atom } from 'lucide-react';
import { ElementDetailModal } from './components/ElementDetailModal';
import { IntroScreen } from './components/IntroScreen';
import { IonView } from './components/IonView';
import { PeriodicTableView } from './components/PeriodicTableView';
import { SettingsView } from './components/SettingsView';
import { StudyZoneView } from './components/StudyZoneView';
import { ToolsView } from './components/ToolsView';
import type { ElementData, NavTab, UnitSettings } from './types/chemistry';
import { DEFAULT_UNIT_SETTINGS } from './utils/units';

const NAV_ITEMS: Array<{ id: NavTab; label: string }> = [
  { id: 'periodic', label: 'Bảng tuần hoàn' },
  { id: 'ions', label: 'Ion' },
  { id: 'tools', label: 'Công cụ' },
  { id: 'study', label: 'Khu học tập' },
  { id: 'settings', label: 'Cài đặt' },
];

export default function App() {
  const [started, setStarted] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return true;
    }
    return false;
  });

  const [activeTab, setActiveTab] = useState<NavTab>('periodic');
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);

  const [units, setUnits] = useState<UnitSettings>(() => {
    try {
      const saved = localStorage.getItem('zperiod_unit_settings');
      if (saved) {
        return { ...DEFAULT_UNIT_SETTINGS, ...(JSON.parse(saved) as Partial<UnitSettings>) };
      }
    } catch {
      // Ignore storage error
    }
    return DEFAULT_UNIT_SETTINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('zperiod_unit_settings', JSON.stringify(units));
    } catch {
      // Ignore storage error
    }
  }, [units]);

  // Close element modal on Escape key
  useEffect(() => {
    if (!selectedElement) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedElement(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedElement]);

  if (!started) {
    return <IntroScreen onStart={() => setStarted(true)} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-slate-800">
      {/* Clean 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('periodic')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-700">
              <Atom className="w-4 h-4" />
            </span>
            <span className="font-display font-extrabold text-lg tracking-tight text-slate-900">
              Tổ 1
            </span>
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Mục lục trang chủ"
            className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-sky-700' : 'hover:text-slate-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-sky-600" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setStarted(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Giới thiệu
            </button>
          </div>
        </div>

        {/* Mobile Nav Bar (<= 15% sticky cap, compact single scrollable row) */}
        <nav
          aria-label="Mục lục di động"
          className="md:hidden flex items-center gap-2 px-4 pb-2.5 overflow-x-auto pastel-scroll"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div key={activeTab} className="animate-fade-slide">
          {activeTab === 'periodic' && (
            <PeriodicTableView onSelectElement={(el) => setSelectedElement(el)} />
          )}
          {activeTab === 'ions' && <IonView />}
          {activeTab === 'tools' && <ToolsView />}
          {activeTab === 'study' && <StudyZoneView />}
          {activeTab === 'settings' && (
            <SettingsView units={units} onUpdateUnits={setUnits} />
          )}
        </div>
      </main>

      {/* Clean Footer */}
      <footer className="no-print border-t border-slate-200/70 bg-white/60 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Tổ 1 · Người sáng lập: Nguyễn Văn Sơn</span>
          <span>Bảng tuần hoàn Hóa học &amp; Học tập tương tác GDPT 2018</span>
        </div>
      </footer>

      {/* Element Detail Modal */}
      {selectedElement && (
        <ElementDetailModal
          element={selectedElement}
          units={units}
          onClose={() => setSelectedElement(null)}
          onSelectElement={(el) => setSelectedElement(el)}
        />
      )}
    </div>
  );
}
