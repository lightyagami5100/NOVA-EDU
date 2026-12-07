export interface SubjectDMC {
  code: string;
  name: string;
  theoryMarks: number;
  maxTheory: number;
  practicalMarks?: number;
  maxPractical?: number;
  totalObtained: number;
  maxTotal: number;
  grade: string;
  gpa: number;
}

export interface StudentDMC {
  id: string;
  rollNo: string;
  registrationNo: string;
  candidateName: string;
  fatherName: string;
  classId: string;
  className: string;
  session: string;
  subjects: SubjectDMC[];
  totalObtained: number;
  maxTotal: number;
  percentage: number;
  overallGrade: string;
  gpa: number;
  attendancePct: number;
  teacherRemark: string;
  issueDate: string;
}

/**
 * Official FBISE Grade & GPA Scale
 */
export const calculateFBISEGradeAndGPA = (obtained: number, max: number) => {
  const pct = (obtained / max) * 100;
  let grade = 'U';
  let gpa = 0.0;
  let remarks = 'Needs Substantial Improvement';

  if (pct >= 85) {
    grade = 'A+';
    gpa = 5.0;
    remarks = 'Exceptional Academic Distinction';
  } else if (pct >= 80) {
    grade = 'A+';
    gpa = 4.7;
    remarks = 'Outstanding Performance';
  } else if (pct >= 75) {
    grade = 'A';
    gpa = 4.3;
    remarks = 'Excellent Mastery of Concepts';
  } else if (pct >= 70) {
    grade = 'A';
    gpa = 4.0;
    remarks = 'Very Commendable';
  } else if (pct >= 65) {
    grade = 'B';
    gpa = 3.5;
    remarks = 'Good Performance';
  } else if (pct >= 60) {
    grade = 'B';
    gpa = 3.0;
    remarks = 'Above Average';
  } else if (pct >= 50) {
    grade = 'C';
    gpa = 2.5;
    remarks = 'Average / Satisfactory';
  } else if (pct >= 40) {
    grade = 'D';
    gpa = 2.0;
    remarks = 'Fair / Needs Revision';
  } else if (pct >= 33) {
    grade = 'E';
    gpa = 1.0;
    remarks = 'Marginal Pass';
  } else {
    grade = 'U';
    gpa = 0.0;
    remarks = 'Unsatisfactory';
  }

  return { grade, gpa, remarks, percentage: Math.round(pct * 10) / 10 };
};

export const INITIAL_DMC_RECORDS: StudentDMC[] = [
  {
    id: 'dmc-01',
    rollNo: '9A-101',
    registrationNo: 'FBISE-2026-904128',
    candidateName: 'Muhammad Abdullah',
    fatherName: 'Tariq Javed',
    classId: '9-A',
    className: 'Class 9 (SSC-I Science)',
    session: 'Annual Pre-Board Examination 2026',
    subjects: [
      { code: 'PHY-09', name: 'Physics', theoryMarks: 58, maxTheory: 65, practicalMarks: 9, maxPractical: 10, totalObtained: 67, maxTotal: 75, grade: 'A+', gpa: 4.8 },
      { code: 'CHM-09', name: 'Chemistry', theoryMarks: 56, maxTheory: 65, practicalMarks: 9, maxPractical: 10, totalObtained: 65, maxTotal: 75, grade: 'A+', gpa: 4.7 },
      { code: 'MTH-09', name: 'Mathematics', theoryMarks: 70, maxTheory: 75, totalObtained: 70, maxTotal: 75, grade: 'A+', gpa: 5.0 },
      { code: 'BIO-09', name: 'Biology', theoryMarks: 57, maxTheory: 65, practicalMarks: 9, maxPractical: 10, totalObtained: 66, maxTotal: 75, grade: 'A+', gpa: 4.7 },
      { code: 'ENG-09', name: 'English (Compulsory)', theoryMarks: 67, maxTheory: 75, totalObtained: 67, maxTotal: 75, grade: 'A+', gpa: 4.8 },
      { code: 'URD-09', name: 'Urdu (Compulsory)', theoryMarks: 68, maxTheory: 75, totalObtained: 68, maxTotal: 75, grade: 'A+', gpa: 4.9 },
      { code: 'ISL-09', name: 'Islamiat (Compulsory)', theoryMarks: 46, maxTheory: 50, totalObtained: 46, maxTotal: 50, grade: 'A+', gpa: 5.0 },
      { code: 'PKS-09', name: 'Pakistan Studies', theoryMarks: 44, maxTheory: 50, totalObtained: 44, maxTotal: 50, grade: 'A+', gpa: 4.7 },
    ],
    totalObtained: 493,
    maxTotal: 550,
    percentage: 89.6,
    overallGrade: 'A+',
    gpa: 4.85,
    attendancePct: 92.7,
    teacherRemark:
      'Abdullah possesses exceptional conceptual clarity across sciences. His rigorous problem-solving in Mathematics and structured derivations in Physics position him for top-tier FBISE board positions.',
    issueDate: '12 September 2026',
  },
  {
    id: 'dmc-02',
    rollNo: '9A-102',
    registrationNo: 'FBISE-2026-904129',
    candidateName: 'Zainab Bibi',
    fatherName: 'Muhammad Arshad',
    classId: '9-A',
    className: 'Class 9 (SSC-I Science)',
    session: 'Annual Pre-Board Examination 2026',
    subjects: [
      { code: 'PHY-09', name: 'Physics', theoryMarks: 61, maxTheory: 65, practicalMarks: 10, maxPractical: 10, totalObtained: 71, maxTotal: 75, grade: 'A+', gpa: 5.0 },
      { code: 'CHM-09', name: 'Chemistry', theoryMarks: 60, maxTheory: 65, practicalMarks: 10, maxPractical: 10, totalObtained: 70, maxTotal: 75, grade: 'A+', gpa: 5.0 },
      { code: 'MTH-09', name: 'Mathematics', theoryMarks: 73, maxTheory: 75, totalObtained: 73, maxTotal: 75, grade: 'A+', gpa: 5.0 },
      { code: 'BIO-09', name: 'Biology', theoryMarks: 62, maxTheory: 65, practicalMarks: 10, maxPractical: 10, totalObtained: 72, maxTotal: 75, grade: 'A+', gpa: 5.0 },
      { code: 'ENG-09', name: 'English (Compulsory)', theoryMarks: 71, maxTheory: 75, totalObtained: 71, maxTotal: 75, grade: 'A+', gpa: 5.0 },
      { code: 'URD-09', name: 'Urdu (Compulsory)', theoryMarks: 70, maxTheory: 75, totalObtained: 70, maxTotal: 75, grade: 'A+', gpa: 5.0 },
      { code: 'ISL-09', name: 'Islamiat (Compulsory)', theoryMarks: 48, maxTheory: 50, totalObtained: 48, maxTotal: 50, grade: 'A+', gpa: 5.0 },
      { code: 'PKS-09', name: 'Pakistan Studies', theoryMarks: 46, maxTheory: 50, totalObtained: 46, maxTotal: 50, grade: 'A+', gpa: 5.0 },
    ],
    totalObtained: 521,
    maxTotal: 550,
    percentage: 94.7,
    overallGrade: 'A+',
    gpa: 5.0,
    attendancePct: 95.5,
    teacherRemark:
      'Zainab has consistently demonstrated scholastic excellence. Her structured examination presentation and thorough mastery of SLOs reflect true board distinction caliber.',
    issueDate: '12 September 2026',
  },
  {
    id: 'dmc-03',
    rollNo: '9A-103',
    registrationNo: 'FBISE-2026-904130',
    candidateName: 'Hamza Farooq',
    fatherName: 'Farooq Ahmed',
    classId: '9-A',
    className: 'Class 9 (SSC-I Science)',
    session: 'Annual Pre-Board Examination 2026',
    subjects: [
      { code: 'PHY-09', name: 'Physics', theoryMarks: 24, maxTheory: 65, practicalMarks: 5, maxPractical: 10, totalObtained: 29, maxTotal: 75, grade: 'E', gpa: 1.0 },
      { code: 'CHM-09', name: 'Chemistry', theoryMarks: 22, maxTheory: 65, practicalMarks: 6, maxPractical: 10, totalObtained: 28, maxTotal: 75, grade: 'E', gpa: 1.0 },
      { code: 'MTH-09', name: 'Mathematics', theoryMarks: 31, maxTheory: 75, totalObtained: 31, maxTotal: 75, grade: 'D', gpa: 2.0 },
      { code: 'BIO-09', name: 'Biology', theoryMarks: 28, maxTheory: 65, practicalMarks: 6, maxPractical: 10, totalObtained: 34, maxTotal: 75, grade: 'D', gpa: 2.0 },
      { code: 'ENG-09', name: 'English (Compulsory)', theoryMarks: 38, maxTheory: 75, totalObtained: 38, maxTotal: 75, grade: 'C', gpa: 2.5 },
      { code: 'URD-09', name: 'Urdu (Compulsory)', theoryMarks: 35, maxTheory: 75, totalObtained: 35, maxTotal: 75, grade: 'D', gpa: 2.0 },
      { code: 'ISL-09', name: 'Islamiat (Compulsory)', theoryMarks: 26, maxTheory: 50, totalObtained: 26, maxTotal: 50, grade: 'C', gpa: 2.5 },
      { code: 'PKS-09', name: 'Pakistan Studies', theoryMarks: 21, maxTheory: 50, totalObtained: 21, maxTotal: 50, grade: 'D', gpa: 2.0 },
    ],
    totalObtained: 242,
    maxTotal: 550,
    percentage: 44.0,
    overallGrade: 'D',
    gpa: 2.05,
    attendancePct: 69.1,
    teacherRemark:
      'Hamza has potential but is severely hampered by chronic absenteeism (69.1%). Targeted remedial coaching on Physics numericals and Chemistry bonding is urgently required before final board registration.',
    issueDate: '12 September 2026',
  },
];
