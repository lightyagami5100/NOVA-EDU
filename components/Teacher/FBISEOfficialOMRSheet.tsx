import React, { FC, useState, useEffect } from 'react';
import { IconAlertTriangle } from '@tabler/icons-react';

interface FBISEOfficialOMRSheetProps {
  schoolName: string;
  subjectName: string;
  grade: string;
  examTitle: string;
  versionCode?: string;
  totalQuestions?: number;
  interactive?: boolean;
  onAnswersChange?: (answers: Record<number, string>) => void;
}

export const FBISEOfficialOMRSheet: FC<FBISEOfficialOMRSheetProps> = ({
  schoolName,
  subjectName,
  grade,
  examTitle,
  versionCode = '1042',
  totalQuestions = 60,
  interactive = false,
  onAnswersChange,
}) => {
  const [rollDigits, setRollDigits] = useState<string[]>(['', '', '', '', '', '', '']);
  const [versionDigits, setVersionDigits] = useState<string[]>(
    versionCode.padEnd(4, '0').slice(0, 4).split('')
  );
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    setVersionDigits(versionCode.padEnd(4, '0').slice(0, 4).split(''));
  }, [versionCode]);

  const handleBubbleClick = (qNum: number, option: string) => {
    if (!interactive) return;
    const updated = { ...selectedAnswers };
    if (updated[qNum] === option) {
      delete updated[qNum];
    } else {
      updated[qNum] = option;
    }
    setSelectedAnswers(updated);
    if (onAnswersChange) onAnswersChange(updated);
  };

  const handleRollBubbleClick = (colIdx: number, digit: string) => {
    if (!interactive) return;
    const updated = [...rollDigits];
    updated[colIdx] = updated[colIdx] === digit ? '' : digit;
    setRollDigits(updated);
  };

  const handleVersionBubbleClick = (colIdx: number, digit: string) => {
    if (!interactive) return;
    const updated = [...versionDigits];
    updated[colIdx] = digit;
    setVersionDigits(updated);
  };

  const questionsList = Array.from({ length: totalQuestions }, (_, i) => i + 1);
  const colSize = Math.ceil(totalQuestions / 3);
  const columns = [
    questionsList.slice(0, colSize),
    questionsList.slice(colSize, colSize * 2),
    questionsList.slice(colSize * 2),
  ].filter((col) => col.length > 0);

  const marksPerMcq = totalQuestions >= 30 ? 0.5 : 1;
  const totalObjMarks = totalQuestions * marksPerMcq;

  return (
    <div className="printable-document bg-white text-black p-6 md:p-10 rounded-2xl shadow-2xl border-2 border-black font-sans max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex justify-between items-start border-b-2 border-black pb-3">
        <div className="space-y-1">
          <div className="text-[10px] font-black uppercase tracking-widest text-gray-700 font-mono">
            FBISE OMR SPEC: SSC / HSSC 2026
          </div>
          <h1 className="text-lg md:text-xl font-black uppercase tracking-tight text-black">
            Federal Board of Intermediate and Secondary Education, Islamabad
          </h1>
          <div className="text-sm font-bold text-gray-900 uppercase">
            {schoolName || 'ARMY PUBLIC SCHOOL AND COLLEGE POTHWAR'}
          </div>
          <div className="text-xs text-gray-700 font-medium">
            {examTitle} • Class {grade}th • Subject: <span className="font-bold uppercase">{subjectName}</span>
          </div>
        </div>

        <div className="text-right flex flex-col items-end shrink-0">
          <div className="flex items-center gap-1 font-mono text-[10px] text-gray-700 mb-1">
            <span className="w-3 h-3 bg-black inline-block" />
            <span>SCAN-ALIGN: A1</span>
          </div>
          <div className="font-mono text-base tracking-[0.25em] font-bold border border-black px-2 py-0.5 bg-gray-50">
            ||| | |||| || ||| ||||
          </div>
          <span className="text-[9px] font-mono text-gray-500 mt-0.5">
            OMR-{grade}-{versionCode}
          </span>
        </div>
      </div>

      {/* Roll Number, Version Code & Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-b-2 border-black pb-4">
        {/* Roll Number Matrix (Blank Printable by Default) */}
        <div className="md:col-span-4 border border-black p-2 bg-gray-50/50">
          <div className="text-[10px] font-black uppercase text-center bg-black text-white py-0.5 mb-1 tracking-wider">
            Roll Number
          </div>
          <div className="grid grid-cols-7 gap-1 mb-1.5">
            {rollDigits.map((d, i) => (
              <div
                key={i}
                className="h-7 border border-black flex items-center justify-center font-mono font-bold text-sm bg-white"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="space-y-0.5">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
              <div key={digit} className="grid grid-cols-7 gap-1 text-center">
                {rollDigits.map((selectedDigit, colIdx) => {
                  const isFilled = selectedDigit === String(digit);
                  return (
                    <button
                      key={colIdx}
                      type="button"
                      onClick={() => handleRollBubbleClick(colIdx, String(digit))}
                      className={`omr-bubble printable-action w-5 h-5 mx-auto rounded-full border border-black flex items-center justify-center text-[9px] font-bold transition-all ${
                        isFilled
                          ? 'bg-black text-white'
                          : `bg-white text-black ${interactive ? 'hover:bg-gray-200 cursor-pointer' : 'cursor-default'}`
                      }`}
                    >
                      {digit}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Version Code Matrix */}
        <div className="md:col-span-3 border border-black p-2 bg-gray-50/50">
          <div className="text-[10px] font-black uppercase text-center bg-black text-white py-0.5 mb-1 tracking-wider">
            Version Code
          </div>
          <div className="grid grid-cols-4 gap-1 mb-1.5">
            {versionDigits.map((d, i) => (
              <div
                key={i}
                className="h-7 border border-black flex items-center justify-center font-mono font-bold text-sm bg-white"
              >
                {d}
              </div>
            ))}
          </div>
          <div className="space-y-0.5">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
              <div key={digit} className="grid grid-cols-4 gap-1 text-center">
                {versionDigits.map((selectedDigit, colIdx) => {
                  const isFilled = selectedDigit === String(digit);
                  return (
                    <button
                      key={colIdx}
                      type="button"
                      onClick={() => handleVersionBubbleClick(colIdx, String(digit))}
                      className={`omr-bubble printable-action w-5 h-5 mx-auto rounded-full border border-black flex items-center justify-center text-[9px] font-bold transition-all ${
                        isFilled
                          ? 'bg-black text-white'
                          : `bg-white text-black ${interactive ? 'hover:bg-gray-200 cursor-pointer' : 'cursor-default'}`
                      }`}
                    >
                      {digit}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Instructions & Signatures */}
        <div className="md:col-span-5 flex flex-col justify-between border border-black p-2.5 bg-gray-50/50 space-y-2">
          <div>
            <div className="text-[10px] font-black uppercase text-black border-b border-black pb-1 mb-1.5 flex items-center gap-1">
              <IconAlertTriangle className="w-3.5 h-3.5 text-black" />
              <span>Official Instructions for Filling OMR</span>
            </div>
            <ul className="text-[9.5px] leading-tight text-gray-800 space-y-1 list-disc list-inside">
              <li>Use <strong>Black or Blue Ballpoint Pen</strong> only.</li>
              <li>Fill bubbles completely: <span className="inline-block px-1 bg-black text-white rounded-full text-[8px] font-bold">●</span> Correct.</li>
              <li>Do <strong>NOT</strong> tick (✓), cross (✗), or half-fill bubbles.</li>
              <li>Cutting, erasing, or correction fluid voids scoring.</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-300">
            <div className="border border-dashed border-black p-1 text-center h-14 flex flex-col justify-between bg-white">
              <span className="text-[8.5px] font-bold uppercase text-gray-600">Candidate&apos;s Signature</span>
              <span className="text-[9px] font-serif italic text-gray-400">Sign within box</span>
            </div>
            <div className="border border-dashed border-black p-1 text-center h-14 flex flex-col justify-between bg-white">
              <span className="text-[8.5px] font-bold uppercase text-gray-600">Invigilator&apos;s Signature</span>
              <span className="text-[9px] font-serif italic text-gray-400">Sign &amp; Stamp</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic MCQ Bubble Response Grid */}
      <div className="space-y-1">
        <div className="flex justify-between items-center bg-black text-white px-3 py-1 text-xs font-bold uppercase">
          <span>
            Objective Response Grid ({totalQuestions} Questions × {marksPerMcq} Mark = {totalObjMarks} Marks)
          </span>
          <span className="text-[10px] font-mono">FBISE OMR FORMAT</span>
        </div>

        <div
          className={`grid grid-cols-1 ${
            columns.length === 2 ? 'md:grid-cols-2' : columns.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-3'
          } gap-3 pt-2`}
        >
          {columns.map((colQuestions, cIdx) => (
            <div key={cIdx} className="border border-black p-1.5 space-y-1 bg-white">
              <div className="grid grid-cols-5 text-[9px] font-bold text-center border-b border-gray-300 pb-0.5 text-gray-600">
                <span>Q#</span>
                <span>A</span>
                <span>B</span>
                <span>C</span>
                <span>D</span>
              </div>
              {colQuestions.map((qNum) => (
                <div
                  key={qNum}
                  className="grid grid-cols-5 items-center text-center py-0.5 hover:bg-gray-50"
                >
                  <span className="font-mono font-bold text-[10px] text-gray-800">
                    {String(qNum).padStart(2, '0')}
                  </span>
                  {['A', 'B', 'C', 'D'].map((opt) => {
                    const isFilled = selectedAnswers[qNum] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleBubbleClick(qNum, opt)}
                        className={`omr-bubble printable-action w-5 h-5 mx-auto rounded-full border border-black flex items-center justify-center text-[8px] font-bold transition-all ${
                          isFilled
                            ? 'bg-black text-white'
                            : `bg-white text-black ${interactive ? 'hover:bg-gray-200 cursor-pointer' : 'cursor-default'}`
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Alignment Markers */}
      <div className="flex justify-between items-center pt-2 border-t-2 border-black text-[9px] font-mono text-gray-600">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-black inline-block" />
          <span>ALIGN-BOTTOM-LEFT</span>
        </div>
        <div>FEDERAL BOARD OF INTERMEDIATE &amp; SECONDARY EDUCATION • ISLAMABAD</div>
        <div className="flex items-center gap-2">
          <span>ALIGN-BOTTOM-RIGHT</span>
          <span className="w-3 h-3 bg-black inline-block" />
        </div>
      </div>
    </div>
  );
};
