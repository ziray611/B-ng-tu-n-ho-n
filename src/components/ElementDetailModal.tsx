import { useState } from 'react';
import {
  AlertTriangle,
  Atom,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Globe,
  History,
  Layers,
  ShieldAlert,
  X,
} from 'lucide-react';
import { ELEMENT_BY_NUMBER } from '../data/elements';
import type { ElementData, UnitSettings } from '../types/chemistry';
import { formatAtomicMass, formatDensity, formatEnergy, formatTemperature } from '../utils/units';
import { BohrStructureSVG, MaterialSpecimenSVG, OrbitalDiagramSVG } from './ElementVisuals';

interface ElementDetailModalProps {
  element: ElementData;
  units: UnitSettings;
  onClose: () => void;
  onSelectElement: (element: ElementData) => void;
}

type VisualTab = 'bohr' | 'orbital' | 'material';

export function ElementDetailModal({
  element,
  units,
  onClose,
  onSelectElement,
}: ElementDetailModalProps) {
  const [visualTab, setVisualTab] = useState<VisualTab>('bohr');

  const prevEl = element.number > 1 ? ELEMENT_BY_NUMBER[element.number - 1] : null;
  const nextEl = element.number < 118 ? ELEMENT_BY_NUMBER[element.number + 1] : null;

  const badgeTone =
    element.category === 'kim-loai'
      ? 'bg-sky-50 text-sky-900 border-sky-200'
      : element.category === 'kim-loai-chuyen-tiep'
        ? 'bg-amber-50 text-amber-900 border-amber-200'
        : element.category === 'khi-hiem'
          ? 'bg-lime-50 text-lime-900 border-lime-200'
          : 'bg-rose-50 text-rose-900 border-rose-200';

  const physicalMetrics = [
    { label: 'Loại nguyên tố', value: element.categoryLabel },
    { label: 'Nhóm / Cột', value: `${element.group} (Cột ${element.col})` },
    { label: 'Chu kì', value: `Chu kì ${element.period}` },
    { label: 'Trạng thái (ĐKTC)', value: element.state },
    { label: 'Khối electron', value: `Khối ${element.block}` },
    {
      label: 'Khối lượng nguyên tử TB',
      value: `${formatAtomicMass(element.atomicMass, element.massIsEstimated)} u`,
    },
    { label: 'Số electron hóa trị', value: `${element.valenceElectrons}` },
    { label: 'Số hạt proton (p)', value: `${element.protons}` },
    { label: 'Số hạt electron (e)', value: `${element.electrons}` },
    { label: 'Số hạt neutron (n)', value: `${element.neutrons}` },
    { label: 'Số oxi hóa phổ biến', value: element.oxidationStates },
    {
      label: 'Năng lượng ion hóa thứ 1',
      value: formatEnergy(element.ionizationEnergyKjMol, units.energy),
    },
    {
      label: 'Độ âm điện (Pauling)',
      value: element.electronegativity !== null ? element.electronegativity.toFixed(2) : 'Không xác định',
    },
    { label: 'Điểm nóng chảy', value: formatTemperature(element.meltingPointC, units.temperature) },
    { label: 'Điểm sôi', value: formatTemperature(element.boilingPointC, units.temperature) },
    {
      label: 'Bán kính nguyên tử',
      value: element.atomicRadiusPm !== null ? `${element.atomicRadiusPm} pm` : 'Chưa xác định',
    },
    { label: 'Khối lượng riêng', value: formatDensity(element.densityGCm3, units.density) },
    {
      label: 'Nhiệt dung riêng',
      value:
        element.specificHeatJGK !== null ? `${element.specificHeatJGK} J/(g·K)` : 'Chưa xác định',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="element-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-pop w-full max-w-5xl max-h-[92vh] bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Top Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 bg-[#FAFBFD]">
          <div className="flex items-center gap-4 min-w-0">
            <div
              className={`w-14 h-14 rounded-2xl border flex flex-col items-center justify-center shrink-0 ${badgeTone}`}
            >
              <span className="text-[11px] font-mono font-bold leading-none">{element.number}</span>
              <span className="font-display font-extrabold text-2xl leading-tight">
                {element.symbol}
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>{element.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Nhóm {element.group}</span>
                <span aria-hidden="true">·</span>
                <span>Chu kì {element.period}</span>
                <span aria-hidden="true">·</span>
                <span>Khối {element.block}</span>
              </div>
              <h2
                id="element-modal-title"
                className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 truncate"
              >
                {element.viName}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={!prevEl}
              onClick={() => prevEl && onSelectElement(prevEl)}
              aria-label="Nguyên tố trước"
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!nextEl}
              onClick={() => nextEl && onSelectElement(nextEl)}
              aria-label="Nguyên tố tiếp theo"
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng chi tiết nguyên tố"
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto pastel-scroll p-6 space-y-6">
          {/* Row 1: Visual Models (Bohr, Orbital, Material Specimen) + Electron & Ion summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Visual Panel */}
            <div className="lg:col-span-5 rounded-2xl bg-[#FAFBFD] border border-slate-200/80 p-4 flex flex-col justify-between">
              <div className="flex items-center gap-1 p-1 bg-slate-200/60 rounded-xl mb-4">
                {(
                  [
                    { id: 'bohr', label: 'Cấu trúc Bohr' },
                    { id: 'orbital', label: 'Obitan minh họa' },
                    { id: 'material', label: 'Vật minh họa' },
                  ] as Array<{ id: VisualTab; label: string }>
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setVisualTab(t.id)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                      visualTab === t.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="my-auto py-2 flex items-center justify-center min-h-[240px]">
                {visualTab === 'bohr' && <BohrStructureSVG element={element} />}
                {visualTab === 'orbital' && <OrbitalDiagramSVG element={element} />}
                {visualTab === 'material' && <MaterialSpecimenSVG element={element} />}
              </div>
            </div>

            {/* Electron Config + Common Ions + Particle counts */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="rounded-2xl bg-sky-50/70 border border-sky-200/80 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
                  <Atom className="w-4 h-4" />
                  <span>Cấu hình electron &amp; Ion phổ biến</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-500">Cấu hình đầy đủ</p>
                    <p className="font-mono font-semibold text-sm text-slate-900 mt-0.5 break-words">
                      {element.electronConfig}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Viết gọn &amp; Hóa trị</p>
                    <p className="font-mono font-semibold text-sm text-slate-900 mt-0.5">
                      {element.shortConfig}
                    </p>
                  </div>
                </div>
                <div className="pt-2 border-t border-sky-200/60 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs text-slate-500">Ion phổ biến: </span>
                    <span className="font-mono font-bold text-sm text-sky-900">
                      {element.commonIons.join(', ')}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-slate-700 tabular-nums">
                    p = <strong>{element.protons}</strong> · e = <strong>{element.electrons}</strong>{' '}
                    · n = <strong>{element.neutrons}</strong>
                  </div>
                </div>
              </div>

              {/* Discovery History */}
              <div className="rounded-2xl bg-[#FFFDF7] border border-amber-200/70 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
                  <History className="w-4 h-4" />
                  <span>Lịch sử phát hiện &amp; Tên gọi</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-xs text-slate-500">Năm phát hiện</p>
                    <p className="font-semibold text-slate-900 mt-0.5">{element.discoveryYear}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Được phát hiện bởi</p>
                    <p className="font-semibold text-slate-900 mt-0.5">{element.discoveredBy}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Được đặt tên bởi</p>
                    <p className="font-semibold text-slate-900 mt-0.5">{element.namedBy}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Complete Atomic & Physical Properties Grid */}
          <div>
            <div className="flex items-center gap-2 text-sm font-display font-bold text-slate-900 mb-3">
              <Layers className="w-4 h-4 text-sky-600" />
              <span>Thông số nguyên tử &amp; Tính chất vật lý chi tiết</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {physicalMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-slate-50/80 border border-slate-200/70 px-3.5 py-2.5"
                >
                  <p className="text-[11px] text-slate-500">{m.label}</p>
                  <p className="font-mono font-semibold text-sm text-slate-900 tabular-nums mt-0.5">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Row 3: STSE Context, Applications & Hazard Warning */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200/80 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                <Globe className="w-4 h-4" />
                <span>Bối cảnh STSE</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{element.stseContext}</p>
            </div>

            <div className="rounded-2xl bg-indigo-50/60 border border-indigo-200/80 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-800">
                <FlaskConical className="w-4 h-4" />
                <span>Ứng dụng phổ biến</span>
              </div>
              <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-4">
                {element.applications.map((app, idx) => (
                  <li key={idx}>{app}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-rose-50/75 border border-rose-200/80 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-800">
                <ShieldAlert className="w-4 h-4" />
                <span>Cảnh báo nguy hiểm</span>
              </div>
              <div className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed">
                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                <p>{element.hazardWarning}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
