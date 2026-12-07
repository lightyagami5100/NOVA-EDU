import React, { FC, useContext, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import {
  IconUserCheck,
  IconAlertTriangle,
  IconPrinter,
  IconCheck,
  IconSearch,
  IconCalendar,
  IconFileSpreadsheet,
  IconSparkles,
  IconFileAlert,
  IconDownload,
  IconUpload,
  IconPlus,
  IconX,
  IconBrandWhatsapp,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import {
  AttendanceStatus,
  CLASS_SECTIONS,
  ClassSectionInfo,
  calculateFBISEShortfall,
} from '@/data/attendanceData';
import {
  getWhatsAppAttendanceAlert,
  getWhatsAppBoardWarning,
} from '@/utils/app/whatsapp';
import { useCampusData } from '@/hooks/useCampusData';
import { CampusStudent, getEffectiveStudentMetrics } from '@/utils/app/campusStore';
import { useScrollContainer } from '@/hooks/useScrollEffects';
import { BackToTopButton } from '@/components/Common/ScrollEffects';
import { EDUCATIONAL_PERSONAS } from '@/data/educationalPresets';

export const AttendanceHub: FC = () => {
  const {
    state: { schoolName },
    dispatch: homeDispatch,
  } = useContext(HomeContext);

  const {
    store,
    todayISO,
    markAttendance,
    markClassAllPresent,
    addStudent,
    importCSV,
    exportCSV,
    pushActivity,
  } = useCampusData();

  const { containerRef, showBackToTop, scrollToTop } = useScrollContainer();
  const csvInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<'roll_call' | 'fbise_eligibility' | 'monthly_register' | 'academic_correlation'>('roll_call');
  const [selectedClassId, setSelectedClassId] = useState<string>('9-A');
  const [selectedDate, setSelectedDate] = useState<string>(todayISO);
  const [activeSubjectTopic, setActiveSubjectTopic] = useState<string>('Physics - Ch 3: Dynamics & Friction');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [eligibilityFilter, setEligibilityFilter] = useState<'all' | 'barred' | 'warning' | 'safe'>('all');
  const [warningSlipStudent, setWarningSlipStudent] = useState<CampusStudent | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add Student Form
  const [newName, setNewName] = useState('');
  const [newFatherName, setNewFatherName] = useState('');
  const [newRollNo, setNewRollNo] = useState('');
  const [newGender, setNewGender] = useState<'M' | 'F'>('M');
  const [newPhone, setNewPhone] = useState('92300');
  const [newFee, setNewFee] = useState('8800');

  const currentClassInfo: ClassSectionInfo =
    CLASS_SECTIONS.find((c) => c.id === selectedClassId) || CLASS_SECTIONS[0];

  const classStudents = useMemo(
    () => store.students.filter((s) => s.classId === selectedClassId),
    [store.students, selectedClassId]
  );

  const enrichedClassStudents = useMemo(
    () =>
      classStudents.map((st) => ({
        student: st,
        metrics: getEffectiveStudentMetrics(st, store.attendanceByDate, selectedDate),
      })),
    [classStudents, store.attendanceByDate, selectedDate]
  );

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return enrichedClassStudents;
    return enrichedClassStudents.filter(
      ({ student }) =>
        student.name.toLowerCase().includes(q) ||
        student.rollNo.toLowerCase().includes(q) ||
        student.fatherName.toLowerCase().includes(q)
    );
  }, [enrichedClassStudents, searchQuery]);

  // Live stats for selected date
  const totalCount = enrichedClassStudents.length;
  const presentCount = enrichedClassStudents.filter((x) => x.metrics.dateStatus === 'P').length;
  const absentCount = enrichedClassStudents.filter((x) => x.metrics.dateStatus === 'A').length;
  const leaveCount = enrichedClassStudents.filter((x) => x.metrics.dateStatus === 'L').length;
  const lateCount = enrichedClassStudents.filter((x) => x.metrics.dateStatus === 'Late').length;
  const attendanceRate = totalCount > 0 ? Math.round(((presentCount + lateCount) / totalCount) * 100) : 0;

  const handleSetStatus = (studentId: string, status: AttendanceStatus) => {
    const topicPart = activeSubjectTopic.trim();
    const subj = topicPart.includes('-') ? topicPart.split('-')[0].trim() : 'General';
    markAttendance(studentId, selectedDate, status, topicPart, subj);
  };

  const handleMarkAllPresent = () => {
    markClassAllPresent(selectedClassId, selectedDate);
    pushActivity({
      actor: currentClassInfo.classTeacher.split('(')[0].trim(),
      initials: 'AT',
      roleOrDept: `${currentClassInfo.name} • Marked ${totalCount} Present (${selectedDate})`,
      summary: 'Daily roll call complete',
      badgeText: '100% P',
      badgeTone: 'emerald',
      targetWorkspace: 'attendance',
    });
    toast.success(`Marked all ${totalCount} students Present for ${selectedDate}`);
  };

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newRollNo.trim()) {
      toast.error('Student name and roll number are required.');
      return;
    }
    addStudent({
      name: newName,
      fatherName: newFatherName || 'Guardian',
      rollNo: newRollNo,
      classId: selectedClassId,
      gender: newGender,
      parentPhone: newPhone,
      monthlyFee: Number(newFee) || 8800,
    });
    toast.success(`Added ${newName.trim()} to Class ${selectedClassId}`);
    setNewName('');
    setNewFatherName('');
    setNewRollNo('');
    setShowAddModal(false);
  };

  const handleImportCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    const text = await file.text();
    const count = importCSV(text);
    if (count > 0) {
      toast.success(`Imported / updated ${count} students from CSV`);
    } else {
      toast.error('No valid student rows found in CSV (Expected: RollNo,Name,FatherName,Gender,ClassId,ParentPhone,MonthlyFee,FeeStatus,RecentScore)');
    }
  };

  const handleExportCSV = () => {
    const csv = exportCSV();
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nova-campus-roster-${selectedDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported campus student roster CSV');
  };

  const handleLaunchCatchUpChat = (student: CampusStudent) => {
    const tutor = EDUCATIONAL_PERSONAS.find((p) => p.id === 'socratic-tutor');
    const topicsList = student.missedTopics.map((m) => `${m.subject} (${m.chapter})`).join('; ');
    homeDispatch({
      field: 'pendingChatPrompt',
      value: {
        prompt: `Create a personalized 15-minute FBISE catch-up study plan and 3 diagnostic Socratic questions for ${student.name} (Class ${student.classId}), who missed: ${topicsList || 'recent core lessons'} and currently holds ${student.recentAcademicScore}% in recent tests.`,
        systemPrompt: tutor?.systemPrompt,
        personaId: 'socratic-tutor',
        autoSend: true,
      },
    });
    homeDispatch({ field: 'activeWorkspace', value: 'chat' });
  };

  const eligibilityStudents = useMemo(() => {
    return store.students
      .map((st) => {
        const metrics = getEffectiveStudentMetrics(st, store.attendanceByDate, selectedDate);
        const calc = calculateFBISEShortfall(metrics.attendedDays, metrics.totalDays);
        return { student: st, metrics, calc };
      })
      .filter(({ calc }) => {
        if (eligibilityFilter === 'barred') return calc.riskLevel === 'Barred';
        if (eligibilityFilter === 'warning') return calc.riskLevel === 'Warning';
        if (eligibilityFilter === 'safe') return calc.riskLevel === 'Safe';
        return true;
      });
  }, [store.students, store.attendanceByDate, selectedDate, eligibilityFilter]);

  const registerDates = useMemo(() => {
    const recorded = Object.keys(store.attendanceByDate).sort();
    const dates: string[] = [];
    const base = new Date(selectedDate || todayISO);
    for (let i = 13; i >= 0; i--) {
      const d = new Date(base);
      d.setDate(base.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }
    recorded.forEach((r) => {
      if (!dates.includes(r)) dates.push(r);
    });
    return dates.sort().slice(-15);
  }, [store.attendanceByDate, selectedDate, todayISO]);

  const bilingualWA = store.toggles.autoWhatsAppAlerts;

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full w-full apple-canvas text-slate-900 dark:text-slate-100 overflow-y-auto p-4 md:p-8 pb-32"
    >
      <div className="max-w-7xl mx-auto w-full space-y-5">
        {/* Toolbar */}
        <div className="no-print apple-glass p-5 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                Unified Roster • {store.students.length} Students
              </span>
              <span className="apple-glass-pill px-2.5 py-0.5 text-[11px] font-mono text-amber-700 dark:text-amber-300 font-semibold">
                FBISE Rule 14-B (75%)
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Attendance &amp; Board Eligibility
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={csvInputRef}
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={handleImportCSV}
            />
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="apple-btn-brand px-3.5 py-2 text-xs"
            >
              <IconPlus className="w-4 h-4" />
              <span>Add Student</span>
            </button>
            <button
              type="button"
              onClick={() => csvInputRef.current?.click()}
              className="apple-btn-secondary px-3.5 py-2 text-xs"
            >
              <IconUpload className="w-4 h-4" />
              <span>Import CSV</span>
            </button>
            <button
              type="button"
              onClick={handleExportCSV}
              className="apple-btn-secondary px-3.5 py-2 text-xs"
            >
              <IconDownload className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="apple-btn-secondary px-3.5 py-2 text-xs"
            >
              <IconPrinter className="w-4 h-4 text-emerald-500" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="no-print apple-segmented-control inline-flex flex-wrap items-center p-1.5 gap-1">
          {[
            { id: 'roll_call', label: 'Daily Roll Call', icon: <IconCheck className="w-3.5 h-3.5" /> },
            { id: 'fbise_eligibility', label: 'FBISE 75% Radar', icon: <IconAlertTriangle className="w-3.5 h-3.5" /> },
            { id: 'monthly_register', label: 'Attendance Register', icon: <IconFileSpreadsheet className="w-3.5 h-3.5" /> },
            { id: 'academic_correlation', label: 'Correlation AI', icon: <IconSparkles className="w-3.5 h-3.5" /> },
          ].map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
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

        {/* TAB 1: DAILY ROLL CALL */}
        {activeTab === 'roll_call' && (
          <div className="space-y-5">
            <div className="no-print apple-glass-card p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Class &amp; Section
                  </label>
                  <select
                    value={selectedClassId}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  >
                    {CLASS_SECTIONS.map((c) => {
                      const count = store.students.filter((s) => s.classId === c.id).length;
                      return (
                        <option key={c.id} value={c.id}>
                          {c.name} ({count} students)
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5 flex items-center gap-1">
                    <IconCalendar className="w-3.5 h-3.5 text-sky-500" />
                    <span>Roll Call Date</span>
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Topic Taught Today (Logged to Absentees)
                  </label>
                  <input
                    type="text"
                    value={activeSubjectTopic}
                    onChange={(e) => setActiveSubjectTopic(e.target.value)}
                    className="w-full apple-input px-3 py-2 text-xs"
                  />
                </div>

                <div>
                  <button
                    type="button"
                    onClick={handleMarkAllPresent}
                    className="w-full apple-btn-emerald py-2.5 text-xs"
                  >
                    <IconUserCheck className="w-4 h-4" />
                    <span>Mark Class All Present</span>
                  </button>
                </div>
              </div>

              {/* KPI Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
                <div className="apple-glass-subtle p-3 rounded-xl">
                  <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">Enrolled</div>
                  <div className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">{totalCount}</div>
                </div>
                <div className="apple-tile-mint p-3 rounded-xl">
                  <div className="text-[10px] font-mono uppercase text-emerald-700 dark:text-emerald-300">Present</div>
                  <div className="text-xl font-extrabold font-mono text-emerald-700 dark:text-emerald-300">{presentCount}</div>
                </div>
                <div className="apple-tile-rose p-3 rounded-xl">
                  <div className="text-[10px] font-mono uppercase text-rose-700 dark:text-rose-300">Absent</div>
                  <div className="text-xl font-extrabold font-mono text-rose-700 dark:text-rose-300">{absentCount}</div>
                </div>
                <div className="apple-tile-amber p-3 rounded-xl">
                  <div className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber-300">Leave / Late</div>
                  <div className="text-xl font-extrabold font-mono text-amber-700 dark:text-amber-300">{leaveCount + lateCount}</div>
                </div>
                <div className="apple-tile-blue p-3 rounded-xl col-span-2 sm:col-span-1">
                  <div className="text-[10px] font-mono uppercase text-blue-700 dark:text-blue-300">Rate ({selectedDate})</div>
                  <div className="text-xl font-extrabold font-mono text-blue-700 dark:text-blue-300">{attendanceRate}%</div>
                </div>
              </div>
            </div>

            {/* Student Roster List */}
            <div className="apple-glass-card p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {currentClassInfo.name} — Roll Call Sheet
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Incharge: {currentClassInfo.classTeacher} • {currentClassInfo.roomNo}
                  </p>
                </div>
                <div className="relative w-full sm:w-64">
                  <IconSearch className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by name or roll..."
                    className="apple-input w-full pl-9 py-1.5 text-xs"
                  />
                </div>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-white/10">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 uppercase tracking-wider font-semibold">
                    <tr>
                      <th className="p-3">Roll No</th>
                      <th className="p-3">Student &amp; Guardian</th>
                      <th className="p-3">Cumulative %</th>
                      <th className="p-3">Status ({selectedDate})</th>
                      <th className="p-3 text-right no-print">Parent Dispatch</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                    {filteredStudents.map(({ student, metrics }) => {
                      const isBarred = metrics.attendancePct < 75;
                      return (
                        <tr key={student.id} className="hover:bg-slate-50/80 dark:hover:bg-white/[0.02] transition-colors">
                          <td className="p-3 font-mono font-bold text-sky-700 dark:text-sky-300 whitespace-nowrap">
                            {student.rollNo}
                          </td>
                          <td className="p-3">
                            <div className="font-semibold text-slate-900 dark:text-white">{student.name}</div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              S/O {student.fatherName} • {student.parentPhone || 'No Phone'}
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono font-bold tabular-nums ${
                                  isBarred
                                    ? 'text-rose-600 dark:text-rose-400'
                                    : 'text-emerald-600 dark:text-emerald-400'
                                }`}
                              >
                                {metrics.attendancePct}%
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">
                                ({metrics.attendedDays}/{metrics.totalDays})
                              </span>
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="inline-flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1 rounded-full">
                              {(['P', 'A', 'L', 'Late'] as AttendanceStatus[]).map((stCode) => {
                                const active = metrics.dateStatus === stCode;
                                const activeStyle =
                                  stCode === 'P'
                                    ? 'bg-emerald-600 text-white'
                                    : stCode === 'A'
                                    ? 'bg-rose-600 text-white'
                                    : stCode === 'L'
                                    ? 'bg-amber-500 text-white'
                                    : 'bg-sky-600 text-white';

                                return (
                                  <button
                                    type="button"
                                    key={stCode}
                                    onClick={() => handleSetStatus(student.id, stCode)}
                                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                                      active
                                        ? activeStyle
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10'
                                    }`}
                                  >
                                    {stCode}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                          <td className="p-3 text-right no-print">
                            {metrics.dateStatus !== 'P' ? (
                              <a
                                href={getWhatsAppAttendanceAlert(
                                  student.name,
                                  student.rollNo,
                                  currentClassInfo.name,
                                  selectedDate,
                                  metrics.dateStatus,
                                  schoolName,
                                  student.parentPhone,
                                  bilingualWA
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold shadow-sm"
                              >
                                <IconBrandWhatsapp className="w-3.5 h-3.5" />
                                <span>Alert Parent</span>
                              </a>
                            ) : (
                              <span className="text-[11px] text-slate-400 font-mono">Present ✓</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FBISE 75% ELIGIBILITY RADAR */}
        {activeTab === 'fbise_eligibility' && (
          <div className="space-y-4">
            <div className="apple-glass-card p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  FBISE Rule 14-B Statutory Eligibility Radar
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Real-time compliance monitor across all {store.students.length} enrolled campus candidates
                </p>
              </div>
              <div className="apple-segmented-control inline-flex items-center p-1 gap-1">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'barred', label: '<70% Barred' },
                  { id: 'warning', label: '70–74% Borderline' },
                  { id: 'safe', label: '≥75% Safe' },
                ].map((f) => (
                  <button
                    type="button"
                    key={f.id}
                    onClick={() => setEligibilityFilter(f.id as any)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      eligibilityFilter === f.id
                        ? 'apple-segmented-active'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {eligibilityStudents.map(({ student, metrics, calc }) => {
                const toneCard =
                  calc.riskLevel === 'Barred'
                    ? 'apple-tile-rose'
                    : calc.riskLevel === 'Warning'
                    ? 'apple-tile-amber'
                    : 'apple-tile-mint';

                return (
                  <div key={student.id} className={`${toneCard} p-5 space-y-3`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-300">
                          {student.rollNo} • {student.classId}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{student.name}</h3>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300">S/O {student.fatherName}</p>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                          calc.riskLevel === 'Barred'
                            ? 'bg-rose-600 text-white'
                            : calc.riskLevel === 'Warning'
                            ? 'bg-amber-500 text-white'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {calc.percentage}%
                      </span>
                    </div>

                    <div className="text-xs text-slate-700 dark:text-slate-200 font-medium">
                      Attended <strong>{metrics.attendedDays}</strong> of <strong>{metrics.totalDays}</strong> working days ({metrics.absents} absents)
                    </div>

                    {!calc.isEligible ? (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setWarningSlipStudent(student)}
                          className="apple-btn-primary px-3 py-1.5 text-[11px]"
                        >
                          <IconFileAlert className="w-3.5 h-3.5" />
                          <span>Warning Slip</span>
                        </button>
                        <a
                          href={getWhatsAppBoardWarning(
                            student.name,
                            student.rollNo,
                            student.classId,
                            calc.percentage,
                            calc.remedyDaysNeeded,
                            schoolName,
                            student.parentPhone,
                            bilingualWA
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="apple-btn-emerald px-3 py-1.5 text-[11px]"
                        >
                          <IconBrandWhatsapp className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    ) : (
                      <div className="text-[11px] text-emerald-700 dark:text-emerald-300 font-semibold">
                        ✓ Eligible for FBISE Board Roll No Slip
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: LIVE DATE-BACKED REGISTER */}
        {activeTab === 'monthly_register' && (
          <div className="space-y-4">
            <div className="no-print apple-glass-card p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Class:</span>
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  className="apple-input py-1.5 px-3 text-xs"
                >
                  {CLASS_SECTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <button type="button" onClick={() => window.print()} className="apple-btn-brand px-4 py-2 text-xs">
                <IconPrinter className="w-4 h-4" />
                <span>Print Official Register</span>
              </button>
            </div>

            <div className="printable-document bg-white text-black p-6 md:p-8 rounded-2xl border border-slate-300 shadow-lg space-y-4">
              <div className="border-b-2 border-black pb-3 flex flex-wrap justify-between items-end gap-2">
                <div>
                  <h2 className="text-lg font-black uppercase">{schoolName}</h2>
                  <div className="text-xs font-bold text-gray-700">
                    OFFICIAL ATTENDANCE REGISTER — {currentClassInfo.name} ({currentClassInfo.roomNo})
                  </div>
                </div>
                <div className="text-xs font-mono font-bold">
                  Period Ending: {selectedDate}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-black text-[10px] text-center font-mono">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border border-black p-1.5 text-left">Roll</th>
                      <th className="border border-black p-1.5 text-left">Candidate</th>
                      {registerDates.map((d) => (
                        <th key={d} className="border border-black p-1">
                          {d.slice(5)}
                        </th>
                      ))}
                      <th className="border border-black p-1.5 font-bold">%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrichedClassStudents.map(({ student, metrics }) => (
                      <tr key={student.id}>
                        <td className="border border-black p-1.5 text-left font-bold">{student.rollNo}</td>
                        <td className="border border-black p-1.5 text-left font-sans font-semibold">{student.name}</td>
                        {registerDates.map((d) => {
                          const recorded = store.attendanceByDate[d]?.[student.id];
                          return (
                            <td
                              key={d}
                              className={`border border-black p-1 font-bold ${
                                recorded === 'A'
                                  ? 'bg-red-100 text-red-700'
                                  : recorded === 'L'
                                  ? 'bg-amber-100 text-amber-800'
                                  : recorded === 'P' || recorded === 'Late'
                                  ? 'text-emerald-700'
                                  : 'text-gray-400'
                              }`}
                            >
                              {recorded || '·'}
                            </td>
                          );
                        })}
                        <td className="border border-black p-1.5 font-bold">{metrics.attendancePct}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[10px] text-gray-600 font-sans">
                Legend: <strong>P</strong> = Present, <strong>A</strong> = Absent, <strong>L</strong> = Leave, <strong>·</strong> = No roll call recorded on date.
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: ATTENDANCE CORRELATION AI */}
        {activeTab === 'academic_correlation' && (
          <div className="space-y-4">
            <div className="apple-glass-card p-5">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <IconSparkles className="w-5 h-5 text-sky-500" />
                <span>Attendance-to-Academic Performance Correlation</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Dynamically connects each student&apos;s missed textbook units to recent test scores and launches targeted Socratic catch-up tutoring.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {store.students
                .filter((s) => s.missedTopics.length > 0 || s.recentAcademicScore < 65)
                .map((st) => {
                  const attPct = st.totalDays > 0 ? Math.round((st.attendedDays / st.totalDays) * 1000) / 10 : 100;
                  return (
                    <div key={st.id} className="apple-glass-card p-5 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono text-sky-600 dark:text-sky-400 font-bold">
                            {st.rollNo} • Class {st.classId}
                          </div>
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white">{st.name}</h3>
                        </div>
                        <div className="text-right font-mono text-xs">
                          <div className="text-rose-600 dark:text-rose-400 font-bold">Score: {st.recentAcademicScore}%</div>
                          <div className="text-slate-500 dark:text-slate-400">Attendance: {attPct}%</div>
                        </div>
                      </div>

                      <div className="apple-glass-subtle p-3 rounded-xl space-y-1.5 text-xs">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">
                          Missed Lessons Linked to Deficit:
                        </div>
                        {st.missedTopics.length > 0 ? (
                          st.missedTopics.map((m, idx) => (
                            <div key={idx} className="text-slate-600 dark:text-slate-300 flex justify-between">
                              <span>• {m.subject}: {m.chapter}</span>
                              <span className="font-mono text-[10px] text-slate-400">{m.date}</span>
                            </div>
                          ))
                        ) : (
                          <div className="text-slate-500 dark:text-slate-400">
                            No specific chapter tagged yet — low assessment score ({st.recentAcademicScore}%) indicates conceptual revision needed.
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleLaunchCatchUpChat(st)}
                        className="apple-btn-brand w-full py-2 text-xs"
                      >
                        <IconSparkles className="w-4 h-4" />
                        <span>Launch Socratic Catch-Up Lesson in AI Chat</span>
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>

      {/* ADD STUDENT MODAL */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <form
            onSubmit={handleCreateStudent}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#111520] border border-slate-200 dark:border-white/15 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Enroll Student in {selectedClassId}
              </h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="p-1 text-slate-400">
                <IconX className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="col-span-2">
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">Student Full Name</label>
                <input className="apple-input w-full" value={newName} onChange={(e) => setNewName(e.target.value)} required />
              </div>
              <div className="col-span-2">
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">Father / Guardian Name</label>
                <input className="apple-input w-full" value={newFatherName} onChange={(e) => setNewFatherName(e.target.value)} />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">Roll Number</label>
                <input className="apple-input w-full font-mono" value={newRollNo} onChange={(e) => setNewRollNo(e.target.value)} placeholder="e.g. 9A-120" required />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">Gender</label>
                <select className="apple-input w-full" value={newGender} onChange={(e) => setNewGender(e.target.value as 'M' | 'F')}>
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">Parent WhatsApp</label>
                <input className="apple-input w-full font-mono" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} placeholder="92300..." />
              </div>
              <div>
                <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">Monthly Fee (PKR)</label>
                <input type="number" className="apple-input w-full font-mono" value={newFee} onChange={(e) => setNewFee(e.target.value)} />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowAddModal(false)} className="apple-btn-secondary px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="apple-btn-brand px-5 py-2 text-xs">
                Enroll Student
              </button>
            </div>
          </form>
        </div>
      )}

      {/* BILINGUAL WARNING SLIP MODAL */}
      {warningSlipStudent && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setWarningSlipStudent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="printable-document bg-white text-black rounded-2xl max-w-2xl w-full p-8 space-y-4 shadow-2xl border-2 border-black"
          >
            <div className="flex justify-between items-start border-b-2 border-black pb-3">
              <div>
                <div className="text-xs font-bold uppercase text-red-700">FBISE Rule 14-B Statutory Notice</div>
                <h3 className="text-lg font-black uppercase">{schoolName}</h3>
              </div>
              <button type="button" onClick={() => setWarningSlipStudent(null)} className="no-print p-1.5 rounded bg-gray-100">
                <IconX className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs leading-relaxed">
              Dear Parent of <strong>{warningSlipStudent.name}</strong> (Roll No: <strong>{warningSlipStudent.rollNo}</strong>, Class <strong>{warningSlipStudent.classId}</strong>), your child&apos;s attendance has fallen below the mandatory <strong>75%</strong> FBISE threshold. Immediate daily attendance is required to prevent disqualification from Annual Board Roll Number Slips.
            </p>
            <p className="text-xs font-urdu text-right leading-loose border-t border-gray-300 pt-3" dir="rtl">
              محترم والدین! آپ کے بچے/بچی <strong>{warningSlipStudent.name}</strong> کی حاضری فیڈرل بورڈ کے لازمی 75 فیصد معیار سے کم ہو چکی ہے۔ سالانہ امتحانات میں شرکت یقینی بنانے کے لیے باقاعدہ حاضری لازمی ہے۔
            </p>
            <div className="no-print flex justify-end gap-2 pt-3">
              <button type="button" onClick={() => window.print()} className="apple-btn-primary px-4 py-2 text-xs">
                <IconPrinter className="w-4 h-4" />
                <span>Print Warning Slip</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
};
