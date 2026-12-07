import React, { FC, useEffect, useMemo, useState } from 'react';
import {
  IconAward,
  IconBookmark,
  IconCheck,
  IconClock,
  IconPlayerPause,
  IconPlayerPlay,
  IconRefresh,
  IconSparkles,
} from '@tabler/icons-react';
import { useCampusData } from '@/hooks/useCampusData';
import {
  FBISEPaperStructure,
  generateBalancedFBISEPaper,
} from '@/data/fbiseModelPaperEngine';
import { getTextbookForSubject } from '@/data/vault/textbookRegistry';

interface OMRSimulatorProps {
  subjectId?: string;
  subjectName: string;
  grade: string;
}

interface OMRAttemptRecord {
  id: string;
  title: string;
  date: string;
  score: number;
  maxScore: number;
  percentage: number;
}

const OMR_HISTORY_KEY = 'nova_student_omr_history_v1';

export const OMRSimulator: FC<OMRSimulatorProps> = ({
  subjectId = 'physics',
  subjectName,
  grade,
}) => {
  const { store } = useCampusData();
  const [selectedPublishedId, setSelectedPublishedId] = useState<string>('auto');
  const [seedTick, setSeedTick] = useState<number>(0);

  const matchingPublished = useMemo(
    () =>
      store.publishedExams.filter(
        (ex) => ex.paper.subjectId === subjectId || ex.paper.grade === grade
      ),
    [store.publishedExams, subjectId, grade]
  );

  const activePaper: FBISEPaperStructure = useMemo(() => {
    if (selectedPublishedId !== 'auto') {
      const found = store.publishedExams.find((e) => e.id === selectedPublishedId);
      if (found) return found.paper;
    } else if (matchingPublished.length > 0 && seedTick === 0) {
      return matchingPublished[0].paper;
    }

    const tb = getTextbookForSubject(subjectId, grade);
    const chapters = tb?.chapters?.slice(0, 4).map((c) => c.number) || [1, 2, 3];
    return generateBalancedFBISEPaper({
      subjectId,
      grade,
      is50Percent: true,
      selectedChapterNumbers: chapters,
      textbook: tb,
    });
  }, [selectedPublishedId, store.publishedExams, matchingPublished, subjectId, grade, seedTick]);

  const mcqs = activePaper.mcqs;
  const totalQ = mcqs.length;
  const marksPerQ = totalQ >= 30 ? 0.5 : 1;
  const maxScore = totalQ * marksPerQ;

  const [secondsLeft, setSecondsLeft] = useState<number>(Math.max(15, totalQ) * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [rollDigits, setRollDigits] = useState<string[]>(['', '', '', '', '', '', '']);
  const [versionDigits, setVersionDigits] = useState<string[]>(
    activePaper.versionCode.padEnd(4, '0').slice(0, 4).split('')
  );
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [questionFilter, setQuestionFilter] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [history, setHistory] = useState<OMRAttemptRecord[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(OMR_HISTORY_KEY);
        if (raw) setHistory(JSON.parse(raw));
      } catch {}
    }
  }, []);

  // Reset simulator state cleanly when switching paper/subject
  useEffect(() => {
    setAnswers({});
    setFlagged({});
    setIsSubmitted(false);
    setIsTimerRunning(false);
    setSecondsLeft(Math.max(15, activePaper.mcqs.length) * 60);
    setVersionDigits(activePaper.versionCode.padEnd(4, '0').slice(0, 4).split(''));
  }, [activePaper]);

  useEffect(() => {
    if (!isTimerRunning || isSubmitted) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const id = window.setInterval(() => setSecondsLeft((p) => p - 1), 1000);
    return () => window.clearInterval(id);
  }, [isTimerRunning, secondsLeft, isSubmitted]);

  const formatTime = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelectOption = (qNum: number, opt: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => {
      const next = { ...prev };
      if (next[qNum] === opt) delete next[qNum];
      else next[qNum] = opt;
      return next;
    });
    if (!isTimerRunning) setIsTimerRunning(true);
  };

  const toggleFlag = (qNum: number) => {
    setFlagged((prev) => ({ ...prev, [qNum]: !prev[qNum] }));
  };

  const results = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    mcqs.forEach((mcq, idx) => {
      const qNum = idx + 1;
      const ans = answers[qNum];
      if (!ans) unanswered++;
      else if (ans === mcq.correctOption) correct++;
      else wrong++;
    });
    const score = Math.round(correct * marksPerQ * 10) / 10;
    const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    return { correct, wrong, unanswered, score, pct };
  }, [mcqs, answers, marksPerQ, maxScore]);

  const handleSubmit = () => {
    setIsTimerRunning(false);
    setIsSubmitted(true);
    const entry: OMRAttemptRecord = {
      id: `omr-${Date.now()}`,
      title: `${activePaper.subjectName} Class ${activePaper.grade}th (${totalQ} MCQs)`,
      date: new Date().toLocaleDateString(),
      score: results.score,
      maxScore,
      percentage: results.pct,
    };
    const nextHist = [entry, ...history].slice(0, 6);
    setHistory(nextHist);
    if (typeof window !== 'undefined') {
      localStorage.setItem(OMR_HISTORY_KEY, JSON.stringify(nextHist));
    }
  };

  const handleRetake = () => {
    setIsSubmitted(false);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(Math.max(15, totalQ) * 60);
    setIsTimerRunning(false);
  };

  const answeredCount = Object.keys(answers).length;
  const visibleQuestions = mcqs
    .map((mcq, idx) => ({ mcq, qNum: idx + 1 }))
    .filter(({ qNum }) => {
      if (questionFilter === 'unanswered') return !answers[qNum];
      if (questionFilter === 'flagged') return Boolean(flagged[qNum]);
      return true;
    });

  return (
    <div className="space-y-5">
      {/* Sticky Frosted Exam HUD */}
      <div className="sticky top-14 z-20 apple-glass p-4 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-md">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
              {selectedPublishedId !== 'auto' || (matchingPublished.length > 0 && seedTick === 0)
                ? 'Teacher Published Paper'
                : 'Live Practice Paper'}
            </span>
            <span className="text-xs text-slate-500 dark:text-white/50 font-mono">
              {activePaper.subjectName} • {totalQ} MCQs • {maxScore} Marks
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedPublishedId}
              onChange={(e) => setSelectedPublishedId(e.target.value)}
              className="apple-input py-1 px-2.5 text-xs"
            >
              <option value="auto">
                {matchingPublished.length > 0 && seedTick === 0
                  ? `Published: ${matchingPublished[0].title}`
                  : `Auto-Generated ${subjectName} (${grade}th)`}
              </option>
              {store.publishedExams.map((ex) => (
                <option key={ex.id} value={ex.id}>
                  Published: {ex.title} ({ex.paper.mcqs.length} MCQs)
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                setSelectedPublishedId('auto');
                setSeedTick((t) => t + 1);
              }}
              className="apple-btn-secondary py-1 px-2.5 text-xs"
              title="Generate fresh MCQ set"
            >
              <IconRefresh className="w-3.5 h-3.5" />
              <span>Fresh Set</span>
            </button>
          </div>
        </div>

        {/* HUD Right: Progress, Timer, Submit */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="apple-glass-subtle px-3 py-1.5 rounded-xl flex items-center gap-2">
            <IconClock className="w-4 h-4 text-sky-500" />
            <span className="font-mono font-bold text-sm text-slate-900 dark:text-white tabular-nums">
              {formatTime(secondsLeft)}
            </span>
          </div>

          <div className="text-xs font-mono font-bold px-3 py-1.5 rounded-xl apple-glass-subtle">
            {answeredCount} / {totalQ} Answered
          </div>

          {!isSubmitted ? (
            <>
              <button
                type="button"
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="apple-btn-secondary py-1.5 px-3 text-xs"
              >
                {isTimerRunning ? <IconPlayerPause className="w-3.5 h-3.5 text-amber-500" /> : <IconPlayerPlay className="w-3.5 h-3.5 text-emerald-500" />}
                <span>{isTimerRunning ? 'Pause' : 'Start'}</span>
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="apple-btn-emerald py-1.5 px-4 text-xs"
              >
                <IconCheck className="w-4 h-4" />
                <span>Submit OMR</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleRetake}
              className="apple-btn-brand py-1.5 px-4 text-xs"
            >
              <IconRefresh className="w-3.5 h-3.5" />
              <span>Retake Exam</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Banner */}
      {isSubmitted && (
        <div className="apple-glass-card p-5 border border-emerald-500/30 grid grid-cols-2 sm:grid-cols-5 gap-3 items-center">
          <div className="col-span-2 sm:col-span-2 flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <IconAward className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-emerald-700 dark:text-emerald-400 font-bold">
                OMR Evaluation Complete
              </div>
              <div className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">
                {results.score} / {maxScore} Marks ({results.pct}%)
              </div>
            </div>
          </div>
          <div className="apple-tile-mint p-2.5 text-center">
            <div className="text-[10px] font-mono uppercase">Correct</div>
            <div className="text-base font-bold font-mono">{results.correct}</div>
          </div>
          <div className="apple-tile-rose p-2.5 text-center">
            <div className="text-[10px] font-mono uppercase">Wrong</div>
            <div className="text-base font-bold font-mono">{results.wrong}</div>
          </div>
          <div className="apple-tile-amber p-2.5 text-center">
            <div className="text-[10px] font-mono uppercase">Skipped</div>
            <div className="text-base font-bold font-mono">{results.unanswered}</div>
          </div>
        </div>
      )}

      {/* Split-Pane Companion View: Questions Left + Interactive OMR Grid Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT: Real MCQ Question Paper */}
        <div className="xl:col-span-7 space-y-3">
          <div className="flex items-center justify-between apple-glass-card p-3 rounded-2xl">
            <span className="text-xs font-bold text-slate-800 dark:text-white">
              Section A — Multiple Choice Questions
            </span>
            <div className="apple-segmented-control inline-flex p-0.5 gap-1">
              {(['all', 'unanswered', 'flagged'] as const).map((f) => (
                <button
                  type="button"
                  key={f}
                  onClick={() => setQuestionFilter(f)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize ${
                    questionFilter === f ? 'apple-segmented-active' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 max-h-[68vh] overflow-y-auto pr-1">
            {visibleQuestions.map(({ mcq, qNum }) => {
              const chosen = answers[qNum];
              const isCorrect = isSubmitted && chosen === mcq.correctOption;
              const isWrong = isSubmitted && chosen && chosen !== mcq.correctOption;

              return (
                <div
                  key={qNum}
                  className={`apple-glass-card p-4 space-y-3 border ${
                    isCorrect
                      ? 'border-emerald-500/40'
                      : isWrong
                      ? 'border-rose-500/40'
                      : 'border-slate-200/80 dark:border-white/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold">
                          Q{qNum}
                        </span>
                        <span className="apple-glass-pill px-2 py-0.5">{mcq.percentageTag}</span>
                        {mcq.unitNo && <span className="text-slate-400">Unit {mcq.unitNo}</span>}
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-snug pt-0.5">
                        {mcq.question}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFlag(qNum)}
                      title="Flag for review"
                      className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                        flagged[qNum]
                          ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300'
                          : 'text-slate-400 hover:text-slate-700 dark:hover:text-white'
                      }`}
                    >
                      <IconBookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {mcq.options.map((opt) => {
                      const selected = chosen === opt.label;
                      const showRight = isSubmitted && opt.label === mcq.correctOption;
                      const showWrong = isSubmitted && selected && opt.label !== mcq.correctOption;

                      return (
                        <button
                          type="button"
                          key={opt.label}
                          disabled={isSubmitted}
                          onClick={() => handleSelectOption(qNum, opt.label)}
                          className={`p-2.5 rounded-xl border text-left text-xs flex items-center gap-2.5 transition-all ${
                            showRight
                              ? 'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-semibold'
                              : showWrong
                              ? 'bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200'
                              : selected
                              ? 'bg-sky-500/15 border-sky-500 text-slate-900 dark:text-white font-semibold'
                              : 'apple-glass-subtle hover:border-sky-500/40 text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-[11px] shrink-0 border ${
                              selected || showRight
                                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent'
                                : 'border-slate-300 dark:border-white/20'
                            }`}
                          >
                            {opt.label}
                          </span>
                          <span className="leading-snug">{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>

                  {isSubmitted && (
                    <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-[11px] text-slate-700 dark:text-slate-200 flex items-start gap-2">
                      <IconSparkles className="w-3.5 h-3.5 text-sky-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>Key ({mcq.correctOption}):</strong> {mcq.explanation}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Interactive OMR Bubble Sheet */}
        <div className="xl:col-span-5 space-y-4">
          <div className="apple-glass-card p-5 space-y-4">
            <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-200/80 dark:border-white/10">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                  Candidate Roll Digits
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {rollDigits.map((d, i) => (
                    <input
                      key={i}
                      maxLength={1}
                      value={d}
                      onChange={(e) => {
                        const next = [...rollDigits];
                        next[i] = e.target.value.replace(/[^0-9]/g, '');
                        setRollDigits(next);
                      }}
                      className="h-7 text-center rounded-lg border border-slate-300 dark:border-white/20 bg-white dark:bg-black/40 text-xs font-mono font-bold text-slate-900 dark:text-white"
                      placeholder="0"
                    />
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                  Version Code
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {versionDigits.map((d, i) => (
                    <div
                      key={i}
                      className="h-7 rounded-lg border border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/5 flex items-center justify-center text-xs font-mono font-bold"
                    >
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="text-xs font-bold text-slate-800 dark:text-white flex items-center justify-between">
              <span>Optical Bubble Sheet ({totalQ} Items)</span>
              <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">Tap bubble to fill/clear</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[52vh] overflow-y-auto pr-1">
              {mcqs.map((mcq, idx) => {
                const qNum = idx + 1;
                const chosen = answers[qNum];
                return (
                  <div
                    key={qNum}
                    className="flex items-center justify-between px-2.5 py-1.5 rounded-xl apple-glass-subtle"
                  >
                    <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200 w-7">
                      {String(qNum).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {['A', 'B', 'C', 'D'].map((opt) => {
                        const isSelected = chosen === opt;
                        const isCorrect = isSubmitted && mcq.correctOption === opt;
                        const isWrong = isSubmitted && isSelected && mcq.correctOption !== opt;

                        return (
                          <button
                            type="button"
                            key={opt}
                            disabled={isSubmitted}
                            onClick={() => handleSelectOption(qNum, opt)}
                            className={`w-6 h-6 rounded-full text-[10px] font-mono font-bold border transition-all ${
                              isCorrect
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : isWrong
                                ? 'bg-rose-600 text-white border-rose-600'
                                : isSelected
                                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-transparent scale-105'
                                : 'bg-white dark:bg-white/10 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-white/20 hover:border-sky-500'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {history.length > 0 && (
              <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Recent OMR Attempts
                </div>
                {history.slice(0, 3).map((h) => (
                  <div key={h.id} className="flex justify-between text-[11px] text-slate-600 dark:text-slate-300">
                    <span className="truncate">{h.title}</span>
                    <span className="font-mono font-bold shrink-0 ml-2">
                      {h.score}/{h.maxScore} ({h.percentage}%)
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
