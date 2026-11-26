import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileDown,
  FileSpreadsheet,
  RotateCcw,
} from 'lucide-react';
import { STUDY_CURRICULUM } from '../data/curriculum';
import type { StudyGrade, StudyLesson } from '../types/chemistry';
import { gradeWorksheet, type WorksheetGradeReport } from '../utils/chemistryEngine';

type QuestionMode = 'all' | 'mcq' | 'essay';

export function StudyZoneView() {
  const [selectedGrade, setSelectedGrade] = useState<StudyGrade>(10);
  const lessonsForGrade = useMemo(
    () => STUDY_CURRICULUM.filter((l) => l.grade === selectedGrade),
    [selectedGrade]
  );

  const [selectedLessonId, setSelectedLessonId] = useState<string>(lessonsForGrade[0].id);
  const activeLesson: StudyLesson =
    lessonsForGrade.find((l) => l.id === selectedLessonId) ?? lessonsForGrade[0];

  const [worksheetOpen, setWorksheetOpen] = useState(false);
  const [questionMode, setQuestionMode] = useState<QuestionMode>('all');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number | undefined>>({});
  const [essayAnswers, setEssayAnswers] = useState<Record<string, string | undefined>>({});
  const [gradeReport, setGradeReport] = useState<WorksheetGradeReport | null>(null);

  const handleGradeChange = (grade: StudyGrade) => {
    setSelectedGrade(grade);
    const first = STUDY_CURRICULUM.find((l) => l.grade === grade);
    if (first) setSelectedLessonId(first.id);
    setWorksheetOpen(false);
    setGradeReport(null);
    setMcqAnswers({});
    setEssayAnswers({});
  };

  const handleLessonSelect = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setWorksheetOpen(false);
    setGradeReport(null);
    setMcqAnswers({});
    setEssayAnswers({});
  };

  const worksheetQuestions = useMemo(() => {
    return activeLesson.questions.filter((q) => {
      if (questionMode === 'all') return true;
      return q.type === questionMode;
    });
  }, [activeLesson, questionMode]);

  const handleGenerateWorksheet = () => {
    setWorksheetOpen(true);
    setGradeReport(null);
    setMcqAnswers({});
    setEssayAnswers({});
  };

  const handleSubmitGrading = () => {
    const report = gradeWorksheet(worksheetQuestions, mcqAnswers, essayAnswers);
    setGradeReport(report);
  };

  const handleSavePdf = () => {
    window.print();
  };

  return (
    <section className="space-y-5">
      {/* Grade & Header Selector */}
      <div className="no-print bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
            Khu Học Tập SGK Hóa Học 10 · 11 · 12
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Chọn sách giáo khoa theo lớp, chọn bài học để tạo phiếu bài tập trắc nghiệm &amp; tự luận, chấm điểm và xuất PDF.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-100 shrink-0">
          {([10, 11, 12] as StudyGrade[]).map((grade) => (
            <button
              key={grade}
              type="button"
              onClick={() => handleGradeChange(grade)}
              className={`px-4 py-2 rounded-xl font-display font-bold text-sm transition-all cursor-pointer whitespace-nowrap ${
                selectedGrade === grade
                  ? 'bg-white text-sky-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hóa học {grade}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Lesson Picker (Left) + Lesson Content & Worksheet (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Textbook Lessons List */}
        <aside className="no-print lg:col-span-4 lg:sticky lg:top-20 bg-white rounded-3xl border border-slate-200/80 p-4 shadow-xs space-y-2.5">
          <div className="px-2 pt-1 pb-2 border-b border-slate-100 flex items-center justify-between">
            <span className="font-display font-bold text-sm text-slate-900">
              Danh mục bài học Lớp {selectedGrade}
            </span>
            <span className="text-xs text-slate-500">{lessonsForGrade.length} chuyên đề</span>
          </div>

          <div className="space-y-2">
            {lessonsForGrade.map((lesson) => {
              const active = lesson.id === activeLesson.id;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleLessonSelect(lesson.id)}
                  className={`w-full p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-sky-50/90 border-sky-300 shadow-xs'
                      : 'bg-[#FAFBFD] border-slate-200/70 hover:bg-slate-50'
                  }`}
                >
                  <div className="text-[11px] font-medium text-sky-700">{lesson.chapter}</div>
                  <div className="font-display font-bold text-sm text-slate-900 mt-0.5 leading-snug">
                    {lesson.title}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Lesson Detail + Generated Worksheet */}
        <div className="lg:col-span-8 space-y-5">
          {/* Lesson Summary Card */}
          <div className="print-worksheet bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-sky-700">
                  Hóa học {activeLesson.grade} · {activeLesson.chapter}
                </div>
                <h2 className="font-display font-extrabold text-xl text-slate-900">
                  {activeLesson.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleGenerateWorksheet}
                className="no-print inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-sm shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>Tạo phiếu bài tập</span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAFBFD] border border-slate-200/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <BookOpen className="w-4 h-4 text-sky-600" />
                <span>Kiến thức trọng tâm sách giáo khoa</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{activeLesson.summary}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeLesson.keyFormulas.map((formula) => (
                  <span
                    key={formula}
                    className="px-3 py-1 rounded-xl bg-white border border-slate-200 font-mono text-xs font-semibold text-slate-800"
                  >
                    {formula}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Worksheet Area */}
          {worksheetOpen && (
            <div className="print-worksheet bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-5">
              {/* Worksheet Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="font-display font-extrabold text-lg text-slate-900">
                    Phiếu bài tập: {activeLesson.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Số lượng: {worksheetQuestions.length} câu hỏi · Chọn hình thức làm bài và chấm điểm trực tiếp
                  </p>
                </div>

                <div className="no-print flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                    {(
                      [
                        { id: 'all', label: 'Cả hai' },
                        { id: 'mcq', label: 'Trắc nghiệm' },
                        { id: 'essay', label: 'Tự luận' },
                      ] as Array<{ id: QuestionMode; label: string }>
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setQuestionMode(m.id);
                          setGradeReport(null);
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          questionMode === m.id
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleSavePdf}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>Lưu thành file PDF</span>
                  </button>
                </div>
              </div>

              {/* Graded Result Summary + Wrong Answer Reminder */}
              {gradeReport && (
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-sky-50/80 border border-sky-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-sky-800">Kết quả chấm điểm</p>
                      <p className="font-display font-extrabold text-3xl text-slate-900 tabular-nums mt-0.5">
                        {gradeReport.scoreOutOf10.toFixed(1)} / 10 điểm
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Đúng {gradeReport.correctCount} / {gradeReport.totalQuestions} câu hỏi
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setGradeReport(null);
                        setMcqAnswers({});
                        setEssayAnswers({});
                      }}
                      className="no-print inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Làm lại phiếu</span>
                    </button>
                  </div>

                  {/* Nhắc nhở các câu sai */}
                  {gradeReport.wrongItems.length > 0 ? (
                    <div className="p-5 rounded-2xl bg-rose-50/75 border border-rose-200 space-y-3">
                      <div className="flex items-center gap-2 font-display font-bold text-sm text-rose-900">
                        <AlertCircle className="w-4 h-4 text-rose-600" />
                        <span>
                          Nhắc nhở các câu cần ôn lại ({gradeReport.wrongItems.length} câu chưa chính xác)
                        </span>
                      </div>
                      <ul className="space-y-2.5 text-xs text-slate-700">
                        {gradeReport.wrongItems.map((item, idx) => (
                          <li
                            key={item.question.id}
                            className="p-3 rounded-xl bg-white/90 border border-rose-200/70 space-y-1"
                          >
                            <p className="font-semibold text-slate-900">
                              {idx + 1}. {item.question.prompt}
                            </p>
                            <p className="text-rose-700">
                              Bạn trả lời: <strong>{item.userAnswerLabel}</strong>
                            </p>
                            <p className="text-emerald-800">
                              Đáp án chuẩn: <strong>{item.question.sampleAnswer}</strong>
                            </p>
                            <p className="text-slate-600">
                              Gợi ý ôn tập: {item.question.explanation}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-sm font-semibold text-emerald-900">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>Xuất sắc! Bạn đã hoàn thành chính xác tất cả câu hỏi trong phiếu bài tập này.</span>
                    </div>
                  )}
                </div>
              )}

              {/* Questions List */}
              <div className="space-y-4">
                {worksheetQuestions.map((q, idx) => {
                  const detail = gradeReport?.details.find((d) => d.question.id === q.id);
                  return (
                    <div
                      key={q.id}
                      className={`print-break-inside-avoid p-4 rounded-2xl border space-y-3 ${
                        detail
                          ? detail.isCorrect
                            ? 'bg-emerald-50/40 border-emerald-200'
                            : 'bg-rose-50/40 border-rose-200'
                          : 'bg-[#FAFBFD] border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-semibold text-sm text-slate-900 leading-relaxed">
                          <span className="font-display font-bold text-sky-700 mr-1.5">
                            Câu {idx + 1} ({q.type === 'mcq' ? 'Trắc nghiệm' : 'Tự luận'}):
                          </span>
                          {q.prompt}
                        </p>
                      </div>

                      {q.type === 'mcq' && q.options ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oIdx) => {
                            const selected = mcqAnswers[q.id] === oIdx;
                            const isCorrectOpt = gradeReport && q.correctIndex === oIdx;
                            const isWrongChosen = gradeReport && selected && q.correctIndex !== oIdx;
                            return (
                              <label
                                key={oIdx}
                                className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs sm:text-sm cursor-pointer transition-all ${
                                  isCorrectOpt
                                    ? 'bg-emerald-100/80 border-emerald-400 text-emerald-950 font-semibold'
                                    : isWrongChosen
                                      ? 'bg-rose-100/80 border-rose-400 text-rose-950'
                                      : selected
                                        ? 'bg-sky-50 border-sky-400 text-sky-950 font-medium'
                                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={q.id}
                                  checked={selected}
                                  onChange={() =>
                                    setMcqAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                                  }
                                  className="accent-sky-600"
                                />
                                <span>
                                  <strong className="mr-1">
                                    {String.fromCharCode(65 + oIdx)}.{' '}
                                  </strong>
                                  {opt}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <textarea
                            rows={3}
                            value={essayAnswers[q.id] ?? ''}
                            onChange={(e) =>
                              setEssayAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                            }
                            placeholder="Nhập câu trả lời tự luận, công thức hoặc kết quả tính toán của bạn..."
                            aria-label={`Trả lời tự luận câu ${idx + 1}`}
                            className="w-full p-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:border-sky-400"
                          />
                        </div>
                      )}

                      {detail && (
                        <div className="pt-2 border-t border-slate-200/70 text-xs text-slate-700 space-y-1">
                          <div>
                            <span className="font-semibold text-emerald-800">Hướng dẫn giải: </span>
                            {q.sampleAnswer} — {q.explanation}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit Grading Action */}
              <div className="no-print pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleSubmitGrading}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Chấm điểm bài làm</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
