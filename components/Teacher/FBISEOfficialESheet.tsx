import React, { FC } from 'react';
import { IconAlertCircle } from '@tabler/icons-react';

interface ERQBoxItem {
  questionNumber?: string;
  question: string;
  marks: number;
}

interface FBISEOfficialESheetProps {
  schoolName: string;
  subjectName: string;
  grade: string;
  examTitle: string;
  questions?: {
    q2Parts?: { part: string; question: string; marks: number }[];
    q3?: { question: string; marks: number };
    q4?: { question: string; marks: number };
    erqList?: ERQBoxItem[];
  };
}

export const FBISEOfficialESheet: FC<FBISEOfficialESheetProps> = ({
  schoolName,
  subjectName,
  grade,
  examTitle,
  questions,
}) => {
  const defaultQ2Parts = questions?.q2Parts || [
    { part: '(i)', question: 'Can a body moving with constant speed have an acceleration? Explain with an everyday example.', marks: 3 },
    { part: '(ii)', question: "State Newton's Second Law of Motion and derive the relationship F = ma.", marks: 3 },
    { part: '(iii)', question: 'Why is rolling friction much smaller than sliding friction? Give two engineering applications.', marks: 3 },
    { part: '(iv)', question: 'A cyclist moves along a circular track of radius 70m in 40 seconds. Calculate distance and displacement.', marks: 3 },
    { part: '(v)', question: 'Define momentum and state its SI unit. Write its mathematical relationship with applied force.', marks: 3 },
    { part: '(vi)', question: 'Explain how banking of roads prevents vehicles from skidding on sharp turns.', marks: 3 },
  ];

  const erqList: ERQBoxItem[] =
    questions?.erqList && questions.erqList.length > 0
      ? questions.erqList
      : [
          {
            questionNumber: 'Q. No. 3',
            question:
              questions?.q3?.question ||
              '(a) Derive the 3rd Equation of Motion (2aS = vf² - vi²) using a speed-time graph. (b) A car accelerates uniformly from rest to 72 km/h in 10s. Find acceleration and distance.',
            marks: questions?.q3?.marks || 6,
          },
          {
            questionNumber: 'Q. No. 4',
            question:
              questions?.q4?.question ||
              '(a) State the Law of Conservation of Momentum. Explain using the recoil of a rifle. (b) Calculate the force required to stop a 1200 kg car traveling at 20 m/s in 4 seconds.',
            marks: questions?.q4?.marks || 6,
          },
        ];

  const secBTotal = defaultQ2Parts.reduce((a, b) => a + b.marks, 0);
  const secCTotal = erqList.reduce((a, b) => a + b.marks, 0);

  return (
    <div className="printable-document bg-white text-black p-6 md:p-10 rounded-2xl shadow-2xl border-2 border-black font-sans max-w-4xl mx-auto space-y-8">
      {/* COVER & IDENTIFICATION */}
      <div className="space-y-5 border-b-4 border-black pb-8">
        <div className="text-center border-b-2 border-black pb-3 space-y-1">
          <div className="text-[10px] font-mono font-bold tracking-widest text-gray-700 uppercase">
            Federal Board of Intermediate and Secondary Education Islamabad
          </div>
          <h1 className="text-xl md:text-2xl font-black uppercase tracking-tight text-black font-serif">
            Electronic Answer Sheet (E-Sheet)
          </h1>
          <div className="text-sm font-bold text-gray-800 uppercase">
            {schoolName || 'ARMY PUBLIC SCHOOL AND COLLEGE POTHWAR'}
          </div>
          <div className="text-xs font-semibold text-gray-700">
            {examTitle} • Class {grade}th • Subject: <span className="font-black uppercase">{subjectName}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-gray-50 p-4 border border-black">
          <div className="md:col-span-4 text-center md:border-r border-black md:pr-3 space-y-1">
            <div className="font-mono text-xs tracking-widest font-bold">||||| | |||| || ||| |||||||</div>
            <div className="text-[9px] font-mono text-gray-600 font-bold">*E-SHEET-{grade}-2026*</div>
            <div className="text-[8px] text-gray-500 uppercase">Computer Vision Optical Tracking</div>
          </div>

          <div className="md:col-span-8 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="w-32 shrink-0">ROLL NO (In Figures):</span>
              <div className="inline-flex border border-black bg-white">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div key={i} className="w-7 h-7 border-r last:border-r-0 border-black flex items-center justify-center font-mono font-bold text-sm" />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="w-32 shrink-0">ROLL NO (In Words):</span>
              <span className="flex-1 border-b border-black h-5" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
              <div><span className="font-bold">Centre:</span> ________________________</div>
              <div><span className="font-bold">Date:</span> _______________ 2026</div>
            </div>
          </div>
        </div>

        <div className="border-2 border-dashed border-red-700 p-2.5 bg-red-50/50 text-red-950 text-[10.5px] leading-snug space-y-1">
          <div className="font-black uppercase flex items-center gap-1.5 text-red-900">
            <IconAlertCircle className="w-4 h-4 text-red-700 shrink-0" />
            <span>CRITICAL BOARD EXAM INSTRUCTIONS FOR CANDIDATES</span>
          </div>
          <ol className="list-decimal list-inside space-y-0.5 text-red-900/90 font-medium">
            <li>Write your answer <strong>STRICTLY INSIDE THE BOX</strong> allocated for each question part.</li>
            <li><strong>DO NOT WRITE ON MARGINS, CORNERS, OR BARCODES.</strong> Scanners crop out-of-box text.</li>
            <li>Do not write your Roll Number or Name anywhere inside response boxes.</li>
          </ol>
        </div>
      </div>

      {/* SECTION B: SRQs */}
      <div className="space-y-6">
        <div className="flex justify-between items-center bg-black text-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider">
          <span>SECTION - B: Short Response Questions (SRQs)</span>
          <span className="text-[10px] font-mono">
            {defaultQ2Parts.length} Questions • Total {secBTotal} Marks
          </span>
        </div>

        {defaultQ2Parts.map((item, index) => (
          <div
            key={index}
            className="border-2 border-black rounded-lg overflow-hidden bg-white shadow-sm break-inside-avoid"
          >
            <div className="flex justify-between items-start gap-3 bg-gray-100 border-b-2 border-black px-3 py-1.5 text-xs">
              <div className="font-bold text-black flex items-start gap-2">
                <span className="bg-black text-white px-1.5 py-0.5 rounded text-[10px] font-mono shrink-0 mt-0.5">
                  Q.2 {item.part}
                </span>
                <span className="text-gray-900 text-[11px] font-medium leading-snug">
                  {item.question}
                </span>
              </div>

              <div className="border border-black bg-white px-2 py-0.5 flex items-center gap-2 text-[10px] font-mono font-bold shrink-0">
                <span className="text-gray-600">Examiner:</span>
                <span className="border-b border-black w-8 text-center text-xs">___</span>
                <span>/ {item.marks}</span>
              </div>
            </div>

            <div className="p-3 bg-white space-y-5 relative min-h-[165px]">
              <div className="absolute top-0 bottom-0 left-3 w-px border-r border-red-300 opacity-60 pointer-events-none" />
              <div className="absolute top-0 bottom-0 right-3 w-px border-l border-red-300 opacity-60 pointer-events-none" />

              {[1, 2, 3, 4, 5, 6].map((lineNum) => (
                <div
                  key={lineNum}
                  className="border-b border-blue-200 h-5 flex items-end justify-between text-[8px] font-mono text-gray-300 px-2"
                >
                  <span className="select-none">L{lineNum}</span>
                  <span className="select-none opacity-40">DO NOT WRITE OUTSIDE THIS BOX</span>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 border-t border-gray-300 px-3 py-0.5 text-[9px] font-mono text-gray-500 flex justify-between">
              <span>END OF QUESTION 2 {item.part}</span>
              <span>300 DPI OPTICAL</span>
            </div>
          </div>
        ))}
      </div>

      {/* SECTION C: ERQs */}
      <div className="space-y-6 pt-4 page-break">
        <div className="flex justify-between items-center bg-black text-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider">
          <span>SECTION - C: Extended Response Questions (ERQs)</span>
          <span className="text-[10px] font-mono">
            {erqList.length} Questions • Total {secCTotal} Marks
          </span>
        </div>

        {erqList.map((erq, idx) => (
          <div
            key={idx}
            className="border-2 border-black rounded-lg overflow-hidden bg-white shadow-sm break-inside-avoid"
          >
            <div className="flex justify-between items-start gap-3 bg-gray-100 border-b-2 border-black px-3 py-1.5 text-xs">
              <div className="font-bold text-black flex items-start gap-2">
                <span className="bg-black text-white px-1.5 py-0.5 rounded text-[10px] font-mono shrink-0 mt-0.5">
                  {erq.questionNumber || `Q. No. ${idx + 3}`}
                </span>
                <span className="text-gray-900 text-[11px] font-medium leading-snug">
                  {erq.question}
                </span>
              </div>

              <div className="border border-black bg-white px-2 py-0.5 flex items-center gap-2 text-[10px] font-mono font-bold shrink-0">
                <span className="text-gray-600">Examiner:</span>
                <span className="border-b border-black w-8 text-center text-xs">___</span>
                <span>/ {erq.marks}</span>
              </div>
            </div>

            <div className="p-3 bg-white space-y-5 relative min-h-[220px]">
              <div className="absolute top-0 bottom-0 left-3 w-px border-r border-red-300 opacity-60 pointer-events-none" />
              <div className="absolute top-0 bottom-0 right-3 w-px border-l border-red-300 opacity-60 pointer-events-none" />

              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((lineNum) => (
                <div
                  key={lineNum}
                  className="border-b border-blue-200 h-5 flex items-end justify-between text-[8px] font-mono text-gray-300 px-2"
                >
                  <span className="select-none">L{lineNum}</span>
                  <span className="select-none opacity-40">DO NOT WRITE IN MARGIN</span>
                </div>
              ))}
            </div>

            <div className="bg-gray-50 border-t border-gray-300 px-3 py-0.5 text-[9px] font-mono text-gray-500 flex justify-between">
              <span>END OF {erq.questionNumber || `QUESTION ${idx + 3}`}</span>
              <span>FBISE E-SHEET BOOKLET</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
