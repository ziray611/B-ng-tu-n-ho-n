import { useState, type FormEvent } from 'react';
import { CheckCircle2, Download, Mail, Send, SlidersHorizontal } from 'lucide-react';
import type { DensityUnit, EnergyUnit, TemperatureUnit, UnitSettings } from '../types/chemistry';

interface SettingsViewProps {
  units: UnitSettings;
  onUpdateUnits: (next: UnitSettings) => void;
}

interface FeedbackReceipt {
  id: string;
  sender: string;
  message: string;
  sentAt: string;
  gmailUrl: string;
  mailtoUrl: string;
}

const TARGET_EMAIL = 'to1thpthoangdieu10@gmail.com';

export function SettingsView({ units, onUpdateUnits }: SettingsViewProps) {
  const [senderName, setSenderName] = useState('');
  const [proposal, setProposal] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipts, setReceipts] = useState<FeedbackReceipt[]>(() => {
    try {
      const saved = localStorage.getItem('zperiod_feedback_history');
      return saved ? (JSON.parse(saved) as FeedbackReceipt[]) : [];
    } catch {
      return [];
    }
  });

  const handleSubmitFeedback = (e: FormEvent) => {
    e.preventDefault();
    const cleanMsg = proposal.trim();
    if (!cleanMsg) {
      setFormError('Vui lòng nhập nội dung đề xuất hoặc góp ý trước khi gửi.');
      return;
    }
    setFormError(null);

    const sender = senderName.trim() || 'Người dùng Tổ 1';
    const subject = `[Tổ 1] Đóng góp ý kiến từ ${sender}`;
    const body = `Người gửi: ${sender}\n\nNội dung đề xuất:\n${cleanMsg}`;
    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(TARGET_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const newReceipt: FeedbackReceipt = {
      id: `${Date.now()}`,
      sender,
      message: cleanMsg,
      sentAt: new Date().toLocaleString('vi-VN'),
      gmailUrl,
      mailtoUrl,
    };

    const nextList = [newReceipt, ...receipts].slice(0, 5);
    setReceipts(nextList);
    try {
      localStorage.setItem('zperiod_feedback_history', JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }

    setProposal('');

    // Trigger default mail handler cleanly via temporary anchor click
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs">
        <h1 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
          Cài đặt hệ thống &amp; Đóng góp ý kiến
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Tùy chỉnh đơn vị đo lường áp dụng đồng bộ trên toàn bộ Bảng tuần hoàn và gửi đề xuất trực tiếp tới đội ngũ phát triển.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Global Unit Settings + Standalone HTML */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-700">
              <SlidersHorizontal className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">Đơn vị toàn bộ</h2>
              <p className="text-xs text-slate-500">Thay đổi có hiệu lực ngay lập tức</p>
            </div>
          </div>

          {/* Temperature */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-800">
              Nhiệt độ (Điểm nóng chảy, Điểm sôi)
            </label>
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100">
              {(
                [
                  { id: 'C', label: 'Độ C (°C)' },
                  { id: 'F', label: 'Độ F (°F)' },
                  { id: 'K', label: 'Kelvin (K)' },
                ] as Array<{ id: TemperatureUnit; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateUnits({ ...units, temperature: opt.id })}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    units.temperature === opt.id
                      ? 'bg-white text-sky-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Density */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-800">
              Khối lượng riêng
            </label>
            <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100">
              {(
                [
                  { id: 'g/cm3', label: 'g/cm³' },
                  { id: 'kg/m3', label: 'kg/m³' },
                  { id: 'lb/ft3', label: 'lb/ft³' },
                ] as Array<{ id: DensityUnit; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateUnits({ ...units, density: opt.id })}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    units.density === opt.id
                      ? 'bg-white text-emerald-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Energy */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-800">
              Năng lượng (Năng lượng ion hóa thứ nhất)
            </label>
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100">
              {(
                [
                  { id: 'kJ/mol', label: 'kJ/mol' },
                  { id: 'eV', label: 'eV' },
                ] as Array<{ id: EnergyUnit; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateUnits({ ...units, energy: opt.id })}
                  className={`py-2.5 px-3 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    units.energy === opt.id
                      ? 'bg-white text-amber-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          </div>

          {/* Standalone HTML Offline Runner Card */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display font-bold text-base text-slate-900">
                Chương trình HTML chạy độc lập
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                {typeof window !== 'undefined' && window.location.protocol === 'file:'
                  ? 'Bạn đang chạy trực tiếp bằng tệp HTML độc lập (ngoại tuyến, không cần máy chủ).'
                  : 'Tải về một tệp .html duy nhất để mở trực tiếp bằng trình duyệt mà không cần mạng hay cài đặt.'}
              </p>
            </div>
            {!(typeof window !== 'undefined' && window.location.protocol === 'file:') && (
              <a
                href="/To1-BangTuanHoan.html"
                download="To1-BangTuanHoan.html"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-display font-bold text-xs whitespace-nowrap shrink-0 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Tải tệp HTML</span>
              </a>
            )}
          </div>
        </div>

        {/* Feedback Form */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">Đóng góp ý kiến</h2>
              <p className="text-xs text-slate-500">
                Gửi thẳng về Gmail: <span className="font-mono text-slate-700">{TARGET_EMAIL}</span>
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmitFeedback} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="feedback-sender" className="block text-xs font-semibold text-slate-700">
                Tên hoặc email của bạn (tùy chọn)
              </label>
              <input
                id="feedback-sender"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="VD: Nguyễn Minh Anh — Lớp 10A1"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-400"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="feedback-body" className="block text-xs font-semibold text-slate-700">
                Nhập đề xuất của bạn
              </label>
              <textarea
                id="feedback-body"
                rows={4}
                value={proposal}
                onChange={(e) => {
                  setProposal(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="Chia sẻ ý kiến cải thiện bảng tuần hoàn, tính năng mới hoặc báo lỗi nội dung..."
                className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-sky-400"
              />
              {formError && <p className="text-xs font-medium text-rose-600">{formError}</p>}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-sm shadow-xs transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Gửi đến {TARGET_EMAIL}</span>
            </button>
          </form>

          {receipts.length > 0 && (
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <p className="text-xs font-semibold text-slate-700">
                Ý kiến vừa tạo để gửi tới {TARGET_EMAIL}:
              </p>
              {receipts.slice(0, 2).map((r) => (
                <div
                  key={r.id}
                  className="p-3.5 rounded-2xl bg-emerald-50/75 border border-emerald-200 text-xs space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-emerald-900 font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Đã sẵn sàng gửi tới {TARGET_EMAIL}
                    </span>
                    <span className="text-[11px] font-normal text-slate-500">{r.sentAt}</span>
                  </div>
                  <p className="text-slate-700 line-clamp-2">{r.message}</p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={r.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-sky-700 hover:underline"
                    >
                      Mở Gmail Web để gửi ngay →
                    </a>
                    <a
                      href={r.mailtoUrl}
                      className="font-semibold text-slate-700 hover:underline"
                    >
                      Mở ứng dụng Mail mặc định →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
