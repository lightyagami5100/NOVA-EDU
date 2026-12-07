import React, { FC, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  IconAward,
  IconBook,
  IconBrain,
  IconCalculator,
  IconCheck,
  IconCheckbox,
  IconFlame,
  IconHourglassEmpty,
  IconMessage2,
  IconMicrophone,
  IconSchool,
  IconSparkles,
  IconWriting,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { Chapter, FBISE_SUBJECTS, SLOItem, SubjectInfo } from '@/data/fbiseCurriculum';
import {
  MasterTextbook,
  getMasterTextbooks,
  getTextbookForSubject,
  getTextbooksByGrade,
} from '@/data/vault/textbookRegistry';
import { TextbookReaderModal } from '@/components/Common/TextbookReaderModal';
import { VivaVoceStudio } from './VivaVoceStudio';
import { OMRSimulator } from './OMRSimulator';
import { ESheetPractice } from './ESheetPractice';
import { MathText } from '@/components/Markdown/MathText';
import { EDUCATIONAL_PERSONAS } from '@/data/educationalPresets';
import { useScrollContainer } from '@/hooks/useScrollEffects';
import { BackToTopButton } from '@/components/Common/ScrollEffects';

const MASTERY_STORAGE_KEY = 'nova_student_mastered_slos_v1';

export const StudentStudio: FC = () => {
  const {
    state: { selectedGrade },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const { containerRef, showBackToTop, scrollToTop } = useScrollContainer();

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('physics');
  const [selectedChapterNumber, setSelectedChapterNumber] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<
    'practice' | 'omr_simulator' | 'esheet_practice' | 'viva_voce' | 'official_textbooks' | 'formulas' | 'study_plan'
  >('practice');
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [showAnswer, setShowAnswer] = useState<boolean>(false);
  const [studentAnswerText, setStudentAnswerText] = useState<string>('');
  const [masteredIds, setMasteredIds] = useState<string[]>([]);

  const [masterTextbooks, setMasterTextbooks] = useState<MasterTextbook[]>([]);
  const [readingBook, setReadingBook] = useState<MasterTextbook | null>(null);
  const [initialReaderChapter, setInitialReaderChapter] = useState<number | undefined>(undefined);
  const [isReaderModalOpen, setIsReaderModalOpen] = useState<boolean>(false);

  useEffect(() => {
    setMasterTextbooks(getMasterTextbooks());
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(MASTERY_STORAGE_KEY);
        if (raw) setMasteredIds(JSON.parse(raw));
      } catch {}
    }
  }, []);

  const toggleMasteredSLO = (sloId: string) => {
    setMasteredIds((prev) => {
      const next = prev.includes(sloId) ? prev.filter((id) => id !== sloId) : [...prev, sloId];
      if (typeof window !== 'undefined') {
        localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(next));
      }
      return next;
    });
  };

  const activeSubject: SubjectInfo =
    FBISE_SUBJECTS.find((s) => s.id === selectedSubjectId) || FBISE_SUBJECTS[0];

  const activeTextbook = useMemo(
    () =>
      getTextbookForSubject(selectedSubjectId, selectedGrade) ||
      masterTextbooks.find((b) => b.subjectId === selectedSubjectId && b.grade === (selectedGrade as any)) ||
      masterTextbooks.find((b) => b.subjectId === selectedSubjectId) ||
      masterTextbooks[0],
    [selectedSubjectId, selectedGrade, masterTextbooks]
  );

  const gradeBooks = useMemo(
    () => getTextbooksByGrade(selectedGrade),
    [selectedGrade, masterTextbooks]
  );

  // Merge grade-filtered textbook chapters with curriculum SLOs & formulas
  const mergedChapters: Chapter[] = useMemo(() => {
    const tbChapters = activeTextbook?.chapters || [];
    if (tbChapters.length === 0) return activeSubject.chapters;

    return tbChapters.map((tbCh) => {
      const matchCur = activeSubject.chapters.find((c) => c.number === tbCh.number);
      const syntheticSLOs: SLOItem[] =
        matchCur?.slos && matchCur.slos.length > 0
          ? matchCur.slos
          : (tbCh.sampleSLOs && tbCh.sampleSLOs.length > 0
              ? tbCh.sampleSLOs.map((s, idx) => ({
                  id: `${selectedSubjectId}-${selectedGrade}-ch${tbCh.number}-slo${idx}`,
                  code: s.code,
                  statement: s.statement,
                  cognitiveLevel: s.level,
                  marks: 3,
                  sampleQuestion: `Explain ${tbCh.topics[idx % tbCh.topics.length] || tbCh.title} with reference to ${s.statement}.`,
                  sampleAnswer: `Core concept (${tbCh.title}): ${s.statement}. Include clear definitions, key principles, and labeled examples or SI units.`,
                  markingGuide: '1 mark definition/principle, 1 mark reasoning/derivation, 1 mark example/SI unit.',
                }))
              : [
                  {
                    id: `${selectedSubjectId}-${selectedGrade}-ch${tbCh.number}-slo0`,
                    code: `SLO-${selectedSubjectId.slice(0, 3).toUpperCase()}-${selectedGrade}-${tbCh.number}.1`,
                    statement: `Analyze core concepts of ${tbCh.title}: ${tbCh.topics.slice(0, 3).join(', ')}.`,
                    cognitiveLevel: 'U',
                    marks: 3,
                    sampleQuestion: `State and explain the core principle of "${tbCh.topics[0] || tbCh.title}" from Class ${selectedGrade}th ${activeSubject.name}.`,
                    sampleAnswer: `A complete FBISE board answer defines ${tbCh.topics[0] || tbCh.title}, explains the underlying scientific/analytical rule, and concludes with a real-world or textbook example.`,
                    markingGuide: '1 mark statement, 1 mark conceptual explanation, 1 mark example/application.',
                  },
                ]);

      return {
        id: matchCur?.id || `ch-${selectedSubjectId}-${selectedGrade}-${tbCh.number}`,
        number: tbCh.number,
        title: tbCh.title,
        urduTitle: tbCh.urduTitle || matchCur?.urduTitle,
        slos: syntheticSLOs,
        formulas:
          matchCur?.formulas ||
          tbCh.keyFormulas?.map((f) => ({
            name: f.name,
            latex: f.latex,
            variables: 'Standard textbook quantities',
            units: f.units,
          })),
        keyDefinitions:
          matchCur?.keyDefinitions ||
          tbCh.keyDefinitions?.map((d) => ({
            term: d.term,
            definition: d.definition,
            cognitiveLevel: 'K' as const,
          })),
      };
    });
  }, [activeTextbook, activeSubject, selectedSubjectId, selectedGrade]);

  const currentChapter: Chapter =
    mergedChapters.find((c) => c.number === selectedChapterNumber) || mergedChapters[0] || activeSubject.chapters[0];

  const currentSLO: SLOItem | undefined =
    currentChapter?.slos && currentChapter.slos.length > 0
      ? currentChapter.slos[activeQuestionIndex % currentChapter.slos.length]
      : undefined;

  const totalSubjectSLOs = mergedChapters.reduce((acc, c) => acc + c.slos.length, 0) || 1;
  const masteredSubjectCount = mergedChapters.reduce(
    (acc, c) => acc + c.slos.filter((s) => masteredIds.includes(s.id)).length,
    0
  );
  const masteryPct = Math.round((masteredSubjectCount / totalSubjectSLOs) * 100);

  const handleLaunchSocraticChat = (promptText: string) => {
    const tutor = EDUCATIONAL_PERSONAS.find((p) => p.id === 'socratic-tutor');
    homeDispatch({
      field: 'pendingChatPrompt',
      value: {
        prompt: promptText,
        systemPrompt: tutor?.systemPrompt,
        personaId: 'socratic-tutor',
        autoSend: true,
      },
    });
    homeDispatch({ field: 'activeWorkspace', value: 'chat' });
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full w-full apple-canvas text-slate-900 dark:text-slate-100 overflow-y-auto p-4 md:p-8 pb-32"
    >
      <div className="max-w-7xl mx-auto w-full space-y-5">
        {/* Top Workspace Header */}
        <div className="apple-glass p-5 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="apple-glass-pill px-2.5 py-0.5 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                FBISE Class {selectedGrade}th
              </span>
              <span className="apple-glass-pill px-2.5 py-0.5 text-sky-700 dark:text-sky-300 text-xs font-semibold">
                Mastery: {masteryPct}% ({masteredSubjectCount}/{totalSubjectSLOs} SLOs)
              </span>
              {activeTextbook && (
                <button
                  type="button"
                  onClick={() => {
                    setInitialReaderChapter(currentChapter?.number);
                    setReadingBook(activeTextbook);
                    setIsReaderModalOpen(true);
                  }}
                  className="apple-glass-pill px-2.5 py-0.5 text-amber-700 dark:text-amber-300 text-xs font-medium font-mono flex items-center gap-1.5 hover:border-amber-500/40"
                >
                  <IconBook className="w-3.5 h-3.5" />
                  <span className="truncate max-w-[240px]">{activeTextbook.bookTitle}</span>
                </button>
              )}
            </div>

            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Student Studio
            </h1>
            <p className="text-slate-500 dark:text-white/60 text-xs md:text-sm mt-0.5 max-w-2xl">
              Practice real board MCQs on interactive OMR sheets, train on 6-line E-Sheets, master formulas, and rehearse lab Viva Voce.
            </p>
          </div>

          <div className="apple-glass-subtle px-4 py-2.5 rounded-xl flex items-center gap-3 self-start lg:self-auto">
            <IconFlame className="w-5 h-5 text-amber-500" />
            <div>
              <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-white/50">
                2026 Board Readiness
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white font-mono">
                {masteredIds.length} Total SLOs Mastered
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Subject + Mode Controls */}
        <div className="sticky top-2 z-20 apple-glass rounded-2xl p-3 space-y-2.5 shadow-sm">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {FBISE_SUBJECTS.map((subj) => {
              const isSelected = selectedSubjectId === subj.id;
              return (
                <button
                  type="button"
                  key={subj.id}
                  onClick={() => {
                    setSelectedSubjectId(subj.id);
                    setSelectedChapterNumber(1);
                    setActiveQuestionIndex(0);
                    setShowAnswer(false);
                    setStudentAnswerText('');
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                      : 'apple-glass-pill text-slate-600 dark:text-white/70 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {subj.name}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="apple-segmented-control inline-flex items-center p-1 gap-1 max-w-full overflow-x-auto no-scrollbar">
              {[
                { id: 'practice', label: 'SLO Arena', icon: <IconBrain className="w-3.5 h-3.5" /> },
                { id: 'omr_simulator', label: 'OMR Simulator', icon: <IconCheckbox className="w-3.5 h-3.5 text-emerald-500" /> },
                { id: 'esheet_practice', label: 'E-Sheet Box', icon: <IconWriting className="w-3.5 h-3.5 text-sky-500" /> },
                { id: 'viva_voce', label: 'Viva Voce', icon: <IconMicrophone className="w-3.5 h-3.5" /> },
                { id: 'formulas', label: 'Formula Vault', icon: <IconCalculator className="w-3.5 h-3.5" /> },
                { id: 'official_textbooks', label: 'Textbooks', icon: <IconBook className="w-3.5 h-3.5 text-amber-500" /> },
                { id: 'study_plan', label: 'Board Guide', icon: <IconAward className="w-3.5 h-3.5" /> },
              ].map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'apple-segmented-active'
                      : 'text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {(activeTab === 'practice' || activeTab === 'formulas' || activeTab === 'esheet_practice') && (
              <select
                aria-label="Select Chapter"
                value={currentChapter?.number || 1}
                onChange={(e) => {
                  setSelectedChapterNumber(Number(e.target.value));
                  setActiveQuestionIndex(0);
                  setShowAnswer(false);
                }}
                className="apple-input py-1.5 px-3 text-xs max-w-[260px]"
              >
                {mergedChapters.map((ch) => (
                  <option key={ch.number} value={ch.number}>
                    Ch {ch.number}: {ch.title}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* TAB 1: SLO PRACTICE ARENA */}
        {activeTab === 'practice' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Chapters List */}
            <div className="lg:col-span-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-white/50 px-1">
                Class {selectedGrade}th {activeSubject.name} Units ({mergedChapters.length})
              </div>
              <div className="space-y-2 max-h-[65vh] overflow-y-auto pr-1">
                {mergedChapters.map((ch) => {
                  const isActive = currentChapter?.number === ch.number;
                  return (
                    <button
                      type="button"
                      key={ch.number}
                      onClick={() => {
                        setSelectedChapterNumber(ch.number);
                        setActiveQuestionIndex(0);
                        setShowAnswer(false);
                        setStudentAnswerText('');
                      }}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all ${
                        isActive
                          ? 'bg-sky-500/10 dark:bg-sky-500/20 border-sky-500/40 text-slate-900 dark:text-white shadow-sm'
                          : 'apple-glass-card border-slate-200/70 dark:border-white/10 text-slate-700 dark:text-white/75'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
                          Unit {ch.number}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {ch.slos.length} SLO{ch.slos.length > 1 ? 's' : ''}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm font-bold mt-0.5">{ch.title}</div>
                      {ch.urduTitle && (
                        <div className="text-[11px] font-urdu text-slate-500 dark:text-slate-400 text-right mt-0.5" dir="rtl">
                          {ch.urduTitle}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active SLO Question Arena */}
            <div className="lg:col-span-8">
              {currentSLO ? (
                <div className="apple-glass-card p-6 rounded-3xl space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 dark:border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-300 text-xs font-mono font-bold">
                        {currentSLO.code}
                      </span>
                      <span className="apple-glass-pill px-2.5 py-0.5 text-xs font-semibold">
                        {currentSLO.cognitiveLevel === 'K'
                          ? 'Knowledge (30%)'
                          : currentSLO.cognitiveLevel === 'U'
                          ? 'Understanding (50%)'
                          : 'Application (20%)'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleMasteredSLO(currentSLO.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        masteredIds.includes(currentSLO.id)
                          ? 'bg-emerald-600 text-white'
                          : 'apple-glass-pill text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <IconCheck className="w-3.5 h-3.5" />
                      <span>{masteredIds.includes(currentSLO.id) ? 'Mastered' : 'Mark Mastered'}</span>
                    </button>
                  </div>

                  <div className="apple-glass-subtle p-3.5 rounded-xl text-xs text-slate-600 dark:text-slate-300">
                    <strong>SLO Statement:</strong> {currentSLO.statement}
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400 font-bold">
                      Board Practice Prompt ({currentSLO.marks} Marks)
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                      {currentSLO.sampleQuestion}
                    </h3>
                  </div>

                  <textarea
                    rows={4}
                    value={studentAnswerText}
                    onChange={(e) => setStudentAnswerText(e.target.value)}
                    placeholder="Draft your board-style response here before checking the official marking guide..."
                    className="apple-input w-full text-xs sm:text-sm"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAnswer(!showAnswer)}
                        className="apple-btn-primary px-4 py-2 text-xs"
                      >
                        <IconSparkles className="w-4 h-4" />
                        <span>{showAnswer ? 'Hide Model Answer' : 'Check Model Answer & Rubric'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleLaunchSocraticChat(
                            `Please tutor me step-by-step on FBISE Class ${selectedGrade}th ${activeSubject.name} (${currentSLO.code}): "${currentSLO.sampleQuestion}". ${
                              studentAnswerText.trim()
                                ? `Here is my attempt: "${studentAnswerText.trim()}" — give me feedback without spoiling the whole answer.`
                                : 'Start with a guiding conceptual question.'
                            }`
                          )
                        }
                        className="apple-btn-brand px-4 py-2 text-xs"
                      >
                        <IconMessage2 className="w-4 h-4" />
                        <span>Ask Socratic AI Tutor</span>
                      </button>
                    </div>

                    {currentChapter.slos.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveQuestionIndex((p) => (p + 1) % currentChapter.slos.length);
                          setShowAnswer(false);
                          setStudentAnswerText('');
                        }}
                        className="apple-btn-secondary px-3.5 py-2 text-xs"
                      >
                        Next SLO
                      </button>
                    )}
                  </div>

                  {showAnswer && (
                    <div className="apple-tile-mint p-4 space-y-2 text-xs">
                      <div className="font-bold text-emerald-800 dark:text-emerald-300">
                        Official Model Answer:
                      </div>
                      <MathText content={currentSLO.sampleAnswer} className="text-slate-800 dark:text-slate-100 text-xs" />
                      <div className="pt-2 border-t border-emerald-500/20 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        Marking Key: {currentSLO.markingGuide}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="apple-glass-card p-10 text-center text-slate-500">
                  Select a chapter on the left to start practicing SLOs.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: DIGITAL OMR SIMULATOR */}
        {activeTab === 'omr_simulator' && (
          <OMRSimulator
            subjectId={selectedSubjectId}
            subjectName={activeSubject.name}
            grade={selectedGrade}
          />
        )}

        {/* TAB: E-SHEET BOX PRACTICE */}
        {activeTab === 'esheet_practice' && (
          <ESheetPractice
            subjectId={selectedSubjectId}
            currentChapter={currentChapter}
            activeSubjectName={activeSubject.name}
            grade={selectedGrade}
          />
        )}

        {/* TAB: VIVA VOCE */}
        {activeTab === 'viva_voce' && <VivaVoceStudio initialSubjectId={selectedSubjectId} />}

        {/* TAB: FORMULA & DEFINITION VAULT */}
        {activeTab === 'formulas' && (
          <div className="space-y-6">
            <div className="apple-glass-card p-6 rounded-2xl space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <IconCalculator className="w-5 h-5 text-emerald-500" />
                  <span>High-Yield Formulas: {activeSubject.name} — {currentChapter?.title}</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-white/50 mt-0.5">
                  Rendered via MathJax SVG for Section B and Section C numericals.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentChapter?.formulas && currentChapter.formulas.length > 0 ? (
                  currentChapter.formulas.map((form, idx) => (
                    <div key={idx} className="p-4 rounded-xl apple-glass-subtle space-y-2">
                      <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{form.name}</div>
                      <div className="text-base text-slate-900 dark:text-white bg-white/80 dark:bg-black/30 p-3 rounded-lg text-center border border-slate-200/70 dark:border-white/[0.06]">
                        <MathText content={form.latex} inline />
                      </div>
                      <div className="text-xs text-slate-600 dark:text-white/70">
                        <strong>Variables:</strong> {form.variables}
                      </div>
                      <div className="text-[11px] font-mono text-sky-700 dark:text-sky-300">
                        SI Units: {form.units}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full py-8 text-center text-slate-500 text-xs">
                    No formulas registered for this chapter — try Unit 1 or Unit 2 of Physics, Chemistry, or Mathematics.
                  </div>
                )}
              </div>
            </div>

            {currentChapter?.keyDefinitions && currentChapter.keyDefinitions.length > 0 && (
              <div className="apple-glass-card p-6 rounded-2xl space-y-4">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <IconBook className="w-5 h-5 text-sky-500" />
                  <span>Mandatory Board Definitions (Knowledge Level)</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentChapter.keyDefinitions.map((def, idx) => (
                    <div key={idx} className="p-4 rounded-xl apple-glass-subtle space-y-1">
                      <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300">{def.term}</div>
                      <p className="text-xs text-slate-600 dark:text-white/75 leading-relaxed">{def.definition}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: 2026 BOARD PREP GUIDE */}
        {activeTab === 'study_plan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="apple-glass-card p-6 rounded-2xl space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <IconAward className="w-5 h-5 text-amber-500" />
                <span>FBISE 2026 Restructured Paper Pattern: {activeSubject.name}</span>
              </h3>
              <div className="overflow-hidden rounded-xl border border-slate-200/80 dark:border-white/[0.08]">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-white/60">
                    <tr>
                      <th className="p-3">Section</th>
                      <th className="p-3">Format</th>
                      <th className="p-3">2026 Weightage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                    <tr>
                      <td className="p-3 font-bold text-emerald-700 dark:text-emerald-300">Section A (OMR)</td>
                      <td className="p-3">60 SLO-based MCQs (0.5 Mark each)</td>
                      <td className="p-3 font-mono font-bold">50% (30 Marks)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-sky-700 dark:text-sky-300">Section B (E-Sheet)</td>
                      <td className="p-3">6 Bounded Short Response Questions (6 Lines)</td>
                      <td className="p-3 font-mono font-bold">30% (18 Marks)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-bold text-amber-700 dark:text-amber-300">Section C (E-Sheet)</td>
                      <td className="p-3">Extended Response Questions (10 Lines)</td>
                      <td className="p-3 font-mono font-bold">20% (12 Marks)</td>
                    </tr>
                    <tr className="bg-slate-50 dark:bg-white/[0.04] font-bold">
                      <td className="p-3">Cognitive Split</td>
                      <td className="p-3">Knowledge / Understanding / Application</td>
                      <td className="p-3 font-mono">30% / 50% / 20%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="apple-glass-card p-6 rounded-2xl space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <IconHourglassEmpty className="w-5 h-5 text-emerald-500" />
                <span>4-Week Board Revision Strategy</span>
              </h3>
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl apple-tile-mint">
                  <div className="font-bold text-emerald-800 dark:text-emerald-300">Week 1: Definitions &amp; Formulas</div>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">Lock in the 30% Knowledge tier via the Formula Vault.</p>
                </div>
                <div className="p-3 rounded-xl apple-tile-blue">
                  <div className="font-bold text-sky-800 dark:text-sky-300">Week 2: Bounded E-Sheet SRQs</div>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">Practice writing crisp 6-line answers in the E-Sheet Box tab.</p>
                </div>
                <div className="p-3 rounded-xl apple-tile-amber">
                  <div className="font-bold text-amber-800 dark:text-amber-300">Week 3: Timed 60-MCQ OMR Drills</div>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">Use the OMR Simulator to practice 80-minute pacing.</p>
                </div>
                <div className="p-3 rounded-xl apple-tile-purple">
                  <div className="font-bold text-purple-800 dark:text-purple-300">Week 4: PBA &amp; Oral Viva Defense</div>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">Rehearse practicals aloud using the Viva Voce Coach.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: OFFICIAL TEXTBOOKS */}
        {activeTab === 'official_textbooks' && (
          <div className="space-y-6">
            {activeTextbook && (
              <div className="apple-glass-card p-6 md:p-8 rounded-2xl border border-emerald-500/30 space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                        Prescribed Campus Textbook
                      </span>
                      <span className="apple-glass-pill px-2.5 py-0.5 text-xs font-mono">
                        Class {activeTextbook.grade}th
                      </span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                      {activeTextbook.bookTitle}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-white/60">
                      {activeTextbook.publisher} • {activeTextbook.edition}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setInitialReaderChapter(undefined);
                      setReadingBook(activeTextbook);
                      setIsReaderModalOpen(true);
                    }}
                    className="apple-btn-emerald px-5 py-2.5 text-xs self-start lg:self-auto"
                  >
                    <IconBook className="w-4 h-4" />
                    <span>Open Textbook Reader</span>
                  </button>
                </div>

                {activeTextbook.chapters && activeTextbook.chapters.length > 0 && (
                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-3">
                    <h4 className="text-xs font-bold text-slate-500 dark:text-white/60 uppercase tracking-wider">
                      Jump Directly to Chapter ({activeTextbook.chapters.length} Units)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
                      {activeTextbook.chapters.map((ch) => (
                        <button
                          type="button"
                          key={ch.number}
                          onClick={() => {
                            setInitialReaderChapter(ch.number);
                            setReadingBook(activeTextbook);
                            setIsReaderModalOpen(true);
                          }}
                          className="p-3 rounded-xl apple-glass-subtle hover:border-sky-500/40 text-left transition-all space-y-1 group"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">Ch {ch.number}</span>
                            {ch.pageRange && (
                              <span className="text-[10px] text-slate-400 font-mono">{ch.pageRange}</span>
                            )}
                          </div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-300 truncate">
                            {ch.title}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gradeBooks.map((book: MasterTextbook) => (
                <div key={book.id} className="apple-glass-card p-5 rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-bold">
                        {book.subjectName}
                      </span>
                      <span className="apple-glass-pill px-2 py-0.5 text-[10px] font-mono">
                        {book.language || 'English'}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                      {book.bookTitle}
                    </h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setInitialReaderChapter(undefined);
                      setReadingBook(book);
                      setIsReaderModalOpen(true);
                    }}
                    className="apple-btn-emerald w-full py-2 text-xs"
                  >
                    <IconBook className="w-3.5 h-3.5" />
                    <span>Open Reader</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <TextbookReaderModal
        book={readingBook}
        isOpen={isReaderModalOpen}
        onClose={() => setIsReaderModalOpen(false)}
        initialChapterNumber={initialReaderChapter}
      />

      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
};
