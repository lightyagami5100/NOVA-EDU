import React, { FC, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  IconAlertTriangle,
  IconAward,
  IconCheck,
  IconRefresh,
  IconSparkles,
} from '@tabler/icons-react';
import { Chapter } from '@/data/fbiseCurriculum';
import { generateBalancedFBISEPaper } from '@/data/fbiseModelPaperEngine';
import { getTextbookForSubject } from '@/data/vault/textbookRegistry';
import { useCampusData } from '@/hooks/useCampusData';
import { generateCampusAIResponse } from '@/utils/app/aiGenerate';

interface ESheetPracticeProps {
  subjectId?: string;
  currentChapter: Chapter;
  activeSubjectName: string;
  grade?: string;
}

export const ESheetPractice: FC<ESheetPracticeProps> = ({
  subjectId = 'physics',
  currentChapter,
  activeSubjectName,
  grade = '10',
}) => {
  const { store } = useCampusData();
  const [boxMode, setBoxMode] = useState<'srq' | 'erq'>('srq');
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState<number>(0);
  const [writtenText, setWrittenText] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<{
    score: string;
    pct: number;
    strengths: string[];
    feedback: string;
  } | null>(null);

  const isRTL = subjectId === 'urdu' || subjectId === 'islamiyat' || subjectId === 'tarjama_tul_quran';

  const questions = useMemo(() => {
    const published = store.publishedExams.find(
      (e) => e.paper.subjectId === subjectId && e.paper.grade === grade
    );
    const tb = getTextbookForSubject(subjectId, grade);
    const paper =
      published?.paper ||
      generateBalancedFBISEPaper({
        subjectId,
        grade,
        is50Percent: true,
        selectedChapterNumbers: [currentChapter?.number || 1, (currentChapter?.number || 1) + 1],
        textbook: tb,
      });

    if (boxMode === 'erq') {
      return paper.erqs.map((e, idx) => ({
        id: `erq-${idx}`,
        title: `${e.questionNumber} Extended Response (${(e.partA?.marks || 4) + (e.partB?.marks || 2)} Marks)`,
        prompt: `(a) ${e.partA?.text || ''} (b) ${e.partB?.text || ''}`,
        maxMarks: (e.partA?.marks || 4) + (e.partB?.marks || 2),
        maxLines: 10,
        markingScheme: e.markingScheme,
      }));
    }

    return paper.srqs.slice(0, 6).map((s, idx) => ({
      id: `srq-${idx}`,
      title: `Short Response Q.2 ${s.part} (${s.marks} Marks)`,
      prompt: s.question,
      maxMarks: s.marks,
      maxLines: 6,
      markingScheme: s.markingScheme,
    }));
  }, [store.publishedExams, subjectId, grade, currentChapter?.number, boxMode]);

  const activeQuestion = questions[selectedQuestionIndex % Math.max(1, questions.length)] || questions[0];

  // Accurate visual line counter accounting for wrapped characters (~78 chars per E-sheet line)
  const visualLineCount = useMemo(() => {
    if (!writtenText) return 0;
    const rawLines = writtenText.split('\n');
    return rawLines.reduce((acc, line) => acc + Math.max(1, Math.ceil(line.length / 78)), 0);
  }, [writtenText]);

  const isExceedingLines = activeQuestion ? visualLineCount > activeQuestion.maxLines : false;

  const handleEvaluate = async () => {
    if (!writtenText.trim() || !activeQuestion) {
      toast.error('Write your answer inside the ruled E-Sheet box first.');
      return;
    }

    if (isExceedingLines) {
      setEvaluation({
        score: `0.0 / ${activeQuestion.maxMarks}.0 Marks (Cropped)`,
        pct: 0,
        strengths: [],
        feedback: `BOARD SCANNER DISQUALIFICATION: Your response spans ${visualLineCount} visual lines, exceeding the ${activeQuestion.maxLines}-line optical boundary. Condense your sentences to fit strictly inside the ruled box.`,
      });
      return;
    }

    setIsEvaluating(true);
    const aiReply = await generateCampusAIResponse({
      prompt: `Grade this FBISE E-Sheet answer (${activeSubjectName} Class ${grade}th).\nQuestion (${activeQuestion.maxMarks} Marks): ${activeQuestion.prompt}\nRubric: ${activeQuestion.markingScheme}\nStudent Answer: ${writtenText}\nReturn JSON only: { "awarded": number, "strengths": string[], "feedback": string }.`,
      systemPrompt: 'You are a Senior FBISE E-Sheet Examiner. Return valid JSON only.',
      temperature: 0.2,
      timeoutMs: 9000,
    });

    if (aiReply) {
      try {
        const parsed = JSON.parse(aiReply.replace(/```json|```/g, '').trim());
        const awarded = Math.min(activeQuestion.maxMarks, Math.max(0, Number(parsed.awarded) || 0));
        setEvaluation({
          score: `${awarded.toFixed(1)} / ${activeQuestion.maxMarks}.0 Marks`,
          pct: Math.round((awarded / activeQuestion.maxMarks) * 100),
          strengths: parsed.strengths || ['Fits cleanly within optical E-Sheet limits'],
          feedback: parsed.feedback || activeQuestion.markingScheme,
        });
        setIsEvaluating(false);
        return;
      } catch {
        // Fallback to rubric matcher
      }
    }

    const stopWords = new Set(['what', 'with', 'that', 'this', 'from', 'explain', 'define', 'write', 'state', 'marks', 'mark']);
    const keywords = Array.from(
      new Set(
        `${activeQuestion.prompt} ${activeQuestion.markingScheme}`
          .toLowerCase()
          .replace(/[^a-z0-9\s=]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 4 && !stopWords.has(w))
      )
    ).slice(0, 10);

    const ansLower = writtenText.toLowerCase();
    const matched = keywords.filter((kw) => ansLower.includes(kw));
    const ratio = keywords.length > 0 ? matched.length / keywords.length : 0.6;
    const wordScore = Math.min(1, writtenText.trim().split(/\s+/).length / (boxMode === 'erq' ? 40 : 20));
    const awarded = Math.round(Math.min(0.95, ratio * 0.6 + wordScore * 0.4) * activeQuestion.maxMarks * 2) / 2;

    setEvaluation({
      score: `${awarded.toFixed(1)} / ${activeQuestion.maxMarks}.0 Marks`,
      pct: Math.round((awarded / activeQuestion.maxMarks) * 100),
      strengths: [
        `Strictly within ${activeQuestion.maxLines}-line optical scan boundary (${visualLineCount}/${activeQuestion.maxLines} lines).`,
        matched.length > 0
          ? `Key rubric concepts detected: ${matched.slice(0, 4).join(', ')}.`
          : 'Clear sentence structure matching board E-Sheet density.',
      ],
      feedback: `Rubric Target: ${activeQuestion.markingScheme}`,
    });
    setIsEvaluating(false);
  };

  if (!activeQuestion) return null;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="apple-glass p-5 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="apple-glass-pill px-2.5 py-0.5 text-xs font-mono text-sky-700 dark:text-sky-400 font-semibold">
              FBISE E-Sheet Standard • {activeSubjectName}
            </span>
            <span className="text-xs text-slate-500 dark:text-white/50 font-mono">
              Class {grade}th
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            E-Sheet Bounded Box Practice
          </h2>
          <p className="text-xs text-slate-500 dark:text-white/60 mt-0.5">
            Train answering real {activeSubjectName} questions inside strict {activeQuestion.maxLines}-line optical boundaries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="apple-segmented-control inline-flex p-1 gap-1">
            <button
              type="button"
              onClick={() => {
                setBoxMode('srq');
                setSelectedQuestionIndex(0);
                setWrittenText('');
                setEvaluation(null);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                boxMode === 'srq' ? 'apple-segmented-active' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              6-Line SRQ
            </button>
            <button
              type="button"
              onClick={() => {
                setBoxMode('erq');
                setSelectedQuestionIndex(0);
                setWrittenText('');
                setEvaluation(null);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                boxMode === 'erq' ? 'apple-segmented-active' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              10-Line ERQ
            </button>
          </div>

          <div className="flex items-center gap-1">
            {questions.map((q, idx) => (
              <button
                type="button"
                key={q.id}
                onClick={() => {
                  setSelectedQuestionIndex(idx);
                  setWrittenText('');
                  setEvaluation(null);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedQuestionIndex === idx
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                    : 'apple-glass-pill text-slate-600 dark:text-white/60'
                }`}
              >
                Q.{idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scanner Constraint Banner */}
      <div className="apple-tile-amber p-3.5 text-xs flex items-start gap-3">
        <IconAlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div>
          <div className="font-bold text-amber-800 dark:text-amber-300">FBISE E-Marking Scanner Constraint</div>
          <p className="text-slate-700 dark:text-slate-200">
            Text exceeding <strong>{activeQuestion.maxLines} visual lines</strong> (either via newlines or long wrapped paragraphs) is cropped by the board scanner and receives zero marks.
          </p>
        </div>
      </div>

      {/* Bounded Box */}
      <div className="apple-glass-card p-6 rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/[0.08] pb-3">
          <div className="space-y-0.5">
            <span className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-semibold">
              {activeQuestion.title} • {activeSubjectName}
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {activeQuestion.prompt}
            </h3>
          </div>

          <span
            className={`px-3 py-1 rounded-full font-mono text-xs font-bold border shrink-0 ${
              isExceedingLines
                ? 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/40 animate-pulse'
                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
            }`}
          >
            Lines: {visualLineCount} / {activeQuestion.maxLines}
          </span>
        </div>

        {/* Ruled Paper Area */}
        <div
          className={`border-2 rounded-xl p-4 transition-all relative ${
            isExceedingLines
              ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/20'
              : 'border-slate-300 dark:border-white/20 bg-white dark:bg-[#0d121d]'
          }`}
        >
          <div className="absolute top-0 bottom-0 left-5 w-px bg-rose-400/50 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-5 w-px bg-rose-400/50 pointer-events-none" />

          <textarea
            dir={isRTL ? 'rtl' : 'ltr'}
            value={writtenText}
            onChange={(e) => setWrittenText(e.target.value)}
            rows={activeQuestion.maxLines}
            style={{
              lineHeight: '2rem',
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent, transparent calc(2rem - 1px), rgba(59, 130, 246, 0.22) calc(2rem - 1px), rgba(59, 130, 246, 0.22) 2rem)',
            }}
            placeholder={
              isRTL
                ? 'یہاں اپنا مختصر جواب تحریر کریں...'
                : `Write your concise answer strictly inside these ${activeQuestion.maxLines} ruled lines...`
            }
            className={`w-full bg-transparent text-slate-900 dark:text-white focus:outline-none px-4 text-sm resize-none ${
              isRTL ? 'font-urdu text-right' : 'font-mono'
            }`}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setWrittenText('');
              setEvaluation(null);
            }}
            className="apple-btn-secondary text-xs py-2 px-4"
          >
            <IconRefresh className="w-3.5 h-3.5" />
            <span>Clear Box</span>
          </button>

          <button
            type="button"
            disabled={isEvaluating}
            onClick={handleEvaluate}
            className="apple-btn-brand text-xs py-2 px-5 disabled:opacity-50"
          >
            <IconSparkles className="w-4 h-4" />
            <span>{isEvaluating ? 'Evaluating Rubric...' : 'Evaluate Response & Rubric'}</span>
          </button>
        </div>
      </div>

      {/* Rubric Evaluation */}
      {evaluation && (
        <div className="apple-glass-card p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-3">
            <div>
              <div className="text-xs font-mono text-sky-600 dark:text-sky-400 font-bold uppercase">
                Examiner Assessment
              </div>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5 font-mono">
                {evaluation.score}
              </div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${
                evaluation.pct >= 40
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
              }`}
            >
              {evaluation.pct}%
            </span>
          </div>

          {evaluation.strengths.length > 0 && (
            <div className="apple-tile-mint p-3 space-y-1 text-xs">
              <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <IconCheck className="w-4 h-4" />
                <span>Verified Strengths</span>
              </div>
              <ul className="list-disc list-inside text-slate-700 dark:text-slate-200 space-y-0.5">
                {evaluation.strengths.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="apple-glass-subtle p-3 space-y-1 text-xs">
            <div className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
              <IconAward className="w-4 h-4" />
              <span>Official Marking Key &amp; Examiner Advice</span>
            </div>
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{evaluation.feedback}</p>
          </div>
        </div>
      )}
    </div>
  );
};
