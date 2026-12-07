import React, { FC, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  IconAward,
  IconBook,
  IconCamera,
  IconChalkboard,
  IconCheck,
  IconCheckbox,
  IconDatabase,
  IconFileText,
  IconPrinter,
  IconRefresh,
  IconSend,
  IconSettings,
  IconSparkles,
  IconTrash,
  IconWriting,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { FBISE_SUBJECTS, FBISE_GRADES, SubjectInfo } from '@/data/fbiseCurriculum';
import { getMasterTextbooks, MasterTextbook, getTextbookForSubject } from '@/data/vault/textbookRegistry';
import { FBISE_OFFICIAL_DOCUMENTS } from '@/data/fbiseOfficialRepository';
import { HandwritingGrader } from './HandwritingGrader';
import { FBISEOfficialOMRSheet } from './FBISEOfficialOMRSheet';
import { FBISEOfficialESheet } from './FBISEOfficialESheet';
import { FBISEDocumentVault } from './FBISEDocumentVault';
import { TextbookReaderModal } from '@/components/Common/TextbookReaderModal';
import {
  getFBISEOfficialPaper,
  generateBalancedFBISEPaper,
  FBISEPaperStructure,
} from '@/data/fbiseModelPaperEngine';
import { useCampusData } from '@/hooks/useCampusData';
import { generateCampusAIResponse } from '@/utils/app/aiGenerate';
import { MathText } from '@/components/Markdown/MathText';
import { useScrollContainer } from '@/hooks/useScrollEffects';
import { BackToTopButton } from '@/components/Common/ScrollEffects';

export const TeacherCockpit: FC = () => {
  const {
    state: { schoolName, selectedGrade },
  } = useContext(HomeContext);

  const { store, publishExam, deletePublishedExam } = useCampusData();
  const { containerRef, showBackToTop, scrollToTop } = useScrollContainer();

  const [activeTab, setActiveTab] = useState<
    'paper_generator' | 'published_exams' | 'ocr_grader' | 'lesson_planner' | 'rubric_evaluator' | 'fbise_vault'
  >('paper_generator');

  const [examPattern, setExamPattern] = useState<'2026_50_percent' | 'standard'>('2026_50_percent');
  const [paperSubView, setPaperSubView] = useState<'question_paper' | 'omr_sheet' | 'esheet_booklet'>('question_paper');

  // Master Textbook Vault State
  const [masterTextbooks, setMasterTextbooks] = useState<MasterTextbook[]>([]);
  const [selectedChapterNumbers, setSelectedChapterNumbers] = useState<number[]>([1, 2, 3]);
  const [isTextbookReaderOpen, setIsTextbookReaderOpen] = useState<boolean>(false);

  // Paper Generator Form State
  const [examTitle, setExamTitle] = useState<string>('Pre-Board Mock Examination 2026');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('computer_science');
  const [totalMarks, setTotalMarks] = useState<number>(60);
  const [timeAllowed, setTimeAllowed] = useState<string>('3 Hours (Sec-A: 1h20m, Sec-B+C: 1h40m)');
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);
  const [paperGenerated, setPaperGenerated] = useState<boolean>(true);
  const [isGeneratingPaper, setIsGeneratingPaper] = useState<boolean>(false);
  const [paperGenerationNotice, setPaperGenerationNotice] = useState<string | null>(null);
  const [generatedPaper, setGeneratedPaper] = useState<FBISEPaperStructure | null>(null);

  useEffect(() => {
    setMasterTextbooks(getMasterTextbooks());
  }, []);

  // Sync chapters and reset generated paper when grade or subject changes
  useEffect(() => {
    const tb =
      getTextbookForSubject(selectedSubjectId, selectedGrade) ||
      masterTextbooks.find((b) => b.subjectId === selectedSubjectId && b.grade === (selectedGrade as any));
    if (tb && tb.chapters && tb.chapters.length > 0) {
      const availableNums = tb.chapters.map((c) => c.number);
      setSelectedChapterNumbers((prev) => {
        const valid = prev.filter((n) => availableNums.includes(n));
        return valid.length > 0 ? valid : availableNums.slice(0, Math.min(2, availableNums.length));
      });
    }
    setGeneratedPaper(null);
    setPaperGenerationNotice(null);
  }, [selectedGrade, selectedSubjectId]);


  // Lesson Planner Form State
  const [lessonSubjectId, setLessonSubjectId] = useState<string>('physics');
  const [lessonTopic, setLessonTopic] = useState<string>("Newton's Second Law of Motion & Momentum");
  const [lessonClass, setLessonClass] = useState<string>(selectedGrade || '9');
  const [isGeneratingPlan, setIsGeneratingPlan] = useState<boolean>(false);
  const [lessonPlanData, setLessonPlanData] = useState<{
    slo: string;
    apparatus: string;
    hook: string;
    instruction: string;
    activity: string;
    exitTicket: string;
    homework: string;
  } | null>(null);

  // Rubric Evaluator State
  const [rubricQuestion, setRubricQuestion] = useState<string>(
    "State and explain Newton's Second Law of Motion. (3 Marks)"
  );
  const [rubricScheme, setRubricScheme] = useState<string>(
    '1 mark for proportionality statement (a proportional to F and inversely proportional to m), 1 mark for F=ma derivation, 1 mark for vector direction & SI unit Newton.'
  );
  const [rubricMaxMarks, setRubricMaxMarks] = useState<number>(3);
  const [studentAnswer, setStudentAnswer] = useState<string>(
    'Acceleration is produced when force is applied. It is directly proportional to force and inversely to mass.'
  );
  const [isEvaluatingRubric, setIsEvaluatingRubric] = useState<boolean>(false);
  const [evaluationResult, setEvaluationResult] = useState<{
    score: string;
    pct: number;
    strengths: string[];
    missingElements: string[];
    examinerTip: string;
  } | null>(null);

  const activeSubject: SubjectInfo =
    FBISE_SUBJECTS.find((s) => s.id === selectedSubjectId) || FBISE_SUBJECTS[0];

  const activeTextbook =
    getTextbookForSubject(selectedSubjectId, selectedGrade) ||
    masterTextbooks.find((b) => b.subjectId === selectedSubjectId && b.grade === (selectedGrade as any)) ||
    masterTextbooks.find((b) => b.subjectId === selectedSubjectId) ||
    masterTextbooks[0];

  const officialPaper = getFBISEOfficialPaper(
    selectedSubjectId,
    selectedGrade,
    examPattern === '2026_50_percent'
  );

  const activePaper = generatedPaper || officialPaper;

  const handleGeneratePaper = () => {
    if (selectedChapterNumbers.length === 0) {
      toast.error('Please select at least one chapter from the prescribed textbook.');
      return;
    }

    setIsGeneratingPaper(true);
    setPaperGenerationNotice(null);

    setTimeout(() => {
      const newPaper = generateBalancedFBISEPaper({
        subjectId: selectedSubjectId,
        grade: selectedGrade,
        is50Percent: examPattern === '2026_50_percent',
        selectedChapterNumbers,
        textbook: activeTextbook,
        examTitle,
        totalMarks,
        timeAllowed,
        schoolName: schoolName || 'ARMY PUBLIC SCHOOL AND COLLEGE POTHWAR',
      });

      setGeneratedPaper(newPaper);
      setPaperGenerated(true);
      setIsGeneratingPaper(false);
      setPaperGenerationNotice(
        `Examination Paper compiled strictly from Units: ${selectedChapterNumbers.sort((a, b) => a - b).join(', ')} • 30% K / 50% U / 20% A TOS Verified`
      );
      toast.success('Balanced FBISE Examination Paper generated');

      setTimeout(() => {
        const deliverableEl = document.getElementById('examination-deliverable-section');
        if (deliverableEl) {
          deliverableEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }, 350);
  };

  const handlePublishToStudentStudio = () => {
    publishExam(examTitle, activePaper);
    toast.success(`Published "${examTitle}" to Student Studio OMR & E-Sheet!`);
  };

  const handleBuildLessonPlan = async () => {
    setIsGeneratingPlan(true);
    const subjName = FBISE_SUBJECTS.find((s) => s.id === lessonSubjectId)?.name || lessonSubjectId;

    const aiReply = await generateCampusAIResponse({
      prompt: `Create a 45-minute FBISE SNC lesson plan for Class ${lessonClass}th ${subjName} on "${lessonTopic}". Return strictly JSON with keys: slo, apparatus, hook, instruction, activity, exitTicket, homework. Use $...$ for any LaTeX formulas.`,
      systemPrompt: 'You are an FBISE Master Teacher Trainer. Output valid JSON only.',
      temperature: 0.4,
      timeoutMs: 10000,
    });

    if (aiReply) {
      try {
        const parsed = JSON.parse(aiReply.replace(/```json|```/g, '').trim());
        setLessonPlanData({
          slo: parsed.slo || `Explain and apply core principles of ${lessonTopic}.`,
          apparatus: parsed.apparatus || `Whiteboard, Class ${lessonClass}th ${subjName} Textbook, visual chart.`,
          hook: parsed.hook || `Open with a real-life demonstration connected to ${lessonTopic}.`,
          instruction: parsed.instruction || `Present core definitions, equations, and worked examples for ${lessonTopic}.`,
          activity: parsed.activity || `Paired problem solving: Support Tier & Challenge Tier tasks on ${lessonTopic}.`,
          exitTicket: parsed.exitTicket || `2-minute written check verifying understanding of ${lessonTopic}.`,
          homework: parsed.homework || `Complete FBISE textbook review questions on ${lessonTopic}.`,
        });
        toast.success('AI Lesson Plan compiled');
        setIsGeneratingPlan(false);
        return;
      } catch {
        // Fall through to structured subject-specific template
      }
    }

    setLessonPlanData({
      slo: `Students in Class ${lessonClass}th ${subjName} will define, derive, and apply "${lessonTopic}" to solve FBISE Knowledge (30%), Understanding (50%), and Application (20%) board items.`,
      apparatus: `Whiteboard, Class ${lessonClass}th NBF ${subjName} Textbook, visual diagram cards, and E-Sheet response rubric.`,
      hook: `Pose an intriguing diagnostic scenario on "${lessonTopic}" and ask pairs to predict the outcome before formalizing the rule.`,
      instruction: `Break "${lessonTopic}" into 3 clear conceptual pillars, highlight common board misconceptions, and solve one worked FBISE past-paper problem step-by-step.`,
      activity: `Differentiated Practice (15 min): Support Tier practices core definitions & unit conversions; Challenge Tier solves a multi-step application prompt on "${lessonTopic}".`,
      exitTicket: `Students write a concise 4-line E-Sheet response summarizing the key principle of "${lessonTopic}" with explicit units/examples.`,
      homework: `Attempt 2 short response questions and 5 MCQs on "${lessonTopic}" in the Nova Student Studio.`,
    });
    toast.success(`45-min Lesson Plan ready for ${subjName}: ${lessonTopic}`);
    setIsGeneratingPlan(false);
  };

  const handleEvaluateRubric = async () => {
    if (!studentAnswer.trim()) {
      toast.error('Please enter a student response to evaluate.');
      return;
    }
    setIsEvaluatingRubric(true);

    const aiReply = await generateCampusAIResponse({
      prompt: `Grade this FBISE student answer.\nQuestion (${rubricMaxMarks} Marks): ${rubricQuestion}\nMarking Scheme: ${rubricScheme}\nStudent Answer: ${studentAnswer}\nReturn strictly JSON: { "awarded": number, "strengths": string[], "missingElements": string[], "examinerTip": string }.`,
      systemPrompt: 'You are a Senior FBISE Board Examiner. Output valid JSON only.',
      temperature: 0.2,
      timeoutMs: 10000,
    });

    if (aiReply) {
      try {
        const parsed = JSON.parse(aiReply.replace(/```json|```/g, '').trim());
        const awarded = Math.min(rubricMaxMarks, Math.max(0, Number(parsed.awarded) || 0));
        const pct = Math.round((awarded / rubricMaxMarks) * 100);
        setEvaluationResult({
          score: `${awarded.toFixed(1)} / ${rubricMaxMarks}.0 Marks`,
          pct,
          strengths: parsed.strengths || ['Relevant points addressed'],
          missingElements: parsed.missingElements || [],
          examinerTip: parsed.examinerTip || 'Verify units and exact board terminology.',
        });
        setIsEvaluatingRubric(false);
        return;
      } catch {
        // Fall through to deterministic rubric evaluator
      }
    }

    // Deterministic keyword & rubric overlap scoring
    const stopWords = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'are', 'was', 'into', 'when', 'mark', 'marks']);
    const keywords = Array.from(
      new Set(
        `${rubricQuestion} ${rubricScheme}`
          .toLowerCase()
          .replace(/[^a-z0-9\s=]/g, ' ')
          .split(/\s+/)
          .filter((w) => w.length >= 4 && !stopWords.has(w))
      )
    ).slice(0, 10);

    const ansLower = studentAnswer.toLowerCase();
    const matched = keywords.filter((kw) => ansLower.includes(kw));
    const missing = keywords.filter((kw) => !ansLower.includes(kw));
    const lengthScore = Math.min(1, studentAnswer.trim().split(/\s+/).length / 18);
    const keywordRatio = keywords.length > 0 ? matched.length / keywords.length : 0.5;
    const rawRatio = Math.min(0.95, keywordRatio * 0.65 + lengthScore * 0.35);
    const awarded = Math.round(rawRatio * rubricMaxMarks * 2) / 2;
    const pct = Math.round((awarded / rubricMaxMarks) * 100);

    setEvaluationResult({
      score: `${awarded.toFixed(1)} / ${rubricMaxMarks}.0 Marks`,
      pct,
      strengths:
        matched.length > 0
          ? [`Covered key concepts: ${matched.slice(0, 4).join(', ')}`, `Response depth: ${studentAnswer.trim().split(/\s+/).length} words`]
          : ['Attempted structured written explanation'],
      missingElements:
        missing.length > 0
          ? [`Missing rubric terms: ${missing.slice(0, 4).join(', ')}`, 'Verify explicit formula/units or concluding statement']
          : ['Minor polish needed for full board distinction'],
      examinerTip: `Target the exact marking rubric (${rubricScheme.slice(0, 120)}) to convert ${awarded.toFixed(1)} into full ${rubricMaxMarks}/${rubricMaxMarks} marks.`,
    });
    setIsEvaluatingRubric(false);
  };

  const tosTotals = useMemo(() => {
    const k = activePaper.tosGrid.reduce((a, r) => a + r.knowledgeMarks, 0);
    const u = activePaper.tosGrid.reduce((a, r) => a + r.understandingMarks, 0);
    const app = activePaper.tosGrid.reduce((a, r) => a + r.applicationMarks, 0);
    const tot = activePaper.tosGrid.reduce((a, r) => a + r.totalMarks, 0);
    return { k, u, a: app, tot };
  }, [activePaper.tosGrid]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full w-full apple-canvas text-slate-900 dark:text-slate-100 overflow-y-auto p-4 md:p-8 pb-32"
    >
      <div className="max-w-7xl mx-auto w-full space-y-5">
        {/* Workspace Toolbar */}
        <div className="no-print apple-glass p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-sky-700 dark:text-sky-300 font-semibold">
                FBISE TOS: 30% K / 50% U / 20% A
              </span>
              <span className="text-[11px] text-slate-500 dark:text-white/40 font-mono">Faculty &amp; Exam Suite</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Teacher Cockpit
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePublishToStudentStudio}
              className="apple-btn-emerald px-4 py-2 text-xs"
            >
              <IconSend className="w-4 h-4" />
              <span>Publish to Student Studio</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="apple-btn-secondary px-4 py-2 text-xs"
            >
              <IconPrinter className="w-4 h-4 text-sky-500" />
              <span>Print Document</span>
            </button>
          </div>
        </div>

        {/* Sticky Tab Navigation */}
        <div className="no-print sticky top-2 z-20 apple-segmented-control inline-flex flex-wrap items-center p-1.5 gap-1 max-w-full shadow-sm">
          {[
            { id: 'paper_generator', label: 'TOS Paper Generator', icon: <IconFileText className="w-4 h-4" /> },
            { id: 'published_exams', label: `Published (${store.publishedExams.length})`, icon: <IconCheckbox className="w-4 h-4 text-emerald-500" /> },
            { id: 'ocr_grader', label: 'Vision OCR Grader', icon: <IconCamera className="w-4 h-4" /> },
            { id: 'lesson_planner', label: 'SNC Lesson Planner', icon: <IconBook className="w-4 h-4" /> },
            { id: 'rubric_evaluator', label: 'Rubric Evaluator', icon: <IconAward className="w-4 h-4" /> },
            { id: 'fbise_vault', label: `FBISE Vault (${FBISE_OFFICIAL_DOCUMENTS.length})`, icon: <IconDatabase className="w-4 h-4 text-amber-500" /> },
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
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

        {/* TAB 1: EXAM PAPER GENERATOR */}
        {activeTab === 'paper_generator' && (
          <div className="space-y-5">
            {/* Configuration Form (Hidden in print) */}
            <div className="no-print apple-glass-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-3">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                  <IconSettings className="w-4 h-4 text-sky-500" />
                  <span>Paper Specifications (TOS Settings)</span>
                </h3>
                <span className="text-xs text-sky-600 dark:text-sky-400 font-mono tabular-nums font-semibold">
                  TOS Ratio: 30% K | 50% U | 20% A
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                <div>
                  <label className="text-xs text-slate-600 dark:text-white/50 block mb-1 font-medium">Scheme Pattern</label>
                  <select
                    value={examPattern}
                    onChange={(e) => {
                      const val = e.target.value as '2026_50_percent' | 'standard';
                      setExamPattern(val);
                      if (val === '2026_50_percent') {
                        setTotalMarks(60);
                        setTimeAllowed('3 Hours (Sec-A: 1h20m, Sec-B+C: 1h40m)');
                      } else {
                        setTotalMarks(65);
                        setTimeAllowed('2 Hours 45 Minutes');
                      }
                    }}
                    className="w-full apple-input px-3 py-2 text-xs font-semibold text-emerald-400"
                  >
                    <option value="2026_50_percent" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                      FBISE 2026 50% MCQs (60m)
                    </option>
                    <option value="standard" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                      Standard Pattern (65m)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-600 dark:text-white/50 block mb-1 font-medium">Subject</label>
                  <select
                    value={selectedSubjectId}
                    onChange={(e) => {
                      const newSub = e.target.value;
                      setSelectedSubjectId(newSub);
                      const newTb =
                        getTextbookForSubject(newSub, selectedGrade) ||
                        masterTextbooks.find((b) => b.subjectId === newSub && b.grade === (selectedGrade as any)) ||
                        masterTextbooks.find((b) => b.subjectId === newSub);
                      const subInfo = FBISE_SUBJECTS.find((s) => s.id === newSub);
                      const availableChapters = newTb?.chapters || subInfo?.chapters || [];
                      const initialNums = availableChapters
                        .slice(0, Math.min(3, availableChapters.length))
                        .map((c) => c.number);
                      setSelectedChapterNumbers(initialNums.length > 0 ? initialNums : [1, 2]);
                      setGeneratedPaper(null);
                      setPaperGenerationNotice(null);
                      const paper = getFBISEOfficialPaper(newSub, selectedGrade, examPattern === '2026_50_percent');
                      setTotalMarks(paper.totalMarks);
                      setTimeAllowed(paper.timeAllowed);
                    }}
                    className="w-full apple-input px-3 py-2 text-xs"
                  >
                    {FBISE_SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-600 dark:text-white/50 block mb-1 font-medium">Exam Title</label>
                  <input
                    type="text"
                    value={examTitle}
                    onChange={(e) => setExamTitle(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600 dark:text-white/50 block mb-1 font-medium">Total Marks</label>
                  <input
                    type="number"
                    value={totalMarks}
                    onChange={(e) => setTotalMarks(parseInt(e.target.value) || 0)}
                    className="w-full apple-input px-3 py-2 text-xs font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-600 dark:text-white/50 block mb-1 font-medium">Time Allowed</label>
                  <input
                    type="text"
                    value={timeAllowed}
                    onChange={(e) => setTimeAllowed(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Prescribed School Textbook Banner */}
              <div className="p-3.5 rounded-xl apple-glass-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-sky-500/20">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/30 shrink-0">
                    <IconBook className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] text-sky-600 dark:text-sky-400 font-mono font-medium">
                        Prescribed Campus Textbook:
                      </span>
                      {activeTextbook?.totalPages && (
                        <span className="apple-glass-pill px-1.5 py-0.5 text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
                          {activeTextbook.totalPages} Pages • {activeTextbook.fileSizeFormatted}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white truncate mt-0.5">
                      {activeTextbook ? activeTextbook.bookTitle : `${activeSubject.name} - National Book Foundation (NBF)`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                  {activeTextbook && (
                    <button
                      type="button"
                      onClick={() => setIsTextbookReaderOpen(true)}
                      className="apple-btn-brand px-3 py-1.5 text-xs"
                    >
                      <IconBook className="w-3.5 h-3.5" />
                      <span>Open Prescribed Book</span>
                    </button>
                  )}
                  <span className="apple-glass-pill px-2 py-1 text-[10px] font-mono whitespace-nowrap">
                    Official FBISE Master
                  </span>
                </div>
              </div>

              {/* Chapter Multi-Select Filter */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-slate-700 dark:text-white/70 font-medium flex items-center gap-1.5">
                    <span>Select Chapters to Test (Draws strictly from Prescribed Book):</span>
                  </label>
                  <span className="text-[11px] text-sky-600 dark:text-sky-400 font-mono tabular-nums font-semibold">
                    {selectedChapterNumbers.length} Chapters Selected
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                  {(activeTextbook?.chapters || activeSubject.chapters).map((ch) => {
                    const isChecked = selectedChapterNumbers.includes(ch.number);
                    return (
                      <label
                        key={ch.number}
                        className={`flex items-center gap-2 p-2 rounded-xl border text-xs cursor-pointer transition-all ${
                          isChecked
                            ? 'bg-sky-500/15 border-sky-500/40 text-slate-900 dark:text-white font-medium'
                            : 'apple-glass-subtle text-slate-600 dark:text-white/60 hover:border-sky-500/30'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedChapterNumbers([...selectedChapterNumbers, ch.number]);
                            } else {
                              setSelectedChapterNumbers(selectedChapterNumbers.filter((n) => n !== ch.number));
                            }
                          }}
                          className="rounded border-slate-300 dark:border-white/20 text-sky-500 focus:ring-sky-500"
                        />
                        <div className="truncate">
                          <span className="font-mono text-sky-600 dark:text-sky-400 font-medium">Ch {ch.number}: </span>
                          <span>{ch.title}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white">
                  <input
                    type="checkbox"
                    checked={includeAnswerKey}
                    onChange={(e) => setIncludeAnswerKey(e.target.checked)}
                    className="rounded border-slate-300 dark:border-white/20 text-sky-500 focus:ring-sky-500"
                  />
                  <span>Attach Teacher&apos;s Answer Key &amp; Marking Rubric</span>
                </label>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePublishToStudentStudio}
                    className="apple-btn-emerald text-xs py-2 px-4"
                  >
                    <IconSend className="w-3.5 h-3.5" />
                    <span>Publish to Student Studio</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleGeneratePaper}
                    disabled={isGeneratingPaper || selectedChapterNumbers.length === 0}
                    className="apple-btn-brand shadow-md relative flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isGeneratingPaper ? (
                      <>
                        <IconRefresh className="w-4 h-4 animate-spin text-white" />
                        <span>Compiling Balanced Paper...</span>
                      </>
                    ) : (
                      <>
                        <IconSparkles className="w-4 h-4" />
                        <span>Generate Balanced Paper</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Examination Deliverable Switcher */}
            {paperGenerated && (
              <div id="examination-deliverable-section" className="space-y-3 pt-2">
                {paperGenerationNotice && (
                  <div className="no-print flex items-center justify-between p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">
                        ✓
                      </div>
                      <span className="font-medium">{paperGenerationNotice}</span>
                    </div>
                    <span className="apple-glass-pill px-2 py-0.5 text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
                      FBISE TOS Standard
                    </span>
                  </div>
                )}

                <div className="no-print flex flex-wrap items-center justify-between gap-3 apple-glass-card p-3 rounded-2xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium text-slate-600 dark:text-white/60">Deliverable:</span>
                    <div className="apple-segmented-control inline-flex items-center p-1 gap-1">
                      <button
                        type="button"
                        onClick={() => setPaperSubView('question_paper')}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          paperSubView === 'question_paper'
                            ? 'apple-segmented-active'
                            : 'text-slate-600 dark:text-white/60'
                        }`}
                      >
                        <IconFileText className="w-3.5 h-3.5 inline mr-1" />
                        Question Paper
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaperSubView('omr_sheet')}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          paperSubView === 'omr_sheet'
                            ? 'apple-segmented-active'
                            : 'text-slate-600 dark:text-white/60'
                        }`}
                      >
                        <IconCheckbox className="w-3.5 h-3.5 inline mr-1 text-emerald-500" />
                        Official OMR Sheet
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaperSubView('esheet_booklet')}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                          paperSubView === 'esheet_booklet'
                            ? 'apple-segmented-active'
                            : 'text-slate-600 dark:text-white/60'
                        }`}
                      >
                        <IconWriting className="w-3.5 h-3.5 inline mr-1 text-sky-500" />
                        Ruled E-Sheet Booklet
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('fbise_vault')}
                      className="apple-btn-secondary text-xs py-1.5 px-3"
                    >
                      <IconDatabase className="w-3.5 h-3.5 text-amber-500" />
                      <span>FBISE Vault ({FBISE_OFFICIAL_DOCUMENTS.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={handlePrint}
                      className="apple-btn-emerald text-xs py-1.5 px-3"
                    >
                      <IconPrinter className="w-3.5 h-3.5" />
                      <span>Print Current View</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Sub-view: Official OMR Sheet */}
            {paperGenerated && paperSubView === 'omr_sheet' && (
              <FBISEOfficialOMRSheet
                schoolName={schoolName || 'ARMY PUBLIC SCHOOL AND COLLEGE POTHWAR'}
                subjectName={activePaper.subjectName}
                grade={selectedGrade}
                examTitle={examTitle}
                versionCode={activePaper.versionCode}
                totalQuestions={activePaper.mcqs.length}
              />
            )}

            {/* Sub-view: Official Ruled E-Sheet Booklet */}
            {paperGenerated && paperSubView === 'esheet_booklet' && (
              <FBISEOfficialESheet
                schoolName={schoolName || 'ARMY PUBLIC SCHOOL AND COLLEGE POTHWAR'}
                subjectName={activePaper.subjectName}
                grade={selectedGrade}
                examTitle={examTitle}
                questions={{
                  q2Parts: activePaper.srqs.map((s) => ({
                    part: s.part,
                    question: s.question,
                    marks: s.marks,
                  })),
                  erqList: activePaper.erqs.map((e) => ({
                    questionNumber: e.questionNumber,
                    question: `(a) ${e.partA?.text || ''} (b) ${e.partB?.text || ''}`,
                    marks: (e.partA?.marks || 4) + (e.partB?.marks || 2),
                  })),
                }}
              />
            )}

            {/* Sub-view: Question Paper */}
            {paperGenerated && paperSubView === 'question_paper' && (
              <div className="printable-document bg-white text-black p-4 sm:p-8 md:p-12 shadow-2xl border-2 border-black max-w-5xl mx-auto font-serif space-y-6">
                {/* Official Board Paper Header */}
                <div className="text-center border-b-2 border-black pb-3 space-y-1">
                  <div className="text-[11px] uppercase tracking-widest font-black text-black">
                    Federal Board of Intermediate and Secondary Education Islamabad
                  </div>
                  <h2 className="text-lg sm:text-xl font-black uppercase tracking-tight text-black">
                    {examTitle || `Federal Board ${selectedGrade === '9' ? 'SSC-I' : selectedGrade === '10' ? 'SSC-II' : selectedGrade === '11' ? 'HSSC-I' : 'HSSC-II'} Examination`}
                  </h2>
                  <h3 className="text-sm sm:text-base font-bold uppercase tracking-wide text-black">
                    {activePaper.subjectName} — Class {selectedGrade}th ({totalMarks} Marks)
                  </h3>
                  <div className="text-[11px] font-sans text-gray-700">
                    Time Allowed: {timeAllowed} • Curriculum 2022–23 / FBISE TOS 30-50-20 Standard
                  </div>
                  <div className="text-[10px] font-sans font-semibold text-gray-800 flex flex-wrap justify-between items-center pt-1.5 px-2 border-t border-gray-300">
                    <span>Prescribed Campus: <strong>{schoolName || 'ARMY PUBLIC SCHOOL AND COLLEGE POTHWAR'}</strong></span>
                    <span>Version Code: <strong className="underline font-mono">{activePaper.versionCode}</strong></span>
                  </div>
                </div>

                {/* Tested Syllabus Banner if selective */}
                {activePaper.selectedUnitsSummary && (
                  <div className="text-[11px] font-sans text-gray-900 bg-gray-50 border border-black px-3 py-1.5 flex flex-wrap justify-between items-center gap-2">
                    <span><strong>SELECTED UNITS TESTED:</strong> {activePaper.selectedUnitsSummary}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wide bg-black text-white px-2 py-0.5 font-mono">
                      FBISE TOS COMPLIANT (30% K / 50% U / 20% A)
                    </span>
                  </div>
                )}

                {/* SECTION A: OFFICIAL 3-BOX HEADER BLOCK (ROLL NO & VERSION NO BUBBLE MATRIX) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 border-2 border-black p-2 bg-white text-xs font-sans">
                  {/* Left Box: Marks, Time, Instructions & Candidate Sign */}
                  <div className="flex flex-col justify-between border-b md:border-b-0 md:border-r border-black pr-2 pb-2 md:pb-0 space-y-2">
                    <div>
                      <div className="font-serif font-black text-sm uppercase text-black">
                        Section - A (Marks {activePaper.sectionAMarks})
                      </div>
                      <div className="font-bold text-[11px] text-gray-800">
                        Time Allowed: {examPattern === '2026_50_percent' ? '1 Hour 20 Minutes' : '20 Minutes'}
                      </div>
                    </div>
                    <div className="text-[9.5px] leading-tight text-gray-800 space-y-1">
                      <p><strong>Section-A is compulsory.</strong> All parts of this section are to be answered on this page and handed over to the Centre Superintendent.</p>
                      <p className="font-semibold">Deleting / overwriting is not allowed. Do not use lead pencil.</p>
                    </div>
                    <div className="pt-2 border-t border-dashed border-gray-400 text-[10px] text-black">
                      Candidate Sign. <span className="inline-block border-b border-black w-28"></span>
                    </div>
                  </div>

                  {/* Middle Box: ROLL NUMBER (6 Digits + Bubble Grid) */}
                  <div className="border-b md:border-b-0 md:border-r border-black px-2 pb-2 md:pb-0 flex flex-col items-center">
                    <span className="font-serif font-bold text-xs uppercase mb-1 text-black">ROLL NUMBER</span>
                    <div className="grid grid-cols-6 gap-1 mb-1">
                      {[1, 2, 3, 4, 5, 6].map((col) => (
                        <div key={col} className="w-5 h-6 border border-black flex items-center justify-center font-bold text-xs bg-gray-50"></div>
                      ))}
                    </div>
                    <div className="grid grid-cols-6 gap-1 text-[8px] font-sans font-bold text-gray-700">
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                        <React.Fragment key={digit}>
                          {[1, 2, 3, 4, 5, 6].map((col) => (
                            <div key={`${digit}-${col}`} className="w-5 h-3.5 flex items-center justify-center">
                              <span className="w-3.5 h-3.5 rounded-full border border-black flex items-center justify-center text-[7px]">
                                {digit}
                              </span>
                            </div>
                          ))}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Right Box: Version No. (4 Digits + Bubble Grid + Invigilator Sign) */}
                  <div className="pl-2 flex flex-col items-center justify-between">
                    <div className="flex flex-col items-center w-full">
                      <span className="font-serif font-bold text-xs uppercase mb-1 text-black">Version No.</span>
                      <div className="grid grid-cols-4 gap-1 mb-1">
                        {activePaper.versionCode.split('').map((char, idx) => (
                          <div key={idx} className="w-5 h-6 border border-black flex items-center justify-center font-bold text-xs bg-gray-100 font-mono text-black">
                            {char}
                          </div>
                        ))}
                      </div>
                      <div className="grid grid-cols-4 gap-1 text-[8px] font-sans font-bold text-gray-700">
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                          <React.Fragment key={digit}>
                            {activePaper.versionCode.split('').map((vChar, col) => {
                              const isShaded = parseInt(vChar) === digit;
                              return (
                                <div key={`${digit}-${col}`} className="w-5 h-3.5 flex items-center justify-center">
                                  <span className={`w-3.5 h-3.5 rounded-full border border-black flex items-center justify-center text-[7px] ${isShaded ? 'bg-black text-white font-bold' : ''}`}>
                                    {digit}
                                  </span>
                                </div>
                              );
                            })}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="pt-2 border-t border-dashed border-gray-400 text-[10px] w-full text-center text-black">
                      Invigilator Sign. <span className="inline-block border-b border-black w-24"></span>
                    </div>
                  </div>
                </div>

                {/* SECTION A: OFFICIAL OBJECTIVE QUESTION TABLE */}
                <div className="space-y-2 font-serif">
                  <div className="font-bold text-xs sm:text-sm text-black">
                    Q1. Fill the relevant bubble against each question according to the curriculum. Each part carries one mark.
                  </div>

                  <div className="overflow-x-auto border-2 border-black">
                    <table className="w-full text-xs text-left border-collapse bg-white">
                      <thead>
                        <tr className="border-b-2 border-black bg-gray-100 text-black font-bold font-serif text-[11px]">
                          <th className="p-1.5 border-r border-black w-12 text-center">Sr. no.</th>
                          <th className="p-1.5 border-r border-black">Question</th>
                          <th className="p-1.5 border-r border-black w-20 sm:w-28 text-center">A</th>
                          <th className="p-1.5 border-r border-black w-20 sm:w-28 text-center">B</th>
                          <th className="p-1.5 border-r border-black w-20 sm:w-28 text-center">C</th>
                          <th className="p-1.5 border-r border-black w-20 sm:w-28 text-center">D</th>
                          <th className="p-1.5 w-24 text-center font-sans">A &nbsp; B &nbsp; C &nbsp; D</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activePaper.mcqs.map((mcq, idx) => {
                          const romanNumerals = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv', 'xvi', 'xvii', 'xviii', 'xix', 'xx', 'xxi', 'xxii', 'xxiii', 'xxiv', 'xxv', 'xxvi', 'xxvii', 'xxviii', 'xxix', 'xxx'];
                          const srNo = romanNumerals[idx] || String(idx + 1);
                          const optA = mcq.options.find((o) => o.label === 'A')?.text || '';
                          const optB = mcq.options.find((o) => o.label === 'B')?.text || '';
                          const optC = mcq.options.find((o) => o.label === 'C')?.text || '';
                          const optD = mcq.options.find((o) => o.label === 'D')?.text || '';

                          return (
                            <tr key={mcq.id} className="border-b border-gray-400 hover:bg-gray-50/70">
                              <td className="p-1.5 border-r border-black text-center font-bold text-[11px] align-top text-black">
                                {srNo}.
                              </td>
                              <td className="p-1.5 border-r border-black leading-snug align-top">
                                <div className="font-semibold text-black">{mcq.question}</div>
                                <div className="text-[9px] font-mono text-gray-500 mt-0.5">
                                  [{mcq.percentageTag}] [Unit {mcq.unitNo}]
                                </div>
                              </td>
                              <td className="p-1.5 border-r border-black text-[11px] align-top text-gray-900">{optA}</td>
                              <td className="p-1.5 border-r border-black text-[11px] align-top text-gray-900">{optB}</td>
                              <td className="p-1.5 border-r border-black text-[11px] align-top text-gray-900">{optC}</td>
                              <td className="p-1.5 border-r border-black text-[11px] align-top text-gray-900">{optD}</td>
                              <td className="p-1.5 text-center align-middle whitespace-nowrap font-sans">
                                <div className="flex justify-center items-center gap-1 text-[8.5px] text-gray-600 font-bold">
                                  <span className="w-3.5 h-3.5 rounded-full border border-black flex items-center justify-center">A</span>
                                  <span className="w-3.5 h-3.5 rounded-full border border-black flex items-center justify-center">B</span>
                                  <span className="w-3.5 h-3.5 rounded-full border border-black flex items-center justify-center">C</span>
                                  <span className="w-3.5 h-3.5 rounded-full border border-black flex items-center justify-center">D</span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SECTION B & C SEPARATOR (SECOND SHEET OF EXAMINATION PAPER) */}
                <div className="page-break pt-8 border-t-4 border-double border-black space-y-4 font-serif">
                  <div className="text-center space-y-0.5 border-b border-black pb-2">
                    <div className="text-sm font-black uppercase tracking-widest text-black">
                      Federal Board {selectedGrade === '9' ? 'SSC-I' : selectedGrade === '10' ? 'SSC-II' : selectedGrade === '11' ? 'HSSC-I' : 'HSSC-II'} Examination
                    </div>
                    <div className="text-base font-black uppercase text-black">
                      {activePaper.subjectName} Examination Paper
                    </div>
                    <div className="text-[11px] text-gray-700 font-sans">
                      (Curriculum 2022-23) Inclusive Scheme of Studies 2024 / Annual Examination 2026
                    </div>
                    <div className="flex justify-between items-center text-xs font-bold pt-1 text-black font-sans">
                      <span>Time allowed: {timeAllowed}</span>
                      <span>Total Marks (Sec B+C): {activePaper.sectionBMarks + activePaper.sectionCMarks}</span>
                    </div>
                  </div>

                  <div className="p-2 border border-black bg-gray-50 text-[10.5px] leading-relaxed text-black font-sans">
                    <strong>Note:</strong> Answer all parts from Section &apos;B&apos; and all questions from Section &apos;C&apos; on the E-sheet. Write your answers in the allotted/given spaces.
                  </div>

                  {/* SECTION B: SHORT RESPONSE QUESTIONS (SRQS) */}
                  <div className="space-y-2">
                    <div className="border-b-2 border-black pb-1 flex justify-between items-center font-bold text-sm uppercase text-black">
                      <span>SECTION – B (Marks {activePaper.sectionBMarks})</span>
                      <span className="text-xs font-mono font-normal">3 Marks Each</span>
                    </div>

                    <div className="border-2 border-black">
                      <table className="w-full text-xs text-left border-collapse bg-white">
                        <thead>
                          <tr className="border-b-2 border-black bg-gray-100 font-bold text-[11px] text-black">
                            <th className="p-2 border-r border-black w-12 text-center">Part</th>
                            <th className="p-2 border-r border-black">Question</th>
                            <th className="p-2 w-16 text-center font-mono">Marks</th>
                          </tr>
                        </thead>
                        <tbody>
                          {activePaper.srqs.map((srq) => (
                            <tr key={srq.part} className="border-b border-gray-300 hover:bg-gray-50/70">
                              <td className="p-2 border-r border-black text-center font-bold font-mono align-top text-black">
                                {srq.part}
                              </td>
                              <td className="p-2 border-r border-black align-top space-y-1">
                                <div className="font-semibold text-black leading-relaxed">{srq.question}</div>
                                <div className="flex flex-wrap gap-2 text-[9.5px] font-sans text-gray-600">
                                  <span>[SLO: {srq.sloCode}]</span>
                                  <span>[Cognitive: {srq.cognitiveLevel === 'K' ? 'Knowledge (K)' : srq.cognitiveLevel === 'U' ? 'Understanding (U)' : 'Application (A)'}]</span>
                                  <span className="text-gray-500 font-mono">[Designated E-Sheet Box: Q2-{srq.part}]</span>
                                </div>
                              </td>
                              <td className="p-2 text-center font-mono font-bold text-black align-middle text-[11px]">
                                3
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* SECTION C: EXTENDED RESPONSE QUESTIONS (ERQS) */}
                  <div className="space-y-2 pt-4">
                    <div className="border-b-2 border-black pb-1 flex justify-between items-center font-bold text-sm uppercase text-black">
                      <span>SECTION – C (Marks {activePaper.sectionCMarks})</span>
                      <span className="text-xs font-mono font-normal">Attempt all questions</span>
                    </div>
                    <p className="text-[10.5px] italic text-gray-700 font-sans">
                      Note: Attempt all questions. Marks for each question/part are indicated. Write responses inside designated pages of E-Sheet.
                    </p>

                    <div className="space-y-3">
                      {activePaper.erqs.map((erq) => (
                        <div key={erq.questionNumber} className="border-2 border-black p-3.5 space-y-2 bg-white">
                          <div className="flex justify-between items-center border-b border-black pb-1 font-bold text-sm text-black">
                            <span>{erq.questionNumber}</span>
                            <span className="text-xs font-mono">Total: {(erq.partA?.marks || 4) + (erq.partB?.marks || 2)} Marks</span>
                          </div>
                          <div className="space-y-2 pl-2 text-xs">
                            <div className="flex justify-between items-start gap-3">
                              <p className="leading-relaxed text-black"><strong>(a)</strong> {erq.partA?.text || ''}</p>
                              <span className="font-mono font-bold text-black whitespace-nowrap">({erq.partA?.marks || 4} Marks)</span>
                            </div>
                            <div className="flex justify-between items-start gap-3 pt-1 border-t border-dashed border-gray-300">
                              <p className="leading-relaxed text-black"><strong>(b)</strong> {erq.partB?.text || ''}</p>
                              <span className="font-mono font-bold text-black whitespace-nowrap">({erq.partB?.marks || 2} Marks)</span>
                            </div>
                          </div>
                          <div className="text-[9px] font-sans text-gray-500 pt-1 text-right">
                            Allocated E-Sheet: Designated Pages for {erq.questionNumber}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* OFFICIAL TABLE OF SPECIFICATIONS (TOS) MATRIX */}
                <div className="page-break pt-6 border-t-2 border-dashed border-gray-400 mt-6 space-y-3">
                  <div className="bg-gray-100 border border-gray-400 p-2.5 rounded flex justify-between items-center">
                    <span className="font-serif font-black text-xs uppercase text-gray-900">
                      Official FBISE Table of Specifications (ToS) &amp; Cognitive Matrix
                    </span>
                    <span className="text-[10px] font-mono text-gray-700">APS&amp;C Pothwar • Assessment Grid</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-200 text-gray-900 font-bold border-b border-gray-400">
                          <th className="p-2 border border-gray-300 text-center">Unit #</th>
                          <th className="p-2 border border-gray-300">Prescribed Unit / Chapter Title</th>
                          <th className="p-2 border border-gray-300 text-center">Knowledge (30%)</th>
                          <th className="p-2 border border-gray-300 text-center">Understanding (50%)</th>
                          <th className="p-2 border border-gray-300 text-center">Application (20%)</th>
                          <th className="p-2 border border-gray-300 text-center">Total Marks</th>
                          <th className="p-2 border border-gray-300 text-center">Weightage</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activePaper.tosGrid.map((row) => (
                          <tr key={row.unitNo} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="p-2 border border-gray-300 font-mono text-center font-bold">{row.unitNo}</td>
                            <td className="p-2 border border-gray-300 font-medium">{row.unitTitle}</td>
                            <td className="p-2 border border-gray-300 text-center font-mono">{row.knowledgeMarks}m</td>
                            <td className="p-2 border border-gray-300 text-center font-mono">{row.understandingMarks}m</td>
                            <td className="p-2 border border-gray-300 text-center font-mono">{row.applicationMarks}m</td>
                            <td className="p-2 border border-gray-300 text-center font-mono font-bold text-black">{row.totalMarks}m</td>
                            <td className="p-2 border border-gray-300 text-center font-mono text-gray-600">{row.percentage}%</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-gray-100 font-bold text-gray-900 border-t-2 border-black">
                          <td colSpan={2} className="p-2 border border-gray-300 text-right">Paper TOS Totals:</td>
                          <td className="p-2 border border-gray-300 text-center font-mono">{tosTotals.k}m (30%)</td>
                          <td className="p-2 border border-gray-300 text-center font-mono">{tosTotals.u}m (50%)</td>
                          <td className="p-2 border border-gray-300 text-center font-mono">{tosTotals.a}m (20%)</td>
                          <td className="p-2 border border-gray-300 text-center font-mono font-black text-black">{tosTotals.tot} Marks</td>
                          <td className="p-2 border border-gray-300 text-center font-mono">100%</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>

                {/* ATTACHED CONFIDENTIAL TEACHER MARKING KEY */}
                {includeAnswerKey && (
                  <div className="page-break pt-6 border-t-2 border-dashed border-gray-400 mt-6 space-y-4">
                    <div className="bg-emerald-50 border-2 border-emerald-500 p-3 rounded text-center space-y-0.5">
                      <h4 className="font-serif font-black text-sm uppercase text-emerald-950 tracking-wide">
                        CONFIDENTIAL // FBISE OFFICIAL MARKING SCHEME &amp; EXAMINER KEY
                      </h4>
                      <p className="text-[10px] font-mono text-emerald-800">
                        Strictly for Internal Faculty Assessment &amp; Evaluation • APS&amp;C Pothwar Examination Cell
                      </p>
                    </div>

                    {/* Section A Answer Key Grid */}
                    <div className="p-3 bg-gray-50 rounded border border-gray-300 space-y-2">
                      <div className="font-bold text-xs text-gray-900 uppercase flex justify-between items-center border-b border-gray-200 pb-1">
                        <span>Section A: Objective Answer Key</span>
                        <span className="font-mono text-[10px] text-gray-500">{activePaper.mcqs.length} Questions</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs">
                        {activePaper.mcqs.map((mcq) => (
                          <div key={mcq.id} className="p-2 bg-white rounded border border-gray-200 space-y-0.5">
                            <div className="flex justify-between items-center">
                              <span className="font-bold font-mono">Q{mcq.id}:</span>
                              <span className="font-black font-mono text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded border border-emerald-300">
                                Option {mcq.correctOption}
                              </span>
                            </div>
                            <div className="text-[10px] text-gray-600 truncate">{mcq.explanation}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Section B Step-by-Step Marking Rubrics */}
                    <div className="p-3 bg-gray-50 rounded border border-gray-300 space-y-2.5">
                      <div className="font-bold text-xs text-gray-900 uppercase border-b border-gray-200 pb-1">
                        Section B: Short Response Step-wise Scoring Rubrics
                      </div>
                      <div className="space-y-2 text-xs">
                        {activePaper.srqs.map((srq) => (
                          <div key={srq.part} className="p-2.5 bg-white rounded border border-gray-200 space-y-1">
                            <div className="flex justify-between items-center font-bold text-gray-900">
                              <span>Q.2 {srq.part} Marking Criteria:</span>
                              <span className="text-[10px] font-mono text-sky-600">[SLO: {srq.sloCode}]</span>
                            </div>
                            <p className="text-[11px] text-gray-700 leading-relaxed font-sans">{srq.markingScheme}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Section C Extended Marking Rubrics */}
                    <div className="p-3 bg-gray-50 rounded border border-gray-300 space-y-2.5">
                      <div className="font-bold text-xs text-gray-900 uppercase border-b border-gray-200 pb-1">
                        Section C: Extended Response Evaluation Rubrics
                      </div>
                      <div className="space-y-2 text-xs">
                        {activePaper.erqs.map((erq) => (
                          <div key={erq.questionNumber} className="p-2.5 bg-white rounded border border-gray-200 space-y-1">
                            <div className="font-bold text-gray-900">
                              {erq.questionNumber} Scoring Scheme &amp; Step Credit:
                            </div>
                            <p className="text-[11px] text-gray-700 leading-relaxed font-sans">{erq.markingScheme}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB: PUBLISHED EXAMS LIBRARY */}
        {activeTab === 'published_exams' && (
          <div className="space-y-4">
            <div className="apple-glass-card p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Published Exams &amp; Assessments ({store.publishedExams.length})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Papers published here appear immediately in Student Studio&apos;s Digital OMR Simulator &amp; E-Sheet Practice.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('paper_generator')}
                className="apple-btn-brand px-4 py-2 text-xs"
              >
                Create New Exam Paper
              </button>
            </div>

            {store.publishedExams.length === 0 ? (
              <div className="apple-glass-card p-10 text-center space-y-2">
                <IconFileText className="w-10 h-10 mx-auto text-slate-400" />
                <div className="text-sm font-bold text-slate-800 dark:text-white">No Published Exams Yet</div>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Generate a balanced paper in the TOS Paper Generator tab and click &ldquo;Publish to Student Studio&rdquo;.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {store.publishedExams.map((ex) => (
                  <div key={ex.id} className="apple-glass-card p-5 space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-sky-600 dark:text-sky-400">
                        <span>Class {ex.paper.grade}th • {ex.paper.subjectName}</span>
                        <span>v{ex.paper.versionCode}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1">{ex.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {ex.paper.mcqs.length} MCQs • {ex.paper.srqs.length} SRQs • {ex.paper.erqs.length} ERQs ({ex.paper.totalMarks} Marks)
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          setGeneratedPaper(ex.paper);
                          setExamTitle(ex.title);
                          setActiveTab('paper_generator');
                        }}
                        className="apple-btn-secondary flex-1 py-1.5 text-xs"
                      >
                        Load into Editor
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deletePublishedExam(ex.id);
                          toast.success('Removed published exam');
                        }}
                        className="p-2 rounded-full apple-glass-pill text-rose-500 hover:bg-rose-500/10"
                        title="Delete"
                      >
                        <IconTrash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: OFFICIAL FBISE DOCUMENT VAULT */}
        {activeTab === 'fbise_vault' && <FBISEDocumentVault />}

        {/* TAB: OCR HANDWRITTEN EXAM GRADER */}
        {activeTab === 'ocr_grader' && <HandwritingGrader />}

        {/* TAB: 45-MINUTE LESSON PLAN ARCHITECT */}
        {activeTab === 'lesson_planner' && (
          <div className="space-y-5">
            <div className="no-print apple-glass-card p-5 space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <IconChalkboard className="w-4 h-4 text-sky-500" />
                <span>FBISE 45-Minute Lesson Plan Configuration</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs text-slate-600 dark:text-white/50 block mb-1 font-medium">Class / Grade</label>
                  <select
                    value={lessonClass}
                    onChange={(e) => setLessonClass(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  >
                    {FBISE_GRADES.map((g) => (
                      <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-600 dark:text-white/50 block mb-1 font-medium">Subject</label>
                  <select
                    value={lessonSubjectId}
                    onChange={(e) => setLessonSubjectId(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  >
                    {FBISE_SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs text-slate-600 dark:text-white/50 block mb-1 font-medium">Topic / Concept</label>
                  <input
                    type="text"
                    value={lessonTopic}
                    onChange={(e) => setLessonTopic(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  disabled={isGeneratingPlan}
                  onClick={handleBuildLessonPlan}
                  className="apple-btn-brand shadow-md disabled:opacity-50"
                >
                  {isGeneratingPlan ? (
                    <>
                      <IconRefresh className="w-4 h-4 animate-spin" />
                      <span>Building Lesson Plan...</span>
                    </>
                  ) : (
                    <>
                      <IconSparkles className="w-4 h-4" />
                      <span>Build Pedagogical Plan</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {lessonPlanData && (
              <div className="printable-document apple-glass-card p-6 md:p-8 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-4">
                  <div>
                    <span className="text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold uppercase">
                      FBISE Pedagogical Blueprint
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                      45-Minute Lesson Plan: {lessonTopic}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-white/50">
                      Class {lessonClass}th • {FBISE_SUBJECTS.find((s) => s.id === lessonSubjectId)?.name} • Single National Curriculum (SNC)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="no-print apple-btn-secondary"
                  >
                    <IconPrinter className="w-4 h-4 text-sky-500" />
                    <span>Print Plan</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl apple-glass-subtle space-y-1">
                    <div className="font-bold text-sky-700 dark:text-sky-400">Primary Student Learning Outcome (SLO):</div>
                    <MathText content={lessonPlanData.slo} className="text-slate-700 dark:text-white/80 text-xs" />
                  </div>
                  <div className="p-3.5 rounded-xl apple-glass-subtle space-y-1">
                    <div className="font-bold text-emerald-700 dark:text-emerald-400">Teaching Aids &amp; Apparatus:</div>
                    <MathText content={lessonPlanData.apparatus} className="text-slate-700 dark:text-white/80 text-xs" />
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  {[
                    { time: '00 - 05m', title: 'Hook & Prior Knowledge', body: lessonPlanData.hook, color: 'text-sky-600 dark:text-sky-400' },
                    { time: '05 - 20m', title: 'Direct Conceptual Instruction', body: lessonPlanData.instruction, color: 'text-emerald-600 dark:text-emerald-400' },
                    { time: '20 - 35m', title: 'Guided & Differentiated Activity', body: lessonPlanData.activity, color: 'text-indigo-600 dark:text-indigo-400' },
                    { time: '35 - 40m', title: 'Exit Ticket (Formative Check)', body: lessonPlanData.exitTicket, color: 'text-amber-600 dark:text-amber-400' },
                    { time: '40 - 45m', title: 'Homework & Real-World Link', body: lessonPlanData.homework, color: 'text-purple-600 dark:text-purple-400' },
                  ].map((step) => (
                    <div key={step.time} className="p-3.5 rounded-xl apple-glass-subtle flex gap-3">
                      <div className={`font-mono font-bold text-xs tabular-nums whitespace-nowrap pt-0.5 ${step.color}`}>
                        {step.time}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 dark:text-white">{step.title}</div>
                        <MathText content={step.body} className="text-slate-600 dark:text-white/75 text-xs mt-0.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: RUBRIC EVALUATOR */}
        {activeTab === 'rubric_evaluator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="apple-glass-card p-5 space-y-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <IconAward className="w-4 h-4 text-sky-500" />
                <span>Dynamic FBISE Rubric Grading Assistant</span>
              </h3>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-white/60 block mb-1">
                  Quick-Load Question from Active Paper
                </label>
                <select
                  onChange={(e) => {
                    const srq = activePaper.srqs.find((s) => s.part === e.target.value);
                    if (srq) {
                      setRubricQuestion(srq.question);
                      setRubricScheme(srq.markingScheme);
                      setRubricMaxMarks(srq.marks);
                    }
                  }}
                  className="apple-input w-full text-xs py-2 px-3"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Pick an SRQ from active {activePaper.subjectName} paper...
                  </option>
                  {activePaper.srqs.map((s) => (
                    <option key={s.part} value={s.part}>
                      Q.2 {s.part}: {s.question.slice(0, 75)}...
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <div className="sm:col-span-3">
                  <label className="text-xs font-semibold text-slate-600 dark:text-white/60 block mb-1">Target Question</label>
                  <input
                    type="text"
                    value={rubricQuestion}
                    onChange={(e) => setRubricQuestion(e.target.value)}
                    className="apple-input w-full text-xs py-2 px-3"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 dark:text-white/60 block mb-1">Max Marks</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={rubricMaxMarks}
                    onChange={(e) => setRubricMaxMarks(Math.max(1, Number(e.target.value) || 3))}
                    className="apple-input w-full text-xs py-2 px-3 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-white/60 block mb-1">Marking Key / Rubric</label>
                <textarea
                  rows={2}
                  value={rubricScheme}
                  onChange={(e) => setRubricScheme(e.target.value)}
                  className="w-full apple-input p-2.5 text-xs resize-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 dark:text-white/60 block mb-1">Student Submitted Response</label>
                <textarea
                  rows={4}
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                  className="w-full apple-input p-3 text-xs resize-none"
                />
              </div>

              <button
                type="button"
                disabled={isEvaluatingRubric}
                onClick={handleEvaluateRubric}
                className="w-full apple-btn-brand py-3 text-sm disabled:opacity-50"
              >
                <IconSparkles className="w-4 h-4" />
                <span>{isEvaluatingRubric ? 'Evaluating Response...' : 'Evaluate Against FBISE Rubric'}</span>
              </button>
            </div>

            {evaluationResult && (
              <div className="apple-glass-card p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-3">
                  <div>
                    <div className="text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold uppercase">Assessment Breakdown</div>
                    <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5 font-mono tabular-nums">
                      {evaluationResult.score}
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${
                      evaluationResult.pct >= 40
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {evaluationResult.pct}%
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="apple-tile-mint p-3 space-y-1.5">
                    <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                      <IconCheck className="w-3.5 h-3.5" />
                      <span>Accredited Points &amp; Strengths</span>
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-700 dark:text-slate-200">
                      {evaluationResult.strengths.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="apple-tile-amber p-3 space-y-1.5">
                    <div className="font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                      <IconAward className="w-3.5 h-3.5" />
                      <span>Deficits to Address</span>
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-700 dark:text-slate-200">
                      {evaluationResult.missingElements.map((m, idx) => (
                        <li key={idx}>{m}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="apple-glass-subtle p-3 space-y-1 border border-sky-500/20">
                    <div className="font-bold text-sky-700 dark:text-sky-400">Board Examiner&apos;s Remedial Instruction:</div>
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{evaluationResult.examinerTip}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <TextbookReaderModal
        book={activeTextbook}
        isOpen={isTextbookReaderOpen}
        onClose={() => setIsTextbookReaderOpen(false)}
      />

      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
};
