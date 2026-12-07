import { useCallback, useEffect, useState } from 'react';
import { AttendanceStatus, FeeStatus } from '@/data/attendanceData';
import { FBISEPaperStructure } from '@/data/fbiseModelPaperEngine';
import {
  CAMPUS_SYNC_EVENT,
  CampusActivityItem,
  CampusStoreData,
  CampusStudent,
  CampusToggles,
  ExamTerm,
  PublishedCampusExam,
  buildDMCForStudent,
  createInitialCampusStore,
  getEffectiveStudentMetrics,
  getTodayISO,
  loadCampusStore,
  parseRosterCSV,
  saveCampusStore,
  studentsToCSV,
} from '@/utils/app/campusStore';

export function useCampusData() {
  const [store, setStore] = useState<CampusStoreData>(() => createInitialCampusStore());

  useEffect(() => {
    setStore(loadCampusStore());

    const handleSync = () => {
      setStore(loadCampusStore());
    };

    window.addEventListener(CAMPUS_SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(CAMPUS_SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const commit = useCallback((updater: (prev: CampusStoreData) => CampusStoreData) => {
    setStore((prev) => {
      const next = updater(prev);
      saveCampusStore(next);
      return next;
    });
  }, []);

  const pushActivity = useCallback(
    (item: Omit<CampusActivityItem, 'id' | 'timeLabel'>) => {
      const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      commit((prev) => ({
        ...prev,
        activityFeed: [
          { ...item, id: `act-${Date.now()}`, timeLabel },
          ...prev.activityFeed,
        ].slice(0, 12),
      }));
    },
    [commit]
  );

  const markAttendance = useCallback(
    (studentId: string, date: string, status: AttendanceStatus, topicTaught?: string, subjectName = 'General') => {
      commit((prev) => {
        const dayMap = { ...(prev.attendanceByDate[date] || {}), [studentId]: status };
        const nextByDate = { ...prev.attendanceByDate, [date]: dayMap };

        const updatedStudents = prev.students.map((st) => {
          if (st.id !== studentId) return st;
          const metrics = getEffectiveStudentMetrics(st, nextByDate, date);
          let nextMissed = st.missedTopics;
          if (status === 'A' && topicTaught?.trim()) {
            const exists = st.missedTopics.some(
              (m) => m.date === date && m.chapter.toLowerCase() === topicTaught.trim().toLowerCase()
            );
            if (!exists) {
              nextMissed = [
                { subject: subjectName, chapter: topicTaught.trim(), date },
                ...st.missedTopics,
              ];
            }
          }
          return {
            ...st,
            currentStatus: status,
            totalDays: metrics.totalDays,
            attendedDays: metrics.attendedDays,
            leaves: metrics.leaves,
            absents: metrics.absents,
            missedTopics: nextMissed,
          };
        });

        // Keep DMC attendancePct synced
        const nextDmcs = { ...prev.dmcRecords };
        const target = updatedStudents.find((s) => s.id === studentId);
        if (target && nextDmcs[studentId]) {
          const attPct = target.totalDays > 0 ? Math.round((target.attendedDays / target.totalDays) * 1000) / 10 : 100;
          nextDmcs[studentId] = {
            Monthly: { ...nextDmcs[studentId].Monthly, attendancePct: attPct },
            'Mid-Term': { ...nextDmcs[studentId]['Mid-Term'], attendancePct: attPct },
            'Pre-Board': { ...nextDmcs[studentId]['Pre-Board'], attendancePct: attPct },
          };
        }

        return {
          ...prev,
          students: updatedStudents,
          attendanceByDate: nextByDate,
          dmcRecords: nextDmcs,
        };
      });
    },
    [commit]
  );

  const markClassAllPresent = useCallback(
    (classId: string, date: string) => {
      commit((prev) => {
        const dayMap = { ...(prev.attendanceByDate[date] || {}) };
        const classIds = new Set(prev.students.filter((s) => s.classId === classId).map((s) => s.id));
        classIds.forEach((id) => {
          dayMap[id] = 'P';
        });
        const nextByDate = { ...prev.attendanceByDate, [date]: dayMap };

        const updatedStudents = prev.students.map((st) => {
          if (!classIds.has(st.id)) return st;
          const metrics = getEffectiveStudentMetrics(st, nextByDate, date);
          return {
            ...st,
            currentStatus: 'P' as AttendanceStatus,
            totalDays: metrics.totalDays,
            attendedDays: metrics.attendedDays,
            leaves: metrics.leaves,
            absents: metrics.absents,
          };
        });

        return {
          ...prev,
          students: updatedStudents,
          attendanceByDate: nextByDate,
        };
      });
    },
    [commit]
  );

  const addStudent = useCallback(
    (input: {
      name: string;
      fatherName: string;
      rollNo: string;
      classId: string;
      gender: 'M' | 'F';
      parentPhone: string;
      monthlyFee: number;
    }) => {
      const id = `s-${Date.now()}`;
      const newStudent: CampusStudent = {
        id,
        rollNo: input.rollNo.trim(),
        registrationNo: `FBISE-2026-${Math.floor(905000 + Math.random() * 4000)}`,
        name: input.name.trim(),
        fatherName: input.fatherName.trim(),
        gender: input.gender,
        classId: input.classId,
        parentPhone: input.parentPhone.trim(),
        monthlyFee: input.monthlyFee || 8800,
        feePaidAmount: 0,
        feeStatus: 'Pending',
        feeMonth: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        totalDays: 1,
        attendedDays: 1,
        leaves: 0,
        absents: 0,
        currentStatus: 'P',
        missedTopics: [],
        recentAcademicScore: 78,
      };

      commit((prev) => ({
        ...prev,
        students: [newStudent, ...prev.students],
        dmcRecords: {
          ...prev.dmcRecords,
          [id]: {
            Monthly: buildDMCForStudent(newStudent, 'Monthly'),
            'Mid-Term': buildDMCForStudent(newStudent, 'Mid-Term'),
            'Pre-Board': buildDMCForStudent(newStudent, 'Pre-Board'),
          },
        },
      }));
    },
    [commit]
  );

  const updateStudentFee = useCallback(
    (studentId: string, feeStatus: FeeStatus, feePaidAmount: number) => {
      commit((prev) => ({
        ...prev,
        students: prev.students.map((st) =>
          st.id === studentId ? { ...st, feeStatus, feePaidAmount } : st
        ),
      }));
    },
    [commit]
  );

  const updateStudentSubjectMarks = useCallback(
    (studentId: string, term: ExamTerm, subjectCode: string, theoryMarks: number, practicalMarks?: number) => {
      commit((prev) => {
        const student = prev.students.find((s) => s.id === studentId);
        if (!student) return prev;
        const currentTermDmc =
          prev.dmcRecords[studentId]?.[term] || buildDMCForStudent(student, term);

        const nextSubjects = currentTermDmc.subjects.map((sub) => {
          if (sub.code !== subjectCode) return sub;
          const clampedTheory = Math.max(0, Math.min(sub.maxTheory, Math.round(theoryMarks)));
          const clampedPrac =
            sub.maxPractical !== undefined
              ? Math.max(0, Math.min(sub.maxPractical, Math.round(practicalMarks ?? sub.practicalMarks ?? 0)))
              : undefined;
          return {
            ...sub,
            theoryMarks: clampedTheory,
            practicalMarks: clampedPrac,
          };
        });

        const rebuilt = buildDMCForStudent(student, term, nextSubjects);
        rebuilt.teacherRemark = currentTermDmc.teacherRemark;

        return {
          ...prev,
          students: prev.students.map((s) =>
            s.id === studentId ? { ...s, recentAcademicScore: Math.round(rebuilt.percentage) } : s
          ),
          dmcRecords: {
            ...prev.dmcRecords,
            [studentId]: {
              ...(prev.dmcRecords[studentId] || {
                Monthly: buildDMCForStudent(student, 'Monthly'),
                'Mid-Term': buildDMCForStudent(student, 'Mid-Term'),
                'Pre-Board': buildDMCForStudent(student, 'Pre-Board'),
              }),
              [term]: rebuilt,
            },
          },
        };
      });
    },
    [commit]
  );

  const updateStudentRemark = useCallback(
    (studentId: string, term: ExamTerm, remark: string) => {
      commit((prev) => {
        const student = prev.students.find((s) => s.id === studentId);
        if (!student || !prev.dmcRecords[studentId]) return prev;
        return {
          ...prev,
          dmcRecords: {
            ...prev.dmcRecords,
            [studentId]: {
              ...prev.dmcRecords[studentId],
              [term]: {
                ...prev.dmcRecords[studentId][term],
                teacherRemark: remark,
              },
            },
          },
        };
      });
    },
    [commit]
  );

  const updateSyllabusProgress = useCallback(
    (id: string, delta: number) => {
      commit((prev) => ({
        ...prev,
        syllabusPacing: prev.syllabusPacing.map((row) => {
          if (row.id !== id) return row;
          const nextCompleted = Math.max(0, Math.min(row.totalChapters, row.completedChapters + delta));
          return { ...row, completedChapters: nextCompleted };
        }),
      }));
    },
    [commit]
  );

  const setToggle = useCallback(
    (key: keyof CampusToggles, value: boolean) => {
      commit((prev) => ({
        ...prev,
        toggles: { ...prev.toggles, [key]: value },
      }));
    },
    [commit]
  );

  const publishExam = useCallback(
    (title: string, paper: FBISEPaperStructure) => {
      const newExam: PublishedCampusExam = {
        id: `exam-${Date.now()}`,
        title: title.trim() || `${paper.subjectName} Grade ${paper.grade}th Model Paper`,
        publishedAt: new Date().toISOString(),
        paper,
      };
      commit((prev) => ({
        ...prev,
        publishedExams: [newExam, ...prev.publishedExams].slice(0, 20),
      }));
      pushActivity({
        actor: 'Faculty Exam Cell',
        initials: 'EX',
        roleOrDept: `${paper.subjectName} Class ${paper.grade}th • Published to Student Studio`,
        summary: `${paper.mcqs.length} MCQs • ${paper.totalMarks} Marks`,
        badgeText: 'Published',
        badgeTone: 'emerald',
        targetWorkspace: 'student',
      });
      return newExam;
    },
    [commit, pushActivity]
  );

  const deletePublishedExam = useCallback(
    (examId: string) => {
      commit((prev) => ({
        ...prev,
        publishedExams: prev.publishedExams.filter((e) => e.id !== examId),
      }));
    },
    [commit]
  );

  const importCSV = useCallback(
    (csvText: string): number => {
      const parsed = parseRosterCSV(csvText);
      if (parsed.length === 0) return 0;

      commit((prev) => {
        const nextStudents = [...prev.students];
        const nextDmcs = { ...prev.dmcRecords };

        parsed.forEach((row, idx) => {
          const existingIdx = nextStudents.findIndex((s) => s.rollNo === row.rollNo);
          if (existingIdx >= 0) {
            nextStudents[existingIdx] = { ...nextStudents[existingIdx], ...row } as CampusStudent;
          } else {
            const id = `s-csv-${Date.now()}-${idx}`;
            const st: CampusStudent = {
              id,
              rollNo: row.rollNo || `CSV-${idx}`,
              registrationNo: `FBISE-2026-${906000 + idx}`,
              name: row.name || 'Student',
              fatherName: row.fatherName || 'Guardian',
              gender: row.gender || 'M',
              classId: row.classId || '9-A',
              parentPhone: row.parentPhone || '',
              monthlyFee: row.monthlyFee || 8800,
              feePaidAmount: row.feeStatus === 'Paid' ? row.monthlyFee || 8800 : 0,
              feeStatus: row.feeStatus || 'Pending',
              feeMonth: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
              totalDays: 1,
              attendedDays: 1,
              leaves: 0,
              absents: 0,
              currentStatus: 'P',
              missedTopics: [],
              recentAcademicScore: row.recentAcademicScore || 75,
            };
            nextStudents.push(st);
            nextDmcs[id] = {
              Monthly: buildDMCForStudent(st, 'Monthly'),
              'Mid-Term': buildDMCForStudent(st, 'Mid-Term'),
              'Pre-Board': buildDMCForStudent(st, 'Pre-Board'),
            };
          }
        });

        return { ...prev, students: nextStudents, dmcRecords: nextDmcs };
      });
      return parsed.length;
    },
    [commit]
  );

  const exportCSV = useCallback(() => {
    return studentsToCSV(store.students);
  }, [store.students]);

  const resetCampusDemoData = useCallback(() => {
    const fresh = createInitialCampusStore();
    saveCampusStore(fresh);
    setStore(fresh);
  }, []);

  return {
    store,
    todayISO: getTodayISO(),
    markAttendance,
    markClassAllPresent,
    addStudent,
    updateStudentFee,
    updateStudentSubjectMarks,
    updateStudentRemark,
    updateSyllabusProgress,
    setToggle,
    publishExam,
    deletePublishedExam,
    pushActivity,
    importCSV,
    exportCSV,
    resetCampusDemoData,
  };
}

