import React, { FC, useState } from 'react';
import toast from 'react-hot-toast';
import {
  IconCamera,
  IconUpload,
  IconSparkles,
  IconCheck,
  IconAlertTriangle,
  IconAward,
  IconFileText,
  IconRefresh,
  IconPhoto,
  IconX,
} from '@tabler/icons-react';
import { FBISE_SUBJECTS } from '@/data/fbiseCurriculum';
import { VisionGradeResponse } from '@/utils/server/cloudAI';
import { getSettings } from '@/utils/app/settings';
import { useCampusData } from '@/hooks/useCampusData';

export const HandwritingGrader: FC = () => {
  const { store, pushActivity } = useCampusData();
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('physics');
  const [selectedChapter, setSelectedChapter] = useState<string>('Unit 3: Dynamics');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(store.students[0]?.id || '');
  const [questionText, setQuestionText] = useState<string>(
    "State Newton's Second Law of Motion. Calculate the acceleration produced when a 10N force acts on a 2kg body."
  );
  const [totalMarks, setTotalMarks] = useState<number>(3);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isGrading, setIsGrading] = useState<boolean>(false);
  const [gradeResult, setGradeResult] = useState<VisionGradeResponse | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = String(reader.result || '');
      // Downscale large mobile camera photos cleanly to stay safely below Vercel's 4.5 MB limit
      if (file.size > 1.5 * 1024 * 1024 && typeof window !== 'undefined') {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1600;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            setSelectedImage(canvas.toDataURL('image/jpeg', 0.84));
          } else {
            setSelectedImage(dataUrl);
          }
          setGradeResult(null);
        };
        img.onerror = () => {
          setSelectedImage(dataUrl);
          setGradeResult(null);
        };
        img.src = dataUrl;
        return;
      }

      setSelectedImage(dataUrl);
      setGradeResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleTriggerVisionGrade = async (allowDemoSample = false) => {
    if (!selectedImage && !allowDemoSample) {
      toast.error('Upload a handwritten answer sheet image first, or click "Run Demo Sample".');
      return;
    }

    setIsGrading(true);
    try {
      const settings = typeof window !== 'undefined' ? getSettings() : undefined;
      const res = await fetch('/api/ai/vision-grade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: selectedImage || 'demo_sample_sheet',
          subject: FBISE_SUBJECTS.find((s) => s.id === selectedSubjectId)?.name || selectedSubjectId,
          chapter: selectedChapter,
          questionText,
          totalMarks,
          config: settings?.cloudAI,
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          setGradeResult(json.data);
          toast.success(
            json.data.isSimulatedFallback
              ? 'Graded via Offline Demo Rubric (Add Gemini/OpenAI key in Settings for live OCR)'
              : `Graded via ${json.data.providerUsed || 'Cloud Vision AI'}`
          );
        }
      } else {
        toast.error('Vision grading endpoint returned an error.');
      }
    } catch (err) {
      console.error('Grading error:', err);
      toast.error('Failed to connect to Vision Grading service.');
    } finally {
      setIsGrading(false);
    }
  };

  const handleRecordToStudentLog = () => {
    if (!gradeResult) return;
    const student = store.students.find((s) => s.id === selectedStudentId);
    if (!student) return;
    pushActivity({
      actor: 'Vision OCR Grader',
      initials: 'OC',
      roleOrDept: `${student.name} (${student.rollNo}) • ${gradeResult.totalAwarded}/${gradeResult.maxMarks} Marks recorded`,
      summary: questionText.slice(0, 60),
      badgeText: `${Math.round((gradeResult.totalAwarded / gradeResult.maxMarks) * 100)}%`,
      badgeTone: gradeResult.isPassing ? 'emerald' : 'rose',
      targetWorkspace: 'report_card',
    });
    toast.success(`Recorded ${gradeResult.totalAwarded}/${gradeResult.maxMarks} in Campus Activity for ${student.name}`);
  };

  const pct = gradeResult ? Math.round((gradeResult.totalAwarded / gradeResult.maxMarks) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="apple-glass p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-sky-700 dark:text-sky-300 font-semibold">
              Multimodal Vision AI
            </span>
            <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-300 font-semibold">
              FBISE Step Marking
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <IconCamera className="w-5 h-5 text-sky-500" />
            <span>Handwritten Answer Sheet OCR Grader</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Upload or photograph student E-Sheets. Vision AI transcribes and grades step-by-step against FBISE rubrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!selectedImage && (
            <button
              type="button"
              onClick={() => handleTriggerVisionGrade(true)}
              disabled={isGrading}
              className="apple-btn-secondary px-3.5 py-2 text-xs"
            >
              <span>Run Demo Sample</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => handleTriggerVisionGrade(false)}
            disabled={isGrading}
            className="apple-btn-brand px-4 py-2 text-xs"
          >
            {isGrading ? (
              <>
                <IconRefresh className="w-3.5 h-3.5 animate-spin" />
                <span>Analyzing Sheet...</span>
              </>
            ) : (
              <>
                <IconSparkles className="w-3.5 h-3.5" />
                <span>Evaluate Sheet</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Upload & Setup */}
        <div className="lg:col-span-5 space-y-4">
          <div className="apple-glass-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-700 dark:text-white/80 uppercase tracking-wider flex items-center gap-1.5">
                <IconUpload className="w-4 h-4 text-sky-500" />
                <span>Upload Handwritten Sheet</span>
              </h3>
              {selectedImage && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedImage(null);
                    setGradeResult(null);
                  }}
                  className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1 hover:underline"
                >
                  <IconX className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>

            <div className="relative border-2 border-dashed border-slate-300 dark:border-white/15 hover:border-sky-500 rounded-xl p-5 text-center transition-all apple-glass-subtle group">
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />

              {selectedImage ? (
                <div className="space-y-2">
                  <img
                    src={selectedImage}
                    alt="Student Handwriting"
                    className="max-h-48 mx-auto rounded-lg border border-slate-200 dark:border-white/15 shadow-md object-contain"
                  />
                  <span className="text-[11px] text-sky-600 dark:text-sky-400 font-medium block">
                    Image loaded. Click to replace.
                  </span>
                </div>
              ) : (
                <div className="space-y-2 py-3">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-600 dark:text-sky-400">
                    <IconCamera className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-white">
                    Snap a photo or upload test page
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    JPG, PNG, WebP (Camera capture supported on mobile)
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Subject
                  </label>
                  <select
                    value={selectedSubjectId}
                    onChange={(e) => setSelectedSubjectId(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  >
                    {FBISE_SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Chapter / Unit
                  </label>
                  <input
                    type="text"
                    value={selectedChapter}
                    onChange={(e) => setSelectedChapter(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Exam Question Being Graded
                </label>
                <textarea
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  rows={3}
                  className="w-full apple-input p-3 text-xs resize-none"
                />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-600 dark:text-slate-300 font-semibold">Maximum Marks:</span>
                <div className="apple-segmented-control flex items-center gap-0.5">
                  {[2, 3, 4, 5, 6].map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setTotalMarks(m)}
                      className={`px-3 py-1 rounded-full font-mono text-xs font-semibold ${
                        totalMarks === m
                          ? 'apple-segmented-active'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {m}M
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Report */}
        <div className="lg:col-span-7 space-y-4">
          {gradeResult ? (
            <div className="apple-glass-card p-5 space-y-4">
              {gradeResult.isSimulatedFallback && (
                <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2">
                  <IconAlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    <strong>Offline Demo Rubric Active:</strong> Add a Gemini or OpenAI API key in Settings (⚙) to transcribe live handwritten photos.
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-3">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 font-semibold">
                    Official FBISE Evaluation • {gradeResult.providerUsed || 'Vision AI'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 font-mono tabular-nums">
                    Score: {gradeResult.totalAwarded} / {gradeResult.maxMarks} Marks
                  </h3>
                </div>

                <span
                  className={`apple-glass-pill px-3 py-1 text-xs font-mono font-bold border ${
                    gradeResult.isPassing
                      ? 'text-emerald-700 dark:text-emerald-400 border-emerald-500/30 bg-emerald-500/10'
                      : 'text-rose-700 dark:text-rose-400 border-rose-500/30 bg-rose-500/10'
                  }`}
                >
                  {pct}% {gradeResult.isPassing ? 'Pass' : 'Needs Review'}
                </span>
              </div>

              <div className="apple-glass-subtle p-3 space-y-1">
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
                  <IconFileText className="w-3.5 h-3.5 text-sky-500" />
                  <span>Transcribed Response:</span>
                </span>
                <p className="text-xs text-slate-800 dark:text-slate-100 italic font-mono leading-relaxed p-2 rounded-lg bg-white/70 dark:bg-black/20">
                  &ldquo;{gradeResult.transcription}&rdquo;
                </p>
              </div>

              <div className="space-y-1.5">
                {gradeResult.stepBreakdown.map((step, idx) => (
                  <div key={idx} className="apple-glass-subtle p-2.5 flex items-start justify-between gap-3 text-xs">
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-white">{step.step}</span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{step.comment}</p>
                    </div>
                    <span
                      className={`font-mono text-xs px-2 py-0.5 rounded font-semibold shrink-0 ${
                        step.awardedMarks === step.maxMarks
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      +{step.awardedMarks} / {step.maxMarks}
                    </span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="apple-tile-mint p-3 space-y-1">
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                    <IconCheck className="w-3.5 h-3.5" /> Strengths:
                  </span>
                  <ul className="text-[11px] text-slate-700 dark:text-slate-200 space-y-0.5 list-disc list-inside">
                    {gradeResult.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="apple-tile-amber p-3 space-y-1">
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1">
                    <IconAlertTriangle className="w-3.5 h-3.5" /> Missing Elements:
                  </span>
                  <ul className="text-[11px] text-slate-700 dark:text-slate-200 space-y-0.5 list-disc list-inside">
                    {gradeResult.missingPoints.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="apple-glass-subtle p-3 space-y-1 border border-sky-500/20">
                <span className="text-xs font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                  <IconAward className="w-3.5 h-3.5" />
                  Chief Examiner Critique:
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  {gradeResult.examinerCritique}
                </p>
              </div>

              {/* Record to Student Activity */}
              <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="apple-input py-1.5 px-3 text-xs flex-1 min-w-[180px]"
                >
                  {store.students.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} ({st.rollNo} • {st.classId})
                    </option>
                  ))}
                </select>
                <button type="button" onClick={handleRecordToStudentLog} className="apple-btn-emerald px-4 py-2 text-xs">
                  <IconCheck className="w-4 h-4" />
                  <span>Log Grade for Student</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="apple-glass-card p-12 text-center space-y-2.5">
              <IconPhoto className="w-12 h-12 mx-auto text-slate-300 dark:text-white/20" />
              <p className="text-sm font-bold text-slate-800 dark:text-white">Ready for Optical Grading</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Upload a student&apos;s handwritten answer sheet on the left, or click &ldquo;Run Demo Sample&rdquo; to preview FBISE step-marking.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default HandwritingGrader;
