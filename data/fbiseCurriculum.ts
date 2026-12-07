// FBISE National Curriculum & SLO Data Bank for Nova Edu
// Aligned with Federal Board of Intermediate and Secondary Education Islamabad
// Standards: 30% Knowledge (K), 50% Understanding (U), 20% Application (A)

export interface SLOItem {
  id: string;
  code: string;
  statement: string;
  cognitiveLevel: 'K' | 'U' | 'A';
  marks: number;
  sampleQuestion: string;
  sampleAnswer: string;
  markingGuide: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  urduTitle?: string;
  slos: SLOItem[];
  formulas?: {
    name: string;
    latex: string;
    variables: string;
    units: string;
  }[];
  keyDefinitions?: {
    term: string;
    definition: string;
    cognitiveLevel: 'K';
  }[];
}

export interface SubjectInfo {
  id: string;
  name: string;
  urduName: string;
  grades: ('9' | '10' | '11' | '12')[];
  totalBoardMarks: number;
  mcqMarks: number;
  shortMarks: number;
  longMarks: number;
  practicalMarks?: number;
  chapters: Chapter[];
}

export const FBISE_SUBJECTS: SubjectInfo[] = [
  {
    id: 'physics',
    name: 'Physics',
    urduName: 'طبیعیات',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 65,
    mcqMarks: 12,
    shortMarks: 33,
    longMarks: 20,
    practicalMarks: 10,
    chapters: [
      {
        id: 'phy-9-ch2',
        number: 2,
        title: 'Kinematics',
        urduTitle: 'حرکیات',
        formulas: [
          { name: '1st Equation of Motion', latex: 'v_f = v_i + at', variables: 'v_f: final velocity, v_i: initial velocity, a: acceleration, t: time', units: 'm/s, m/s^2, s' },
          { name: '2nd Equation of Motion', latex: 'S = v_i t + \\frac{1}{2}at^2', variables: 'S: displacement, v_i: initial velocity, t: time, a: acceleration', units: 'm, s, m/s^2' },
          { name: '3rd Equation of Motion', latex: '2aS = v_f^2 - v_i^2', variables: 'a: acceleration, S: displacement, v_f: final vel, v_i: initial vel', units: 'm/s^2, m, m/s' },
        ],
        keyDefinitions: [
          { term: 'Scalar Quantity', definition: 'A physical quantity which can be completely described by its magnitude with suitable units.', cognitiveLevel: 'K' },
          { term: 'Vector Quantity', definition: 'A physical quantity which requires both magnitude and direction for its complete description.', cognitiveLevel: 'K' },
          { term: 'Uniform Acceleration', definition: 'A body has uniform acceleration if it has equal changes in velocity in equal intervals of time.', cognitiveLevel: 'K' }
        ],
        slos: [
          {
            id: 'phy-9-slo-1',
            code: 'PHY-09-02-01',
            statement: 'Differentiate between speed and velocity, distance and displacement with examples.',
            cognitiveLevel: 'U',
            marks: 3,
            sampleQuestion: 'A cyclist moves around a circular track of radius 50m and completes one full revolution. What is his distance and displacement? Explain conceptually.',
            sampleAnswer: 'Distance = Circumference = 2πr = 2 × 3.14 × 50 = 314 m. Displacement = 0 m because the starting and ending positions coincide, so the vector change in position is zero.',
            markingGuide: '1 Mark for distance calculation with unit, 1 Mark for displacement = 0, 1 Mark for conceptual reasoning.'
          },
          {
            id: 'phy-9-slo-2',
            code: 'PHY-09-02-02',
            statement: 'Derive equations of motion using graphical method.',
            cognitiveLevel: 'A',
            marks: 4,
            sampleQuestion: 'A car travelling at 20 m/s applies brakes and comes to rest in 5 seconds. Calculate the deceleration and distance covered before stopping.',
            sampleAnswer: 'Using v_f = v_i + at: 0 = 20 + a(5) => a = -4 m/s² (deceleration = 4 m/s²). Distance: S = v_i t + 0.5 a t² = (20)(5) + 0.5(-4)(25) = 100 - 50 = 50 meters.',
            markingGuide: '1 Mark for given data, 1.5 Marks for acceleration with correct negative sign/unit, 1.5 Marks for distance calculation with unit.'
          },
          {
            id: 'phy-9-slo-3',
            code: 'PHY-09-02-03',
            statement: 'State Newton\'s Second Law of Motion in terms of momentum.',
            cognitiveLevel: 'K',
            marks: 3,
            sampleQuestion: 'Define rate of change of momentum and show that it equals external force F = dp/dt.',
            sampleAnswer: 'When a force acts on a body, it produces an acceleration proportional to the force. In terms of momentum: Force applied on an object is equal to the time rate of change of its momentum: F = (p_f - p_i) / t = m(v_f - v_i)/t = ma.',
            markingGuide: '1 Mark for statement, 2 Marks for mathematical derivation showing F = ma.'
          }
        ]
      },
      {
        id: 'phy-10-ch10',
        number: 10,
        title: 'Simple Harmonic Motion and Waves',
        urduTitle: 'سادہ ہارمونک موشن اور امواج',
        formulas: [
          { name: 'Time Period of Mass-Spring System', latex: 'T = 2\\pi \\sqrt{\\frac{m}{k}}', variables: 'm: mass (kg), k: spring constant (N/m)', units: 'seconds (s)' },
          { name: 'Time Period of Simple Pendulum', latex: 'T = 2\\pi \\sqrt{\\frac{l}{g}}', variables: 'l: length (m), g: gravitational acceleration (m/s^2)', units: 'seconds (s)' },
          { name: 'Wave Equation', latex: 'v = f \\lambda', variables: 'v: velocity, f: frequency, λ: wavelength', units: 'm/s, Hz, m' }
        ],
        keyDefinitions: [
          { term: 'Simple Harmonic Motion (SHM)', definition: 'To and fro oscillatory motion in which acceleration is directly proportional to displacement from mean position and always directed toward the mean position.', cognitiveLevel: 'K' },
          { term: 'Damping', definition: 'The process whereby energy is dissipated from the oscillating system due to friction or viscous drag.', cognitiveLevel: 'K' }
        ],
        slos: [
          {
            id: 'phy-10-slo-1',
            code: 'PHY-10-10-01',
            statement: 'Explain the conditions for a system to execute Simple Harmonic Motion.',
            cognitiveLevel: 'U',
            marks: 3,
            sampleQuestion: 'Prove that the motion of a ball in a bowl is Simple Harmonic Motion.',
            sampleAnswer: 'At the mean position O, net force is zero. When displaced to extreme point A, component of weight mg sinθ provides restoring force directed towards O. By Newton\'s 2nd Law, a ∝ -x. As acceleration is directly proportional to displacement and directed towards the mean position, the motion is SHM.',
            markingGuide: '1 Mark for diagram and mean position analysis, 1 Mark for restoring force derivation, 1 Mark for concluding a ∝ -x.'
          },
          {
            id: 'phy-10-slo-2',
            code: 'PHY-10-10-02',
            statement: 'Solve numerical problems on mass-spring system and simple pendulum.',
            cognitiveLevel: 'A',
            marks: 4,
            sampleQuestion: 'What will be the length of a simple pendulum on Earth if its time period is 2 seconds (seconds pendulum)? Take g = 10 m/s².',
            sampleAnswer: 'Formula: T = 2π √(l/g). Squaring both sides: T² = 4π²(l/g) => l = (g T²) / (4π²) = (10 × 2²) / (4 × 3.1416²) = 40 / 39.478 = 1.013 meters.',
            markingGuide: '1 Mark for formula, 1 Mark for substitution, 1 Mark for algebra, 1 Mark for correct result with meter unit.'
          }
        ]
      }
    ]
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    urduName: 'کیمیا',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 65,
    mcqMarks: 12,
    shortMarks: 33,
    longMarks: 20,
    practicalMarks: 10,
    chapters: [
      {
        id: 'chem-9-ch4',
        number: 4,
        title: 'Structure of Molecules & Chemical Bonding',
        urduTitle: 'کیمیائی بانڈنگ',
        keyDefinitions: [
          { term: 'Ionic Bond', definition: 'The electrostatic force of attraction between oppositely charged ions formed by complete transfer of electrons.', cognitiveLevel: 'K' },
          { term: 'Covalent Bond', definition: 'A chemical bond formed by mutual sharing of electrons between bonded atoms.', cognitiveLevel: 'K' },
          { term: 'Electronegativity', definition: 'The ability of an atom in a molecule to attract the shared pair of electrons towards itself.', cognitiveLevel: 'K' }
        ],
        slos: [
          {
            id: 'chem-9-slo-1',
            code: 'CHM-09-04-01',
            statement: 'Explain why atoms form chemical bonds and the Octet/Duplet rule.',
            cognitiveLevel: 'U',
            marks: 3,
            sampleQuestion: 'Why do noble gases exist as monoatomic gases while halogens exist as diatomic molecules?',
            sampleAnswer: 'Noble gases possess completely filled valence shells (s²p⁶ octet or s² duplet for He) and are already chemically stable with minimal potential energy. Halogens have 7 valence electrons and need 1 electron to attain octet stability, so two halogen atoms mutually share an electron pair forming diatomic molecules.',
            markingGuide: '1.5 Marks for noble gas electronic configuration and stability, 1.5 Marks for halogen octet deficiency and covalent sharing.'
          },
          {
            id: 'chem-9-slo-2',
            code: 'CHM-09-04-02',
            statement: 'Distinguish between polar and non-polar covalent bonds using electronegativity differences.',
            cognitiveLevel: 'A',
            marks: 3,
            sampleQuestion: 'Predict whether the bond between Hydrogen (EN = 2.2) and Chlorine (EN = 3.16) is polar or non-polar. Explain the charge distribution.',
            sampleAnswer: 'Electronegativity difference ΔEN = 3.16 - 2.2 = 0.96. Since ΔEN is between 0.4 and 1.7, the H-Cl bond is polar covalent. Chlorine attracts the electron cloud more strongly, acquiring a partial negative charge (δ-) while Hydrogen acquires a partial positive charge (δ+).',
            markingGuide: '1 Mark for ΔEN calculation, 1 Mark for identifying bond polarity, 1 Mark for partial charge explanation.'
          }
        ]
      }
    ]
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    urduName: 'ریاضی',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 75,
    mcqMarks: 15,
    shortMarks: 36,
    longMarks: 24,
    chapters: [
      {
        id: 'math-9-ch1',
        number: 1,
        title: 'Matrices and Determinants',
        urduTitle: 'قالب اور مقطع',
        formulas: [
          { name: 'Determinant of 2x2 Matrix', latex: '|A| = ad - bc', variables: 'A = [[a, b], [c, d]]', units: 'Scalar' },
          { name: 'Matrix Inverse', latex: 'A^{-1} = \\frac{1}{|A|} \\text{Adj}(A)', variables: '|A| \\neq 0', units: 'Matrix' },
          { name: 'Cramer\'s Rule', latex: 'x = \\frac{|A_x|}{|A|}, \\quad y = \\frac{|A_y|}{|A|}', variables: '|A| \\neq 0', units: 'Coordinates' }
        ],
        slos: [
          {
            id: 'mat-9-slo-1',
            code: 'MAT-09-01-01',
            statement: 'Solve system of two linear equations using Cramer\'s Rule and Matrix Inversion Method.',
            cognitiveLevel: 'A',
            marks: 4,
            sampleQuestion: 'Solve the system of equations using Cramer\'s Rule:\n2x - 2y = 4\n3x + 2y = 6',
            sampleAnswer: 'Matrix A = [[2, -2], [3, 2]]. |A| = (2)(2) - (-2)(3) = 4 + 6 = 10 ≠ 0.\nMatrix A_x = [[4, -2], [6, 2]]. |A_x| = (4)(2) - (-2)(6) = 8 + 12 = 20.\nMatrix A_y = [[2, 4], [3, 6]]. |A_y| = (2)(6) - (4)(3) = 12 - 12 = 0.\nx = |A_x|/|A| = 20/10 = 2.\ny = |A_y|/|A| = 0/10 = 0. Solution set = {(2, 0)}.',
            markingGuide: '1 Mark for |A| determinant, 1 Mark each for |A_x| and |A_y|, 1 Mark for final solution set.'
          }
        ]
      }
    ]
  },
  {
    id: 'computer_science',
    name: 'Computer Science',
    urduName: 'کمپیوٹر سائنس',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 50,
    mcqMarks: 10,
    shortMarks: 24,
    longMarks: 16,
    practicalMarks: 15,
    chapters: [
      {
        id: 'cs-10-ch2',
        number: 2,
        title: 'Programming in C / Problem Solving',
        urduTitle: 'سی پروگرامنگ',
        keyDefinitions: [
          { term: 'Variable', definition: 'A named memory location whose value can change during program execution.', cognitiveLevel: 'K' },
          { term: 'Compiler', definition: 'A language translator that translates entire source code written in a high-level language into machine code at once.', cognitiveLevel: 'K' }
        ],
        slos: [
          {
            id: 'cs-10-slo-1',
            code: 'CS-10-02-01',
            statement: 'Analyze conditional control structures (if-else, switch) and trace outputs.',
            cognitiveLevel: 'U',
            marks: 3,
            sampleQuestion: 'What is the output of the following C code snippet?\nint a = 5, b = 10;\nif (a > 3 && b < 15) printf("%d", a * b);\nelse printf("%d", a + b);',
            sampleAnswer: 'Condition check: (5 > 3) is TRUE, (10 < 15) is TRUE. Since both are TRUE, logical AND (&&) is TRUE. The `if` branch executes: printf("%d", a * b) prints 50.',
            markingGuide: '1 Mark for condition breakdown, 2 Marks for final correct output 50.'
          }
        ]
      }
    ]
  },
  {
    id: 'biology',
    name: 'Biology',
    urduName: 'حیاتیات',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 65,
    mcqMarks: 12,
    shortMarks: 33,
    longMarks: 20,
    chapters: [
      {
        id: 'bio-9-ch7',
        number: 7,
        title: 'Bioenergetics',
        urduTitle: 'حیاتی توانائی',
        slos: [
          {
            id: 'bio-9-slo-1',
            code: 'BIO-09-07-01',
            statement: 'Explain light and dark reactions of photosynthesis and role of ATP as energy currency.',
            cognitiveLevel: 'U',
            marks: 4,
            sampleQuestion: 'How does ATP act as the universal energy currency of living cells? Illustrate its hydrolysis.',
            sampleAnswer: 'ATP stores chemical energy in high-energy phosphate bonds between PO4 groups. When energy is needed for cellular work (active transport, synthesis, muscular contraction), ATP is hydrolyzed into ADP + Pi releasing approximately 7.3 kcal/mol (31.8 kJ/mol) of energy.',
            markingGuide: '1 Mark for high-energy bond description, 1.5 Marks for hydrolysis equation ATP -> ADP + Pi + Energy, 1.5 Marks for cellular functions.'
          }
        ]
      }
    ]
  },
  {
    id: 'urdu',
    name: 'Urdu Compulsory',
    urduName: 'اردو لازمی',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 75,
    mcqMarks: 15,
    shortMarks: 36,
    longMarks: 24,
    chapters: [
      {
        id: 'urdu-9-ch1',
        number: 1,
        title: 'نظم و غزل کی تشریح اور قواعد',
        urduTitle: 'اردو ادب و گرائمر',
        slos: [
          {
            id: 'urdu-9-slo-1',
            code: 'URD-09-01-01',
            statement: 'اشعار کا مفہوم، سیاق و سباق اور محاسن کلام بیان کرنا۔',
            cognitiveLevel: 'U',
            marks: 4,
            sampleQuestion: 'مندرجہ ذیل شعر کا مفہوم اور تشریح تحریر کریں:\nہستی اپنی حباب کی سی ہے\nیہ نمائش سراب کی سی ہے',
            sampleAnswer: 'شاعر: میر تقی میر۔ مفہوم: انسانی زندگی پانی کے بلبلے کی مانند ناپائیدار ہے، اور اس دنیا کی تمام تر خوبصورتی ایک دھوکہ یا سراب ہے۔ تشریح: میر تقی میر انسانی وجود کی بے ثباتی کا نقشہ کھینچتے ہیں۔ جیسے پانی کی سطح پر بلبلا لمحہ بھر کے لیے نمودار ہو کر پھٹ جاتا ہے، بالکل اسی طرح انسان کی عارضی زندگی بھی موت کے ایک جھٹکے سے ختم ہو جاتی ہے۔',
            markingGuide: '1 نمبر حوالہ شاعر و مفہوم، 3 نمبر فکری و فنی تشریح بمعہ محاسن کلام۔'
          }
        ]
      }
    ]
  },
  {
    id: 'pak_studies',
    name: 'Pakistan Studies',
    urduName: 'مطالعہ پاکستان',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 50,
    mcqMarks: 10,
    shortMarks: 24,
    longMarks: 16,
    chapters: [
      {
        id: 'pak-9-ch1',
        number: 1,
        title: 'Ideological Basis of Pakistan',
        urduTitle: 'نظریہ پاکستان کی اساس',
        slos: [
          {
            id: 'pak-9-slo-1',
            code: 'PAK-09-01-01',
            statement: 'Elaborate Two-Nation Theory in the light of Quaid-e-Azam and Allama Iqbal\'s pronouncements.',
            cognitiveLevel: 'U',
            marks: 4,
            sampleQuestion: 'Explain how the Two-Nation Theory served as the bedrock for the creation of Pakistan.',
            sampleAnswer: 'The Two-Nation Theory asserts that Muslims and Hindus are two distinct nations based on religion, culture, social customs, and legal traditions. As Quaid-e-Azam declared: "Hindus and Muslims belong to two different religious philosophies, social customs, and literatures. They neither intermarry nor interdine together, and indeed they belong to two different civilizations."',
            markingGuide: '1 Mark for core definition of Two-Nation Theory, 1.5 Marks for Quaid\'s speech citation, 1.5 Marks for constitutional and cultural justification.'
          }
        ]
      }
    ]
  },
  {
    id: 'islamiat',
    name: 'Islamiat Compulsory',
    urduName: 'اسلامیات لازمی',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 50,
    mcqMarks: 10,
    shortMarks: 24,
    longMarks: 16,
    chapters: [
      {
        id: 'isl-9-ch1',
        number: 1,
        title: 'عقائد و عبادات',
        urduTitle: 'ایمانیات',
        slos: [
          {
            id: 'isl-9-slo-1',
            code: 'ISL-09-01-01',
            statement: 'عقیدہ ختم نبوت اور عقیدہ توحید کے انسانی زندگی پر اثرات۔',
            cognitiveLevel: 'K',
            marks: 3,
            sampleQuestion: 'عقیدہ توحید سے کیا مراد ہے؟ اس کے دو عملی فوائد بیان کریں۔',
            sampleAnswer: 'توحید کا مطلب یہ ہے کہ اللہ تعالی اپنی ذات، صفات اور افعال میں یکتا و بے مثل ہے۔ اس کا کوئی شریک نہیں۔ عملی اثرات: ۱۔ خودداری اور غیرت پیدا ہوتی ہے کہ انسان ماسوائے اللہ کسی کے آگے نہیں جھکتا۔ ۲۔ دل سے مایوسی اور خوف ختم ہو کر توکل کی کیفیت پیدا ہوتی ہے۔',
            markingGuide: '1 نمبر مفہوم، 2 نمبر عملی اثرات۔'
          }
        ]
      }
    ]
  },
  {
    id: 'english',
    name: 'English Compulsory',
    urduName: 'انگریزی',
    grades: ['9', '10', '11', '12'],
    totalBoardMarks: 75,
    mcqMarks: 15,
    shortMarks: 36,
    longMarks: 24,
    chapters: [
      {
        id: 'eng-9-ch1',
        number: 1,
        title: 'Comprehension, Grammar & Formal Writing',
        urduTitle: 'انگریزی قواعد و تحریر',
        slos: [
          {
            id: 'eng-9-slo-1',
            code: 'ENG-09-01-01',
            statement: 'Identify parts of speech, voice, narration, and sentence synthesis in context.',
            cognitiveLevel: 'A',
            marks: 4,
            sampleQuestion: 'Change the narration: The teacher said to the student, "Why have you arrived late today?"',
            sampleAnswer: 'Indirect Speech: The teacher asked the student why he/she had arrived late that day.',
            markingGuide: '1 Mark for reporting verb "asked", 1 Mark for conjunction/word order "why he had", 1 Mark for tense shift to past perfect, 1 Mark for "that day".'
          }
        ]
      }
    ]
  }
];

export const FBISE_GRADES = [
  { id: '9', name: 'SSC-I (Class 9)', group: 'Secondary School Certificate' },
  { id: '10', name: 'SSC-II (Class 10)', group: 'Secondary School Certificate' },
  { id: '11', name: 'HSSC-I (Class 11 / 1st Year)', group: 'Higher Secondary Certificate' },
  { id: '12', name: 'HSSC-II (Class 12 / 2nd Year)', group: 'Higher Secondary Certificate' },
];
