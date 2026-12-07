export type AttendanceStatus = 'P' | 'A' | 'L' | 'Late';
export type FeeStatus = 'Paid' | 'Pending' | 'Partial' | 'Scholarship';

export interface StudentRecord {
  id: string;
  rollNo: string;
  registrationNo?: string;
  name: string;
  fatherName: string;
  gender: 'M' | 'F';
  classId: string; // e.g. '9-A', '9-B', '10-A', '10-B', '11-ICS', '12-PreEng'
  parentPhone?: string;
  monthlyFee?: number;
  feePaidAmount?: number;
  feeStatus?: FeeStatus;
  totalDays: number;
  attendedDays: number;
  leaves: number;
  absents: number;
  currentStatus: AttendanceStatus;
  missedTopics: {
    subject: string;
    chapter: string;
    date: string;
  }[];
  recentAcademicScore: number; // percentage in recent monthly test
}

export interface ClassSectionInfo {
  id: string;
  name: string;
  grade: string;
  section: string;
  classTeacher: string;
  totalStudents: number;
  roomNo: string;
}

export const CLASS_SECTIONS: ClassSectionInfo[] = [
  { id: '9-A', name: 'Class 9 - Section A (Science)', grade: '9', section: 'A', classTeacher: 'Sir Tariq Mehmood (Senior Physics)', totalStudents: 14, roomNo: 'Room 101' },
  { id: '9-B', name: 'Class 9 - Section B (Science)', grade: '9', section: 'B', classTeacher: 'Ma’am Saima Naz (Chemistry)', totalStudents: 4, roomNo: 'Room 102' },
  { id: '10-A', name: 'Class 10 - Section A (Pre-Board)', grade: '10', section: 'A', classTeacher: 'Dr. Rashid Khan (Biology)', totalStudents: 5, roomNo: 'Room 201' },
  { id: '10-B', name: 'Class 10 - Section B (Pre-Board)', grade: '10', section: 'B', classTeacher: 'Sir Bilal Farooq (Mathematics)', totalStudents: 4, roomNo: 'Room 202' },
  { id: '11-ICS', name: 'Class 11 - ICS (Computer Science)', grade: '11', section: 'ICS', classTeacher: 'Engr. Haris Gillani (CS Dept)', totalStudents: 4, roomNo: 'Lab 1' },
  { id: '12-PreEng', name: 'Class 12 - Pre-Engineering', grade: '12', section: 'Pre-Eng', classTeacher: 'Prof. Jamshed Akhtar (Physics)', totalStudents: 4, roomNo: 'Room 305' },
];

export const INITIAL_STUDENTS_ROSTER: StudentRecord[] = [
  // Class 9-A
  {
    id: 's-9a-01',
    rollNo: '9A-101',
    name: 'Muhammad Abdullah',
    fatherName: 'Tariq Javed',
    gender: 'M',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 102,
    leaves: 4,
    absents: 4,
    currentStatus: 'P',
    missedTopics: [
      { subject: 'Physics', chapter: 'Ch 2: Vectors & Equilibrium', date: '2026-08-14' },
    ],
    recentAcademicScore: 88,
  },
  {
    id: 's-9a-02',
    rollNo: '9A-102',
    name: 'Zainab Bibi',
    fatherName: 'Muhammad Arshad',
    gender: 'F',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 105,
    leaves: 3,
    absents: 2,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 94,
  },
  {
    id: 's-9a-03',
    rollNo: '9A-103',
    name: 'Hamza Farooq',
    fatherName: 'Farooq Ahmed',
    gender: 'M',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 76,
    leaves: 8,
    absents: 26,
    currentStatus: 'A', // 69.1% - Barred under FBISE 75%
    missedTopics: [
      { subject: 'Physics', chapter: 'Ch 3: Dynamics & Momentum', date: '2026-08-22' },
      { subject: 'Chemistry', chapter: 'Ch 4: Chemical Bonding', date: '2026-08-28' },
      { subject: 'Mathematics', chapter: 'Ch 5: Factorization', date: '2026-09-04' },
    ],
    recentAcademicScore: 41,
  },
  {
    id: 's-9a-04',
    rollNo: '9A-104',
    name: 'Syed Ali Murtaza',
    fatherName: 'Syed Ghulam Abbas',
    gender: 'M',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 81,
    leaves: 5,
    absents: 24,
    currentStatus: 'Late', // 73.6% - Borderline
    missedTopics: [
      { subject: 'Physics', chapter: 'Ch 4: Turning Effect of Forces', date: '2026-09-02' },
    ],
    recentAcademicScore: 52,
  },
  {
    id: 's-9a-05',
    rollNo: '9A-105',
    name: 'Ayesha Siddiqua',
    fatherName: 'Siddique Akbar',
    gender: 'F',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 98,
    leaves: 6,
    absents: 6,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 82,
  },
  {
    id: 's-9a-06',
    rollNo: '9A-106',
    name: 'Bilal Hassan',
    fatherName: 'Hassan Raza',
    gender: 'M',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 92,
    leaves: 7,
    absents: 11,
    currentStatus: 'P',
    missedTopics: [
      { subject: 'Biology', chapter: 'Ch 3: Biodiversity', date: '2026-08-19' },
    ],
    recentAcademicScore: 74,
  },
  {
    id: 's-9a-07',
    rollNo: '9A-107',
    name: 'Fatima Noor',
    fatherName: 'Noor Muhammad',
    gender: 'F',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 107,
    leaves: 2,
    absents: 1,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 96,
  },
  {
    id: 's-9a-08',
    rollNo: '9A-108',
    name: 'Daniyal Qureshi',
    fatherName: 'Khurram Qureshi',
    gender: 'M',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 70,
    leaves: 10,
    absents: 30,
    currentStatus: 'A', // 63.6% - Critical Risk
    missedTopics: [
      { subject: 'Physics', chapter: 'Ch 3: Dynamics & Friction', date: '2026-08-25' },
      { subject: 'Mathematics', chapter: 'Ch 4: Algebraic Formulas', date: '2026-09-01' },
      { subject: 'Chemistry', chapter: 'Ch 3: Periodic Table', date: '2026-09-05' },
    ],
    recentAcademicScore: 35,
  },
  {
    id: 's-9a-09',
    rollNo: '9A-109',
    name: 'Usman Ghani',
    fatherName: 'Abdul Ghafoor',
    gender: 'M',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 100,
    leaves: 5,
    absents: 5,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 84,
  },
  {
    id: 's-9a-10',
    rollNo: '9A-110',
    name: 'Maryam Khan',
    fatherName: 'Inamullah Khan',
    gender: 'F',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 95,
    leaves: 6,
    absents: 9,
    currentStatus: 'L',
    missedTopics: [
      { subject: 'Computer Science', chapter: 'Ch 3: Office Automation', date: '2026-09-03' },
    ],
    recentAcademicScore: 79,
  },
  {
    id: 's-9a-11',
    rollNo: '9A-111',
    name: 'Saad Ur Rehman',
    fatherName: 'Rehman Gul',
    gender: 'M',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 89,
    leaves: 8,
    absents: 13,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 71,
  },
  {
    id: 's-9a-12',
    rollNo: '9A-112',
    name: 'Hafsa Tariq',
    fatherName: 'Tariq Mehmood',
    gender: 'F',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 104,
    leaves: 3,
    absents: 3,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 91,
  },
  {
    id: 's-9a-13',
    rollNo: '9A-113',
    name: 'Ahmed Raza',
    fatherName: 'Ghulam Raza',
    gender: 'M',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 83,
    leaves: 4,
    absents: 23,
    currentStatus: 'P', // 75.4% - On Border
    missedTopics: [
      { subject: 'Physics', chapter: 'Ch 2: Kinematics', date: '2026-08-18' },
    ],
    recentAcademicScore: 59,
  },
  {
    id: 's-9a-14',
    rollNo: '9A-114',
    name: 'Mehwish Jahangir',
    fatherName: 'Jahangir Alam',
    gender: 'F',
    classId: '9-A',
    totalDays: 110,
    attendedDays: 101,
    leaves: 4,
    absents: 5,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 86,
  },

  // Class 10-A
  {
    id: 's-10a-01',
    rollNo: '10A-201',
    name: 'Muhammad Shahzaib',
    fatherName: 'Shahid Mehmood',
    gender: 'M',
    classId: '10-A',
    totalDays: 110,
    attendedDays: 104,
    leaves: 3,
    absents: 3,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 91,
  },
  {
    id: 's-10a-02',
    rollNo: '10A-202',
    name: 'Mahnoor Asif',
    fatherName: 'Asif Nadeem',
    gender: 'F',
    classId: '10-A',
    totalDays: 110,
    attendedDays: 106,
    leaves: 2,
    absents: 2,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 95,
  },
  {
    id: 's-10a-03',
    rollNo: '10A-203',
    name: 'Omer Farooq',
    fatherName: 'Farooq Azam',
    gender: 'M',
    classId: '10-A',
    totalDays: 110,
    attendedDays: 78,
    leaves: 6,
    absents: 26,
    currentStatus: 'A', // 70.9% - Barred
    missedTopics: [
      { subject: 'Physics', chapter: 'Ch 14: Current Electricity', date: '2026-08-20' },
      { subject: 'Mathematics', chapter: 'Ch 7: Trigonometry', date: '2026-08-27' },
    ],
    recentAcademicScore: 44,
  },
  {
    id: 's-10a-04',
    rollNo: '10A-204',
    name: 'Eman Fatima',
    fatherName: 'Qamar Zaman',
    gender: 'F',
    classId: '10-A',
    totalDays: 110,
    attendedDays: 99,
    leaves: 5,
    absents: 6,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 89,
  },
  {
    id: 's-10a-05',
    rollNo: '10A-205',
    name: 'Hassan Askari',
    fatherName: 'Syed Askari',
    gender: 'M',
    classId: '10-A',
    totalDays: 110,
    attendedDays: 79,
    leaves: 7,
    absents: 24,
    currentStatus: 'P', // 71.8%
    missedTopics: [
      { subject: 'Chemistry', chapter: 'Ch 11: Organic Chemistry', date: '2026-08-30' },
    ],
    recentAcademicScore: 49,
  },

  // Class 11-ICS
  {
    id: 's-11ics-01',
    rollNo: '11-ICS-301',
    name: 'Taha Gillani',
    fatherName: 'Syed Waqar Gillani',
    gender: 'M',
    classId: '11-ICS',
    totalDays: 110,
    attendedDays: 108,
    leaves: 1,
    absents: 1,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 97,
  },
  {
    id: 's-11ics-02',
    rollNo: '11-ICS-302',
    name: 'Laiba Sheikh',
    fatherName: 'Sheikh Munir',
    gender: 'F',
    classId: '11-ICS',
    totalDays: 110,
    attendedDays: 101,
    leaves: 4,
    absents: 5,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 92,
  },
  {
    id: 's-11ics-03',
    rollNo: '11-ICS-303',
    name: 'Moiz Ur Rehman',
    fatherName: 'Kashif Rehman',
    gender: 'M',
    classId: '11-ICS',
    totalDays: 110,
    attendedDays: 73,
    leaves: 9,
    absents: 28,
    currentStatus: 'A', // 66.3% - Critical
    missedTopics: [
      { subject: 'Computer Science', chapter: 'Ch 3: Data Communications & Networks', date: '2026-08-25' },
      { subject: 'Physics', chapter: 'Ch 3: Motion and Force', date: '2026-09-02' },
    ],
    recentAcademicScore: 38,
  },
  {
    id: 's-11ics-04',
    rollNo: '11-ICS-304',
    name: 'Waleed Bin Khalid',
    fatherName: 'Khalid Mehmood',
    gender: 'M',
    classId: '11-ICS',
    totalDays: 110,
    attendedDays: 93,
    leaves: 7,
    absents: 10,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 81,
  },

  // Class 9-B
  {
    id: 's-9b-01',
    rollNo: '9B-151',
    name: 'Hira Manzoor',
    fatherName: 'Manzoor Elahi',
    gender: 'F',
    classId: '9-B',
    totalDays: 110,
    attendedDays: 103,
    leaves: 4,
    absents: 3,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 87,
  },
  {
    id: 's-9b-02',
    rollNo: '9B-152',
    name: 'Zeeshan Ali',
    fatherName: 'Muhammad Ashraf',
    gender: 'M',
    classId: '9-B',
    totalDays: 110,
    attendedDays: 75,
    leaves: 8,
    absents: 27,
    currentStatus: 'A',
    missedTopics: [
      { subject: 'Physics', chapter: 'Ch 3: Dynamics & Friction', date: '2026-08-29' },
      { subject: 'Chemistry', chapter: 'Ch 4: Structure of Molecules', date: '2026-09-04' },
    ],
    recentAcademicScore: 43,
  },
  {
    id: 's-9b-03',
    rollNo: '9B-153',
    name: 'Areeba Shafiq',
    fatherName: 'Shafiq Ur Rehman',
    gender: 'F',
    classId: '9-B',
    totalDays: 110,
    attendedDays: 97,
    leaves: 5,
    absents: 8,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 80,
  },
  {
    id: 's-9b-04',
    rollNo: '9B-154',
    name: 'Kamran Haider',
    fatherName: 'Ghulam Haider',
    gender: 'M',
    classId: '9-B',
    totalDays: 110,
    attendedDays: 80,
    leaves: 6,
    absents: 24,
    currentStatus: 'Late',
    missedTopics: [
      { subject: 'Mathematics', chapter: 'Ch 4: Algebraic Expressions', date: '2026-09-02' },
    ],
    recentAcademicScore: 56,
  },

  // Class 10-B
  {
    id: 's-10b-01',
    rollNo: '10B-251',
    name: 'Maryam Noor',
    fatherName: 'Noor Ul Haq',
    gender: 'F',
    classId: '10-B',
    totalDays: 110,
    attendedDays: 105,
    leaves: 2,
    absents: 3,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 93,
  },
  {
    id: 's-10b-02',
    rollNo: '10B-252',
    name: 'Talha Mehmood',
    fatherName: 'Mehmood Akhtar',
    gender: 'M',
    classId: '10-B',
    totalDays: 110,
    attendedDays: 79,
    leaves: 7,
    absents: 24,
    currentStatus: 'A',
    missedTopics: [
      { subject: 'Biology', chapter: 'Ch 11: Homeostasis', date: '2026-08-26' },
      { subject: 'Physics', chapter: 'Ch 12: Geometrical Optics', date: '2026-09-03' },
    ],
    recentAcademicScore: 47,
  },
  {
    id: 's-10b-03',
    rollNo: '10B-253',
    name: 'Sanaullah Khan',
    fatherName: 'Nematullah Khan',
    gender: 'M',
    classId: '10-B',
    totalDays: 110,
    attendedDays: 94,
    leaves: 6,
    absents: 10,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 76,
  },
  {
    id: 's-10b-04',
    rollNo: '10B-254',
    name: 'Fizza Batool',
    fatherName: 'Syed Raza Shah',
    gender: 'F',
    classId: '10-B',
    totalDays: 110,
    attendedDays: 100,
    leaves: 4,
    absents: 6,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 85,
  },

  // Class 12-PreEng
  {
    id: 's-12pe-01',
    rollNo: '12-PE-401',
    name: 'Abdullah Nawaz',
    fatherName: 'Muhammad Nawaz',
    gender: 'M',
    classId: '12-PreEng',
    totalDays: 110,
    attendedDays: 104,
    leaves: 3,
    absents: 3,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 92,
  },
  {
    id: 's-12pe-02',
    rollNo: '12-PE-402',
    name: 'Kinza Tariq',
    fatherName: 'Tariq Aziz',
    gender: 'F',
    classId: '12-PreEng',
    totalDays: 110,
    attendedDays: 99,
    leaves: 5,
    absents: 6,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 88,
  },
  {
    id: 's-12pe-03',
    rollNo: '12-PE-403',
    name: 'Salman Sikandar',
    fatherName: 'Sikandar Hayat',
    gender: 'M',
    classId: '12-PreEng',
    totalDays: 110,
    attendedDays: 74,
    leaves: 8,
    absents: 28,
    currentStatus: 'A',
    missedTopics: [
      { subject: 'Mathematics', chapter: 'Ch 3: Integration', date: '2026-08-24' },
      { subject: 'Physics', chapter: 'Ch 14: Electromagnetism', date: '2026-09-01' },
    ],
    recentAcademicScore: 42,
  },
  {
    id: 's-12pe-04',
    rollNo: '12-PE-404',
    name: 'Noor Ul Ain',
    fatherName: 'Zafar Iqbal',
    gender: 'F',
    classId: '12-PreEng',
    totalDays: 110,
    attendedDays: 102,
    leaves: 3,
    absents: 5,
    currentStatus: 'P',
    missedTopics: [],
    recentAcademicScore: 90,
  },
];

const LOCAL_STORAGE_KEY = 'nova_edu_attendance_records_v1';

export const getStoredStudents = (): StudentRecord[] => {
  if (typeof window === 'undefined') return INITIAL_STUDENTS_ROSTER;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.warn('Failed to parse attendance records:', err);
  }
  return INITIAL_STUDENTS_ROSTER;
};

export const saveStoredStudents = (records: StudentRecord[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
  } catch (err) {
    console.error('Failed to save attendance records:', err);
  }
};

/**
 * Calculates FBISE 75% Board Eligibility status and required remediation days.
 * Remaining total school days until final board cutoff is estimated at 35 days.
 */
export const calculateFBISEShortfall = (
  attended: number,
  totalSoFar: number,
  futureWorkingDays: number = 35
) => {
  const percentage = (attended / totalSoFar) * 100;
  const isEligible = percentage >= 75;
  const finalTotalDays = totalSoFar + futureWorkingDays;
  const targetAttendancesFor75 = Math.ceil(finalTotalDays * 0.75);
  const neededFromFuture = targetAttendancesFor75 - attended;

  let riskLevel: 'Safe' | 'Warning' | 'Barred' = 'Safe';
  if (percentage < 70) {
    riskLevel = 'Barred';
  } else if (percentage < 75) {
    riskLevel = 'Warning';
  }

  return {
    percentage: Math.round(percentage * 10) / 10,
    isEligible,
    riskLevel,
    remedyDaysNeeded: Math.max(0, neededFromFuture),
    isMathematicallyRecoverable: neededFromFuture <= futureWorkingDays,
  };
};
