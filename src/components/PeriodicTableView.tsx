import { useMemo, useState } from 'react';
import { Atom, Search, X } from 'lucide-react';
import { COLUMN_METADATA, ELEMENT_BY_NUMBER, ELEMENTS, SPECIAL_CONFIG_NUMBERS } from '../data/elements';
import type { ElementCategory, ElementData } from '../types/chemistry';
import { formatAtomicMass } from '../utils/units';

interface PeriodicTableViewProps {
  onSelectElement: (element: ElementData) => void;
}

type FilterOption = 'all' | ElementCategory;

const CATEGORY_STYLES: Record<
  ElementCategory,
  { bg: string; border: string; hover: string; text: string; legendBg: string }
> = {
  hydrogen: {
    bg: 'bg-[#F8FAFC]',
    border: 'border-slate-300',
    hover: 'hover:bg-slate-100 hover:border-slate-400',
    text: 'text-slate-900',
    legendBg: 'bg-[#F8FAFC]',
  },
  'kim-loai': {
    bg: 'bg-[#DDF2FD]',
    border: 'border-[#7DD3FC]',
    hover: 'hover:bg-[#BAE6FD] hover:border-[#38BDF8]',
    text: 'text-sky-950',
    legendBg: 'bg-[#BCE3FA]',
  },
  'kim-loai-chuyen-tiep': {
    bg: 'bg-[#FEF3C7]',
    border: 'border-[#FCD34D]',
    hover: 'hover:bg-[#FDE68A] hover:border-[#F59E0B]',
    text: 'text-amber-950',
    legendBg: 'bg-[#FDE68A]',
  },
  'phi-kim': {
    bg: 'bg-[#FFE4E6]',
    border: 'border-[#FDA4AF]',
    hover: 'hover:bg-[#FECDD3] hover:border-[#FB7185]',
    text: 'text-rose-950',
    legendBg: 'bg-[#FECDD3]',
  },
  'khi-hiem': {
    bg: 'bg-[#ECFCCB]',
    border: 'border-[#BEF264]',
    hover: 'hover:bg-[#D9F99D] hover:border-[#84CC16]',
    text: 'text-lime-950',
    legendBg: 'bg-[#D9F99D]',
  },
};

export function PeriodicTableView({ onSelectElement }: PeriodicTableViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [highlightSpecial, setHighlightSpecial] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesElement = useMemo(() => {
    return (el: ElementData) => {
      const catOk =
        activeFilter === 'all' ||
        el.category === activeFilter ||
        (activeFilter === 'phi-kim' && el.category === 'hydrogen');
      const specialOk = !highlightSpecial || SPECIAL_CONFIG_NUMBERS.includes(el.number);
      if (!catOk || !specialOk) return false;
      if (!normalizedQuery) return true;
      return (
        el.symbol.toLowerCase().includes(normalizedQuery) ||
        el.name.toLowerCase().includes(normalizedQuery) ||
        el.viName.toLowerCase().includes(normalizedQuery) ||
        String(el.number) === normalizedQuery
      );
    };
  }, [activeFilter, highlightSpecial, normalizedQuery]);

  const mainElements = useMemo(() => ELEMENTS.filter((e) => e.row <= 7), []);
  const lanthanides = useMemo(() => ELEMENTS.filter((e) => e.row === 9), []);
  const actinides = useMemo(() => ELEMENTS.filter((e) => e.row === 10), []);

  const renderCell = (el: ElementData) => {
    const isMatched = matchesElement(el);
    const style = CATEGORY_STYLES[el.category];
    const isSpecial = SPECIAL_CONFIG_NUMBERS.includes(el.number);

    return (
      <button
        key={el.number}
        type="button"
        onClick={() => onSelectElement(el)}
        aria-label={`Nguyên tố ${el.number} ${el.viName} (${el.symbol})`}
        style={{ gridColumn: el.col + 1, gridRow: el.row }}
        className={`group relative rounded-xl border p-1 flex flex-col justify-between text-left transition-all duration-150 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-sky-600 min-h-[60px] ${
          style.bg
        } ${style.border} ${style.hover} ${
          isMatched
            ? 'opacity-100 hover:-translate-y-0.5 hover:shadow-md hover:z-10'
            : 'opacity-25 grayscale-[45%]'
        } ${isSpecial && highlightSpecial ? 'ring-2 ring-amber-500 ring-offset-1' : ''}`}
      >
        <div className="flex items-start justify-between gap-0.5 w-full leading-none">
          <span className="text-[9.5px] font-mono font-bold tabular-nums text-slate-700">
            {el.number}
          </span>
          <span className="text-[8px] font-mono text-slate-600 text-right leading-none">
            {el.valenceConfig}
          </span>
        </div>

        <div className="my-0.5 flex flex-col items-center justify-center text-center">
          <span className={`font-display font-extrabold text-[16px] leading-tight ${style.text}`}>
            {el.symbol}
          </span>
          <span className="text-[8px] font-medium text-slate-700 leading-tight truncate w-full">
            {el.name}
          </span>
        </div>

        <div className="text-[8.5px] font-mono tabular-nums text-slate-600 text-center leading-none">
          {formatAtomicMass(el.atomicMass, el.massIsEstimated)}
        </div>
      </button>
    );
  };

  return (
    <section className="space-y-5">
      {/* Toolbar: Search + Category Filter + Special Config Toggle */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-xs flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên, ký hiệu (Fe) hoặc số Z..."
              aria-label="Tìm kiếm nguyên tố hóa học"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-sky-400 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setHighlightSpecial((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              highlightSpecial
                ? 'bg-amber-100 border-amber-300 text-amber-900'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Atom className="w-3.5 h-3.5" />
            <span>Cấu hình e đặc biệt</span>
          </button>
        </div>

        {/* Category Segmented Filter */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl">
          {(
            [
              { id: 'all', label: 'Tất cả (118)' },
              { id: 'kim-loai', label: 'Kim loại' },
              { id: 'kim-loai-chuyen-tiep', label: 'Kim loại chuyển tiếp' },
              { id: 'phi-kim', label: 'Phi kim' },
              { id: 'khi-hiem', label: 'Khí hiếm' },
            ] as Array<{ id: FilterOption; label: string }>
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Periodic Table Surface */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight">
              BẢNG TUẦN HOÀN CÁC NGUYÊN TỐ HOÁ HỌC
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Nhấp vào bất kỳ ô nguyên tố nào để xem đầy đủ tính chất, cấu trúc Bohr, Obitan và vật minh họa.
            </p>
          </div>
          {/* Color Legend matching textbook */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-md bg-[#BCE3FA] border border-[#7DD3FC]" />
              Kim loại
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-md bg-[#FDE68A] border border-[#FCD34D]" />
              Kim loại chuyển tiếp
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-md bg-[#FECDD3] border border-[#FDA4AF]" />
              Phi kim
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-4 h-4 rounded-md bg-[#D9F99D] border border-[#BEF264]" />
              Khí hiếm
            </span>
          </div>
        </div>

        {/* Scrollable 18-column Table Container */}
        <div className="overflow-x-auto pastel-scroll pb-3">
          <div className="min-w-[1160px]">
            {/* Top Column / Group / Valence Config Headers */}
            <div className="grid grid-cols-[56px_repeat(18,minmax(0,1fr))] gap-1 mb-1 text-center">
              <div className="text-[11px] font-semibold text-slate-500 flex items-center justify-end pr-1.5">
                Cột →
              </div>
              {COLUMN_METADATA.map((c) => (
                <div
                  key={`col-${c.col}`}
                  className="text-xs font-mono font-bold text-slate-700 py-0.5"
                >
                  {c.col}
                </div>
              ))}

              <div className="text-[11px] font-semibold text-slate-500 flex items-center justify-end pr-1.5">
                Nhóm →
              </div>
              {/* Groups IA..VIIB, VIIIB spanning 3 cols, IB..VIIIA */}
              {COLUMN_METADATA.slice(0, 7).map((c) => (
                <div key={`grp-${c.col}`} className="text-xs font-display font-bold text-slate-800">
                  {c.group}
                </div>
              ))}
              <div className="col-span-3 text-xs font-display font-bold text-slate-800 bg-amber-50/80 rounded-lg border border-amber-200/70 flex items-center justify-center">
                VIIIB
              </div>
              {COLUMN_METADATA.slice(10).map((c) => (
                <div key={`grp-${c.col}`} className="text-xs font-display font-bold text-slate-800">
                  {c.group}
                </div>
              ))}

              <div className="text-[10px] font-semibold text-slate-500 flex items-center justify-end pr-1.5">
                Chu kì ↓
              </div>
              {COLUMN_METADATA.map((c) => (
                <div
                  key={`val-${c.col}`}
                  className="text-[9.5px] font-mono text-slate-500 leading-tight py-0.5"
                >
                  {c.col === 18 ? '1s² (He)' : c.valence}
                </div>
              ))}
            </div>

            {/* 7 Periods Grid + Cell Anatomy Callout */}
            <div className="grid grid-cols-[56px_repeat(18,minmax(0,1fr))] gap-1">
              {/* Period Row Labels */}
              {[1, 2, 3, 4, 5, 6, 7].map((period) => (
                <div
                  key={`period-${period}`}
                  style={{ gridColumn: 1, gridRow: period }}
                  className="flex items-center justify-center font-display font-bold text-base text-slate-700 bg-slate-50 rounded-xl border border-slate-200/70"
                >
                  {period}
                </div>
              ))}

              {/* Textbook Cell Anatomy Legend inside the central gap (cols 4-12, rows 1-3) */}
              <div
                style={{ gridColumn: '4 / 13', gridRow: '1 / 4' }}
                className="mx-2 my-1 rounded-2xl bg-slate-50/90 border border-slate-200/80 p-3 flex items-center justify-center gap-4"
              >
                <div className="text-[11px] text-slate-600 space-y-2.5 text-right hidden sm:block">
                  <div className="font-medium">Số hiệu nguyên tử →</div>
                  <div className="font-medium">Nguyên tử khối trung bình →</div>
                </div>

                {/* Sample Be cell */}
                <button
                  type="button"
                  onClick={() => onSelectElement(ELEMENT_BY_NUMBER[4])}
                  className="w-24 rounded-2xl bg-[#DDF2FD] border-2 border-[#38BDF8] p-2 shadow-xs hover:scale-105 transition-transform cursor-pointer shrink-0 text-left"
                >
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
                    <span>4</span>
                    <span className="text-[10px]">2s²</span>
                  </div>
                  <div className="text-center my-1">
                    <div className="font-display font-extrabold text-2xl text-sky-950 leading-none">
                      Be
                    </div>
                    <div className="text-[10px] font-medium text-slate-700 mt-0.5">beryllium</div>
                  </div>
                  <div className="text-center text-[10px] font-mono text-slate-700">9,012</div>
                </button>

                <div className="text-[11px] text-slate-600 space-y-1.5 leading-snug">
                  <div>
                    ← <strong className="text-slate-800">Cấu hình electron hoá trị</strong>
                    <span className="block text-[10px] text-slate-500">
                      (n là số thứ tự chu kì)
                    </span>
                  </div>
                  <div>← <strong className="text-slate-800">Kí hiệu nguyên tố</strong></div>
                  <div>← <strong className="text-slate-800">Tên nguyên tố</strong></div>
                </div>
              </div>

              {/* 1s²..ns²np⁶ helper above Group 18 Period 1 */}
              <div
                style={{ gridColumn: 19, gridRow: 1 }}
                className="pointer-events-none"
              />

              {/* * and ** placeholders in Group IIIB */}
              <div
                style={{ gridColumn: 4, gridRow: 6 }}
                className="rounded-xl border border-dashed border-amber-300 bg-amber-50/70 flex flex-col items-center justify-center text-xs font-semibold text-amber-900 p-1"
              >
                <span>57–71</span>
                <span className="text-[10px] font-normal">* La–Lu</span>
              </div>
              <div
                style={{ gridColumn: 4, gridRow: 7 }}
                className="rounded-xl border border-dashed border-amber-300 bg-amber-50/70 flex flex-col items-center justify-center text-xs font-semibold text-amber-900 p-1"
              >
                <span>89–103</span>
                <span className="text-[10px] font-normal">** Ac–Lr</span>
              </div>

              {/* Main Elements (Periods 1..7) */}
              {mainElements.map(renderCell)}

              {/* Spacer row 8 */}
              <div style={{ gridColumn: '1 / 20', gridRow: 8 }} className="h-3" />

              {/* Lanthanides & Actinides Labels */}
              <div
                style={{ gridColumn: '2 / 5', gridRow: 9 }}
                className="flex items-center justify-end pr-3 font-display font-bold text-xs text-slate-700"
              >
                * lanthanides
              </div>
              <div
                style={{ gridColumn: '2 / 5', gridRow: 10 }}
                className="flex items-center justify-end pr-3 font-display font-bold text-xs text-slate-700"
              >
                ** actinides
              </div>

              {lanthanides.map(renderCell)}
              {actinides.map(renderCell)}
            </div>

            {/* Special Electron Configurations Strip matching textbook bottom-right */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-700">
                Một số cấu hình electron đặc biệt (nhấp để xem chi tiết):
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {SPECIAL_CONFIG_NUMBERS.map((num) => {
                  const el = ELEMENT_BY_NUMBER[num];
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => onSelectElement(el)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs transition-colors cursor-pointer"
                    >
                      <span className="font-mono font-bold text-amber-900">{el.number}</span>
                      <span className="font-display font-bold text-slate-900">{el.symbol}</span>
                      <span className="font-mono text-slate-600">{el.valenceConfig}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
