import { useState } from 'react';
import { Beaker, Calculator, Grid3X3, Scale } from 'lucide-react';
import {
  SOLUBILITY_ANIONS,
  SOLUBILITY_CATIONS,
  SOLUBILITY_MATRIX,
  SOLUBILITY_RULES,
  type SolubilityCell,
} from '../data/ions';
import {
  balanceEquation,
  calculateMolarMass,
  type BalancedEquationResult,
  type MolarMassResult,
} from '../utils/chemistryEngine';
import { VirtualBeakerLab } from './VirtualBeakerLab';

type ToolTab = 'balancer' | 'molar' | 'solubility' | 'lab';

const SAMPLE_EQUATIONS = [
  'Fe + O2 -> Fe2O3',
  'KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O',
  'Cu + HNO3 -> Cu(NO3)2 + NO + H2O',
  'FeS2 + O2 -> Fe2O3 + SO2',
  'Al + NaOH + H2O -> NaAlO2 + H2',
];

const SAMPLE_FORMULAS = ['H2O', 'H2SO4', 'CuSO4.5H2O', 'Ca3(PO4)2', 'K4[Fe(CN)6]', 'C6H12O6'];

export function ToolsView() {
  const [activeTool, setActiveTool] = useState<ToolTab>('balancer');

  // Equation Balancer state
  const [eqInput, setEqInput] = useState('KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O');
  const [eqResult, setEqResult] = useState<BalancedEquationResult | null>(() =>
    balanceEquation('KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O')
  );
  const [eqError, setEqError] = useState<string | null>(null);

  // Molar Mass state
  const [formulaInput, setFormulaInput] = useState('CuSO4.5H2O');
  const [molarResult, setMolarResult] = useState<MolarMassResult | null>(() =>
    calculateMolarMass('CuSO4.5H2O')
  );
  const [molarError, setMolarError] = useState<string | null>(null);

  // Solubility selected cell
  const [selectedPair, setSelectedPair] = useState<{
    cation: string;
    anion: string;
    cell: SolubilityCell;
  } | null>({
    cation: 'Ba²⁺',
    anion: 'SO₄²⁻',
    cell: SOLUBILITY_MATRIX['Ba²⁺']['SO₄²⁻'],
  });

  const handleBalance = (raw?: string) => {
    const target = raw ?? eqInput;
    if (raw !== undefined) setEqInput(raw);
    try {
      const res = balanceEquation(target);
      setEqResult(res);
      setEqError(null);
    } catch (err) {
      setEqError(err instanceof Error ? err.message : 'Không thể cân bằng phương trình này.');
      setEqResult(null);
    }
  };

  const handleCalculateMolar = (raw?: string) => {
    const target = raw ?? formulaInput;
    if (raw !== undefined) setFormulaInput(raw);
    try {
      const res = calculateMolarMass(target);
      setMolarResult(res);
      setMolarError(null);
    } catch (err) {
      setMolarError(err instanceof Error ? err.message : 'Công thức hóa học không hợp lệ.');
      setMolarResult(null);
    }
  };

  const maxCoeff = eqResult
    ? Math.max(...[...eqResult.reactants, ...eqResult.products].map((s) => s.coefficient))
    : 1;

  return (
    <section className="space-y-5">
      {/* Tool Header & 4 Sub-tabs */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
            Công cụ Hóa Học Tương Tác
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Hỗ trợ tính toán chính xác, cân bằng phản ứng phức tạp, tra cứu độ tan và thí nghiệm trực quan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(
            [
              {
                id: 'balancer',
                label: 'Cân bằng phương trình',
                desc: 'Tự động cân bằng & tỷ lệ mol',
                icon: Scale,
                tone: 'bg-sky-50 border-sky-300 text-sky-900',
              },
              {
                id: 'molar',
                label: 'Khối lượng mol',
                desc: 'Phân tích % khối lượng nguyên tố',
                icon: Calculator,
                tone: 'bg-emerald-50 border-emerald-300 text-emerald-900',
              },
              {
                id: 'solubility',
                label: 'Bảng tính tan',
                desc: 'Tra cứu độ tan & quy tắc ion',
                icon: Grid3X3,
                tone: 'bg-amber-50 border-amber-300 text-amber-900',
              },
              {
                id: 'lab',
                label: 'Phòng thí nghiệm ảo',
                desc: 'Nghiêng cốc & tương tác hạt nước',
                icon: Beaker,
                tone: 'bg-rose-50 border-rose-300 text-rose-900',
              },
            ] as const
          ).map((tool) => {
            const Icon = tool.icon;
            const active = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTool(tool.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                  active
                    ? `${tool.tone} shadow-xs`
                    : 'bg-[#FAFBFD] border-slate-200/80 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="p-2 rounded-xl bg-white/90 border border-slate-200/60 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm">{tool.label}</div>
                  <div className="text-xs opacity-80 mt-0.5">{tool.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Equation Balancer */}
      {activeTool === 'balancer' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleBalance();
            }}
            className="space-y-3"
          >
            <label htmlFor="eq-input" className="block text-sm font-semibold text-slate-800">
              Nhập phương trình hóa học (dùng <code className="font-mono">-&gt;</code> hoặc{' '}
              <code className="font-mono">=</code> giữa hai vế):
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="eq-input"
                type="text"
                value={eqInput}
                onChange={(e) => setEqInput(e.target.value)}
                placeholder="VD: KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O"
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-400"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Cân bằng ngay
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-500">Mẫu nhanh:</span>
              {SAMPLE_EQUATIONS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleBalance(sample)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-50 hover:text-sky-800 text-[11px] font-mono text-slate-700 transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </form>

          {eqError && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
              {eqError}
            </div>
          )}

          {eqResult && (
            <div className="space-y-5">
              {/* Balanced Output Banner */}
              <div className="p-5 rounded-2xl bg-sky-50/70 border border-sky-200/80">
                <p className="text-xs font-semibold text-sky-800 mb-2">
                  Phương trình đã cân bằng
                </p>
                <div className="flex flex-wrap items-center gap-2 font-mono text-lg sm:text-xl font-bold text-slate-900">
                  {eqResult.reactants.map((r, idx) => (
                    <span key={`r-${idx}`} className="inline-flex items-baseline gap-1">
                      {idx > 0 && <span className="text-slate-400 mx-1">+</span>}
                      {r.coefficient > 1 && (
                        <span className="px-2 py-0.5 rounded-lg bg-sky-600 text-white text-base tabular-nums">
                          {r.coefficient}
                        </span>
                      )}
                      <span>{r.formula}</span>
                    </span>
                  ))}
                  <span className="text-sky-600 mx-2">→</span>
                  {eqResult.products.map((p, idx) => (
                    <span key={`p-${idx}`} className="inline-flex items-baseline gap-1">
                      {idx > 0 && <span className="text-slate-400 mx-1">+</span>}
                      {p.coefficient > 1 && (
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-600 text-white text-base tabular-nums">
                          {p.coefficient}
                        </span>
                      )}
                      <span>{p.formula}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Visual Mole Ratio Bars + Atom Conservation Table */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 rounded-2xl bg-[#FAFBFD] border border-slate-200/80 p-4 space-y-3">
                  <h3 className="font-display font-bold text-sm text-slate-900">
                    Phản hồi trực quan tỷ lệ số mol
                  </h3>
                  <div className="space-y-2.5">
                    {[...eqResult.reactants, ...eqResult.products].map((sp, idx) => {
                      const pct = Math.max(12, Math.round((sp.coefficient / maxCoeff) * 100));
                      const isReactant = sp.side === 'reactant';
                      return (
                        <div key={`${sp.formula}-${idx}`} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-bold text-slate-800">
                              {sp.formula}{' '}
                              <span className="font-sans font-normal text-slate-500">
                                ({isReactant ? 'Tham gia' : 'Sản phẩm'})
                              </span>
                            </span>
                            <span className="font-mono font-semibold tabular-nums text-slate-700">
                              {sp.coefficient} mol
                            </span>
                          </div>
                          <div className="h-3 w-full rounded-full bg-slate-200/70 overflow-hidden">
                            <div
                              style={{ width: `${pct}%` }}
                              className={`h-full rounded-full transition-all duration-300 ${
                                isReactant ? 'bg-sky-500' : 'bg-emerald-500'
                              }`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl bg-[#FAFBFD] border border-slate-200/80 p-4 space-y-3">
                  <h3 className="font-display font-bold text-sm text-slate-900">
                    Kiểm chứng bảo toàn nguyên tố
                  </h3>
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="text-slate-500 border-b border-slate-200">
                        <th className="py-1.5 text-left font-medium">Nguyên tố</th>
                        <th className="py-1.5 text-right font-medium">Vế trái</th>
                        <th className="py-1.5 text-right font-medium">Vế phải</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                      {Object.entries(eqResult.atomCheck).map(([el, counts]) => (
                        <tr key={el}>
                          <td className="py-1.5 font-bold text-slate-800">{el}</td>
                          <td className="py-1.5 text-right text-slate-700">{counts.left}</td>
                          <td className="py-1.5 text-right text-emerald-700 font-semibold">
                            {counts.right}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. Molar Mass Calculator */}
      {activeTool === 'molar' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCalculateMolar();
            }}
            className="space-y-3"
          >
            <label htmlFor="molar-input" className="block text-sm font-semibold text-slate-800">
              Nhập công thức hóa học (hỗ trợ ngoặc <code className="font-mono">()</code>,{' '}
              <code className="font-mono">[]</code> và tinh thể ngậm nước{' '}
              <code className="font-mono">.5H2O</code>):
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="molar-input"
                type="text"
                value={formulaInput}
                onChange={(e) => {
                  setFormulaInput(e.target.value);
                  try {
                    const res = calculateMolarMass(e.target.value);
                    setMolarResult(res);
                    setMolarError(null);
                  } catch {
                    // Wait for explicit submit or complete typing before showing error
                  }
                }}
                placeholder="VD: CuSO4.5H2O hoặc Ca3(PO4)2"
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-emerald-400"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Tính khối lượng mol
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-500">Công thức mẫu:</span>
              {SAMPLE_FORMULAS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleCalculateMolar(sample)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-[11px] font-mono text-slate-700 transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          </form>

          {molarError && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-sm text-rose-800">
              {molarError}
            </div>
          )}

          {molarResult && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-800">
                    Khối lượng mol phân tử ({molarResult.formula})
                  </p>
                  <p className="font-mono font-extrabold text-3xl text-slate-900 tabular-nums mt-1">
                    {molarResult.totalMass.toFixed(3).replace(/\.?0+$/, '')}{' '}
                    <span className="text-base font-normal text-slate-600">g/mol</span>
                  </p>
                </div>

                {/* Stacked composition bar */}
                <div className="w-full sm:w-80 space-y-1.5">
                  <div className="text-xs font-medium text-slate-600">
                    Tỷ lệ phần trăm khối lượng (%m)
                  </div>
                  <div className="h-4 w-full rounded-full overflow-hidden flex bg-slate-200">
                    {molarResult.breakdown.map((item, idx) => {
                      const colors = [
                        'bg-sky-500',
                        'bg-emerald-500',
                        'bg-amber-400',
                        'bg-rose-400',
                        'bg-violet-400',
                      ];
                      return (
                        <div
                          key={item.symbol}
                          style={{ width: `${item.percentage}%` }}
                          title={`${item.symbol}: ${item.percentage.toFixed(2)}%`}
                          className={`${colors[idx % colors.length]} h-full`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-xs text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 text-left font-semibold">Nguyên tố</th>
                      <th className="py-3 px-4 text-right font-semibold">Số nguyên tử</th>
                      <th className="py-3 px-4 text-right font-semibold">Nguyên tử khối (u)</th>
                      <th className="py-3 px-4 text-right font-semibold">Tổng khối lượng (g/mol)</th>
                      <th className="py-3 px-4 text-right font-semibold">Thành phần (%m)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                    {molarResult.breakdown.map((item) => (
                      <tr key={item.symbol} className="hover:bg-slate-50/70">
                        <td className="py-3 px-4 font-sans">
                          <span className="font-display font-bold text-slate-900">{item.symbol}</span>
                          <span className="text-xs text-slate-500 ml-2">{item.name}</span>
                        </td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.count}</td>
                        <td className="py-3 px-4 text-right text-slate-700">{item.atomicMass}</td>
                        <td className="py-3 px-4 text-right font-semibold text-slate-900">
                          {item.subtotalMass.toFixed(3)}
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-emerald-700">
                          {item.percentage.toFixed(2)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Solubility Table */}
      {activeTool === 'solubility' && (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">
                Bảng tính tan tương tác của muối &amp; hiđroxit
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Nhấp vào từng ô giao điểm Cation × Anion để xem trạng thái và màu sắc kết tủa đặc trưng.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-emerald-800">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center">
                  T
                </span>
                Tan tốt
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <span className="w-6 h-6 rounded-lg bg-amber-100 border border-amber-200 flex items-center justify-center">
                  I
                </span>
                Ít tan
              </span>
              <span className="inline-flex items-center gap-1.5 text-rose-800">
                <span className="w-6 h-6 rounded-lg bg-rose-100 border border-rose-200 flex items-center justify-center">
                  K
                </span>
                Không tan (Kết tủa)
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-600">
                <span className="w-6 h-6 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center">
                  -
                </span>
                Không tồn tại / Thủy phân
              </span>
            </div>
          </div>

          {selectedPair && (
            <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  style={{ backgroundColor: selectedPair.cell.color || '#E0F2FE' }}
                  className="w-10 h-10 rounded-xl border border-slate-300 shrink-0"
                />
                <div>
                  <div className="font-mono font-bold text-sm text-slate-900">
                    Cặp ion: {selectedPair.cation} + {selectedPair.anion}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Trạng thái:{' '}
                    <strong>
                      {selectedPair.cell.code === 'T'
                        ? 'Tan tốt trong nước'
                        : selectedPair.cell.code === 'I'
                          ? 'Ít tan'
                          : selectedPair.cell.code === 'K'
                            ? 'Không tan (Kết tủa)'
                            : 'Không tồn tại hoặc bị thủy phân'}
                    </strong>
                    {selectedPair.cell.note ? ` · ${selectedPair.cell.note}` : ''}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="overflow-x-auto pastel-scroll">
            <table className="w-full min-w-[760px] border-separate border-spacing-1 text-center text-xs">
              <thead>
                <tr>
                  <th className="p-2 rounded-xl bg-slate-100 text-slate-700 font-display font-bold">
                    Cation \ Anion
                  </th>
                  {SOLUBILITY_ANIONS.map((anion) => (
                    <th
                      key={anion}
                      className="p-2 rounded-xl bg-rose-50/80 text-rose-900 font-mono font-bold"
                    >
                      {anion}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SOLUBILITY_CATIONS.map((cation) => (
                  <tr key={cation}>
                    <th className="p-2 rounded-xl bg-sky-50/80 text-sky-900 font-mono font-bold">
                      {cation}
                    </th>
                    {SOLUBILITY_ANIONS.map((anion) => {
                      const cell = SOLUBILITY_MATRIX[cation][anion];
                      const tone =
                        cell.code === 'T'
                          ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200/70'
                          : cell.code === 'I'
                            ? 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200/70'
                            : cell.code === 'K'
                              ? 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-200/70'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200';
                      const isSel =
                        selectedPair?.cation === cation && selectedPair?.anion === anion;
                      return (
                        <td key={`${cation}-${anion}`}>
                          <button
                            type="button"
                            onClick={() => setSelectedPair({ cation, anion, cell })}
                            className={`w-full py-2 rounded-xl border font-mono font-bold transition-all cursor-pointer ${tone} ${
                              isSel ? 'ring-2 ring-sky-500' : ''
                            }`}
                          >
                            {cell.code}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="font-display font-bold text-sm text-slate-900 mb-3">
              Quy tắc ghi nhớ nhanh độ tan
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {SOLUBILITY_RULES.map((rule) => (
                <div
                  key={rule.title}
                  className="p-3.5 rounded-2xl bg-[#FAFBFD] border border-slate-200/80 space-y-1"
                >
                  <div className="font-display font-bold text-xs text-slate-900">{rule.title}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{rule.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Virtual Beaker Lab */}
      {activeTool === 'lab' && <VirtualBeakerLab />}
    </section>
  );
}
