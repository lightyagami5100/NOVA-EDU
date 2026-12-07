import React, { FC, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  IconPrinter,
  IconBrandWhatsapp,
  IconSparkles,
  IconFileCertificate,
  IconSearch,
  IconEdit,
  IconEye,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { StudentDMC } from '@/data/dmcData';
import { CLASS_SECTIONS } from '@/data/attendanceData';
import { getWhatsAppDMCReportCard } from '@/utils/app/whatsapp';
import { useCampusData } from '@/hooks/useCampusData';
import { ExamTerm, buildDMCForStudent } from '@/utils/app/campusStore';
import { generateCampusAIResponse } from '@/utils/app/aiGenerate';
import { useScrollContainer } from '@/hooks/useScrollEffects';
import { BackToTopButton } from '@/components/Common/ScrollEffects';

export const ReportCardHub: FC = () => {
  const {
    state: { schoolName },
  } = useContext(HomeContext);

  const {
    store,
    updateStudentSubjectMarks,
    updateStudentRemark,
    pushActivity,
  } = useCampusData();

  const { containerRef, showBackToTop, scrollToTop } = useScrollContainer();

  const [selectedClassId, setSelectedClassId] = useState<string>('9-A');
  const [selectedTerm, setSelectedTerm] = useState<ExamTerm>('Pre-Board');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editMode, setEditMode] = useState<boolean>(false);
  const [isGeneratingRemark, setIsGeneratingRemark] = useState<boolean>(false);

  // Honor Cmd+K student focus if set
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const focusStudent = localStorage.getItem('nova_focus_student_id');
    const focusClass = localStorage.getItem('nova_focus_class_id');
    if (focusClass) setSelectedClassId(focusClass);
    if (focusStudent) setSelectedStudentId(focusStudent);
    localStorage.removeItem('nova_focus_student_id');
    localStorage.removeItem('nova_focus_class_id');
  }, []);

  const classStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return store.students.filter((st) => {
      if (q) {
        return (
          st.name.toLowerCase().includes(q) ||
          st.rollNo.toLowerCase().includes(q) ||
          st.classId.toLowerCase().includes(q)
        );
      }
      return st.classId === selectedClassId;
    });
  }, [store.students, selectedClassId, searchQuery]);

  const activeStudent = useMemo(() => {
    return (
      classStudents.find((s) => s.id === selectedStudentId) ||
      classStudents[0] ||
      store.students[0]
    );
  }, [classStudents, selectedStudentId, store.students]);

  const activeRecord: StudentDMC | null = useMemo(() => {
    if (!activeStudent) return null;
    return (
      store.dmcRecords[activeStudent.id]?.[selectedTerm] ||
      buildDMCForStudent(activeStudent, selectedTerm)
    );
  }, [activeStudent, store.dmcRecords, selectedTerm]);

  const handleGenerateAIRemark = async () => {
    if (!activeStudent || !activeRecord) return;
    setIsGeneratingRemark(true);
    const sorted = [...activeRecord.subjects].sort(
      (a, b) => b.totalObtained / b.maxTotal - a.totalObtained / a.maxTotal
    );
    const strongest = sorted[0];
    const weakest = sorted[sorted.length - 1];

    const aiReply = await generateCampusAIResponse({
      prompt: `Write a crisp, encouraging 2-sentence Principal/Faculty report card remark for FBISE student ${activeRecord.candidateName} (${activeRecord.className}). Overall: ${activeRecord.totalObtained}/${activeRecord.maxTotal} (${activeRecord.percentage}%, Grade ${activeRecord.overallGrade}, GPA ${activeRecord.gpa}). Strongest subject: ${strongest?.name} (${strongest?.totalObtained}/${strongest?.maxTotal}). Weakest subject: ${weakest?.name} (${weakest?.totalObtained}/${weakest?.maxTotal}). Attendance: ${activeRecord.attendancePct}%.`,
      systemPrompt: 'You are an experienced FBISE School Principal writing concise report card remarks. Output only the 2-sentence remark.',
      temperature: 0.5,
      timeoutMs: 8000,
    });

    const fallbackRemark = `${activeRecord.candidateName} achieved ${activeRecord.percentage}% (Grade ${activeRecord.overallGrade}, GPA ${activeRecord.gpa.toFixed(2)}) in the ${selectedTerm} assessment, showing particular strength in ${strongest?.name}. Focused SLO practice in ${weakest?.name} and maintaining ${activeRecord.attendancePct >= 75 ? 'consistent' : 'improved (>75%)'} attendance will elevate board readiness.`;

    updateStudentRemark(activeStudent.id, selectedTerm, aiReply || fallbackRemark);
    setIsGeneratingRemark(false);
    toast.success(aiReply ? 'AI Faculty remark generated' : 'Smart rubric remark generated');
  };

  const bilingualWA = store.toggles.autoWhatsAppAlerts;

  if (!activeStudent || !activeRecord) return null;

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full w-full apple-canvas text-slate-900 dark:text-slate-100 overflow-y-auto p-4 md:p-8 pb-32"
    >
      <div className="max-w-6xl mx-auto w-full space-y-5">
        {/* Toolbar */}
        <div className="no-print apple-glass p-5 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                Board Examination Directorate
              </span>
              <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-sky-700 dark:text-sky-300 font-semibold">
                Live Interactive Gradebook
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
              <IconFileCertificate className="w-6 h-6 text-sky-500" />
              <span>Report Cards &amp; DMC Portal</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setEditMode(!editMode)}
              className={editMode ? 'apple-btn-brand px-4 py-2 text-xs' : 'apple-btn-secondary px-4 py-2 text-xs'}
            >
              {editMode ? <IconEye className="w-4 h-4" /> : <IconEdit className="w-4 h-4" />}
              <span>{editMode ? 'View Official DMC' : 'Edit Marks & Remarks'}</span>
            </button>

            <a
              href={getWhatsAppDMCReportCard(
                activeRecord.candidateName,
                activeRecord.rollNo,
                activeRecord.className,
                activeRecord.totalObtained,
                activeRecord.maxTotal,
                activeRecord.percentage,
                activeRecord.overallGrade,
                activeRecord.gpa,
                schoolName,
                activeStudent.parentPhone,
                bilingualWA
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-btn-emerald px-4 py-2 text-xs"
            >
              <IconBrandWhatsapp className="w-4 h-4" />
              <span>Send WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="apple-btn-secondary px-4 py-2 text-xs"
            >
              <IconPrinter className="w-4 h-4 text-sky-500" />
              <span>Print A4 DMC</span>
            </button>
          </div>
        </div>

        {/* Filters: Class, Exam Term, Search, Candidate Pills */}
        <div className="no-print apple-glass-card p-4 rounded-3xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedClassId}
                onChange={(e) => {
                  setSelectedClassId(e.target.value);
                  setSearchQuery('');
                }}
                className="apple-input py-1.5 px-3 text-xs"
              >
                {CLASS_SECTIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <div className="apple-segmented-control inline-flex items-center p-1 gap-1">
                {(['Monthly', 'Mid-Term', 'Pre-Board'] as ExamTerm[]).map((term) => (
                  <button
                    type="button"
                    key={term}
                    onClick={() => setSelectedTerm(term)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      selectedTerm === term
                        ? 'apple-segmented-active'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative w-full sm:w-64">
              <IconSearch className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any student or roll..."
                className="apple-input w-full pl-9 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {classStudents.map((st) => {
              const isSelected = activeStudent.id === st.id;
              return (
                <button
                  type="button"
                  key={st.id}
                  onClick={() => setSelectedStudentId(st.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                      : 'apple-glass-pill text-slate-700 dark:text-slate-200 hover:border-sky-500/40'
                  }`}
                >
                  {st.name} <span className="font-mono opacity-75">({st.rollNo})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* INLINE GRADEBOOK EDITOR */}
        {editMode && (
          <div className="no-print apple-glass-card p-6 rounded-3xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Edit Marks — {activeRecord.candidateName} ({selectedTerm})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Changes save automatically and recalculate FBISE Subject Grade &amp; 5.0 GPA live.
                </p>
              </div>
              <button
                type="button"
                disabled={isGeneratingRemark}
                onClick={handleGenerateAIRemark}
                className="apple-btn-brand px-4 py-2 text-xs disabled:opacity-50"
              >
                <IconSparkles className="w-4 h-4" />
                <span>{isGeneratingRemark ? 'Drafting Remark...' : 'AI Generate Remark'}</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-white/10">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 uppercase font-semibold">
                  <tr>
                    <th className="p-3">Subject</th>
                    <th className="p-3">Theory Obtained / Max</th>
                    <th className="p-3">Practical Obtained / Max</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Grade / GPA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                  {activeRecord.subjects.map((sub) => (
                    <tr key={sub.code}>
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">
                        {sub.name} <span className="font-mono text-[10px] text-slate-400">({sub.code})</span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min={0}
                            max={sub.maxTheory}
                            value={sub.theoryMarks}
                            onChange={(e) => {
                              updateStudentSubjectMarks(
                                activeStudent.id,
                                selectedTerm,
                                sub.code,
                                Number(e.target.value) || 0,
                                sub.practicalMarks
                              );
                            }}
                            className="apple-input w-20 py-1 px-2 text-xs font-mono"
                          />
                          <span className="text-slate-400 font-mono">/ {sub.maxTheory}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        {sub.maxPractical !== undefined ? (
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              min={0}
                              max={sub.maxPractical}
                              value={sub.practicalMarks ?? 0}
                              onChange={(e) => {
                                updateStudentSubjectMarks(
                                  activeStudent.id,
                                  selectedTerm,
                                  sub.code,
                                  sub.theoryMarks,
                                  Number(e.target.value) || 0
                                );
                              }}
                              className="apple-input w-20 py-1 px-2 text-xs font-mono"
                            />
                            <span className="text-slate-400 font-mono">/ {sub.maxPractical}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="p-3 font-mono font-bold">
                        {sub.totalObtained} / {sub.maxTotal}
                      </td>
                      <td className="p-3 font-mono font-bold text-sky-600 dark:text-sky-400">
                        {sub.grade} ({sub.gpa.toFixed(1)})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Faculty / Principal Remark
              </label>
              <textarea
                value={activeRecord.teacherRemark}
                onChange={(e) => updateStudentRemark(activeStudent.id, selectedTerm, e.target.value)}
                onBlur={() =>
                  pushActivity({
                    actor: 'Tabulation Cell',
                    initials: 'DM',
                    roleOrDept: `Updated ${activeRecord.candidateName} (${selectedTerm} DMC)`,
                    summary: `${activeRecord.percentage}% (${activeRecord.overallGrade})`,
                    badgeText: `${activeRecord.gpa.toFixed(2)} GPA`,
                    badgeTone: 'sky',
                    targetWorkspace: 'report_card',
                  })
                }
                rows={2}
                className="apple-input w-full text-xs"
              />
            </div>
          </div>
        )}

        {/* OFFICIAL PRINTABLE A4 FBISE DETAILED MARKS CERTIFICATE */}
        <div className="printable-document bg-white text-black p-6 md:p-12 rounded-3xl shadow-2xl border-4 border-double border-gray-400 font-serif text-xs relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
            <span className="text-8xl md:text-9xl font-black uppercase text-black transform -rotate-45">
              FBISE ISLAMABAD
            </span>
          </div>

          <div className="text-center border-b-2 border-black pb-4 mb-6 relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-sans font-bold uppercase text-gray-700">
                SERIAL NO: {activeRecord.registrationNo}
              </span>
              <span className="text-[10px] font-sans font-bold uppercase px-2 py-0.5 border border-black bg-gray-100">
                OFFICIAL REPORT CARD
              </span>
              <span className="text-[10px] font-sans font-bold uppercase text-gray-700">
                SESSION: 2025-2026
              </span>
            </div>

            <h2 className="text-2xl font-black tracking-wider uppercase text-black">
              {schoolName || 'ARMY PUBLIC SCHOOL AND COLLEGE POTHWAR'}
            </h2>
            <p className="text-[11px] font-sans uppercase tracking-widest text-gray-700 font-semibold mt-0.5">
              AFFILIATED WITH FEDERAL BOARD OF INTERMEDIATE &amp; SECONDARY EDUCATION (FBISE)
            </p>
            <div className="inline-block mt-3 px-6 py-1 bg-gray-100 border border-black text-xs font-bold uppercase tracking-wider font-sans">
              DETAILED MARKS CERTIFICATE: {activeRecord.session.toUpperCase()}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2 mb-6 text-[11px] font-sans border border-black p-3 bg-gray-50/50">
            <div>
              <span className="font-bold text-gray-700">Candidate Name:</span>{' '}
              <span className="font-bold text-black uppercase">{activeRecord.candidateName}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Father&apos;s Name:</span>{' '}
              <span className="font-medium text-black uppercase">{activeRecord.fatherName}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Roll Number:</span>{' '}
              <span className="font-mono font-bold text-black tabular-nums">{activeRecord.rollNo}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Class &amp; Section:</span>{' '}
              <span className="font-medium text-black">{activeRecord.className}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Registration No:</span>{' '}
              <span className="font-mono text-black">{activeRecord.registrationNo}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Attendance:</span>{' '}
              <span className="font-bold text-black tabular-nums">{activeRecord.attendancePct}%</span>
            </div>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse border border-black text-center text-[11px] font-sans">
              <thead>
                <tr className="bg-gray-200 font-bold">
                  <th className="border border-black py-2 px-2 text-left w-16">Code</th>
                  <th className="border border-black py-2 px-3 text-left">Subject Title</th>
                  <th className="border border-black py-2 px-2">Max Theory</th>
                  <th className="border border-black py-2 px-2">Theory Obt.</th>
                  <th className="border border-black py-2 px-2">Practical</th>
                  <th className="border border-black py-2 px-2">Max Total</th>
                  <th className="border border-black py-2 px-2">Total Obt.</th>
                  <th className="border border-black py-2 px-2 font-extrabold">Grade</th>
                  <th className="border border-black py-2 px-2 font-extrabold">GPA</th>
                </tr>
              </thead>
              <tbody>
                {activeRecord.subjects.map((sub, idx) => (
                  <tr key={sub.code} className={idx % 2 === 1 ? 'bg-gray-50' : ''}>
                    <td className="border border-black py-1.5 px-2 text-left font-mono font-semibold">{sub.code}</td>
                    <td className="border border-black py-1.5 px-3 text-left font-medium">{sub.name}</td>
                    <td className="border border-black py-1.5 px-2 tabular-nums">{sub.maxTheory}</td>
                    <td className="border border-black py-1.5 px-2 font-bold tabular-nums">{sub.theoryMarks}</td>
                    <td className="border border-black py-1.5 px-2 tabular-nums">
                      {sub.practicalMarks != null ? `${sub.practicalMarks} / ${sub.maxPractical}` : '-'}
                    </td>
                    <td className="border border-black py-1.5 px-2 tabular-nums">{sub.maxTotal}</td>
                    <td className="border border-black py-1.5 px-2 font-extrabold tabular-nums">{sub.totalObtained}</td>
                    <td className="border border-black py-1.5 px-2 font-black">{sub.grade}</td>
                    <td className="border border-black py-1.5 px-2 font-mono font-bold tabular-nums">{sub.gpa.toFixed(1)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-200 font-extrabold text-xs">
                  <td colSpan={5} className="border border-black py-2 px-3 text-right uppercase">
                    Grand Total (All Subjects):
                  </td>
                  <td className="border border-black py-2 px-2">{activeRecord.maxTotal}</td>
                  <td className="border border-black py-2 px-2 text-black">{activeRecord.totalObtained}</td>
                  <td className="border border-black py-2 px-2 font-black text-sm">{activeRecord.overallGrade}</td>
                  <td className="border border-black py-2 px-2 font-mono text-sm">{activeRecord.gpa.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 border border-black bg-gray-100 text-center font-sans mb-6">
            <div>
              <span className="text-[10px] uppercase text-gray-700 block">Total Marks</span>
              <span className="text-base font-black text-black">{activeRecord.totalObtained} / {activeRecord.maxTotal}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase text-gray-700 block">Percentage</span>
              <span className="text-base font-black text-black">{activeRecord.percentage}%</span>
            </div>
            <div>
              <span className="text-[10px] uppercase text-gray-700 block">FBISE Letter Grade</span>
              <span className="text-base font-black text-black">{activeRecord.overallGrade}</span>
            </div>
            <div>
              <span className="text-[10px] uppercase text-gray-700 block">Grade Point Average</span>
              <span className="text-base font-black text-black">{activeRecord.gpa.toFixed(2)} / 5.0</span>
            </div>
          </div>

          <div className="border border-black p-3 bg-gray-50 mb-8 font-sans text-xs">
            <div className="flex items-center gap-1.5 text-black font-bold uppercase mb-1">
              <IconSparkles className="w-4 h-4 text-emerald-700" />
              <span>Head of Faculty Pedagogical Remarks:</span>
            </div>
            <p className="text-gray-800 leading-relaxed italic">&ldquo;{activeRecord.teacherRemark}&rdquo;</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center text-[10px] font-sans pt-6 border-t border-black">
            <div className="border-t border-black pt-2">
              <p className="font-bold">Prepared By</p>
              <p className="text-gray-600">Tabulation Branch</p>
            </div>
            <div className="border-t border-black pt-2">
              <p className="font-bold">Signature of Class Incharge</p>
              <p className="text-gray-600">Academic Assessment</p>
            </div>
            <div className="border-t border-black pt-2">
              <p className="font-bold">Controller of Examinations</p>
              <p className="text-gray-600">Evaluation Directorate</p>
            </div>
            <div className="border-t border-black pt-2">
              <p className="font-bold">Principal / Institutional Seal</p>
              <p className="text-gray-600">Issued on {activeRecord.issueDate}</p>
            </div>
          </div>
        </div>
      </div>

      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
};
export default ReportCardHub;
