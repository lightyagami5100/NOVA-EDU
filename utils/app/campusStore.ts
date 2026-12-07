import {
  AttendanceStatus,
  CLASS_SECTIONS,
  FeeStatus,
  INITIAL_STUDENTS_ROSTER,
  StudentRecord,
} from '@/data/attendanceData';
import {
  INITIAL_DMC_RECORDS,
  StudentDMC,
  SubjectDMC,
  calculateFBISEGradeAndGPA,
} from '@/data/dmcData';
import { FBISEPaperStructure } from '@/data/fbiseModelPaperEngine';

export type ExamTerm = 'Monthly' | 'Mid-Term' | 'Pre-Board';

export interface CampusStudent extends StudentRecord {
  registrationNo: string;
  parentPhone: string;
  monthlyFee: number;
  feePaidAmount: number;
  feeStatus: FeeStatus;
  feeMonth: string;
}

export interface SyllabusDepartmentProgress {
  id: string;
  subject: string;
  gradeLabel: string;
  hodName: string;
  completedChapters: number;
  totalChapters: number;
  currentWeek: number;
  targetWeek: number;
}

export interface CampusToggles {
  showAttendanceRadar: boolean;
  autoWhatsAppAlerts: boolean;
  strictTosGuard: boolean;
  offlineLabFallback: boolean;
}

export interface PublishedCampusExam {
  id: string;
  title: string;
  publishedAt: string;
  paper: FBISEPaperStructure;
}

export interface CampusActivityItem {
  id: string;
  actor: string;
  initials: string;
  roleOrDept: string;
  summary: string;
  badgeText?: string;
  badgeTone?: 'amber' | 'sky' | 'emerald' | 'rose';
  timeLabel: string;
  targetWorkspace: 'teacher' | 'student' | 'attendance' | 'report_card' | 'finance' | 'admin';
}

export interface CampusStoreData {
  version: number;
  students: CampusStudent[];
  attendanceByDate: Record<string, Record<string, AttendanceStatus>>;
  dmcRecords: Record<string, Record<ExamTerm, StudentDMC>>;
  syllabusPacing: SyllabusDepartmentProgress[];
  toggles: CampusToggles;
  publishedExams: PublishedCampusExam[];
  activityFeed: CampusActivityItem[];
}

export const CAMPUS_STORE_KEY = 'nova_campus_store_v3';
export const CAMPUS_SYNC_EVENT = 'nova-campus-sync';

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getCurrentMonthLabel(): string {
  return new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function buildDefaultSubjectsForStudent(student: CampusStudent, termOffset: number): SubjectDMC[] {
  const grade = student.classId.startsWith('11')
    ? '11'
    : student.classId.startsWith('12')
    ? '12'
    : student.classId.startsWith('10')
    ? '10'
    : '9';

  const isICS = student.classId.includes('ICS');
  const isPreEng = student.classId.includes('PreEng');

  const specs: { code: string; name: string; maxTheory: number; maxPractical?: number }[] = isICS
    ? [
        { code: `CSC-${grade}`, name: 'Computer Science', maxTheory: 65, maxPractical: 10 },
        { code: `PHY-${grade}`, name: 'Physics', maxTheory: 65, maxPractical: 10 },
        { code: `MTH-${grade}`, name: 'Mathematics', maxTheory: 100 },
        { code: `ENG-${grade}`, name: 'English (Compulsory)', maxTheory: 100 },
        { code: `URD-${grade}`, name: 'Urdu (Compulsory)', maxTheory: 100 },
        { code: `ISL-${grade}`, name: 'Islamiat / Pak Studies', maxTheory: 50 },
      ]
    : isPreEng
    ? [
        { code: `PHY-${grade}`, name: 'Physics', maxTheory: 65, maxPractical: 10 },
        { code: `CHM-${grade}`, name: 'Chemistry', maxTheory: 65, maxPractical: 10 },
        { code: `MTH-${grade}`, name: 'Mathematics', maxTheory: 100 },
        { code: `ENG-${grade}`, name: 'English (Compulsory)', maxTheory: 100 },
        { code: `URD-${grade}`, name: 'Urdu (Compulsory)', maxTheory: 100 },
        { code: `PKS-${grade}`, name: 'Pakistan Studies', maxTheory: 50 },
      ]
    : [
        { code: `PHY-${grade}`, name: 'Physics', maxTheory: 65, maxPractical: 10 },
        { code: `CHM-${grade}`, name: 'Chemistry', maxTheory: 65, maxPractical: 10 },
        { code: `MTH-${grade}`, name: 'Mathematics', maxTheory: 75 },
        { code: `BIO-${grade}`, name: 'Biology / Computer', maxTheory: 65, maxPractical: 10 },
        { code: `ENG-${grade}`, name: 'English (Compulsory)', maxTheory: 75 },
        { code: `URD-${grade}`, name: 'Urdu (Compulsory)', maxTheory: 75 },
        { code: `ISL-${grade}`, name: 'Islamiat (Compulsory)', maxTheory: 50 },
        { code: `PKS-${grade}`, name: 'Pakistan Studies', maxTheory: 50 },
      ];

  const baseRatio = Math.min(0.97, Math.max(0.32, (student.recentAcademicScore + termOffset) / 100));

  return specs.map((spec, idx) => {
    const jitter = ((idx % 3) - 1) * 0.03;
    const ratio = Math.min(0.98, Math.max(0.28, baseRatio + jitter));
    const theoryMarks = Math.round(spec.maxTheory * ratio);
    const practicalMarks = spec.maxPractical ? Math.round(spec.maxPractical * Math.min(1, ratio + 0.05)) : undefined;
    const totalObtained = theoryMarks + (practicalMarks ?? 0);
    const maxTotal = spec.maxTheory + (spec.maxPractical ?? 0);
    const evalRes = calculateFBISEGradeAndGPA(totalObtained, maxTotal);

    return {
      code: spec.code,
      name: spec.name,
      theoryMarks,
      maxTheory: spec.maxTheory,
      practicalMarks,
      maxPractical: spec.maxPractical,
      totalObtained,
      maxTotal,
      grade: evalRes.grade,
      gpa: evalRes.gpa,
    };
  });
}

export function buildDMCForStudent(
  student: CampusStudent,
  term: ExamTerm,
  subjectsInput?: SubjectDMC[]
): StudentDMC {
  const offset = term === 'Monthly' ? -3 : term === 'Mid-Term' ? -1 : 0;
  const subjects = subjectsInput ?? buildDefaultSubjectsForStudent(student, offset);

  const normalizedSubjects = subjects.map((sub) => {
    const totalObtained = sub.theoryMarks + (sub.practicalMarks ?? 0);
    const maxTotal = sub.maxTheory + (sub.maxPractical ?? 0);
    const res = calculateFBISEGradeAndGPA(totalObtained, maxTotal);
    return {
      ...sub,
      totalObtained,
      maxTotal,
      grade: res.grade,
      gpa: res.gpa,
    };
  });

  const totalObtained = normalizedSubjects.reduce((acc, s) => acc + s.totalObtained, 0);
  const maxTotal = normalizedSubjects.reduce((acc, s) => acc + s.maxTotal, 0);
  const overall = calculateFBISEGradeAndGPA(totalObtained, maxTotal || 1);
  const attPct = student.totalDays > 0 ? Math.round((student.attendedDays / student.totalDays) * 1000) / 10 : 100;
  const classInfo = CLASS_SECTIONS.find((c) => c.id === student.classId);

  return {
    id: `dmc-${student.id}-${term.toLowerCase()}`,
    rollNo: student.rollNo,
    registrationNo: student.registrationNo,
    candidateName: student.name,
    fatherName: student.fatherName,
    classId: student.classId,
    className: classInfo ? classInfo.name : `Class ${student.classId}`,
    session: `${term} Examination 2026`,
    subjects: normalizedSubjects,
    totalObtained,
    maxTotal,
    percentage: overall.percentage,
    overallGrade: overall.grade,
    gpa: overall.gpa,
    attendancePct: attPct,
    teacherRemark: `${student.name} demonstrates ${overall.remarks.toLowerCase()} in ${term} assessments. ${
      attPct < 75
        ? 'Attendance remediation required immediately under FBISE Rule 14-B.'
        : 'Consistent classroom engagement and board readiness observed.'
    }`,
    issueDate: new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }),
  };
}

function createInitialStudents(): CampusStudent[] {
  const monthLabel = getCurrentMonthLabel();
  return INITIAL_STUDENTS_ROSTER.map((st, idx) => {
    const isHSSC = st.classId.startsWith('11') || st.classId.startsWith('12');
    const monthlyFee = isHSSC ? 11500 : 8800;
    const feeStatus: FeeStatus =
      idx % 7 === 3 ? 'Pending' : idx % 9 === 4 ? 'Partial' : idx === 0 ? 'Scholarship' : 'Paid';
    const feePaidAmount =
      feeStatus === 'Paid' || feeStatus === 'Scholarship'
        ? monthlyFee
        : feeStatus === 'Partial'
        ? Math.round(monthlyFee * 0.5)
        : 0;

    return {
      ...st,
      registrationNo: st.registrationNo || `FBISE-2026-90${4120 + idx}`,
      parentPhone: st.parentPhone || `9230051${String(23400 + idx).padStart(5, '0')}`,
      monthlyFee: st.monthlyFee ?? monthlyFee,
      feePaidAmount: st.feePaidAmount ?? feePaidAmount,
      feeStatus: st.feeStatus ?? feeStatus,
      feeMonth: monthLabel,
    };
  });
}

export function createInitialCampusStore(): CampusStoreData {
  const students = createInitialStudents();
  const today = getTodayISO();

  const todayMap: Record<string, AttendanceStatus> = {};
  students.forEach((s) => {
    todayMap[s.id] = s.currentStatus;
  });

  const dmcRecords: Record<string, Record<ExamTerm, StudentDMC>> = {};
  students.forEach((student) => {
    const seededPreBoard = INITIAL_DMC_RECORDS.find((d) => d.rollNo === student.rollNo);
    dmcRecords[student.id] = {
      Monthly: buildDMCForStudent(student, 'Monthly'),
      'Mid-Term': buildDMCForStudent(student, 'Mid-Term'),
      'Pre-Board': seededPreBoard
        ? {
            ...seededPreBoard,
            attendancePct:
              student.totalDays > 0
                ? Math.round((student.attendedDays / student.totalDays) * 1000) / 10
                : seededPreBoard.attendancePct,
          }
        : buildDMCForStudent(student, 'Pre-Board'),
    };
  });

  return {
    version: 3,
    students,
    attendanceByDate: {
      [today]: todayMap,
    },
    dmcRecords,
    syllabusPacing: [
      { id: 'syl-phy', subject: 'Physics', gradeLabel: 'Grade 9 & 10', hodName: 'Sanaa Khan', completedChapters: 8, totalChapters: 10, currentWeek: 24, targetWeek: 32 },
      { id: 'syl-chm', subject: 'Chemistry', gradeLabel: 'Grade 9 & 10', hodName: 'Ann Rashid', completedChapters: 7, totalChapters: 9, currentWeek: 24, targetWeek: 32 },
      { id: 'syl-mth', subject: 'Mathematics', gradeLabel: 'Grade 9–12', hodName: 'Sir Bilal Farooq', completedChapters: 10, totalChapters: 13, currentWeek: 24, targetWeek: 32 },
      { id: 'syl-bio', subject: 'Biology', gradeLabel: 'Grade 9 & 10', hodName: 'Tatiana Bibi', completedChapters: 7, totalChapters: 9, currentWeek: 24, targetWeek: 32 },
      { id: 'syl-cs', subject: 'Computer Science', gradeLabel: 'Grade 9–11 ICS', hodName: 'Engr. Haris Gillani', completedChapters: 6, totalChapters: 7, currentWeek: 24, targetWeek: 32 },
      { id: 'syl-eng', subject: 'English & Urdu', gradeLabel: 'Compulsory', hodName: 'Ma’am Ayesha Siddiqui', completedChapters: 11, totalChapters: 14, currentWeek: 24, targetWeek: 32 },
    ],
    toggles: {
      showAttendanceRadar: true,
      autoWhatsAppAlerts: true,
      strictTosGuard: true,
      offlineLabFallback: true,
    },
    publishedExams: [],
    activityFeed: [
      {
        id: 'act-1',
        actor: 'Sanaa Khan',
        initials: 'SK',
        roleOrDept: 'Physics Department • Section B SLO Question Reviewed',
        summary: 'TOS 30/50/20 verified',
        badgeText: '1 Alert',
        badgeTone: 'amber',
        timeLabel: '09:22 AM',
        targetWorkspace: 'teacher',
      },
      {
        id: 'act-2',
        actor: 'Ann Rashid',
        initials: 'AR',
        roleOrDept: 'Chemistry Faculty • Titration Practical Rubric Updated',
        summary: 'Viva Voce bank synced',
        badgeText: '3 Updates',
        badgeTone: 'sky',
        timeLabel: '08:35 AM',
        targetWorkspace: 'student',
      },
      {
        id: 'act-3',
        actor: 'Tatiana Bibi',
        initials: 'TB',
        roleOrDept: 'Biology Faculty • SSC-II Detailed Marks Certificates Synced',
        summary: 'Pre-Board GPA ready',
        badgeText: 'Synced',
        badgeTone: 'emerald',
        timeLabel: '08:10 AM',
        targetWorkspace: 'report_card',
      },
    ],
  };
}

export function loadCampusStore(): CampusStoreData {
  if (typeof window === 'undefined') return createInitialCampusStore();
  try {
    const raw = localStorage.getItem(CAMPUS_STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CampusStoreData;
      if (parsed && Array.isArray(parsed.students) && parsed.students.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to load campus store:', err);
  }
  const initial = createInitialCampusStore();
  saveCampusStore(initial);
  return initial;
}

export function saveCampusStore(store: CampusStoreData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CAMPUS_STORE_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(CAMPUS_SYNC_EVENT));
  } catch (err) {
    console.error('Failed to save campus store:', err);
  }
}

/**
 * Computes effective cumulative attendance metrics from baseline + date-keyed roll calls.
 * Because `today` starts pre-seeded with each student's baseline `currentStatus`,
 * changing `today`'s status adjusts delta cleanly instead of double-counting!
 */
export function getEffectiveStudentMetrics(
  student: CampusStudent,
  attendanceByDate: Record<string, Record<string, AttendanceStatus>>,
  activeDate: string
) {
  const baseTotal = INITIAL_STUDENTS_ROSTER.find((s) => s.id === student.id)?.totalDays ?? student.totalDays;
  const baseAttended = INITIAL_STUDENTS_ROSTER.find((s) => s.id === student.id)?.attendedDays ?? student.attendedDays;
  const baseLeaves = INITIAL_STUDENTS_ROSTER.find((s) => s.id === student.id)?.leaves ?? student.leaves;
  const baseAbsents = INITIAL_STUDENTS_ROSTER.find((s) => s.id === student.id)?.absents ?? student.absents;
  const baseStatus = INITIAL_STUDENTS_ROSTER.find((s) => s.id === student.id)?.currentStatus ?? 'P';

  const dateKeys = Object.keys(attendanceByDate).sort();
  let extraTotal = 0;
  let extraAttended = 0;
  let extraLeaves = 0;
  let extraAbsents = 0;

  if (dateKeys.length > 0) {
    const firstDate = dateKeys[0];
    dateKeys.forEach((d) => {
      const status = attendanceByDate[d]?.[student.id];
      if (!status) return;
      if (d === firstDate && INITIAL_STUDENTS_ROSTER.some((s) => s.id === student.id)) {
        // Adjust difference from initial seeded day status
        if (baseStatus === 'P' || baseStatus === 'Late') extraAttended -= 1;
        else if (baseStatus === 'L') extraLeaves -= 1;
        else if (baseStatus === 'A') extraAbsents -= 1;

        if (status === 'P' || status === 'Late') extraAttended += 1;
        else if (status === 'L') extraLeaves += 1;
        else if (status === 'A') extraAbsents += 1;
      } else {
        extraTotal += 1;
        if (status === 'P' || status === 'Late') extraAttended += 1;
        else if (status === 'L') extraLeaves += 1;
        else if (status === 'A') extraAbsents += 1;
      }
    });
  }

  const totalDays = Math.max(1, baseTotal + extraTotal);
  const attendedDays = Math.max(0, Math.min(totalDays, baseAttended + extraAttended));
  const leaves = Math.max(0, baseLeaves + extraLeaves);
  const absents = Math.max(0, baseAbsents + extraAbsents);
  const dateStatus: AttendanceStatus = attendanceByDate[activeDate]?.[student.id] ?? student.currentStatus ?? 'P';
  const attendancePct = Math.round((attendedDays / totalDays) * 1000) / 10;

  return {
    totalDays,
    attendedDays,
    leaves,
    absents,
    dateStatus,
    attendancePct,
  };
}

export function studentsToCSV(students: CampusStudent[]): string {
  const header = ['RollNo', 'Name', 'FatherName', 'Gender', 'ClassId', 'ParentPhone', 'MonthlyFee', 'FeeStatus', 'RecentScore'];
  const rows = students.map((s) =>
    [
      s.rollNo,
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.fatherName.replace(/"/g, '""')}"`,
      s.gender,
      s.classId,
      s.parentPhone,
      s.monthlyFee,
      s.feeStatus,
      s.recentAcademicScore,
    ].join(',')
  );
  return [header.join(','), ...rows].join('\n');
}

export function parseRosterCSV(csvText: string): Partial<CampusStudent>[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const rows: Partial<CampusStudent>[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(',').map((c) => c.replace(/^"|"$/g, '').trim());
    if (!cols[0] || !cols[1]) continue;
    rows.push({
      rollNo: cols[0],
      name: cols[1],
      fatherName: cols[2] || 'Guardian',
      gender: cols[3]?.toUpperCase() === 'F' ? 'F' : 'M',
      classId: cols[4] || '9-A',
      parentPhone: cols[5] || '',
      monthlyFee: Number(cols[6]) || 8800,
      feeStatus: (['Paid', 'Pending', 'Partial', 'Scholarship'].includes(cols[7]) ? cols[7] : 'Pending') as FeeStatus,
      recentAcademicScore: Number(cols[8]) || 75,
    });
  }
  return rows;
}

