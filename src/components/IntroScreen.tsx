import { ArrowRight, Atom, BookOpen, FlaskConical, SlidersHorizontal } from 'lucide-react';

interface IntroScreenProps {
  onStart: () => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-[#F8FBFF] via-[#FFF9F6] to-[#F3FBF7] flex flex-col justify-between px-6 py-8 md:px-12 md:py-10">
      {/* Soft pastel ambient shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-sky-200/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-rose-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-amber-100/50 blur-3xl"
      />

      {/* Minimal top bar */}
      <header className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-700 shadow-xs">
            <Atom className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-slate-800">
            Tổ 1
          </span>
        </div>
        <span className="text-sm font-medium text-slate-500">
          Hóa học tương tác GDPT 2018
        </span>
      </header>

      {/* Main Intro Content */}
      <main className="relative z-10 max-w-6xl w-full mx-auto my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6 animate-fade-slide">
          <p className="text-sm font-semibold text-sky-700 tracking-wide">
            Danh mục khởi đầu · Giới thiệu sản phẩm
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-slate-900 leading-[1.12] tracking-tight [text-wrap:balance]">
            Khám phá thế giới{' '}
            <span className="text-sky-600">Bảng Tuần Hoàn</span>{' '}
            sống động &amp; trực quan
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Nền tảng học tập và tra cứu hóa học toàn diện theo chuẩn sách giáo khoa mới:
            tương tác 118 nguyên tố kèm mô hình Bohr &amp; Obitan, kho Ion phân nhóm,
            công cụ cân bằng phương trình, phòng thí nghiệm ảo và tạo phiếu bài tập Hóa 10, 11, 12.
          </p>

          {/* Founder Attribution Card */}
          <div className="inline-flex items-center gap-4 px-5 py-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-slate-200/80 shadow-xs">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-100 to-emerald-100 border border-sky-200/70 flex items-center justify-center font-display font-bold text-sky-800">
              NS
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Người sáng lập sản phẩm</p>
              <p className="font-display font-bold text-base text-slate-900">
                Nguyễn Văn Sơn
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-sky-600 hover:bg-sky-700 active:scale-[0.99] text-white font-display font-bold text-base shadow-md shadow-sky-200 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>Bắt đầu</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <span className="text-sm text-slate-500">
              5 phân khu tương tác · Không cần đăng nhập
            </span>
          </div>
        </div>

        {/* Visual Showcase Cards */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 animate-fade-slide">
          <div className="col-span-2 p-6 rounded-3xl bg-white/90 border border-sky-100 shadow-sm flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Chuẩn hóa dữ liệu</p>
              <h2 className="font-display font-bold text-xl text-slate-900 mt-1">
                118 Nguyên tố chi tiết
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Cấu hình e, Bohr, Obitan, STSE, lịch sử phát hiện &amp; an toàn.
              </p>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-sky-50 border border-sky-200 flex flex-col items-center justify-center shrink-0">
              <span className="text-[11px] font-mono text-sky-600 font-semibold">26</span>
              <span className="font-display font-extrabold text-2xl text-slate-900 leading-none">
                Fe
              </span>
              <span className="text-[10px] text-slate-500 mt-0.5">55.845</span>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-[#FFF4F6] border border-rose-200/70 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-white/90 flex items-center justify-center text-rose-500">
              <FlaskConical className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-base text-slate-900">
              Công cụ &amp; Lab ảo
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cân bằng phương trình, tính M, bảng tính tan và nghiêng cốc thí nghiệm.
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-[#F4FBF6] border border-emerald-200/70 shadow-xs space-y-2">
            <div className="w-9 h-9 rounded-xl bg-white/90 flex items-center justify-center text-emerald-600">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold text-base text-slate-900">
              Hóa học 10 · 11 · 12
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tạo phiếu bài tập, chấm điểm tự động, nhắc lỗi sai &amp; xuất PDF.
            </p>
          </div>

          <div className="col-span-2 p-4 rounded-2xl bg-[#FFFBEB] border border-amber-200/70 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-amber-600 shrink-0">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Tùy chỉnh đơn vị đo (°C/°F/K, g/cm³/kg/m³/lb/ft³, kJ/mol/eV) đồng bộ toàn trang.
            </p>
          </div>
        </div>
      </main>

      <footer className="relative z-10 max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pt-4 border-t border-slate-200/60">
        <span>© 2026 Tổ 1 · Sáng lập bởi Nguyễn Văn Sơn</span>
        <span>Phong cách học tập trực quan &amp; hiện đại</span>
      </footer>
    </div>
  );
}
