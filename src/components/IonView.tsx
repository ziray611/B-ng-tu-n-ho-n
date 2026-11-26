import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ION_CATEGORIES, IONS } from '../data/ions';
import type { IonCategory } from '../types/chemistry';

type ChargeFilter = 'all' | 'cation' | 'anion';

export function IonView() {
  const [activeCategory, setActiveCategory] = useState<IonCategory>('don-nguyen-tu');
  const [chargeFilter, setChargeFilter] = useState<ChargeFilter>('all');
  const [search, setSearch] = useState('');

  const filteredIons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return IONS.filter((ion) => {
      if (ion.category !== activeCategory) return false;
      if (chargeFilter === 'cation' && ion.charge <= 0) return false;
      if (chargeFilter === 'anion' && ion.charge >= 0) return false;
      if (!q) return true;
      return (
        ion.formula.toLowerCase().includes(q) ||
        ion.nameVi.toLowerCase().includes(q) ||
        ion.nameIupac.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, chargeFilter, search]);

  const currentCatInfo = ION_CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <section className="space-y-5">
      {/* Header & Category Tabs */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
              Thư viện Ion Hóa Học
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Phân loại đầy đủ Cation &amp; Anion kèm màu sắc dung dịch, dấu hiệu nhận biết và ứng dụng.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm công thức hoặc tên ion..."
                aria-label="Tìm kiếm ion"
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:bg-white focus:border-sky-400"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Xóa tìm kiếm ion"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'cation', label: 'Cation (+)' },
                  { id: 'anion', label: 'Anion (-)' },
                ] as Array<{ id: ChargeFilter; label: string }>
              ).map((cf) => (
                <button
                  key={cf.id}
                  type="button"
                  onClick={() => setChargeFilter(cf.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    chargeFilter === cf.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cf.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Requested Ion Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {ION_CATEGORIES.map((cat) => {
            const active = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-sky-50/90 border-sky-300 shadow-xs'
                    : 'bg-[#FAFBFD] border-slate-200/80 hover:bg-slate-50'
                }`}
              >
                <div className="font-display font-bold text-sm text-slate-900">{cat.label}</div>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ion Cards Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display font-bold text-lg text-slate-800">{currentCatInfo.label}</h2>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Hiển thị {filteredIons.length} ion
          </span>
        </div>

        {filteredIons.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center text-sm text-slate-500">
            Không tìm thấy ion phù hợp với bộ lọc hiện tại.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredIons.map((ion) => {
              const isCation = ion.charge > 0;
              return (
                <article
                  key={ion.id}
                  className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`min-w-[60px] h-14 px-2.5 rounded-2xl border flex items-center justify-center font-mono font-bold text-lg shrink-0 ${
                          isCation
                            ? 'bg-sky-50 border-sky-200 text-sky-900'
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                        }`}
                      >
                        {ion.formula}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-base text-slate-900 truncate">
                          {ion.nameVi}
                        </h3>
                        <p className="text-xs text-slate-500 truncate">
                          {ion.nameIupac} · {isCation ? `Cation (+${ion.charge})` : `Anion (${ion.charge})`}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-600 shrink-0">
                      {ion.molarMass.toFixed(2)} g/mol
                    </span>
                  </div>

                  <div className="space-y-2 text-xs text-slate-700 leading-relaxed pt-3 border-t border-slate-100">
                    <div>
                      <span className="font-semibold text-slate-900">Màu dung dịch: </span>
                      <span>{ion.colorInSolution}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Đặc điểm: </span>
                      <span>{ion.geometryOrNote}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Nhận biết: </span>
                      <span>{ion.identification}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900">Ứng dụng: </span>
                      <span>{ion.applications}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
