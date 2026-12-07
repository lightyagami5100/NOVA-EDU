import React, { FC, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  IconArrowRight,
  IconAward,
  IconBrain,
  IconCheck,
  IconEye,
  IconFlask,
  IconMicrophone,
  IconMicrophoneOff,
  IconSparkles,
  IconVolume,
} from '@tabler/icons-react';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { generateCampusAIResponse } from '@/utils/app/aiGenerate';

interface VivaQuestion {
  id: string;
  practicalTitle: string;
  examinerQuestion: string;
  expectedKeywords: string[];
  modelAnswer: string;
  boardTip: string;
}

const VIVA_QUESTIONS: Record<'physics' | 'chemistry' | 'biology' | 'computer_science', VivaQuestion[]> = {
  physics: [
    {
      id: 'viva-phy-01',
      practicalTitle: 'Vernier Calipers & Zero Error',
      examinerQuestion: 'What is the least count of a standard Vernier Caliper, and how do you correct positive or negative zero error?',
      expectedKeywords: ['0.01 cm', '0.1 mm', 'main scale', 'vernier scale', 'positive', 'negative', 'subtract', 'add'],
      modelAnswer:
        'Least count is 0.01 cm (0.1 mm) = 1 MSD − 1 VSD. If zero of Vernier lies to the right of main scale zero, error is positive and subtracted; if to the left, error is negative and added.',
      boardTip: 'Always state both the least count value and the sign rule for zero error correction.',
    },
    {
      id: 'viva-phy-02',
      practicalTitle: 'Simple Pendulum & Gravity "g"',
      examinerQuestion: 'Why must the angular amplitude of a simple pendulum remain small (under 5°) when measuring time period T?',
      expectedKeywords: ['simple harmonic', 'SHM', 'sin', 'theta', 'small angle', 'formula'],
      modelAnswer:
        'The derivation of T = 2π√(l/g) assumes Simple Harmonic Motion where sin(θ) ≈ θ in radians, which holds only for small amplitudes (<5°).',
      boardTip: 'Cite the small-angle approximation sin(θ) ≈ θ for full viva credit.',
    },
    {
      id: 'viva-phy-03',
      practicalTitle: "Ohm's Law & Rheostat Verification",
      examinerQuestion: 'Why does the V–I graph of a filament bulb curve at higher currents unlike a standard ohmic resistor?',
      expectedKeywords: ['temperature', 'resistance', 'increases', 'non-ohmic', 'heating'],
      modelAnswer:
        'As current rises, Joule heating increases the filament temperature, which increases lattice vibrations and electrical resistance, making it non-ohmic.',
      boardTip: 'Connect temperature rise directly to resistance change.',
    },
  ],
  chemistry: [
    {
      id: 'viva-chm-01',
      practicalTitle: 'Acid-Base Titration (HCl vs Na₂CO₃)',
      examinerQuestion: 'Why do we use methyl orange rather than phenolphthalein as the indicator when titrating HCl against Na₂CO₃?',
      expectedKeywords: ['weak base', 'strong acid', 'acidic', 'methyl orange', 'pH', '3.1'],
      modelAnswer:
        'HCl is a strong acid and Na₂CO₃ is a weak base, so the equivalence point is acidic (pH ~3.7). Methyl orange changes color in the acidic pH range 3.1–4.4.',
      boardTip: 'Quote the pH working range (3.1–4.4) for methyl orange.',
    },
    {
      id: 'viva-chm-02',
      practicalTitle: 'Melting Point & Purity Determination',
      examinerQuestion: 'How do impurities affect the melting point range of a crystalline organic compound?',
      expectedKeywords: ['lowers', 'depresses', 'broadens', 'range', 'sharp'],
      modelAnswer:
        'Pure solids have a sharp melting point. Impurities disrupt the crystal lattice, lowering the melting point and broadening the melting temperature range.',
      boardTip: 'Mention both depression and broadening of the melting range.',
    },
    {
      id: 'viva-chm-03',
      practicalTitle: 'Flame Test for Metal Cations',
      examinerQuestion: 'Why is the platinum/nichrome wire dipped in concentrated HCl before performing a flame test?',
      expectedKeywords: ['volatile', 'chlorides', 'clean', 'contaminants', 'vaporize'],
      modelAnswer:
        'Concentrated HCl cleans residual salts and converts metal salts into volatile metal chlorides that vaporize easily in the Bunsen flame.',
      boardTip: 'Explain both cleaning and formation of volatile chlorides.',
    },
  ],
  biology: [
    {
      id: 'viva-bio-01',
      practicalTitle: 'Stomata & Guard Cell Mechanism',
      examinerQuestion: 'What mechanism causes the stomatal pore to open during daylight?',
      expectedKeywords: ['guard cells', 'turgor', 'potassium', 'osmosis', 'thick', 'thin'],
      modelAnswer:
        'Potassium ions (K⁺) enter guard cells, lowering water potential and drawing water in by endosmosis. Increased turgor pressure bows the thin outer wall outward while the thick inner wall pulls open the pore.',
      boardTip: 'Mention K⁺ ion influx, endosmosis, and differential wall thickness.',
    },
    {
      id: 'viva-bio-02',
      practicalTitle: 'Photosynthesis & Starch Test',
      examinerQuestion: 'Why is a leaf boiled in ethanol using a water bath before adding iodine solution?',
      expectedKeywords: ['chlorophyll', 'decolorize', 'flammable', 'water bath', 'iodine', 'blue-black'],
      modelAnswer:
        'Boiling in ethanol removes green chlorophyll so the blue-black iodine–starch color change is clearly visible. A water bath prevents flammable ethanol vapors from catching fire.',
      boardTip: 'Always state the safety reason for using a water bath with ethanol.',
    },
    {
      id: 'viva-bio-03',
      practicalTitle: 'Mitosis in Onion Root Tip',
      examinerQuestion: 'Why are onion root tips specifically used to observe mitotic stages under a microscope?',
      expectedKeywords: ['meristematic', 'rapidly dividing', 'chromosomes', 'visible'],
      modelAnswer:
        'Onion root tips contain apical meristematic tissue with actively dividing cells and large chromosomes that stain clearly.',
      boardTip: 'Use the exact term "apical meristematic tissue".',
    },
  ],
  computer_science: [
    {
      id: 'viva-cs-01',
      practicalTitle: 'C Programming & Loop Tracing (PBA)',
      examinerQuestion: 'What is the practical difference between a while loop and a do-while loop in C?',
      expectedKeywords: ['entry-controlled', 'exit-controlled', 'at least once', 'condition', 'semicolon'],
      modelAnswer:
        'A while loop is entry-controlled and checks the condition before running; a do-while loop is exit-controlled and guarantees at least one execution before checking the condition.',
      boardTip: 'Highlight "entry-controlled vs exit-controlled" and "at least once".',
    },
    {
      id: 'viva-cs-02',
      practicalTitle: 'Logic Gates & Boolean Truth Tables',
      examinerQuestion: 'Why are NAND and NOR gates called universal logic gates in digital electronics?',
      expectedKeywords: ['universal', 'AND', 'OR', 'NOT', 'construct', 'basic gates'],
      modelAnswer:
        'Any basic logic gate (AND, OR, NOT) and any Boolean circuit can be constructed solely by combining NAND gates or solely by combining NOR gates.',
      boardTip: 'Be ready to sketch NOT using a single NAND gate with tied inputs.',
    },
    {
      id: 'viva-cs-03',
      practicalTitle: 'HTML Tables & Semantic Forms (PBA)',
      examinerQuestion: 'What is the difference between GET and POST methods when submitting an HTML form?',
      expectedKeywords: ['URL', 'query string', 'body', 'sensitive', 'length'],
      modelAnswer:
        'GET appends form data to the URL query string and is visible with length limits; POST sends data inside the HTTP request body, suitable for passwords and larger payloads.',
      boardTip: 'Mention URL visibility vs HTTP request body security.',
    },
  ],
};

interface VivaVoceStudioProps {
  initialSubjectId?: string;
}

export const VivaVoceStudio: FC<VivaVoceStudioProps> = ({ initialSubjectId }) => {
  const mappedInitial: 'physics' | 'chemistry' | 'biology' | 'computer_science' =
    initialSubjectId === 'chemistry' ||
    initialSubjectId === 'biology' ||
    initialSubjectId === 'computer_science'
      ? initialSubjectId
      : 'physics';

  const [selectedSubject, setSelectedSubject] = useState<'physics' | 'chemistry' | 'biology' | 'computer_science'>(mappedInitial);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number>(0);
  const [studentSpokenAnswer, setStudentSpokenAnswer] = useState<string>('');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [feedbackResult, setFeedbackResult] = useState<{
    score: number;
    maxScore: number;
    keywordCoverage: number;
    matchedKeywords: string[];
    missingKeywords: string[];
    examinerVerdict: string;
  } | null>(null);

  const { isListening, transcript, startListening, stopListening, resetTranscript } = useSpeechRecognition();
  const { isSpeaking, speak, cancel } = useTextToSpeech();

  useEffect(() => {
    if (
      initialSubjectId === 'physics' ||
      initialSubjectId === 'chemistry' ||
      initialSubjectId === 'biology' ||
      initialSubjectId === 'computer_science'
    ) {
      setSelectedSubject(initialSubjectId);
      setActiveQuestionIdx(0);
      setStudentSpokenAnswer('');
      setFeedbackResult(null);
      setShowHint(false);
    }
  }, [initialSubjectId]);

  useEffect(() => {
    if (transcript) {
      setStudentSpokenAnswer((prev) => (prev ? `${prev} ${transcript}` : transcript));
      resetTranscript();
    }
  }, [transcript, resetTranscript]);

  const questions = VIVA_QUESTIONS[selectedSubject];
  const currentQ = questions[activeQuestionIdx % questions.length];

  const handleToggleMic = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
      toast('Listening... speak your answer clearly.', { icon: '🎙️' });
    }
  };

  const handleEvaluateViva = async () => {
    if (!studentSpokenAnswer.trim()) {
      toast.error('Record via microphone or type your oral defense response first.');
      return;
    }
    if (isListening) stopListening();

    setIsEvaluating(true);
    const ansLower = studentSpokenAnswer.toLowerCase();
    const matched = currentQ.expectedKeywords.filter((kw) => ansLower.includes(kw.toLowerCase()));
    const missing = currentQ.expectedKeywords.filter((kw) => !ansLower.includes(kw.toLowerCase()));
    const coverage = Math.round((matched.length / currentQ.expectedKeywords.length) * 100);
    const baseScore = Math.min(5, Math.max(1, Math.round((coverage / 100) * 5 * 2) / 2));

    const aiVerdict = await generateCampusAIResponse({
      prompt: `You are an external FBISE practical viva examiner. Question: "${currentQ.examinerQuestion}". Candidate Answer: "${studentSpokenAnswer}". Expected Keywords: ${currentQ.expectedKeywords.join(', ')}. Give a crisp 2-sentence examiner verdict and tip.`,
      systemPrompt: 'You are an FBISE External Lab Examiner. Output 2 concise sentences only.',
      temperature: 0.3,
      timeoutMs: 8000,
    });

    setFeedbackResult({
      score: baseScore,
      maxScore: 5,
      keywordCoverage: coverage,
      matchedKeywords: matched,
      missingKeywords: missing,
      examinerVerdict:
        aiVerdict ||
        (coverage >= 60
          ? 'Strong practical defense! You hit key scientific terms. Add the remaining technical keywords for full 5/5 marks.'
          : 'Partial grasp shown. Practice reciting the exact board definition and missing technical terms below.'),
    });
    setIsEvaluating(false);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="apple-glass p-5 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-sky-700 dark:text-sky-300 font-semibold">
              Lab Practical &amp; PBA Defense
            </span>
            <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-300 font-semibold">
              Web Speech Enabled
            </span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <IconMicrophone className="w-5 h-5 text-sky-500" />
            <span>Science &amp; CS Practical Viva Voce Coach</span>
          </h2>
        </div>

        <div className="apple-segmented-control inline-flex flex-wrap items-center gap-1 p-1">
          {[
            { id: 'physics', label: 'Physics' },
            { id: 'chemistry', label: 'Chemistry' },
            { id: 'biology', label: 'Biology' },
            { id: 'computer_science', label: 'CS (PBA)' },
          ].map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => {
                setSelectedSubject(s.id as any);
                setActiveQuestionIdx(0);
                setStudentSpokenAnswer('');
                setFeedbackResult(null);
                setShowHint(false);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedSubject === s.id
                  ? 'apple-segmented-active'
                  : 'text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Examiner & Input */}
        <div className="lg:col-span-7 space-y-4">
          <div className="apple-glass-card p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-3">
              <span className="apple-glass-pill px-3 py-1 text-sky-700 dark:text-cyan-300 text-xs font-bold uppercase flex items-center gap-1.5">
                <IconFlask className="w-3.5 h-3.5" />
                {currentQ.practicalTitle}
              </span>
              <span className="text-xs text-slate-500 dark:text-white/50 font-mono">
                Q {(activeQuestionIdx % questions.length) + 1} / {questions.length}
              </span>
            </div>

            <div className="apple-glass-subtle rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <IconAward className="w-4 h-4" />
                  External Examiner Asks:
                </div>
                <button
                  type="button"
                  onClick={() => (isSpeaking ? cancel() : speak(currentQ.examinerQuestion))}
                  className="apple-glass-pill px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1"
                >
                  <IconVolume className="w-3.5 h-3.5 text-sky-500" />
                  <span>{isSpeaking ? 'Stop Audio' : 'Hear Question'}</span>
                </button>
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                &ldquo;{currentQ.examinerQuestion}&rdquo;
              </p>

              <div>
                <button
                  type="button"
                  onClick={() => setShowHint(!showHint)}
                  className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
                >
                  <IconEye className="w-3.5 h-3.5" />
                  <span>{showHint ? 'Hide Keyword Hint' : 'Need a Hint?'}</span>
                </button>
                {showHint && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {currentQ.expectedKeywords.slice(0, 4).map((kw, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full apple-glass-pill text-[11px] font-mono">
                        {kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Answer Textarea */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label className="font-semibold text-slate-600 dark:text-slate-300">
                  Your Spoken / Typed Viva Response:
                </label>
                {studentSpokenAnswer && (
                  <button
                    type="button"
                    onClick={() => {
                      setStudentSpokenAnswer('');
                      setFeedbackResult(null);
                    }}
                    className="text-rose-600 dark:text-rose-400 hover:underline font-medium"
                  >
                    Clear
                  </button>
                )}
              </div>
              <textarea
                rows={4}
                value={studentSpokenAnswer}
                onChange={(e) => setStudentSpokenAnswer(e.target.value)}
                placeholder="Click 'Speak Answer (Mic)' or type your oral response here..."
                className="apple-input w-full text-xs sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleMic}
                  className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    isListening
                      ? 'bg-rose-600 text-white animate-pulse'
                      : 'apple-btn-secondary'
                  }`}
                >
                  {isListening ? <IconMicrophoneOff className="w-4 h-4" /> : <IconMicrophone className="w-4 h-4 text-sky-500" />}
                  <span>{isListening ? 'Stop Mic' : 'Speak Answer (Mic)'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleEvaluateViva}
                  disabled={isEvaluating}
                  className="apple-btn-brand px-4 py-2 text-xs disabled:opacity-50"
                >
                  <IconSparkles className="w-4 h-4" />
                  <span>{isEvaluating ? 'Scoring...' : 'Submit & Grade'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveQuestionIdx((p) => (p + 1) % questions.length);
                  setStudentSpokenAnswer('');
                  setFeedbackResult(null);
                  setShowHint(false);
                }}
                className="apple-btn-secondary px-3.5 py-2 text-xs"
              >
                <span>Next Question</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Dynamic Rubric Assessment */}
        <div className="lg:col-span-5">
          {feedbackResult ? (
            <div className="apple-glass-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-3">
                <div>
                  <span className="text-[11px] font-mono uppercase text-sky-600 dark:text-sky-400 font-bold">
                    Examiner Assessment
                  </span>
                  <h3 className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">
                    {feedbackResult.score} / {feedbackResult.maxScore}.0 Marks
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-bold">
                  {feedbackResult.keywordCoverage}% Keywords
                </span>
              </div>

              <div className="apple-tile-mint p-3 space-y-1 text-xs">
                <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                  <IconCheck className="w-4 h-4" /> Matched Keywords ({feedbackResult.matchedKeywords.length})
                </div>
                <div className="flex flex-wrap gap-1">
                  {feedbackResult.matchedKeywords.length > 0 ? (
                    feedbackResult.matchedKeywords.map((k, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-mono">
                        {k}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-600 dark:text-slate-300">No target buzzwords matched yet.</span>
                  )}
                </div>
              </div>

              {feedbackResult.missingKeywords.length > 0 && (
                <div className="apple-tile-amber p-3 space-y-1 text-xs">
                  <div className="font-bold text-amber-700 dark:text-amber-300">Missing Examiner Buzzwords</div>
                  <div className="flex flex-wrap gap-1">
                    {feedbackResult.missingKeywords.map((k, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-200 text-[10px] font-mono">
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="apple-glass-subtle p-3.5 space-y-1 text-xs">
                <div className="font-bold text-slate-900 dark:text-white">Examiner Verdict:</div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{feedbackResult.examinerVerdict}</p>
              </div>

              <div className="apple-glass-subtle p-3.5 space-y-1 text-xs border border-sky-500/20">
                <div className="font-bold text-sky-700 dark:text-sky-400">100% Board Model Answer:</div>
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{currentQ.modelAnswer}</p>
                <p className="text-[11px] text-emerald-700 dark:text-emerald-400 pt-1 font-medium">
                  Tip: {currentQ.boardTip}
                </p>
              </div>
            </div>
          ) : (
            <div className="apple-glass-card p-10 text-center space-y-3">
              <IconBrain className="w-11 h-11 mx-auto text-sky-500 opacity-75" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Attempt Before Viewing Model Answer
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Speak or type your explanation on the left, then click <strong>Submit &amp; Grade</strong> to unlock your keyword rubric score and the 100% Board Model Answer.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
