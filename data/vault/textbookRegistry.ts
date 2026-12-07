// Master Campus Textbook Locker & Persistent Curricular Vault for Nova Edu
// Binds prescribed textbooks (e.g. National Book Foundation) per grade and subject once per academic year.
// Complete repository of 45 authentic FBISE prescribed textbooks for Classes 9, 10, 11, and 12.

export interface VaultChapter {
  number: number;
  title: string;
  urduTitle?: string;
  pageRange?: string;
  topics: string[];
  keyFormulas?: { name: string; latex: string; units: string }[];
  keyDefinitions?: { term: string; definition: string }[];
  sampleSLOs?: { code: string; statement: string; level: 'K' | 'U' | 'A' }[];
}

export interface MasterTextbook {
  id: string;
  grade: '9' | '10' | '11' | '12';
  subjectId: string;
  subjectName: string;
  urduSubjectName: string;
  bookTitle: string;
  publisher: string;
  edition: string;
  isMastered: boolean;
  academicYear: string;
  lastIngestedDate: string;
  fileSizeBytes?: number;
  fileSizeFormatted?: string;
  totalPages?: number;
  fileUrl?: string;
  language?: 'English' | 'Urdu' | 'Bilingual';
  category?: 'Textbook' | 'Practical / Experiment' | 'Tafseer / Quran' | 'Supplementary';
  totalChapters: number;
  chapters: VaultChapter[];
}

export const DEFAULT_MASTER_TEXTBOOKS: MasterTextbook[] = [
  {
    "id": "tb-bio-9-eng",
    "grade": "9",
    "subjectId": "biology",
    "subjectName": "Biology",
    "urduSubjectName": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a",
    "bookTitle": "Biology 9th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 16259295,
    "fileSizeFormatted": "15.5 MB",
    "totalPages": 168,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_biology.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 9,
    "chapters": [
      {
        "number": 1,
        "title": "Introduction to Biology",
        "urduTitle": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a \u06a9\u0627 \u062a\u0639\u0627\u0631\u0641",
        "pageRange": "pp. 1-18",
        "topics": [
          "Major Divisions & Branches of Biology",
          "Relationship to Other Sciences",
          "Quran and Biology",
          "Levels of Biological Organization"
        ]
      },
      {
        "number": 2,
        "title": "Solving a Biological Problem",
        "urduTitle": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a\u06cc \u0645\u0633\u0626\u0644\u06c1 \u062d\u0644 \u06a9\u0631\u0646\u0627",
        "pageRange": "pp. 19-30",
        "topics": [
          "Biological Method Steps",
          "Formulation of Hypothesis & Deduction",
          "Malaria - An Example of Biological Study"
        ]
      },
      {
        "number": 3,
        "title": "Biodiversity",
        "urduTitle": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a\u06cc \u062a\u0646\u0648\u0639",
        "pageRange": "pp. 31-48",
        "topics": [
          "Aims & Principles of Classification",
          "History of Classification Systems",
          "Five Kingdom Classification",
          "Binomial Nomenclature",
          "Conservation of Biodiversity in Pakistan"
        ]
      },
      {
        "number": 4,
        "title": "Cells and Tissues",
        "urduTitle": "\u062e\u0644\u06cc\u0627\u062a \u0627\u0648\u0631 \u0628\u0627\u0641\u062a\u06cc\u06ba",
        "pageRange": "pp. 49-84",
        "topics": [
          "Microscopy & Cell Theory",
          "Cell Structure and Functions",
          "Comparison between Plant & Animal Cells",
          "Passage of Molecules into & out of Cells",
          "Plant and Animal Tissues"
        ]
      },
      {
        "number": 5,
        "title": "Cell Cycle",
        "urduTitle": "\u062e\u0644\u0648\u06cc \u062f\u0648\u0631\u0627\u0646\u06cc\u06c1",
        "pageRange": "pp. 85-100",
        "topics": [
          "Interphase Phases (G1, S, G2)",
          "Mitosis Phases & Significance",
          "Meiosis Phases & Crossing Over",
          "Necrosis and Apoptosis"
        ]
      },
      {
        "number": 6,
        "title": "Enzymes",
        "urduTitle": "\u0627\u0646\u0632\u0627\u0626\u0645\u0632",
        "pageRange": "pp. 101-112",
        "topics": [
          "Characteristics of Enzymes",
          "Mechanism of Enzyme Action",
          "Lock & Key vs Induced Fit Model",
          "Factors Affecting Rate of Enzyme Action"
        ]
      },
      {
        "number": 7,
        "title": "Bioenergetics",
        "urduTitle": "\u062d\u06cc\u0627\u062a\u06cc \u062a\u0648\u0627\u0646\u0627\u0626\u06cc",
        "pageRange": "pp. 113-130",
        "topics": [
          "Oxidation-Reduction Reactions & ATP",
          "Photosynthesis - Light & Dark Reactions",
          "Respiration - Aerobic & Anaerobic Glycolysis",
          "Mechanism of Cellular Respiration"
        ]
      },
      {
        "number": 8,
        "title": "Nutrition",
        "urduTitle": "\u063a\u0630\u0627\u0626\u06cc\u062a",
        "pageRange": "pp. 131-152",
        "topics": [
          "Mineral Nutrition in Plants",
          "Components of Human Food",
          "Balanced Diet & Malnutrition",
          "Human Alimentary Canal & Digestion",
          "Liver, Pancreas & Absorption"
        ]
      },
      {
        "number": 9,
        "title": "Transport",
        "urduTitle": "\u0646\u0642\u0644 \u0648 \u062d\u0645\u0644",
        "pageRange": "pp. 153-168",
        "topics": [
          "Transport of Water & Salts in Plants",
          "Transpiration & Cohesion-Tension Theory",
          "Human Circulatory System & Blood Components",
          "Human Heart, Cardiac Cycle & Blood Vessels",
          "Cardiovascular Disorders (Atherosclerosis, Heart Attack)"
        ]
      }
    ]
  },
  {
    "id": "tb-chm-9-eng",
    "grade": "9",
    "subjectId": "chemistry",
    "subjectName": "Chemistry",
    "urduSubjectName": "\u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc",
    "bookTitle": "Chemistry 9th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 23780239,
    "fileSizeFormatted": "22.7 MB",
    "totalPages": 258,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_chemistry.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 8,
    "chapters": [
      {
        "number": 1,
        "title": "Fundamentals of Chemistry",
        "urduTitle": "\u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc \u06a9\u06d2 \u0628\u0646\u06cc\u0627\u062f\u06cc \u0627\u0635\u0648\u0644",
        "pageRange": "pp. 1-32",
        "topics": [
          "Branches of Chemistry",
          "Elements, Compounds & Mixtures",
          "Atomic Number, Mass Number & Relative Atomic Mass",
          "Empirical & Molecular Formula",
          "Mole Concept & Avogadro's Number",
          "Chemical Calculations & Stoichiometry"
        ]
      },
      {
        "number": 2,
        "title": "Structure of Atoms",
        "urduTitle": "\u0627\u06cc\u0679\u0645\u0648\u06ba \u06a9\u06cc \u0633\u0627\u062e\u062a",
        "pageRange": "pp. 33-58",
        "topics": [
          "Rutherford's & Bohr's Atomic Models",
          "Electronic Configuration of First 18 Elements",
          "Isotopes & Applications in Medicine & Energy"
        ]
      },
      {
        "number": 3,
        "title": "Periodic Table and Periodicity of Properties",
        "urduTitle": "\u062f\u0648\u0631\u06cc \u062c\u062f\u0648\u0644 \u0627\u0648\u0631 \u062e\u0635\u0648\u0635\u06cc\u0627\u062a \u06a9\u0627 \u062f\u0648\u0631\u06cc \u067e\u0646",
        "pageRange": "pp. 59-82",
        "topics": [
          "Modern Periodic Law & Periods/Groups",
          "Periodic Trends: Atomic Radius & Shielding Effect",
          "Ionization Energy, Electron Affinity & Electronegativity"
        ]
      },
      {
        "number": 4,
        "title": "Structure of Molecules",
        "urduTitle": "\u0633\u0627\u0644\u0645\u0648\u06ba \u06a9\u06cc \u0633\u0627\u062e\u062a",
        "pageRange": "pp. 83-114",
        "topics": [
          "Chemical Bonding: Duplet & Octet Rule",
          "Ionic, Covalent & Coordinate Covalent Bonds",
          "Metallic Bond & Intermolecular Forces",
          "Hydrogen Bonding & Nature of Bonding Properties"
        ]
      },
      {
        "number": 5,
        "title": "Physical States of Matter",
        "urduTitle": "\u0645\u0627\u062f\u06d2 \u06a9\u06cc \u0637\u0628\u0639\u06cc \u062d\u0627\u0644\u062a\u06cc\u06ba",
        "pageRange": "pp. 115-148",
        "topics": [
          "Gaseous State: Boyle's Law & Charles's Law",
          "Liquid State: Evaporation, Vapor Pressure & Boiling Point",
          "Solid State: Amorphous & Crystalline Solids",
          "Allotropy and Dynamic Equilibrium"
        ]
      },
      {
        "number": 6,
        "title": "Solutions",
        "urduTitle": "\u0645\u062d\u0644\u0648\u0644",
        "pageRange": "pp. 149-182",
        "topics": [
          "Types of Solutions & Saturated/Unsaturated",
          "Concentration Units: Molarity & Percentage",
          "Solubility and Factors Affecting It",
          "Colloids and Suspensions vs True Solutions"
        ]
      },
      {
        "number": 7,
        "title": "Electrochemistry",
        "urduTitle": "\u0628\u0631\u0642\u06cc \u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc",
        "pageRange": "pp. 183-220",
        "topics": [
          "Oxidation & Reduction in terms of Electron Loss/Gain",
          "Oxidation Number Rules & Balancing",
          "Electrolytes & Electrolytic Cells",
          "Galvanic (Daniel) Cell & Fuel Cells",
          "Corrosion and Its Prevention (Cathodic Protection, Galvanizing)"
        ]
      },
      {
        "number": 8,
        "title": "Chemical Reactivity",
        "urduTitle": "\u06a9\u06cc\u0645\u06cc\u0627\u0626\u06cc \u0639\u0645\u0644 \u0627\u0646\u06af\u06cc\u0632\u06cc",
        "pageRange": "pp. 221-258",
        "topics": [
          "Metals: Electropositive Character & Trends",
          "Comparison of Reactivity of Alkali & Alkaline Earth Metals",
          "Inertness of Noble Metals (Silver, Gold, Platinum)",
          "Non-metals: Electronegative Character & Halogen Reactivity"
        ]
      }
    ]
  },
  {
    "id": "tb-cs-9-eng",
    "grade": "9",
    "subjectId": "computer_science",
    "subjectName": "Computer Science",
    "urduSubjectName": "\u06a9\u0645\u067e\u06cc\u0648\u0679\u0631 \u0633\u0627\u0626\u0646\u0633",
    "bookTitle": "Computer Science 9th - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 20862935,
    "fileSizeFormatted": "19.9 MB",
    "totalPages": 194,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_computer-science.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 6,
    "chapters": [
      {
        "number": 1,
        "title": "Fundamentals of Computer",
        "urduTitle": "\u06a9\u0645\u067e\u06cc\u0648\u0679\u0631 \u06a9\u06cc \u0628\u0646\u06cc\u0627\u062f\u06cc \u0628\u0627\u062a\u06cc\u06ba",
        "pageRange": "pp. 1-38",
        "topics": [
          "Generations of Computers",
          "Classification: Super, Mainframe, Mini & Micro",
          "Hardware Architecture: CPU, Memory, Buses",
          "Software: System, Application & Firmware"
        ]
      },
      {
        "number": 2,
        "title": "Fundamentals of Operating System",
        "urduTitle": "\u0622\u067e\u0631\u06cc\u0679\u0646\u06af \u0633\u0633\u0679\u0645 \u06a9\u06d2 \u0628\u0646\u06cc\u0627\u062f\u06cc \u0627\u0635\u0648\u0644",
        "pageRange": "pp. 39-72",
        "topics": [
          "Functions of OS & Memory Management",
          "Types: Batch, Time-sharing, Real-time, Distributed",
          "GUI vs Command-Line Interface (Windows vs Linux)"
        ]
      },
      {
        "number": 3,
        "title": "Office Automation",
        "urduTitle": "\u062f\u0641\u062a\u0631\u06cc \u062e\u0648\u062f\u06a9\u0627\u0631\u06cc\u062a",
        "pageRange": "pp. 73-108",
        "topics": [
          "Word Processing: Formatting, Tables, Mail Merge",
          "Spreadsheets: Formulas, Functions, Charts",
          "Presentation Tools & Digital Document Standards"
        ]
      },
      {
        "number": 4,
        "title": "Data Communication & Computer Networks",
        "urduTitle": "\u0688\u06cc\u0679\u0627 \u0645\u0648\u0627\u0635\u0644\u0627\u062a \u0627\u0648\u0631 \u0646\u06cc\u0679 \u0648\u0631\u06a9\u0633",
        "pageRange": "pp. 109-146",
        "topics": [
          "Components of Data Communication",
          "Transmission Media: Guided (Twisted Pair, Coaxial, Fiber) vs Unguided",
          "Network Topologies: Bus, Star, Ring, Mesh",
          "Network Models: OSI 7-Layer & TCP/IP"
        ]
      },
      {
        "number": 5,
        "title": "Computer Security and Ethics",
        "urduTitle": "\u06a9\u0645\u067e\u06cc\u0648\u0679\u0631 \u0633\u06cc\u06a9\u06cc\u0648\u0631\u0679\u06cc \u0627\u0648\u0631 \u0627\u062e\u0644\u0627\u0642\u06cc\u0627\u062a",
        "pageRange": "pp. 147-172",
        "topics": [
          "Malware: Viruses, Worms, Trojan Horses, Spyware",
          "Cyber Crimes, Hacking & Phishing",
          "Data Protection, Encryption & Ethical Guidelines"
        ]
      },
      {
        "number": 6,
        "title": "Web Development Basics",
        "urduTitle": "\u0648\u06cc\u0628 \u0688\u0648\u06cc\u0644\u067e\u0645\u0646\u0679 \u06a9\u06cc \u0628\u0646\u06cc\u0627\u062f\u06cc \u0628\u0627\u062a\u06cc\u06ba",
        "pageRange": "pp. 173-194",
        "topics": [
          "Introduction to HTML & Structure of Web Pages",
          "Basic Tags: Headings, Paragraphs, Links, Images, Tables",
          "Styling with CSS Overview"
        ]
      }
    ]
  },
  {
    "id": "tb-eng-9-eng",
    "grade": "9",
    "subjectId": "english",
    "subjectName": "English",
    "urduSubjectName": "\u0627\u0646\u06af\u0631\u06cc\u0632\u06cc \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "English Compulsory 9th - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 16069159,
    "fileSizeFormatted": "15.3 MB",
    "totalPages": 168,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_english.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 12,
    "chapters": [
      {
        "number": 1,
        "title": "The Saviour of Mankind",
        "urduTitle": "\u0627\u0646\u0633\u0627\u0646\u06cc\u062a \u06a9\u06d2 \u0646\u062c\u0627\u062a \u062f\u06c1\u0646\u062f\u06c1",
        "pageRange": "pp. 1-14",
        "topics": [
          "Reading Comprehension & Vocabulary",
          "Adjectives & Degrees of Comparison",
          "Summary Writing"
        ]
      },
      {
        "number": 2,
        "title": "Patriotism",
        "urduTitle": "\u062d\u0628 \u0627\u0644\u0648\u0637\u0646\u06cc",
        "pageRange": "pp. 15-26",
        "topics": [
          "Modal Verbs & Punctuation",
          "Writing an Expository Essay on National Duty"
        ]
      },
      {
        "number": 3,
        "title": "Media and Its Impact",
        "urduTitle": "\u0645\u06cc\u0688\u06cc\u0627 \u0627\u0648\u0631 \u0627\u0633 \u06a9\u06d2 \u0627\u062b\u0631\u0627\u062a",
        "pageRange": "pp. 27-38",
        "topics": [
          "Active and Passive Voice Transformation",
          "Pronoun-Antecedent Agreement"
        ]
      },
      {
        "number": 4,
        "title": "Hazrat Asma (R.A)",
        "urduTitle": "\u062d\u0636\u0631\u062a \u0627\u0633\u0645\u0627\u0621 \u0631\u0636\u06cc \u0627\u0644\u0644\u06c1 \u0639\u0646\u06c1\u0627",
        "pageRange": "pp. 39-50",
        "topics": [
          "Abstract Nouns & Prepositional Phrases",
          "Character Sketch & Biography Writing"
        ]
      },
      {
        "number": 5,
        "title": "Daffodils (Poem)",
        "urduTitle": "\u0646\u0631\u06af\u0633 \u06a9\u06d2 \u067e\u06be\u0648\u0644",
        "pageRange": "pp. 51-60",
        "topics": [
          "Poetic Devices: Simile, Metaphor, Personification, Imagery",
          "Paraphrasing & Stanza Analysis"
        ]
      },
      {
        "number": 6,
        "title": "The Quaid's Vision and Pakistan",
        "urduTitle": "\u0642\u0627\u0626\u062f\u0627\u0639\u0638\u0645 \u06a9\u0627 \u0648\u0698\u0646 \u0627\u0648\u0631 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646",
        "pageRange": "pp. 61-74",
        "topics": [
          "Adverb Clauses & Conjunctions",
          "Speech Writing & Persuasive Essay"
        ]
      },
      {
        "number": 7,
        "title": "Sultan Ahmad Mosque",
        "urduTitle": "\u0633\u0644\u0637\u0627\u0646 \u0627\u062d\u0645\u062f \u0645\u0633\u062c\u062f (\u0646\u06cc\u0644\u06cc \u0645\u0633\u062c\u062f)",
        "pageRange": "pp. 75-88",
        "topics": [
          "Architectural Vocabulary & Descriptive Writing",
          "Degrees of Adverbs"
        ]
      },
      {
        "number": 8,
        "title": "Stopping by Woods on a Snowy Evening (Poem)",
        "urduTitle": "\u0628\u0631\u0641\u0628\u0627\u0631\u06cc \u0645\u06cc\u06ba \u062c\u0646\u06af\u0644 \u06a9\u0627 \u0645\u0646\u0638\u0631",
        "pageRange": "pp. 89-98",
        "topics": [
          "Alliteration, Rhyme Scheme & Theme Analysis",
          "Summary and Appreciation"
        ]
      },
      {
        "number": 9,
        "title": "All is not Lost",
        "urduTitle": "\u0633\u0628 \u06a9\u0686\u06be \u0646\u06c1\u06cc\u06ba \u06a9\u06be\u0648\u06cc\u0627",
        "pageRange": "pp. 99-112",
        "topics": [
          "Direct and Indirect Speech",
          "Narrative Account Writing"
        ]
      },
      {
        "number": 10,
        "title": "Drug Addiction",
        "urduTitle": "\u0645\u0646\u0634\u06cc\u0627\u062a \u06a9\u06cc \u0644\u0639\u0646\u062a",
        "pageRange": "pp. 113-126",
        "topics": [
          "Cause and Effect Essays",
          "Conditionals (Type I, II, III)"
        ]
      },
      {
        "number": 11,
        "title": "Noise in the Environment",
        "urduTitle": "\u0645\u0627\u062d\u0648\u0644\u06cc\u0627\u062a\u06cc \u0634\u0648\u0631",
        "pageRange": "pp. 127-142",
        "topics": [
          "Transitional Devices & Formal Letters to Editor"
        ]
      },
      {
        "number": 12,
        "title": "Three Days to See",
        "urduTitle": "\u062f\u06cc\u06a9\u06be\u0646\u06d2 \u06a9\u06d2 \u062a\u06cc\u0646 \u062f\u0646",
        "pageRange": "pp. 143-168",
        "topics": [
          "Reflective Essays & Philosophical Comprehension",
          "Compound and Complex Sentences"
        ]
      }
    ]
  },
  {
    "id": "tb-isl-9-ur",
    "grade": "9",
    "subjectId": "islamiat",
    "subjectName": "Islamiat",
    "urduSubjectName": "\u0627\u0633\u0644\u0627\u0645\u06cc\u0627\u062a \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "Islamiat Compulsory 9th - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 17408726,
    "fileSizeFormatted": "16.6 MB",
    "totalPages": 116,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_islamiat.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 4,
    "chapters": [
      {
        "number": 1,
        "title": "Surah Al-Anfal (Verses 1-75)",
        "urduTitle": "\u0633\u0648\u0631\u06c3 \u0627\u0644\u0627\u0646\u0641\u0627\u0644 (\u0622\u06cc\u0627\u062a 1 \u062a\u0627 75)",
        "pageRange": "pp. 1-45",
        "topics": [
          "Tafseer & Translation of Surah Al-Anfal",
          "Battle of Badr Events & Divine Assistance",
          "Spoils of War & Taqwa Guidelines"
        ]
      },
      {
        "number": 2,
        "title": "Selected Ahadith-e-Nabawi (1-10)",
        "urduTitle": "\u0645\u0646\u062a\u062e\u0628 \u0627\u062d\u0627\u062f\u06cc\u062b \u0646\u0628\u0648\u06cc (1 \u062a\u0627 10)",
        "pageRange": "pp. 46-68",
        "topics": [
          "Hadith Text, Word Meanings & Translation",
          "Practical Application in Daily Life",
          "Islamic Ethics & Brotherhood"
        ]
      },
      {
        "number": 3,
        "title": "Subjective Study: Quran & Sunnah",
        "urduTitle": "\u0645\u0648\u0636\u0648\u0639\u0627\u062a\u06cc \u0645\u0637\u0627\u0644\u0639\u06c1: \u0642\u0631\u0622\u0646 \u0645\u062c\u06cc\u062f \u0627\u0648\u0631 \u0633\u0646\u062a \u0646\u0628\u0648\u06cc",
        "pageRange": "pp. 69-92",
        "topics": [
          "Compilation and Protection of Holy Quran",
          "Status of Sunnah in Islamic Shariah",
          "Faith (Tauheed, Risalat, Akhirat)"
        ]
      },
      {
        "number": 4,
        "title": "Islamic Morals & Society",
        "urduTitle": "\u0627\u062e\u0644\u0627\u0642 \u0648 \u0622\u062f\u0627\u0628 \u0627\u0648\u0631 \u0627\u0633\u0644\u0627\u0645\u06cc \u0645\u0639\u0627\u0634\u0631\u06c1",
        "pageRange": "pp. 93-116",
        "topics": [
          "Truthfulness, Honesty & Fulfilling Promises",
          "Respect for Parents and Teachers",
          "Rights of Neighbors & Civic Duties"
        ]
      }
    ]
  },
  {
    "id": "tb-mat-9-eng",
    "grade": "9",
    "subjectId": "mathematics",
    "subjectName": "Mathematics",
    "urduSubjectName": "\u0631\u06cc\u0627\u0636\u06cc",
    "bookTitle": "Mathematics 9th (Science) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 23904132,
    "fileSizeFormatted": "22.8 MB",
    "totalPages": 292,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_mathematics.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 17,
    "chapters": [
      {
        "number": 1,
        "title": "Matrices and Determinants",
        "urduTitle": "\u0642\u0627\u0644\u0628 \u0627\u0648\u0631 \u0645\u0642\u0637\u0639",
        "pageRange": "pp. 1-28",
        "topics": [
          "Types of Matrices",
          "Addition, Subtraction & Multiplication of Matrices",
          "Determinant & Adjoint of 2x2 Matrix",
          "Matrix Inversion & Cramer's Rule"
        ]
      },
      {
        "number": 2,
        "title": "Real and Complex Numbers",
        "urduTitle": "\u062d\u0642\u06cc\u0642\u06cc \u0627\u0648\u0631 \u063a\u06cc\u0631 \u062d\u0642\u06cc\u0642\u06cc \u0627\u0639\u062f\u0627\u062f",
        "pageRange": "pp. 29-52",
        "topics": [
          "Properties of Real Numbers",
          "Radicals and Radicands",
          "Laws of Exponents",
          "Complex Numbers: Real and Imaginary Parts"
        ]
      },
      {
        "number": 3,
        "title": "Logarithms",
        "urduTitle": "\u0644\u0648\u06af\u0627\u0631\u062a\u06be\u0645",
        "pageRange": "pp. 53-74",
        "topics": [
          "Scientific Notation & Common Logarithm",
          "Characteristic & Mantissa",
          "Laws of Logarithms",
          "Calculations with Log Tables"
        ]
      },
      {
        "number": 4,
        "title": "Algebraic Expressions & Formulas",
        "urduTitle": "\u0627\u0644\u062c\u0628\u0631\u0627\u0626\u06cc \u062c\u0645\u0644\u06d2 \u0627\u0648\u0631 \u06a9\u0644\u06cc\u0627\u062a",
        "pageRange": "pp. 75-104",
        "topics": [
          "Algebraic Expressions & Rational Expressions",
          "Standard Algebraic Formulas",
          "Surds and their Conjugates"
        ]
      },
      {
        "number": 5,
        "title": "Factorization",
        "urduTitle": "\u0627\u062c\u0632\u0627\u0626\u06d2 \u0636\u0631\u0628\u06cc",
        "pageRange": "pp. 105-122",
        "topics": [
          "Factorization Techniques",
          "Remainder and Factor Theorems",
          "Cubic Polynomial Factorization"
        ]
      },
      {
        "number": 6,
        "title": "Algebraic Manipulation",
        "urduTitle": "\u0627\u0644\u062c\u0628\u0631\u0627\u0626\u06cc \u0645\u06cc\u0646\u06cc\u067e\u0648\u0644\u06cc\u0634\u0646",
        "pageRange": "pp. 123-140",
        "topics": [
          "HCF and LCM by Factorization & Division",
          "Square Root of Algebraic Expressions"
        ]
      },
      {
        "number": 7,
        "title": "Linear Equations and Inequalities",
        "urduTitle": "\u06cc\u06a9 \u062f\u0631\u062c\u06cc \u0645\u0633\u0627\u0648\u0627\u062a \u0627\u0648\u0631 \u063a\u06cc\u0631 \u0645\u0633\u0627\u0648\u0627\u062a",
        "pageRange": "pp. 141-158",
        "topics": [
          "Linear Equations with Absolute Values",
          "Linear Inequalities and Solution Sets"
        ]
      },
      {
        "number": 8,
        "title": "Linear Graphs & their Applications",
        "urduTitle": "\u062e\u0637\u06cc \u06af\u0631\u0627\u0641 \u0627\u0648\u0631 \u0627\u0646 \u06a9\u06d2 \u0627\u0637\u0644\u0627\u0642\u0627\u062a",
        "pageRange": "pp. 159-178",
        "topics": [
          "Cartesian Plane & Coordinates",
          "Graphing Linear Equations",
          "Conversion Graphs"
        ]
      },
      {
        "number": 9,
        "title": "Introduction to Coordinate Geometry",
        "urduTitle": "\u0645\u062d\u062f\u062f \u062c\u06cc\u0648\u0645\u06cc\u0679\u0631\u06cc \u06a9\u0627 \u062a\u0639\u0627\u0631\u0641",
        "pageRange": "pp. 179-196",
        "topics": [
          "Distance Formula between Two Points",
          "Collinear Points",
          "Midpoint Formula"
        ]
      },
      {
        "number": 10,
        "title": "Congruent Triangles",
        "urduTitle": "\u0645\u062a\u0645\u0627\u062b\u0644 \u0645\u062b\u0644\u062b\u06cc\u06ba",
        "pageRange": "pp. 197-210",
        "topics": [
          "Congruence Postulates (SSS, SAS, ASA, RHS)",
          "Theorems on Congruence"
        ]
      },
      {
        "number": 11,
        "title": "Parallelograms and Triangles",
        "urduTitle": "\u0645\u062a\u0648\u0627\u0632\u06cc \u0627\u0644\u0627\u0636\u0644\u0627\u0639 \u0627\u0648\u0631 \u0645\u062b\u0644\u062b\u06cc\u06ba",
        "pageRange": "pp. 211-224",
        "topics": [
          "Properties of Parallelograms",
          "Theorems on Medians and Angles"
        ]
      },
      {
        "number": 12,
        "title": "Line Bisectors and Angle Bisectors",
        "urduTitle": "\u0642\u0637\u0639 \u062e\u0637 \u06a9\u06d2 \u0646\u0627\u0635\u0641 \u0627\u0648\u0631 \u0632\u0627\u0648\u06cc\u06d2 \u06a9\u06d2 \u0646\u0627\u0635\u0641",
        "pageRange": "pp. 225-236",
        "topics": [
          "Right Bisector Theorem & Converse",
          "Angle Bisector Theorem & Applications"
        ]
      },
      {
        "number": 13,
        "title": "Sides and Angles of a Triangle",
        "urduTitle": "\u0645\u062b\u0644\u062b \u06a9\u06d2 \u0627\u0636\u0644\u0627\u0639 \u0627\u0648\u0631 \u0632\u0627\u0648\u06cc\u06d2",
        "pageRange": "pp. 237-246",
        "topics": [
          "Triangle Inequality Theorems",
          "Relationship between Sides and Opposite Angles"
        ]
      },
      {
        "number": 14,
        "title": "Ratio and Proportion",
        "urduTitle": "\u0646\u0633\u0628\u062a \u0627\u0648\u0631 \u062a\u0646\u0627\u0633\u0628",
        "pageRange": "pp. 247-258",
        "topics": [
          "Similar Triangles",
          "Theorems on Proportionality in Triangles"
        ]
      },
      {
        "number": 15,
        "title": "Pythagoras' Theorem",
        "urduTitle": "\u0645\u0633\u0626\u0644\u06c1 \u0641\u06cc\u062b\u0627\u063a\u0648\u0631\u062b",
        "pageRange": "pp. 259-268",
        "topics": [
          "Pythagoras Theorem Proof & Applications",
          "Converse of Pythagoras Theorem"
        ]
      },
      {
        "number": 16,
        "title": "Theorems Related with Area",
        "urduTitle": "\u0631\u0642\u0628\u06d2 \u0633\u06d2 \u0645\u062a\u0639\u0644\u0642 \u0645\u0633\u0627\u0626\u0644",
        "pageRange": "pp. 269-278",
        "topics": [
          "Parallelograms on Same Base & Between Same Parallels",
          "Triangles of Equal Areas"
        ]
      },
      {
        "number": 17,
        "title": "Practical Geometry - Triangles",
        "urduTitle": "\u0639\u0645\u0644\u06cc \u062c\u06cc\u0648\u0645\u06cc\u0679\u0631\u06cc - \u0645\u062b\u0644\u062b\u06cc\u06ba",
        "pageRange": "pp. 279-292",
        "topics": [
          "Construction of Triangles",
          "Altitudes, Medians and Angle Bisectors of Triangles"
        ]
      }
    ]
  },
  {
    "id": "tb-pak-9-eng",
    "grade": "9",
    "subjectId": "pak_studies",
    "subjectName": "Pakistan Studies",
    "urduSubjectName": "\u0645\u0637\u0627\u0644\u0639\u06c1 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646",
    "bookTitle": "Pakistan Studies 9th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 15195300,
    "fileSizeFormatted": "14.5 MB",
    "totalPages": 158,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_pakistan-studies.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 4,
    "chapters": [
      {
        "number": 1,
        "title": "Ideological Basis of Pakistan",
        "urduTitle": "\u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u06cc \u0646\u0638\u0631\u06cc\u0627\u062a\u06cc \u0627\u0633\u0627\u0633",
        "pageRange": "pp. 1-28",
        "topics": [
          "Definition & Significance of Ideology",
          "Two-Nation Theory and Origins",
          "Allama Iqbal's & Quaid-e-Azam's Statements on Ideology"
        ]
      },
      {
        "number": 2,
        "title": "Making of Pakistan",
        "urduTitle": "\u062a\u062d\u0631\u06cc\u06a9 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u0627\u0648\u0631 \u0642\u06cc\u0627\u0645 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646",
        "pageRange": "pp. 29-76",
        "topics": [
          "Pakistan Movement 1940-1947",
          "Lahore Resolution 1940 & Cripps Mission",
          "Cabinet Mission Plan 1946 & 3rd June Plan",
          "Early Problems of Pakistan & Quaid-e-Azam's Role as Governor General"
        ]
      },
      {
        "number": 3,
        "title": "Land and Environment",
        "urduTitle": "\u0632\u0645\u06cc\u0646 \u0627\u0648\u0631 \u0645\u0627\u062d\u0648\u0644",
        "pageRange": "pp. 77-124",
        "topics": [
          "Location and Geo-strategic Importance of Pakistan",
          "Physical Features: Mountains, Plateaus, Plains & Deserts",
          "Climatic Regions & Natural Vegetation",
          "Environmental Hazards & Conservation"
        ]
      },
      {
        "number": 4,
        "title": "History of Pakistan (Part-I 1947-1971)",
        "urduTitle": "\u062a\u0627\u0631\u06cc\u062e \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 (1947 \u062a\u0627 1971)",
        "pageRange": "pp. 125-158",
        "topics": [
          "Constitutional History (1956 & 1962 Constitutions)",
          "Ayub Khan Era & Economic Reforms",
          "1965 War and Tashkent Declaration",
          "Events of 1971 & Separation of East Pakistan"
        ]
      }
    ]
  },
  {
    "id": "tb-phy-9-eng",
    "grade": "9",
    "subjectId": "physics",
    "subjectName": "Physics",
    "urduSubjectName": "\u0637\u0628\u06cc\u0639\u06cc\u0627\u062a",
    "bookTitle": "Physics 9th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 20451481,
    "fileSizeFormatted": "19.5 MB",
    "totalPages": 221,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_physics.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 9,
    "chapters": [
      {
        "number": 1,
        "title": "Physical Quantities & Measurement",
        "urduTitle": "\u0637\u0628\u06cc\u0639\u06cc \u0645\u0642\u062f\u0627\u0631\u06cc\u06ba \u0627\u0648\u0631 \u067e\u06cc\u0645\u0627\u0626\u0634",
        "pageRange": "pp. 1-26",
        "topics": [
          "Introduction to Physics",
          "Base & Derived Units",
          "SI Prefixes & Scientific Notation",
          "Vernier Caliper & Screw Gauge",
          "Significant Figures"
        ]
      },
      {
        "number": 2,
        "title": "Kinematics",
        "urduTitle": "\u062d\u0631\u06a9\u06cc\u0627\u062a",
        "pageRange": "pp. 27-56",
        "topics": [
          "Rest & Motion",
          "Types of Motion",
          "Scalars & Vectors",
          "Speed, Velocity & Acceleration",
          "Equations of Motion",
          "Free Fall Gravitational Motion"
        ]
      },
      {
        "number": 3,
        "title": "Dynamics",
        "urduTitle": "\u062d\u0631\u06a9\u06cc \u0637\u0627\u0642\u062a \u0627\u0648\u0631 \u0642\u0648\u0627\u0646\u06cc\u0646 \u062d\u0631\u06a9\u062a",
        "pageRange": "pp. 57-86",
        "topics": [
          "Force, Inertia & Momentum",
          "Newton Three Laws of Motion",
          "Mass & Weight",
          "Law of Conservation of Momentum",
          "Friction & Circular Motion"
        ]
      },
      {
        "number": 4,
        "title": "Turning Effect of Forces",
        "urduTitle": "\u0642\u0648\u062a\u0648\u06ba \u06a9\u0627 \u06af\u06be\u0645\u0627\u0624 \u0627\u062b\u0631",
        "pageRange": "pp. 87-112",
        "topics": [
          "Like & Unlike Parallel Forces",
          "Torque / Moment of a Force",
          "Principle of Moments",
          "Centre of Mass & Gravity",
          "Equilibrium States & Conditions"
        ]
      },
      {
        "number": 5,
        "title": "Gravitation",
        "urduTitle": "\u06a9\u0634\u0634 \u062b\u0642\u0644",
        "pageRange": "pp. 113-134",
        "topics": [
          "Law of Universal Gravitation",
          "Mass of Earth Calculation",
          "Variation of g with Altitude",
          "Artificial Satellites & Orbital Velocity"
        ]
      },
      {
        "number": 6,
        "title": "Work and Energy",
        "urduTitle": "\u06a9\u0627\u0645 \u0627\u0648\u0631 \u062a\u0648\u0627\u0646\u0627\u0626\u06cc",
        "pageRange": "pp. 135-160",
        "topics": [
          "Work Definition & Units",
          "Kinetic & Potential Energy",
          "Forms of Energy & Conservation",
          "Efficiency & Power"
        ]
      },
      {
        "number": 7,
        "title": "Properties of Matter",
        "urduTitle": "\u0645\u0627\u062f\u06d2 \u06a9\u06cc \u062e\u0635\u0648\u0635\u06cc\u0627\u062a",
        "pageRange": "pp. 161-188",
        "topics": [
          "Kinetic Molecular Theory",
          "Density & Pressure in Liquids",
          "Atmospheric Pressure & Barometer",
          "Archimedes Principle & Floatation",
          "Elasticity & Hooke Law"
        ]
      },
      {
        "number": 8,
        "title": "Thermal Properties of Matter",
        "urduTitle": "\u0645\u0627\u062f\u06d2 \u06a9\u06cc \u062d\u0631\u0627\u0631\u062a\u06cc \u062e\u0635\u0648\u0635\u06cc\u0627\u062a",
        "pageRange": "pp. 189-210",
        "topics": [
          "Temperature & Heat",
          "Specific Heat Capacity",
          "Latent Heat of Fusion & Vaporization",
          "Evaporation & Thermal Expansion"
        ]
      },
      {
        "number": 9,
        "title": "Transfer of Heat",
        "urduTitle": "\u062d\u0631\u0627\u0631\u062a \u06a9\u0627 \u062a\u0628\u0627\u062f\u0644\u06c1",
        "pageRange": "pp. 211-221",
        "topics": [
          "Conduction, Convection & Radiation",
          "Thermal Conductivity",
          "Greenhouse Effect & Global Warming"
        ]
      }
    ]
  },
  {
    "id": "tb-urd-9-ur",
    "grade": "9",
    "subjectId": "urdu",
    "subjectName": "Urdu",
    "urduSubjectName": "\u0627\u0631\u062f\u0648 \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "Urdu Lazmi 9th - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 10490485,
    "fileSizeFormatted": "10.0 MB",
    "totalPages": 130,
    "fileUrl": "/fbise_books/Class_09/Access Book & Notes_urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 12,
    "chapters": [
      {
        "number": 1,
        "title": "Hijrat-e-Nabawi (S.A.W) - Maulana Shibli Nomani",
        "urduTitle": "\u06c1\u062c\u0631\u062a \u0646\u0628\u0648\u06cc \ufdfa - \u0645\u0648\u0644\u0627\u0646\u0627 \u0634\u0628\u0644\u06cc \u0646\u0639\u0645\u0627\u0646\u06cc",
        "pageRange": "pp. 1-12",
        "topics": [
          "\u0633\u06cc\u0627\u0642 \u0648 \u0633\u0628\u0627\u0642\u060c \u062e\u0644\u0627\u0635\u06c1 \u0627\u0648\u0631 \u0633\u0648\u0627\u0644\u0627\u062a \u06a9\u06d2 \u062c\u0648\u0627\u0628\u0627\u062a"
        ]
      },
      {
        "number": 2,
        "title": "Mirza Ghalib ke Akhlaq-o-Khasail - Maulana Altaf Hussain Hali",
        "urduTitle": "\u0645\u0631\u0632\u0627 \u063a\u0627\u0644\u0628 \u06a9\u06d2 \u0627\u062e\u0644\u0627\u0642 \u0648 \u062e\u0635\u0627\u0626\u0644 - \u0645\u0648\u0644\u0627\u0646\u0627 \u0627\u0644\u0637\u0627\u0641 \u062d\u0633\u06cc\u0646 \u062d\u0627\u0644\u06cc",
        "pageRange": "pp. 13-24",
        "topics": [
          "\u0633\u06cc\u0631\u062a \u0646\u06af\u0627\u0631\u06cc\u060c \u0627\u0633\u0644\u0648\u0628 \u0627\u0648\u0631 \u062a\u0634\u0631\u06cc\u062d"
        ]
      },
      {
        "number": 3,
        "title": "Kahili - Sir Syed Ahmad Khan",
        "urduTitle": "\u06a9\u0627\u06c1\u0644\u06cc - \u0633\u0631 \u0633\u06cc\u062f \u0627\u062d\u0645\u062f \u062e\u0627\u0646",
        "pageRange": "pp. 25-34",
        "topics": [
          "\u0645\u0636\u0645\u0648\u0646 \u0646\u06af\u0627\u0631\u06cc\u060c \u0642\u0648\u0645\u06cc \u0627\u0635\u0644\u0627\u062d \u0627\u0648\u0631 \u0641\u06a9\u0631\u06cc \u062a\u062c\u0632\u06cc\u06c1"
        ]
      },
      {
        "number": 4,
        "title": "Sha'iron ke Lateefay - Maulana Muhammad Hussain Azad",
        "urduTitle": "\u0634\u0627\u0639\u0631\u0648\u06ba \u06a9\u06d2 \u0644\u0637\u06cc\u0641\u06d2 - \u0645\u0648\u0644\u0627\u0646\u0627 \u0645\u062d\u0645\u062f \u062d\u0633\u06cc\u0646 \u0622\u0632\u0627\u062f",
        "pageRange": "pp. 35-46",
        "topics": [
          "\u0637\u0646\u0632 \u0648 \u0645\u0632\u0627\u062d \u0627\u0648\u0631 \u0627\u062f\u0628\u06cc \u0644\u0637\u0627\u0626\u0641"
        ]
      },
      {
        "number": 5,
        "title": "Nasooh aur Saleem ki Guftagu - Deputy Nazeer Ahmad",
        "urduTitle": "\u0646\u0635\u0648\u062d \u0627\u0648\u0631 \u0633\u0644\u06cc\u0645 \u06a9\u06cc \u06af\u0641\u062a\u06af\u0648 - \u0688\u067e\u0679\u06cc \u0646\u0630\u06cc\u0631 \u0627\u062d\u0645\u062f",
        "pageRange": "pp. 47-58",
        "topics": [
          "\u0646\u0627\u0648\u0644 \u06a9\u0627 \u062a\u0639\u0627\u0631\u0641\u060c \u0645\u06a9\u0627\u0644\u0645\u06c1 \u0646\u06af\u0627\u0631\u06cc \u0627\u0648\u0631 \u062a\u0631\u0628\u06cc\u062a \u0627\u0648\u0644\u0627\u062f"
        ]
      },
      {
        "number": 6,
        "title": "Panchayat - Munshi Premchand",
        "urduTitle": "\u067e\u0646\u0686\u0627\u06cc\u062a - \u0645\u0646\u0634\u06cc \u067e\u0631\u06cc\u0645 \u0686\u0646\u062f",
        "pageRange": "pp. 59-72",
        "topics": [
          "\u0627\u0641\u0633\u0627\u0646\u06c1 \u0646\u06af\u0627\u0631\u06cc\u060c \u06a9\u0631\u062f\u0627\u0631 \u0646\u06af\u0627\u0631\u06cc \u0627\u0648\u0631 \u062f\u06cc\u06c1\u0627\u062a\u06cc \u0632\u0646\u062f\u06af\u06cc"
        ]
      },
      {
        "number": 7,
        "title": "Aram-o-Sukoon - Imtiaz Ali Taj",
        "urduTitle": "\u0622\u0631\u0627\u0645 \u0648 \u0633\u06a9\u0648\u0646 - \u0627\u0645\u062a\u06cc\u0627\u0632 \u0639\u0644\u06cc \u062a\u0627\u062c",
        "pageRange": "pp. 73-84",
        "topics": [
          "\u0688\u0631\u0627\u0645\u0627 \u0646\u06af\u0627\u0631\u06cc \u0627\u0648\u0631 \u0631\u0648\u0632\u0645\u0631\u06c1 \u0632\u0646\u062f\u06af\u06cc \u06a9\u06d2 \u0645\u0633\u0627\u0626\u0644"
        ]
      },
      {
        "number": 8,
        "title": "Hamd - Khwaja Altaf Hussain Hali",
        "urduTitle": "\u062d\u0645\u062f - \u062e\u0648\u0627\u062c\u06c1 \u0627\u0644\u0637\u0627\u0641 \u062d\u0633\u06cc\u0646 \u062d\u0627\u0644\u06cc",
        "pageRange": "pp. 85-92",
        "topics": [
          "\u0627\u0634\u0639\u0627\u0631 \u06a9\u06cc \u062a\u0634\u0631\u06cc\u062d\u060c \u0645\u0641\u06c1\u0648\u0645 \u0627\u0648\u0631 \u0645\u062d\u0627\u0633\u0646"
        ]
      },
      {
        "number": 9,
        "title": "Naat - Ameer Meenai",
        "urduTitle": "\u0646\u0639\u062a - \u0627\u0645\u06cc\u0631 \u0645\u06cc\u0646\u0627\u0626\u06cc",
        "pageRange": "pp. 93-100",
        "topics": [
          "\u0646\u0639\u062a \u06a9\u06d2 \u0627\u0634\u0639\u0627\u0631 \u06a9\u06cc \u062a\u0634\u0631\u06cc\u062d \u0627\u0648\u0631 \u0639\u0634\u0642 \u0631\u0633\u0648\u0644 \ufdfa"
        ]
      },
      {
        "number": 10,
        "title": "Barsat ki Baharein - Nazeer Akbarabadi",
        "urduTitle": "\u0628\u0631\u0633\u0627\u062a \u06a9\u06cc \u0628\u06c1\u0627\u0631\u06cc\u06ba - \u0646\u0638\u06cc\u0631 \u0627\u06a9\u0628\u0631 \u0622\u0628\u0627\u062f\u06cc",
        "pageRange": "pp. 101-110",
        "topics": [
          "\u0639\u0648\u0627\u0645\u06cc \u0634\u0627\u0639\u0631\u06cc \u0627\u0648\u0631 \u0645\u0646\u0638\u0631 \u0646\u06af\u0627\u0631\u06cc"
        ]
      },
      {
        "number": 11,
        "title": "Ghazliyat (Mir Taqi Mir & Khwaja Haidar Ali Aatish)",
        "urduTitle": "\u063a\u0632\u0644\u06cc\u0627\u062a - \u0645\u06cc\u0631 \u062a\u0642\u06cc \u0645\u06cc\u0631 \u0648 \u062e\u0648\u0627\u062c\u06c1 \u062d\u06cc\u062f\u0631 \u0639\u0644\u06cc \u0622\u062a\u0634",
        "pageRange": "pp. 111-120",
        "topics": [
          "\u063a\u0632\u0644 \u06a9\u06d2 \u0627\u0634\u0639\u0627\u0631 \u06a9\u06cc \u062a\u0634\u0631\u06cc\u062d\u060c \u0631\u062f\u06cc\u0641 \u0648 \u0642\u0627\u0641\u06cc\u06c1"
        ]
      },
      {
        "number": 12,
        "title": "Urdu Qawaid-o-Insha (Grammar & Composition)",
        "urduTitle": "\u0627\u0631\u062f\u0648 \u0642\u0648\u0627\u0639\u062f \u0648 \u0627\u0646\u0634\u0627\u0621",
        "pageRange": "pp. 121-130",
        "topics": [
          "\u0627\u0633\u0645 \u06a9\u06cc \u0627\u0642\u0633\u0627\u0645\u060c \u062a\u0630\u06a9\u06cc\u0631 \u0648 \u062a\u0627\u0646\u06cc\u062b\u060c \u062e\u0637\u0648\u0637 \u0646\u0648\u06cc\u0633\u06cc\u060c \u062f\u0631\u062e\u0648\u0627\u0633\u062a \u0627\u0648\u0631 \u0645\u06a9\u0627\u0644\u0645\u06c1 \u0646\u06af\u0627\u0631\u06cc"
        ]
      }
    ]
  },
  {
    "id": "tb-bio-exp-9",
    "grade": "9",
    "subjectId": "biology",
    "subjectName": "Biology Practical",
    "urduSubjectName": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a \u0639\u0645\u0644\u06cc \u0646\u0648\u0679 \u0628\u06a9",
    "bookTitle": "Biology Practical Notebook & Lab Manual 9th",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Practical Based Assessment (PBA) Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 10985214,
    "fileSizeFormatted": "10.5 MB",
    "totalPages": 50,
    "fileUrl": "/fbise_books/Class_09/Access Book_biology-experiment.pdf",
    "language": "English",
    "category": "Practical / Experiment",
    "totalChapters": 6,
    "chapters": [
      {
        "number": 1,
        "title": "Compound Microscope Study & Plant Cell (Onion Epidermis)",
        "pageRange": "pp. 1-10",
        "topics": [
          "Microscope parts, magnification, preparing temporary slide of onion peel"
        ]
      },
      {
        "number": 2,
        "title": "Animal Cell Study (Human Cheek Epithelial Cells)",
        "pageRange": "pp. 11-18",
        "topics": [
          "Methylene blue staining, cheek cell nucleus observation"
        ]
      },
      {
        "number": 3,
        "title": "Identification of Organic Food Substances (Starch, Glucose, Protein, Lipids)",
        "pageRange": "pp. 19-28",
        "topics": [
          "Iodine test, Benedict's test, Biuret test, Ethanol emulsion test"
        ]
      },
      {
        "number": 4,
        "title": "Enzyme Activity Test (Effect of Temp & pH on Amylase)",
        "pageRange": "pp. 29-36",
        "topics": [
          "Salivary amylase starch breakdown rate at varying temperatures"
        ]
      },
      {
        "number": 5,
        "title": "Demonstration of Transpiration & Osmosis in Potato Osmoscope",
        "pageRange": "pp. 37-44",
        "topics": [
          "Cobalt chloride paper test, bell jar apparatus, hypertonic sugar solutions"
        ]
      },
      {
        "number": 6,
        "title": "Measurement of Human Pulse & Respiration Rate",
        "pageRange": "pp. 45-50",
        "topics": [
          "Radial pulse measurement before and after physical exercise"
        ]
      }
    ]
  },
  {
    "id": "tb-bio-9-ur",
    "grade": "9",
    "subjectId": "biology",
    "subjectName": "Biology (Urdu)",
    "urduSubjectName": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a (\u0627\u0631\u062f\u0648 \u0645\u06cc\u0688\u06cc\u0645)",
    "bookTitle": "Biology 9th (Urdu Medium) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 15711775,
    "fileSizeFormatted": "15.0 MB",
    "totalPages": 180,
    "fileUrl": "/fbise_books/Class_09/Access Book_biology-urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 9,
    "chapters": [
      {
        "number": 1,
        "title": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a \u06a9\u0627 \u062a\u0639\u0627\u0631\u0641",
        "pageRange": "pp. 1-20",
        "topics": [
          "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a \u06a9\u06cc \u0634\u0627\u062e\u06cc\u06ba\u060c \u062f\u06cc\u06af\u0631 \u0633\u0627\u0626\u0646\u0633\u0632 \u0633\u06d2 \u062a\u0639\u0644\u0642\u060c \u0642\u0631\u0622\u0646\u06cc \u062a\u0639\u0644\u06cc\u0645\u0627\u062a"
        ]
      },
      {
        "number": 2,
        "title": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a\u06cc \u0645\u0633\u0626\u0644\u06c1 \u062d\u0644 \u06a9\u0631\u0646\u0627",
        "pageRange": "pp. 21-32",
        "topics": [
          "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a\u06cc \u0637\u0631\u06cc\u0642\u06c1 \u06a9\u0627\u0631\u060c \u0645\u0634\u0627\u06c1\u062f\u0627\u062a\u060c \u0645\u0641\u0631\u0648\u0636\u06c1\u060c \u0645\u0644\u06cc\u0631\u06cc\u0627 \u06a9\u0627 \u0645\u0637\u0627\u0644\u0639\u06c1"
        ]
      },
      {
        "number": 3,
        "title": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a\u06cc \u062a\u0646\u0648\u0639 (\u0628\u0627\u0626\u06cc\u0648 \u0688\u0627\u0626\u06cc\u0648\u0631\u0633\u0679\u06cc)",
        "pageRange": "pp. 33-52",
        "topics": [
          "\u062f\u0631\u062c\u06c1 \u0628\u0646\u062f\u06cc \u06a9\u06d2 \u0627\u0635\u0648\u0644\u060c \u067e\u0627\u0646\u0686 \u06a9\u0646\u06af\u0688\u0645 \u0633\u0633\u0679\u0645\u060c \u062f\u0648 \u0646\u0627\u0645\u06cc \u0646\u0638\u0627\u0645 \u062a\u0633\u0645\u06cc\u06c1"
        ]
      },
      {
        "number": 4,
        "title": "\u062e\u0644\u06cc\u0627\u062a \u0627\u0648\u0631 \u0628\u0627\u0641\u062a\u06cc\u06ba",
        "pageRange": "pp. 53-90",
        "topics": [
          "\u062e\u0644\u06cc\u0627\u062a\u06cc \u0646\u0638\u0631\u06cc\u06c1\u060c \u067e\u0648\u062f\u0648\u06ba \u0627\u0648\u0631 \u062c\u0627\u0646\u0648\u0631\u0648\u06ba \u06a9\u06d2 \u062e\u0644\u06cc\u0627\u062a\u060c \u0646\u0633\u06cc\u062c"
        ]
      },
      {
        "number": 5,
        "title": "\u062e\u0644\u0648\u06cc \u062f\u0648\u0631\u0627\u0646\u06cc\u06c1 (\u0633\u06cc\u0644 \u0633\u0627\u0626\u06cc\u06a9\u0644)",
        "pageRange": "pp. 91-108",
        "topics": [
          "\u0645\u0627\u0626\u06cc\u0679\u0648\u0633\u0633\u060c \u0645\u06cc\u0648\u0633\u0633\u060c \u06a9\u0631\u0627\u0633\u0646\u06af \u0627\u0648\u0648\u0631"
        ]
      },
      {
        "number": 6,
        "title": "\u0627\u0646\u0632\u0627\u0626\u0645\u0632",
        "pageRange": "pp. 109-122",
        "topics": [
          "\u0627\u0646\u0632\u0627\u0626\u0645\u0632 \u06a9\u06cc \u062e\u0635\u0648\u0635\u06cc\u0627\u062a\u060c \u062a\u0627\u0644\u06c1 \u0627\u0648\u0631 \u0686\u0627\u0628\u06cc \u0645\u0627\u0688\u0644"
        ]
      },
      {
        "number": 7,
        "title": "\u062d\u06cc\u0627\u062a\u06cc \u062a\u0648\u0627\u0646\u0627\u0626\u06cc (\u0628\u0627\u0626\u06cc\u0648 \u0627\u0646\u0631\u062c\u06cc\u0679\u06a9\u0633)",
        "pageRange": "pp. 123-142",
        "topics": [
          "\u0641\u0648\u0679\u0648\u0633\u0646\u062a\u06be\u06cc\u0633\u0633\u060c \u0631\u06cc\u0633\u067e\u0627\u0626\u0631\u06cc\u0634\u0646\u060c \u0627\u06d2 \u0679\u06cc \u067e\u06cc"
        ]
      },
      {
        "number": 8,
        "title": "\u063a\u0630\u0627\u0626\u06cc\u062a (\u0646\u06cc\u0648\u0679\u0631\u06cc\u0634\u0646)",
        "pageRange": "pp. 143-162",
        "topics": [
          "\u0645\u062a\u0648\u0627\u0632\u0646 \u063a\u0630\u0627\u060c \u06c1\u0627\u0636\u0645\u06c1 \u06a9\u0627 \u0646\u0638\u0627\u0645"
        ]
      },
      {
        "number": 9,
        "title": "\u0646\u0642\u0644 \u0648 \u062d\u0645\u0644 (\u0679\u0631\u0627\u0646\u0633\u067e\u0648\u0631\u0679)",
        "pageRange": "pp. 163-180",
        "topics": [
          "\u067e\u0648\u062f\u0648\u06ba \u0645\u06cc\u06ba \u067e\u0627\u0646\u06cc \u06a9\u06cc \u062a\u0631\u0633\u06cc\u0644\u060c \u0627\u0646\u0633\u0627\u0646\u06cc \u062f\u0648\u0631\u0627\u0646 \u062e\u0648\u0646"
        ]
      }
    ]
  },
  {
    "id": "tb-chm-exp-ur-9",
    "grade": "9",
    "subjectId": "chemistry",
    "subjectName": "Chemistry Practical (Urdu)",
    "urduSubjectName": "\u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc \u0639\u0645\u0644\u06cc \u0646\u0648\u0679 \u0628\u06a9 (\u0627\u0631\u062f\u0648)",
    "bookTitle": "Chemistry Practical Notebook & Experiments 9th (Urdu Medium)",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Practical Based Assessment (PBA) Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 5735867,
    "fileSizeFormatted": "5.5 MB",
    "totalPages": 80,
    "fileUrl": "/fbise_books/Class_09/Access Book_chemistry-experiment-urdu.pdf",
    "language": "Urdu",
    "category": "Practical / Experiment",
    "totalChapters": 5,
    "chapters": [
      {
        "number": 1,
        "title": "\u0645\u0627\u062f\u06d2 \u06a9\u06d2 \u0646\u0642\u0637\u06c1 \u067e\u06af\u06be\u0644\u0627\u0624 \u0627\u0648\u0631 \u0646\u0642\u0637\u06c1 \u0627\u0628\u0627\u0644 \u06a9\u0627 \u062a\u0639\u06cc\u0646",
        "pageRange": "pp. 1-16",
        "topics": [
          "\u0646\u0641\u062a\u06be\u0627\u0644\u06cc\u0646 \u0627\u0648\u0631 \u067e\u0627\u0646\u06cc \u06a9\u0627 \u062a\u062c\u0631\u0628\u06c1"
        ]
      },
      {
        "number": 2,
        "title": "\u0645\u062e\u0644\u0648\u0637 \u0645\u0631\u06a9\u0628\u0627\u062a \u06a9\u06cc \u0639\u0644\u06cc\u062d\u062f\u06af\u06cc (\u0633\u0628\u0644\u06cc\u0645\u06cc\u0634\u0646\u060c \u0641\u0644\u0679\u0631\u06cc\u0634\u0646\u060c \u06a9\u0631\u0633\u0679\u0644\u0627\u0626\u0632\u06cc\u0634\u0646)",
        "pageRange": "pp. 17-32",
        "topics": [
          "\u0631\u06cc\u062a \u0627\u0648\u0631 \u0646\u0645\u06a9\u060c \u06a9\u0627\u067e\u0631 \u0633\u0644\u0641\u06cc\u0679 \u06a9\u06d2 \u0642\u0644\u0645 \u0628\u0646\u0627\u0646\u0627"
        ]
      },
      {
        "number": 3,
        "title": "\u0645\u0639\u06cc\u0627\u0631\u06cc \u0645\u062d\u0644\u0648\u0644 \u06a9\u06cc \u062a\u06cc\u0627\u0631\u06cc (\u0645\u0648\u0644\u06cc\u0631\u06cc\u0679\u06cc)",
        "pageRange": "pp. 33-48",
        "topics": [
          "\u0633\u0648\u0688\u06cc\u0645 \u06c1\u0627\u0626\u06cc\u0688\u0631\u0648 \u0622\u06a9\u0633\u0627\u0626\u06cc\u0688 \u0627\u0648\u0631 \u0622\u06a9\u0633\u0627\u0644\u06a9 \u0627\u06cc\u0633\u0688 \u0645\u062d\u0644\u0648\u0644"
        ]
      },
      {
        "number": 4,
        "title": "\u0627\u06cc\u0633\u0688 \u0628\u06cc\u0633 \u0679\u0627\u0626\u0679\u0631\u06cc\u0634\u0646 \u06a9\u06d2 \u0628\u0646\u06cc\u0627\u062f\u06cc \u062a\u062c\u0631\u0628\u0627\u062a",
        "pageRange": "pp. 49-64",
        "topics": [
          "\u0627\u0646\u0688\u06cc\u06a9\u06cc\u0679\u0631\u0632 \u06a9\u0627 \u0627\u0633\u062a\u0639\u0645\u0627\u0644 \u0627\u0648\u0631 \u0646\u06cc\u0648\u0679\u0631\u0644\u0627\u0626\u0632\u06cc\u0634\u0646"
        ]
      },
      {
        "number": 5,
        "title": "\u06a9\u06cc\u0645\u06cc\u0627\u0626\u06cc \u0631\u062f \u0639\u0645\u0644 \u0645\u06cc\u06ba \u062d\u0631\u0627\u0631\u062a \u06a9\u0627 \u0645\u0634\u0627\u06c1\u062f\u06c1 (\u062d\u0631\u0627\u0631\u062a \u0628\u0631\u0627\u0631\u06cc \u0648 \u062d\u0631\u0627\u0631\u062a \u06af\u06cc\u0631\u06cc)",
        "pageRange": "pp. 65-80",
        "topics": [
          "\u0627\u06cc\u0646\u0688\u0648\u062a\u06be\u0631\u0645\u06a9 \u0627\u0648\u0631 \u0627\u06cc\u06a9\u0632\u0648\u062a\u06be\u0631\u0645\u06a9 \u0631\u06cc \u0627\u06cc\u06a9\u0634\u0646\u0632"
        ]
      }
    ]
  },
  {
    "id": "tb-eco-ur-9",
    "grade": "9",
    "subjectId": "economics",
    "subjectName": "Economics (Urdu)",
    "urduSubjectName": "\u0645\u0639\u0627\u0634\u06cc\u0627\u062a (\u0627\u0631\u062f\u0648 \u0645\u06cc\u0688\u06cc\u0645)",
    "bookTitle": "Economics 9th (Urdu Medium) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 9109896,
    "fileSizeFormatted": "8.7 MB",
    "totalPages": 90,
    "fileUrl": "/fbise_books/Class_09/Access Book_economics-urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 6,
    "chapters": [
      {
        "number": 1,
        "title": "\u0645\u0639\u0627\u0634\u06cc\u0627\u062a \u06a9\u06cc \u062a\u0639\u0631\u06cc\u0641 \u0627\u0648\u0631 \u0646\u0648\u0639\u06cc\u062a",
        "pageRange": "pp. 1-16",
        "topics": [
          "\u0627\u06cc\u0688\u0645 \u0633\u0645\u062a\u06be\u060c \u0627\u0644\u0641\u0631\u06cc\u0688 \u0645\u0627\u0631\u0634\u0644 \u0627\u0648\u0631 \u0631\u0627\u0628\u0646\u0632 \u06a9\u06cc \u062a\u0639\u0631\u06cc\u0641\u0627\u062a \u06a9\u0627 \u062a\u0642\u0627\u0628\u0644"
        ]
      },
      {
        "number": 2,
        "title": "\u0627\u0646\u0633\u0627\u0646\u06cc \u062e\u0648\u0627\u06c1\u0634\u0627\u062a \u0627\u0648\u0631 \u0628\u0646\u06cc\u0627\u062f\u06cc \u0645\u0639\u0627\u0634\u06cc \u062a\u0635\u0648\u0631\u0627\u062a",
        "pageRange": "pp. 17-30",
        "topics": [
          "\u0627\u0641\u0627\u062f\u06c1\u060c \u0642\u062f\u0631\u060c \u062f\u0648\u0644\u062a \u0627\u0648\u0631 \u0645\u0639\u0627\u0634\u06cc \u0627\u0634\u06cc\u0627\u0621"
        ]
      },
      {
        "number": 3,
        "title": "\u0642\u0627\u0646\u0648\u0646 \u062a\u0642\u0644\u06cc\u0644 \u0627\u0641\u0627\u062f\u06c1 \u0645\u062e\u062a\u062a\u0645 \u0627\u0648\u0631 \u0642\u0627\u0646\u0648\u0646 \u0645\u0633\u0627\u0648\u06cc \u0627\u0641\u0627\u062f\u06c1 \u0645\u062e\u062a\u062a\u0645",
        "pageRange": "pp. 31-46",
        "topics": [
          "\u06af\u0648\u0634\u0648\u0627\u0631\u06c1 \u0627\u0648\u0631 \u0688\u0627\u06cc\u0627\u06af\u0631\u0627\u0645 \u06a9\u06d2 \u0630\u0631\u06cc\u0639\u06d2 \u0648\u0636\u0627\u062d\u062a"
        ]
      },
      {
        "number": 4,
        "title": "\u0637\u0644\u0628 \u0627\u0648\u0631 \u0631\u0633\u062f \u06a9\u06d2 \u0628\u0646\u06cc\u0627\u062f\u06cc \u0642\u0648\u0627\u0646\u06cc\u0646",
        "pageRange": "pp. 47-64",
        "topics": [
          "\u0642\u0627\u0646\u0648\u0646 \u0637\u0644\u0628\u060c \u0642\u0627\u0646\u0648\u0646 \u0631\u0633\u062f \u0627\u0648\u0631 \u062a\u0648\u0627\u0632\u0646\u06cc \u0642\u06cc\u0645\u062a"
        ]
      },
      {
        "number": 5,
        "title": "\u0639\u0648\u0627\u0645\u0644 \u067e\u06cc\u062f\u0627\u0626\u0634 (\u0632\u0645\u06cc\u0646\u060c \u0645\u062d\u0646\u062a\u060c \u0633\u0631\u0645\u0627\u06cc\u06c1 \u0627\u0648\u0631 \u062a\u0646\u0638\u06cc\u0645)",
        "pageRange": "pp. 65-78",
        "topics": [
          "\u0639\u0648\u0627\u0645\u0644 \u067e\u06cc\u062f\u0627\u0626\u0634 \u06a9\u06cc \u062e\u0635\u0648\u0635\u06cc\u0627\u062a \u0627\u0648\u0631 \u0627\u06c1\u0645\u06cc\u062a"
        ]
      },
      {
        "number": 6,
        "title": "\u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u06cc \u0645\u0639\u06cc\u0634\u062a \u06a9\u06d2 \u0628\u0646\u06cc\u0627\u062f\u06cc \u062e\u062f\u0648\u062e\u0627\u0644",
        "pageRange": "pp. 79-90",
        "topics": [
          "\u0632\u0631\u0627\u0639\u062a\u060c \u0635\u0646\u0639\u062a \u0627\u0648\u0631 \u0645\u0639\u0627\u0634\u06cc \u062a\u0631\u0642\u06cc"
        ]
      }
    ]
  },
  {
    "id": "tb-eco-9-eng",
    "grade": "9",
    "subjectId": "economics",
    "subjectName": "Economics",
    "urduSubjectName": "\u0645\u0639\u0627\u0634\u06cc\u0627\u062a",
    "bookTitle": "Economics 9th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 9361676,
    "fileSizeFormatted": "8.9 MB",
    "totalPages": 68,
    "fileUrl": "/fbise_books/Class_09/Access Book_economics.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 6,
    "chapters": [
      {
        "number": 1,
        "title": "Definition & Scope of Economics",
        "pageRange": "pp. 1-12",
        "topics": [
          "Classical, Neo-Classical and Modern Definitions (Smith, Marshall, Robbins)"
        ]
      },
      {
        "number": 2,
        "title": "Basic Economic Concepts",
        "pageRange": "pp. 13-24",
        "topics": [
          "Goods, Utility, Value, Wealth, Scarcity and Choice"
        ]
      },
      {
        "number": 3,
        "title": "Consumer Behavior & Utility Analysis",
        "pageRange": "pp. 25-36",
        "topics": [
          "Law of Diminishing Marginal Utility & Equi-Marginal Utility"
        ]
      },
      {
        "number": 4,
        "title": "Theory of Demand and Supply",
        "pageRange": "pp. 37-48",
        "topics": [
          "Law of Demand, Law of Supply, Market Equilibrium Price Determination"
        ]
      },
      {
        "number": 5,
        "title": "Factors of Production",
        "pageRange": "pp. 49-58",
        "topics": [
          "Land, Labor, Capital, Organization and their Rewards"
        ]
      },
      {
        "number": 6,
        "title": "Overview of Pakistan's Economy",
        "pageRange": "pp. 59-68",
        "topics": [
          "Agrarian Structure, Industrial Base & Economic Development Challenges"
        ]
      }
    ]
  },
  {
    "id": "tb-phy-exp-ur-9",
    "grade": "9",
    "subjectId": "physics",
    "subjectName": "Physics Practical (Urdu)",
    "urduSubjectName": "\u0637\u0628\u06cc\u0639\u06cc\u0627\u062a \u0639\u0645\u0644\u06cc \u0646\u0648\u0679 \u0628\u06a9 (\u0627\u0631\u062f\u0648)",
    "bookTitle": "Physics Practical Notebook & Experiments 9th (Urdu Medium)",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Practical Based Assessment (PBA) Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 13366908,
    "fileSizeFormatted": "12.7 MB",
    "totalPages": 104,
    "fileUrl": "/fbise_books/Class_09/Access Book_physics-experiment-urdu.pdf",
    "language": "Urdu",
    "category": "Practical / Experiment",
    "totalChapters": 7,
    "chapters": [
      {
        "number": 1,
        "title": "\u0648\u0631\u0646\u06cc\u0626\u0631 \u06a9\u06cc\u0644\u06cc\u067e\u0631\u0632 \u06a9\u06d2 \u0630\u0631\u06cc\u0639\u06d2 \u0679\u06be\u0648\u0633 \u0633\u0644\u0646\u0688\u0631 \u06a9\u0627 \u062d\u062c\u0645 \u0627\u0648\u0631 \u0688\u0627\u0626\u06cc \u0645\u06cc\u0679\u0631 \u0645\u0639\u0644\u0648\u0645 \u06a9\u0631\u0646\u0627",
        "pageRange": "pp. 1-16",
        "topics": [
          "\u0648\u0631\u0646\u06cc\u0626\u0631 \u06a9\u0648\u0646\u0633\u0679\u0646\u0679\u060c \u0632\u06cc\u0631\u0648 \u0627\u06cc\u0631\u0631 \u0627\u0648\u0631 \u06a9\u0631\u06cc\u06a9\u0634\u0646"
        ]
      },
      {
        "number": 2,
        "title": "\u0633\u06a9\u0631\u0648 \u06af\u06cc\u062c \u06a9\u06d2 \u0630\u0631\u06cc\u0639\u06d2 \u0628\u0627\u0631\u06cc\u06a9 \u062a\u0627\u0631 \u06a9\u0627 \u0688\u0627\u0626\u06cc \u0645\u06cc\u0679\u0631 \u0627\u0648\u0631 \u06a9\u0631\u0627\u0633 \u0633\u06cc\u06a9\u0634\u0646\u0644 \u0631\u0642\u0628\u06c1 \u0645\u0639\u0644\u0648\u0645 \u06a9\u0631\u0646\u0627",
        "pageRange": "pp. 17-32",
        "topics": [
          "\u067e\u0686\u060c \u0633\u0631\u06a9\u0644\u0631 \u0633\u06a9\u06cc\u0644 \u0627\u0648\u0631 \u0645\u0627\u0626\u06cc\u06a9\u0631\u0648\u0645\u06cc\u0679\u0631 \u06a9\u0627 \u0627\u0633\u062a\u0639\u0645\u0627\u0644"
        ]
      },
      {
        "number": 3,
        "title": "\u0633\u0627\u062f\u06c1 \u067e\u06cc\u0646\u0688\u0648\u0644\u0645 \u06a9\u0627 \u0679\u0627\u0626\u0645 \u067e\u06cc\u0631\u06cc\u0688 \u0627\u0648\u0631 'g' \u06a9\u06cc \u0642\u06cc\u0645\u062a \u06a9\u0627 \u062a\u0639\u06cc\u0646",
        "pageRange": "pp. 33-48",
        "topics": [
          "\u0644\u0645\u0628\u0627\u0626\u06cc \u0627\u0648\u0631 \u0679\u0627\u0626\u0645 \u067e\u06cc\u0631\u06cc\u0688 \u06a9\u0627 \u062a\u0639\u0644\u0642\u060c \u06af\u0631\u0627\u0641 \u0628\u0646\u0627\u0646\u0627"
        ]
      },
      {
        "number": 4,
        "title": "\u067e\u0631\u0646\u0633\u067e\u0644 \u0622\u0641 \u0645\u0648\u0645\u0646\u0679\u0633 \u06a9\u06cc \u062a\u0635\u062f\u06cc\u0642 \u0627\u0648\u0631 \u063a\u06cc\u0631 \u0645\u0639\u0644\u0648\u0645 \u0645\u0627\u0633 \u0645\u0639\u0644\u0648\u0645 \u06a9\u0631\u0646\u0627",
        "pageRange": "pp. 49-62",
        "topics": [
          "\u0645\u06cc\u0679\u0631 \u0631\u0627\u0688 \u0627\u0648\u0631 \u0648\u06cc\u062c \u0628\u06cc\u0644\u0646\u0633 \u06a9\u06d2 \u0630\u0631\u06cc\u0639\u06d2"
        ]
      },
      {
        "number": 5,
        "title": "\u0642\u0648\u062a\u0648\u06ba \u06a9\u06d2 \u0645\u062a\u0648\u0627\u0632\u06cc \u0627\u0644\u0627\u0636\u0644\u0627\u0639 \u06a9\u06d2 \u0642\u0627\u0646\u0648\u0646 \u06a9\u06cc \u062a\u0635\u062f\u06cc\u0642 (Gravesand's Apparatus)",
        "pageRange": "pp. 63-76",
        "topics": [
          "\u0648\u06cc\u06a9\u0679\u0631 \u0627\u06cc\u0688\u06cc\u0634\u0646 \u0627\u0648\u0631 \u067e\u0644\u06cc\u0648\u06ba \u06a9\u0627 \u0627\u0633\u062a\u0639\u0645\u0627\u0644"
        ]
      },
      {
        "number": 6,
        "title": "\u06c1\u06a9 \u06a9\u0627 \u0642\u0627\u0646\u0648\u0646 \u0627\u0648\u0631 \u0633\u067e\u0631\u0646\u06af \u06a9\u0627 \u0633\u067e\u0631\u0646\u06af \u06a9\u0648\u0646\u0633\u0679\u0646\u0679 \u0645\u0639\u0644\u0648\u0645 \u06a9\u0631\u0646\u0627",
        "pageRange": "pp. 77-90",
        "topics": [
          "\u0644\u0648\u0688 \u0627\u0648\u0631 \u0627\u06cc\u06a9\u0633\u0679\u06cc\u0646\u0634\u0646 \u06a9\u0627 \u06af\u0631\u0627\u0641"
        ]
      },
      {
        "number": 7,
        "title": "\u0679\u06be\u0648\u0633 \u0627\u062c\u0633\u0627\u0645 \u06a9\u06cc \u0688\u06cc\u0646\u0633\u0679\u06cc \u0645\u0639\u0644\u0648\u0645 \u06a9\u0631\u0646\u0627 (\u0622\u0631\u06a9\u06cc\u0648\u0645\u06cc\u0688\u06cc\u0632 \u06a9\u0627 \u0627\u0635\u0648\u0644)",
        "pageRange": "pp. 91-104",
        "topics": [
          "\u0641\u0644\u0648\u0679\u06cc\u0634\u0646 \u0627\u0648\u0631 \u0641\u0632\u06cc\u06a9\u0644 \u0628\u06cc\u0644\u0646\u0633"
        ]
      }
    ]
  },
  {
    "id": "tb-phy-9-ur",
    "grade": "9",
    "subjectId": "physics",
    "subjectName": "Physics (Urdu)",
    "urduSubjectName": "\u0637\u0628\u06cc\u0639\u06cc\u0627\u062a (\u0627\u0631\u062f\u0648 \u0645\u06cc\u0688\u06cc\u0645)",
    "bookTitle": "Physics 9th (Urdu Medium) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 19102161,
    "fileSizeFormatted": "18.2 MB",
    "totalPages": 220,
    "fileUrl": "/fbise_books/Class_09/Access Book_physics-urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 9,
    "chapters": [
      {
        "number": 1,
        "title": "\u0637\u0628\u06cc\u0639\u06cc \u0645\u0642\u062f\u0627\u0631\u06cc\u06ba \u0627\u0648\u0631 \u067e\u06cc\u0645\u0627\u0626\u0634",
        "pageRange": "pp. 1-26",
        "topics": [
          "\u0628\u0646\u06cc\u0627\u062f\u06cc \u0627\u0648\u0631 \u0645\u0627\u062e\u0648\u0630 \u0645\u0642\u062f\u0627\u0631\u06cc\u06ba\u060c \u0627\u06cc\u0633 \u0622\u0626\u06cc \u06cc\u0648\u0646\u0679\u0633"
        ]
      },
      {
        "number": 2,
        "title": "\u062d\u0631\u06a9\u06cc\u0627\u062a (\u06a9\u0627\u0626\u0646\u06cc \u0645\u06cc\u0679\u06a9\u0633)",
        "pageRange": "pp. 27-56",
        "topics": [
          "\u062d\u0631\u06a9\u062a \u06a9\u06cc \u0627\u0642\u0633\u0627\u0645\u060c \u0631\u0641\u062a\u0627\u0631\u060c \u0648\u06cc\u0644\u0627\u0633\u0679\u06cc\u060c \u0627\u0633\u0631\u0627\u0639\u060c \u0645\u0633\u0627\u0648\u0627\u062a\u06cc\u06ba"
        ]
      },
      {
        "number": 3,
        "title": "\u0688\u0627\u0626\u0646\u0627\u0645\u06a9\u0633 \u0627\u0648\u0631 \u0642\u0648\u0627\u0646\u06cc\u0646 \u062d\u0631\u06a9\u062a",
        "pageRange": "pp. 57-86",
        "topics": [
          "\u0646\u06cc\u0648\u0679\u0646 \u06a9\u06d2 \u0642\u0648\u0627\u0646\u06cc\u0646\u060c \u0645\u0648\u0645\u0646\u0679\u0645 \u06a9\u0627 \u062a\u062d\u0641\u0638\u060c \u0631\u06af\u0691"
        ]
      },
      {
        "number": 4,
        "title": "\u0642\u0648\u062a\u0648\u06ba \u06a9\u0627 \u06af\u0631\u062f\u0634\u06cc \u0627\u062b\u0631 (\u0679\u0627\u0631\u06a9)",
        "pageRange": "pp. 87-112",
        "topics": [
          "\u0679\u0627\u0631\u06a9\u060c \u0633\u0646\u0679\u0631 \u0622\u0641 \u06af\u0631\u06cc\u0648\u06cc\u0679\u06cc\u060c \u062a\u0648\u0627\u0632\u0646 \u06a9\u06cc \u062d\u0627\u0644\u062a\u06cc\u06ba"
        ]
      },
      {
        "number": 5,
        "title": "\u06a9\u0634\u0634 \u062b\u0642\u0644 (\u06af\u0631\u06cc\u0648\u06cc\u0679\u06cc\u0634\u0646)",
        "pageRange": "pp. 113-134",
        "topics": [
          "\u0646\u06cc\u0648\u0679\u0646 \u06a9\u0627 \u0642\u0627\u0646\u0648\u0646 \u06a9\u0634\u0634 \u062b\u0642\u0644\u060c \u0632\u0645\u06cc\u0646 \u06a9\u0627 \u0645\u0627\u0633"
        ]
      },
      {
        "number": 6,
        "title": "\u06a9\u0627\u0645 \u0627\u0648\u0631 \u062a\u0648\u0627\u0646\u0627\u0626\u06cc (\u0648\u0631\u06a9 \u0627\u06cc\u0646\u0688 \u0627\u0646\u0631\u062c\u06cc)",
        "pageRange": "pp. 135-160",
        "topics": [
          "\u06a9\u0627\u0626\u0646\u06cc\u0679\u06a9 \u0648 \u067e\u0648\u0679\u06cc\u0646\u0634\u0644 \u0627\u0646\u0631\u062c\u06cc\u060c \u0627\u0646\u0631\u062c\u06cc \u06a9\u06d2 \u0630\u0631\u0627\u0626\u0639"
        ]
      },
      {
        "number": 7,
        "title": "\u0645\u0627\u062f\u06d2 \u06a9\u06cc \u062e\u0635\u0648\u0635\u06cc\u0627\u062a",
        "pageRange": "pp. 161-188",
        "topics": [
          "\u067e\u0631\u06cc\u0634\u0631\u060c \u067e\u0627\u0633\u06a9\u0644 \u06a9\u0627 \u0642\u0627\u0646\u0648\u0646\u060c \u0622\u0631\u06a9\u06cc\u0645\u06cc\u0688\u06cc\u0632 \u06a9\u0627 \u0627\u0635\u0648\u0644"
        ]
      },
      {
        "number": 8,
        "title": "\u0645\u0627\u062f\u06d2 \u06a9\u06cc \u062d\u0631\u0627\u0631\u062a\u06cc \u062e\u0635\u0648\u0635\u06cc\u0627\u062a",
        "pageRange": "pp. 189-210",
        "topics": [
          "\u062d\u0631\u0627\u0631\u062a \u0645\u062e\u0635\u0648\u0635\u06c1\u060c \u0645\u062e\u0641\u06cc \u062d\u0631\u0627\u0631\u062a\u060c \u067e\u06be\u06cc\u0644\u0627\u0624"
        ]
      },
      {
        "number": 9,
        "title": "\u062d\u0631\u0627\u0631\u062a \u06a9\u0627 \u0627\u0646\u062a\u0642\u0627\u0644",
        "pageRange": "pp. 211-220",
        "topics": [
          "\u06a9\u0646\u0688\u06a9\u0634\u0646\u060c \u06a9\u0646\u0648\u06cc\u06a9\u0634\u0646 \u0627\u0648\u0631 \u0631\u06cc\u0688\u06cc \u0627\u06cc\u0634\u0646"
        ]
      }
    ]
  },
  {
    "id": "tb-quran-9",
    "grade": "9",
    "subjectId": "tarjama_tul_quran",
    "subjectName": "Tarjama-tul-Quran",
    "urduSubjectName": "\u062a\u0631\u062c\u0645\u06c3 \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0645\u062c\u06cc\u062f",
    "bookTitle": "Tarjama-tul-Quran-ul-Majeed 9th - National Curriculum",
    "publisher": "Punjab Curriculum & Textbook Board (PCTB) / FBISE Approved",
    "edition": "2025-2026 Compulsory Quranic Curriculum Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 29739440,
    "fileSizeFormatted": "28.4 MB",
    "totalPages": 234,
    "fileUrl": "/fbise_books/Class_09/Access Book_tarjama-tul-quran.pdf",
    "language": "Urdu",
    "category": "Tafseer / Quran",
    "totalChapters": 8,
    "chapters": [
      {
        "number": 1,
        "title": "\u062a\u0639\u0627\u0631\u0641 \u0642\u0631\u0622\u0646 \u0645\u062c\u06cc\u062f \u0627\u0648\u0631 \u0641\u0636\u0627\u0626\u0644",
        "pageRange": "pp. 1-28",
        "topics": [
          "\u0646\u0632\u0648\u0644 \u0642\u0631\u0622\u0646\u060c \u062a\u062f\u0648\u06cc\u0646 \u0648 \u062d\u0641\u0627\u0638\u062a\u060c \u062a\u0644\u0627\u0648\u062a \u06a9\u06d2 \u0622\u062f\u0627\u0628"
        ]
      },
      {
        "number": 2,
        "title": "\u0633\u0648\u0631\u06c3 \u0645\u0631\u06cc\u0645 (\u062a\u0639\u0627\u0631\u0641\u060c \u062a\u0631\u062c\u0645\u06c1 \u0648 \u0627\u06c1\u0645 \u0646\u06a9\u0627\u062a)",
        "pageRange": "pp. 29-58",
        "topics": [
          "\u062d\u0636\u0631\u062a \u0632\u06a9\u0631\u06cc\u0627\u060c \u062d\u0636\u0631\u062a \u0645\u0631\u06cc\u0645 \u0627\u0648\u0631 \u062d\u0636\u0631\u062a \u0639\u06cc\u0633\u06cc\u0670 \u0639\u0644\u06cc\u06c1\u0645\u0627 \u0627\u0644\u0633\u0644\u0627\u0645 \u06a9\u06d2 \u0648\u0627\u0642\u0639\u0627\u062a"
        ]
      },
      {
        "number": 3,
        "title": "\u0633\u0648\u0631\u06c3 \u0637\u0670\u06c1\u0670 (\u062a\u0639\u0627\u0631\u0641\u060c \u062a\u0631\u062c\u0645\u06c1 \u0648 \u0627\u06c1\u0645 \u0646\u06a9\u0627\u062a)",
        "pageRange": "pp. 59-90",
        "topics": [
          "\u062d\u0636\u0631\u062a \u0645\u0648\u0633\u06cc\u0670 \u0639\u0644\u06cc\u06c1 \u0627\u0644\u0633\u0644\u0627\u0645 \u06a9\u0627 \u062a\u0641\u0635\u06cc\u0644\u06cc \u0642\u0635\u06c1 \u0627\u0648\u0631 \u0641\u0631\u0639\u0648\u0646 \u06a9\u06d2 \u0633\u0627\u062a\u06be \u0645\u06a9\u0627\u0644\u0645\u06c1"
        ]
      },
      {
        "number": 4,
        "title": "\u0633\u0648\u0631\u06c3 \u0627\u0644\u0627\u0646\u0628\u06cc\u0627\u0621 (\u062a\u0639\u0627\u0631\u0641\u060c \u062a\u0631\u062c\u0645\u06c1 \u0648 \u0627\u06c1\u0645 \u0646\u06a9\u0627\u062a)",
        "pageRange": "pp. 91-124",
        "topics": [
          "\u0627\u0646\u0628\u06cc\u0627\u0626\u06d2 \u06a9\u0631\u0627\u0645 \u06a9\u06cc \u062f\u0639\u0627\u0626\u06cc\u06ba \u0627\u0648\u0631 \u0627\u0633\u062a\u0642\u0627\u0645\u062a \u06a9\u0627 \u0628\u06cc\u0627\u0646"
        ]
      },
      {
        "number": 5,
        "title": "\u0633\u0648\u0631\u06c3 \u0627\u0644\u062d\u062c (\u062a\u0639\u0627\u0631\u0641\u060c \u062a\u0631\u062c\u0645\u06c1 \u0648 \u0627\u06c1\u0645 \u0646\u06a9\u0627\u062a)",
        "pageRange": "pp. 125-156",
        "topics": [
          "\u0627\u062d\u06a9\u0627\u0645 \u062d\u062c\u060c \u0642\u06cc\u0627\u0645\u062a \u06a9\u0627 \u0645\u0646\u0638\u0631 \u0627\u0648\u0631 \u0642\u0631\u0628\u0627\u0646\u06cc \u06a9\u06d2 \u0627\u062d\u06a9\u0627\u0645"
        ]
      },
      {
        "number": 6,
        "title": "\u0633\u0648\u0631\u06c3 \u0627\u0644\u0641\u0631\u0642\u0627\u0646 (\u062a\u0639\u0627\u0631\u0641\u060c \u062a\u0631\u062c\u0645\u06c1 \u0648 \u0627\u06c1\u0645 \u0646\u06a9\u0627\u062a)",
        "pageRange": "pp. 157-184",
        "topics": [
          "\u0642\u0631\u0622\u0646 \u06a9\u06cc \u0635\u062f\u0627\u0642\u062a \u0627\u0648\u0631 \u0639\u0628\u0627\u062f \u0627\u0644\u0631\u062d\u0645\u0646 \u06a9\u06cc \u0635\u0641\u0627\u062a"
        ]
      },
      {
        "number": 7,
        "title": "\u0633\u0648\u0631\u06c3 \u0627\u0644\u0634\u0639\u0631\u0627\u0621 (\u062a\u0639\u0627\u0631\u0641\u060c \u062a\u0631\u062c\u0645\u06c1 \u0648 \u0627\u06c1\u0645 \u0646\u06a9\u0627\u062a)",
        "pageRange": "pp. 185-210",
        "topics": [
          "\u0634\u0639\u0631\u0627\u0621 \u06a9\u0627 \u06a9\u0631\u062f\u0627\u0631 \u0627\u0648\u0631 \u0631\u0633\u0648\u0644\u0648\u06ba \u06a9\u06cc \u062a\u0635\u062f\u06cc\u0642"
        ]
      },
      {
        "number": 8,
        "title": "\u0642\u0631\u0622\u0646\u06cc \u062f\u0639\u0627\u0626\u06cc\u06ba \u0627\u0648\u0631 \u0627\u062e\u0644\u0627\u0642\u06cc \u062a\u0639\u0644\u06cc\u0645\u0627\u062a",
        "pageRange": "pp. 211-234",
        "topics": [
          "\u062c\u0627\u0645\u0639 \u0642\u0631\u0622\u0646\u06cc \u062f\u0639\u0627\u0626\u06cc\u06ba\u060c \u0645\u0641\u06c1\u0648\u0645 \u0627\u0648\u0631 \u0631\u0648\u0632\u0645\u0631\u06c1 \u0648\u0638\u0627\u0626\u0641"
        ]
      }
    ]
  },
  {
    "id": "tb-bio-10-eng",
    "grade": "10",
    "subjectId": "biology",
    "subjectName": "Biology",
    "urduSubjectName": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a",
    "bookTitle": "Biology 10th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 20261826,
    "fileSizeFormatted": "19.3 MB",
    "totalPages": 166,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_biology.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 9,
    "chapters": [
      {
        "number": 10,
        "title": "Gaseous Exchange",
        "urduTitle": "\u06af\u06cc\u0633\u06cc\u0648\u06ba \u06a9\u0627 \u062a\u0628\u0627\u062f\u0644\u06c1",
        "pageRange": "pp. 1-18",
        "topics": [
          "Gaseous Exchange in Plants (Stomata, Lenticels)",
          "Human Respiratory System",
          "Mechanism of Breathing & Respiratory Disorders (Bronchitis, Emphysema, Pneumonia, Lung Cancer)"
        ]
      },
      {
        "number": 11,
        "title": "Homeostasis",
        "urduTitle": "\u06c1\u0648\u0645\u06cc\u0648\u0633\u0679\u0627\u0633\u0633",
        "pageRange": "pp. 19-38",
        "topics": [
          "Homeostasis in Plants (Osmoregulation, Excretion)",
          "Homeostasis in Humans: Skin, Lungs and Kidneys",
          "Structure and Function of Nephron & Urine Formation",
          "Kidney Disorders, Dialysis and Kidney Transplant"
        ]
      },
      {
        "number": 12,
        "title": "Coordination and Control",
        "urduTitle": "\u0631\u0648\u0627\u0628\u0637 \u0627\u0648\u0631 \u06a9\u0646\u0679\u0631\u0648\u0644",
        "pageRange": "pp. 39-68",
        "topics": [
          "Types of Coordination: Nervous & Chemical",
          "Human Nervous System: Brain, Spinal Cord, Neurons",
          "Reflex Action & Reflex Arc",
          "Receptors: Eye and Ear Structure",
          "Endocrine Glands and Hormones"
        ]
      },
      {
        "number": 13,
        "title": "Support and Movement",
        "urduTitle": "\u0633\u06c1\u0627\u0631\u0627 \u0627\u0648\u0631 \u062d\u0631\u06a9\u062a",
        "pageRange": "pp. 69-90",
        "topics": [
          "Human Skeleton: Axial and Appendicular",
          "Types of Joints (Ball-and-Socket, Hinge)",
          "Muscles and Movement (Antagonistic Action)",
          "Disorders of Skeletal System (Osteoporosis, Arthritis)"
        ]
      },
      {
        "number": 14,
        "title": "Reproduction",
        "urduTitle": "\u062a\u0648\u0644\u06cc\u062f",
        "pageRange": "pp. 91-118",
        "topics": [
          "Asexual Reproduction: Binary Fission, Budding, Spore Formation, Vegetative Propagation",
          "Sexual Reproduction in Flowering Plants: Pollination, Double Fertilization, Seed Formation",
          "Human Reproductive System & Sexually Transmitted Diseases (AIDS)"
        ]
      },
      {
        "number": 15,
        "title": "Inheritance",
        "urduTitle": "\u062a\u0648\u0627\u0631\u062b",
        "pageRange": "pp. 119-138",
        "topics": [
          "Chromosomes and Genes & DNA Structure",
          "Mendel's Laws of Inheritance (Monohybrid & Dihybrid)",
          "Co-dominance and Incomplete Dominance",
          "Variations and Organic Evolution"
        ]
      },
      {
        "number": 16,
        "title": "Man and His Environment",
        "urduTitle": "\u0627\u0646\u0633\u0627\u0646 \u0627\u0648\u0631 \u0627\u0633 \u06a9\u0627 \u0645\u0627\u062d\u0648\u0644",
        "pageRange": "pp. 139-152",
        "topics": [
          "Ecosystem Components, Food Chains & Webs",
          "Biogeochemical Cycles (Carbon and Nitrogen)",
          "Ecological Interactions (Symbiosis, Parasitism, Mutualism)",
          "Pollution, Global Warming & Conservation"
        ]
      },
      {
        "number": 17,
        "title": "Biotechnology",
        "urduTitle": "\u0628\u0627\u0626\u06cc\u0648 \u0679\u06cc\u06a9\u0646\u0627\u0644\u0648\u062c\u06cc",
        "pageRange": "pp. 153-160",
        "topics": [
          "Fermentation and Its Applications (Food, Medicine)",
          "Genetic Engineering: Recombinant DNA Technology",
          "Single Cell Protein (SCP)"
        ]
      },
      {
        "number": 18,
        "title": "Pharmacology",
        "urduTitle": "\u0641\u0627\u0631\u0645\u0627\u06a9\u0648\u0644\u0648\u062c\u06cc",
        "pageRange": "pp. 161-166",
        "topics": [
          "Medicinal Drugs and Sources",
          "Synthetic Drugs, Antibiotics and Vaccines",
          "Sedatives, Narcotics and Hallucinogens"
        ]
      }
    ]
  },
  {
    "id": "tb-chm-10-eng",
    "grade": "10",
    "subjectId": "chemistry",
    "subjectName": "Chemistry",
    "urduSubjectName": "\u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc",
    "bookTitle": "Chemistry 10th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 16728947,
    "fileSizeFormatted": "16.0 MB",
    "totalPages": 164,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_chemistry.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 8,
    "chapters": [
      {
        "number": 9,
        "title": "Chemical Equilibrium",
        "urduTitle": "\u06a9\u06cc\u0645\u06cc\u0627\u0626\u06cc \u062a\u0648\u0627\u0632\u0646",
        "pageRange": "pp. 1-20",
        "topics": [
          "Reversible Reactions & Dynamic Equilibrium",
          "Law of Mass Action & Equilibrium Constant (Kc)",
          "Importance and Applications of Kc"
        ]
      },
      {
        "number": 10,
        "title": "Acids, Bases and Salts",
        "urduTitle": "\u062a\u06cc\u0632\u0627\u0628\u060c \u0627\u0633\u0627\u0633 \u0627\u0648\u0631 \u0646\u0645\u06a9\u06cc\u0627\u062a",
        "pageRange": "pp. 21-44",
        "topics": [
          "Arrhenius, Bronsted-Lowry & Lewis Concepts",
          "Self-Ionization of Water, pH and pOH Scale",
          "Salts: Preparation, Types and Uses",
          "Buffer Solutions Overview"
        ]
      },
      {
        "number": 11,
        "title": "Organic Chemistry",
        "urduTitle": "\u0646\u0627\u0645\u06cc\u0627\u062a\u06cc \u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc",
        "pageRange": "pp. 45-66",
        "topics": [
          "Characteristics of Organic Compounds",
          "Functional Groups (Alcohols, Aldehydes, Ketones, Carboxylic acids, Amines)",
          "Classification and Isomerism"
        ]
      },
      {
        "number": 12,
        "title": "Hydrocarbons",
        "urduTitle": "\u06c1\u0627\u0626\u06cc\u0688\u0631\u0648 \u06a9\u0627\u0631\u0628\u0646\u0632",
        "pageRange": "pp. 67-88",
        "topics": [
          "Alkanes: Halogenation & Combustion",
          "Alkenes: Preparation & Addition Reactions (Hydrogenation, Halogenation)",
          "Alkynes: Preparation & Combustion Reactions"
        ]
      },
      {
        "number": 13,
        "title": "Biochemistry",
        "urduTitle": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a\u06cc \u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc",
        "pageRange": "pp. 89-106",
        "topics": [
          "Carbohydrates: Monosaccharides, Oligosaccharides, Polysaccharides",
          "Proteins: Amino Acids & Peptide Bond",
          "Lipids: Fatty Acids & Triglycerides",
          "Nucleic Acids: DNA and RNA",
          "Vitamins and Deficiency Diseases"
        ]
      },
      {
        "number": 14,
        "title": "The Atmosphere",
        "urduTitle": "\u06a9\u0631\u06c1 \u06c1\u0648\u0627\u0626\u06cc",
        "pageRange": "pp. 107-124",
        "topics": [
          "Layers of Atmosphere (Troposphere, Stratosphere)",
          "Primary & Secondary Air Pollutants",
          "Acid Rain: Formation and Damaging Effects",
          "Ozone Depletion & Greenhouse Effect"
        ]
      },
      {
        "number": 15,
        "title": "Water",
        "urduTitle": "\u067e\u0627\u0646\u06cc",
        "pageRange": "pp. 125-144",
        "topics": [
          "Properties of Water & Capillary Action",
          "Soft and Hard Water: Causes of Hardness",
          "Removal of Temporary & Permanent Hardness",
          "Water Pollution and Water-borne Diseases"
        ]
      },
      {
        "number": 16,
        "title": "Chemical Industries",
        "urduTitle": "\u06a9\u06cc\u0645\u06cc\u0627\u0626\u06cc \u0635\u0646\u0639\u062a\u06cc\u06ba",
        "pageRange": "pp. 145-164",
        "topics": [
          "Basic Metallurgical Operations (Crushing, Concentration, Smelting, Refining)",
          "Manufacture of Sodium Carbonate by Solvay's Process",
          "Manufacture of Urea and Fractional Distillation of Petroleum"
        ]
      }
    ]
  },
  {
    "id": "tb-cs-10-eng",
    "grade": "10",
    "subjectId": "computer_science",
    "subjectName": "Computer Science",
    "urduSubjectName": "\u06a9\u0645\u067e\u06cc\u0648\u0679\u0631 \u0633\u0627\u0626\u0646\u0633",
    "bookTitle": "Computer Science 10th - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 25756911,
    "fileSizeFormatted": "24.6 MB",
    "totalPages": 262,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_computer-science.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 5,
    "chapters": [
      {
        "number": 1,
        "title": "Introduction to Programming in C",
        "urduTitle": "\u067e\u0631\u0648\u06af\u0631\u0627\u0645\u0646\u06af \u0627\u0648\u0631 \u0633\u06cc \u0632\u0628\u0627\u0646",
        "pageRange": "pp. 1-48",
        "topics": [
          "IDE and Structure of C Program",
          "Variables, Data Types, Constants and Comments",
          "Escape Sequences and Operators (Arithmetic, Relational, Logical, Assignment)"
        ]
      },
      {
        "number": 2,
        "title": "User Interaction (Input/Output Functions)",
        "urduTitle": "\u0635\u0627\u0631\u0641 \u06a9\u06d2 \u0633\u0627\u062a\u06be \u062a\u0639\u0627\u0645\u0644",
        "pageRange": "pp. 49-92",
        "topics": [
          "Formatted I/O: printf and scanf with format specifiers",
          "Character I/O: getch, getche, getchar, putchar"
        ]
      },
      {
        "number": 3,
        "title": "Conditional Control Structures",
        "urduTitle": "\u0645\u0634\u0631\u0648\u0637 \u06a9\u0646\u0679\u0631\u0648\u0644 \u0633\u0679\u0631\u06a9\u0686\u0631\u0632",
        "pageRange": "pp. 93-144",
        "topics": [
          "Sequential vs Decision Making Flow",
          "if, if-else and Nested if-else Statements",
          "switch-case Statement and break keyword"
        ]
      },
      {
        "number": 4,
        "title": "Loop Control Structures",
        "urduTitle": "\u0644\u0648\u067e \u0633\u0679\u0631\u06a9\u0686\u0631\u0632",
        "pageRange": "pp. 145-206",
        "topics": [
          "Iteration & Repetition Concepts",
          "for Loop syntax, execution and nesting",
          "while Loop and do-while Loop",
          "Comparison of Loops and Infinite Loops"
        ]
      },
      {
        "number": 5,
        "title": "Functions and Arrays",
        "urduTitle": "\u062a\u0648\u0627\u0628\u0639 \u0627\u0648\u0631 \u0627\u0631\u06d2",
        "pageRange": "pp. 207-262",
        "topics": [
          "Built-in vs User-Defined Functions",
          "Function Definition, Declaration and Calling",
          "Pass by Value and Return Types",
          "Introduction to 1D Arrays: Declaration, Initialization and Traversal"
        ]
      }
    ]
  },
  {
    "id": "tb-eng-10-eng",
    "grade": "10",
    "subjectId": "english",
    "subjectName": "English",
    "urduSubjectName": "\u0627\u0646\u06af\u0631\u06cc\u0632\u06cc \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "English Compulsory 10th - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 19227279,
    "fileSizeFormatted": "18.3 MB",
    "totalPages": 172,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_english.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 13,
    "chapters": [
      {
        "number": 1,
        "title": "Hazrat Muhammad (PBUH) An Embodiment of Justice",
        "pageRange": "pp. 1-14",
        "topics": [
          "Exemplary Justice of the Prophet PBUH",
          "Concrete and Abstract Nouns",
          "Punctuation"
        ]
      },
      {
        "number": 2,
        "title": "Chinese New Year",
        "pageRange": "pp. 15-26",
        "topics": [
          "Cultural Traditions and Customs",
          "Collective Nouns & Phrasal Verbs"
        ]
      },
      {
        "number": 3,
        "title": "Try Again (Poem)",
        "pageRange": "pp. 27-34",
        "topics": [
          "Poetic theme of perseverance",
          "Rhyme scheme & Metaphorical analysis"
        ]
      },
      {
        "number": 4,
        "title": "First Aid",
        "pageRange": "pp. 35-48",
        "topics": [
          "Medical handling & emergency steps",
          "Gerunds and Infinitives"
        ]
      },
      {
        "number": 5,
        "title": "The Rain (Poem)",
        "pageRange": "pp. 49-56",
        "topics": [
          "Symbolism of sun and rain",
          "Imagery and Personification in nature poetry"
        ]
      },
      {
        "number": 6,
        "title": "Television vs Newspapers",
        "pageRange": "pp. 57-68",
        "topics": [
          "Comparative Essay Writing",
          "Modal Auxiliaries and Relative Clauses"
        ]
      },
      {
        "number": 7,
        "title": "Little by Little One Walks Far!",
        "pageRange": "pp. 69-80",
        "topics": [
          "Autobiographical accounts",
          "Direct and Indirect Speech"
        ]
      },
      {
        "number": 8,
        "title": "Peace (Poem)",
        "pageRange": "pp. 81-88",
        "topics": [
          "Wind as destructive force vs breeze of peace",
          "Metaphors and Contrasts"
        ]
      },
      {
        "number": 9,
        "title": "Selecting the Right Career",
        "pageRange": "pp. 89-102",
        "topics": [
          "Career Counseling and modern fields",
          "Compound Words and Suffixes"
        ]
      },
      {
        "number": 10,
        "title": "A World Without Books",
        "pageRange": "pp. 103-116",
        "topics": [
          "Value of physical reading in digital age",
          "Conditional Sentences (Type 2 and 3)"
        ]
      },
      {
        "number": 11,
        "title": "Great Expectations",
        "pageRange": "pp. 117-130",
        "topics": [
          "Charles Dickens novel adaptation",
          "Character evaluation and plot climax"
        ]
      },
      {
        "number": 12,
        "title": "Population Growth and World Food Supplies",
        "pageRange": "pp. 131-146",
        "topics": [
          "Global demographic pressures & agriculture",
          "Passive Voice in scientific writing"
        ]
      },
      {
        "number": 13,
        "title": "Faithfulness",
        "pageRange": "pp. 147-172",
        "topics": [
          "Caliph Umar (R.A) justice & fidelity",
          "Formal essay writing and comprehension analysis"
        ]
      }
    ]
  },
  {
    "id": "tb-isl-10-ur",
    "grade": "10",
    "subjectId": "islamiat",
    "subjectName": "Islamiat",
    "urduSubjectName": "\u0627\u0633\u0644\u0627\u0645\u06cc\u0627\u062a \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "Islamiat Compulsory 10th - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 12848091,
    "fileSizeFormatted": "12.3 MB",
    "totalPages": 152,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_islamiat.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 4,
    "chapters": [
      {
        "number": 1,
        "title": "Surah Al-Ahzab (Verses 1-73)",
        "urduTitle": "\u0633\u0648\u0631\u06c3 \u0627\u0644\u0627\u062d\u0632\u0627\u0628 (\u0622\u06cc\u0627\u062a 1 \u062a\u0627 73)",
        "pageRange": "pp. 1-60",
        "topics": [
          "Battle of the Trench (Ghazwa-e-Ahzab)",
          "Status of Holy Prophet PBUH as Khatam-un-Nabiyyin",
          "Mothers of the Believers (Ummahaat-ul-Momineen) and Hijab Injunctions"
        ]
      },
      {
        "number": 2,
        "title": "Surah Al-Mumtahanah",
        "urduTitle": "\u0633\u0648\u0631\u06c3 \u0627\u0644\u0645\u0645\u062a\u062d\u0646\u06c1",
        "pageRange": "pp. 61-86",
        "topics": [
          "Tafseer and translation of Surah Al-Mumtahanah",
          "Principles of foreign relations and loyalty in Islam"
        ]
      },
      {
        "number": 3,
        "title": "Selected Ahadith-e-Nabawi (11-20)",
        "urduTitle": "\u0645\u0646\u062a\u062e\u0628 \u0627\u062d\u0627\u062f\u06cc\u062b \u0646\u0628\u0648\u06cc (11 \u062a\u0627 20)",
        "pageRange": "pp. 87-118",
        "topics": [
          "Hadith text, translations and real-world implementation",
          "Kindness, charity, avoiding backbiting and jealousy"
        ]
      },
      {
        "number": 4,
        "title": "Subjective Study: Jihad, Family Life & Rights",
        "urduTitle": "\u0645\u0648\u0636\u0648\u0639\u0627\u062a\u06cc \u0645\u0637\u0627\u0644\u0639\u06c1: \u062c\u06c1\u0627\u062f\u060c \u0639\u0627\u0626\u0644\u06cc \u0632\u0646\u062f\u06af\u06cc \u0627\u0648\u0631 \u062d\u0642\u0648\u0642 \u0627\u0644\u0639\u0628\u0627\u062f",
        "pageRange": "pp. 119-152",
        "topics": [
          "Concept of Jihad and its kinds",
          "Status of Women in Islam",
          "Rights of Relatives, Orphans and Non-Muslim Citizens"
        ]
      }
    ]
  },
  {
    "id": "tb-mat-10-eng",
    "grade": "10",
    "subjectId": "mathematics",
    "subjectName": "Mathematics",
    "urduSubjectName": "\u0631\u06cc\u0627\u0636\u06cc",
    "bookTitle": "Mathematics 10th (Science) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 29409816,
    "fileSizeFormatted": "28.0 MB",
    "totalPages": 300,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_mathematics.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 13,
    "chapters": [
      {
        "number": 1,
        "title": "Quadratic Equations",
        "urduTitle": "\u062f\u0648 \u062f\u0631\u062c\u06cc \u0645\u0633\u0627\u0648\u0627\u062a\u06cc\u06ba",
        "pageRange": "pp. 1-28",
        "topics": [
          "Standard form of Quadratic Equation",
          "Solution by Factorization and Completing the Square",
          "Quadratic Formula and Reciprocal/Radical Equations"
        ]
      },
      {
        "number": 2,
        "title": "Theory of Quadratic Equations",
        "urduTitle": "\u062f\u0648 \u062f\u0631\u062c\u06cc \u0645\u0633\u0627\u0648\u0627\u062a\u0648\u06ba \u06a9\u0627 \u0646\u0638\u0631\u06cc\u06c1",
        "pageRange": "pp. 29-62",
        "topics": [
          "Discriminant and Nature of Roots",
          "Cube Roots of Unity and Properties",
          "Relation between Roots and Coefficients",
          "Synthetic Division and Simultaneous Equations"
        ]
      },
      {
        "number": 3,
        "title": "Variations",
        "urduTitle": "\u062a\u063a\u06cc\u0631\u0627\u062a",
        "pageRange": "pp. 63-90",
        "topics": [
          "Ratio, Proportion and Types of Variations (Direct, Inverse, Joint)",
          "Theorems on Proportions (Componendo-Dividendo)",
          "k-Method and Word Problems"
        ]
      },
      {
        "number": 4,
        "title": "Partial Fractions",
        "urduTitle": "\u062c\u0632\u0648\u06cc \u06a9\u0633\u0631\u06cc\u06ba",
        "pageRange": "pp. 91-108",
        "topics": [
          "Proper and Improper Fractions",
          "Resolution into Partial Fractions (Linear non-repeated, repeated, quadratic factors)"
        ]
      },
      {
        "number": 5,
        "title": "Sets and Functions",
        "urduTitle": "\u0633\u06cc\u0679 \u0627\u0648\u0631 \u062a\u0641\u0627\u0639\u0644",
        "pageRange": "pp. 109-136",
        "topics": [
          "Operations on Sets & Venn Diagrams",
          "De Morgan's Laws",
          "Binary Relations and Types of Functions (Injective, Surjective, Bijective)"
        ]
      },
      {
        "number": 6,
        "title": "Basic Statistics",
        "urduTitle": "\u0628\u0646\u06cc\u0627\u062f\u06cc \u0634\u0645\u0627\u0631\u06cc\u0627\u062a",
        "pageRange": "pp. 137-166",
        "topics": [
          "Frequency Distribution and Cumulative Frequency",
          "Measures of Central Tendency (Arithmetic Mean, Median, Mode)",
          "Measures of Dispersion (Range, Variance, Standard Deviation)"
        ]
      },
      {
        "number": 7,
        "title": "Introduction to Trigonometry",
        "urduTitle": "\u0645\u062b\u0644\u062b\u06cc\u0627\u062a \u06a9\u0627 \u062a\u0639\u0627\u0631\u0641",
        "pageRange": "pp. 167-196",
        "topics": [
          "Measurement of Angles: Sexagesimal & Radians",
          "Arc Length and Sector Area Formulas",
          "Trigonometric Ratios & Fundamental Identities",
          "Heights and Distances (Angles of Elevation & Depression)"
        ]
      },
      {
        "number": 8,
        "title": "Projection of a Side of a Triangle",
        "urduTitle": "\u0645\u062b\u0644\u062b \u06a9\u06d2 \u0636\u0644\u0639 \u06a9\u0627 \u0633\u0627\u06cc\u06c1",
        "pageRange": "pp. 197-210",
        "topics": [
          "Theorems on Obtuse and Acute Angled Triangles",
          "Apollonius Theorem"
        ]
      },
      {
        "number": 9,
        "title": "Chords of a Circle",
        "urduTitle": "\u062f\u0627\u0626\u0631\u06d2 \u06a9\u06d2 \u0648\u062a\u0631",
        "pageRange": "pp. 211-224",
        "topics": [
          "Theorems on Perpendicular Bisector of Chord",
          "Congruent Chords and Distance from Center"
        ]
      },
      {
        "number": 10,
        "title": "Tangent to a Circle",
        "urduTitle": "\u062f\u0627\u0626\u0631\u06d2 \u067e\u0631 \u0645\u0645\u0627\u0633",
        "pageRange": "pp. 225-244",
        "topics": [
          "Radius and Tangent Perpendicularity",
          "Two Tangents drawn from an external point"
        ]
      },
      {
        "number": 11,
        "title": "Chords and Arcs",
        "urduTitle": "\u0648\u062a\u0631 \u0627\u0648\u0631 \u0642\u0648\u0633\u06cc\u06ba",
        "pageRange": "pp. 245-256",
        "topics": [
          "Subtended Angles by Chords and Arcs",
          "Inscribed Angle Theorem"
        ]
      },
      {
        "number": 12,
        "title": "Angle in a Segment of a Circle",
        "urduTitle": "\u062f\u0627\u0626\u0631\u06d2 \u06a9\u06d2 \u0642\u0637\u0639\u06c1 \u0645\u06cc\u06ba \u0632\u0627\u0648\u06cc\u06c1",
        "pageRange": "pp. 257-270",
        "topics": [
          "Angle in a Semi-circle is a Right Angle",
          "Angles in same segment are equal",
          "Cyclic Quadrilateral Theorem"
        ]
      },
      {
        "number": 13,
        "title": "Practical Geometry - Circles",
        "urduTitle": "\u0639\u0645\u0644\u06cc \u062c\u06cc\u0648\u0645\u06cc\u0679\u0631\u06cc - \u062f\u0627\u0626\u0631\u06d2",
        "pageRange": "pp. 271-300",
        "topics": [
          "Circumscribed, Inscribed and Escribed Circles of a Triangle",
          "Drawing Direct and Transverse Common Tangents to two circles"
        ]
      }
    ]
  },
  {
    "id": "tb-pak-ur-10",
    "grade": "10",
    "subjectId": "pak_studies",
    "subjectName": "Pakistan Studies (Urdu)",
    "urduSubjectName": "\u0645\u0637\u0627\u0644\u0639\u06c1 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 (\u0627\u0631\u062f\u0648 \u0645\u06cc\u0688\u06cc\u0645)",
    "bookTitle": "Pakistan Studies 10th (Urdu Medium) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 11561547,
    "fileSizeFormatted": "11.0 MB",
    "totalPages": 142,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_pakistan-studies-urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 4,
    "chapters": [
      {
        "number": 5,
        "title": "\u062a\u0627\u0631\u06cc\u062e \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 (\u062d\u0635\u06c1 \u062f\u0648\u0645 1971 \u062a\u0627 \u062d\u0627\u0644)",
        "pageRange": "pp. 1-40",
        "topics": [
          "\u0630\u0648\u0627\u0644\u0641\u0642\u0627\u0631 \u0639\u0644\u06cc \u0628\u06be\u0679\u0648 \u062f\u0648\u0631\u060c 1973 \u06a9\u0627 \u0622\u0626\u06cc\u0646\u060c \u0636\u06cc\u0627\u0621 \u0627\u0644\u062d\u0642 \u062f\u0648\u0631\u060c \u0628\u06d2 \u0646\u0638\u06cc\u0631 \u0628\u06be\u0679\u0648 \u0648 \u0646\u0648\u0627\u0632 \u0634\u0631\u06cc\u0641 \u0627\u062f\u0648\u0627\u0631\u060c \u067e\u0631\u0648\u06cc\u0632 \u0645\u0634\u0631\u0641 \u062f\u0648\u0631"
        ]
      },
      {
        "number": 6,
        "title": "\u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u06d2 \u062e\u0627\u0631\u062c\u06c1 \u062a\u0639\u0644\u0642\u0627\u062a",
        "pageRange": "pp. 41-76",
        "topics": [
          "\u062e\u0627\u0631\u062c\u06c1 \u067e\u0627\u0644\u06cc\u0633\u06cc \u06a9\u06d2 \u0645\u0642\u0627\u0635\u062f\u060c \u0686\u06cc\u0646\u060c \u0627\u0645\u0631\u06cc\u06a9\u06c1\u060c \u0631\u0648\u0633\u060c \u0627\u0633\u0644\u0627\u0645\u06cc \u0645\u0645\u0627\u0644\u06a9 \u0627\u0648\u0631 \u06c1\u0645\u0633\u0627\u06cc\u06c1 \u0645\u0645\u0627\u0644\u06a9 \u0633\u06d2 \u062a\u0639\u0644\u0642\u0627\u062a\u060c \u0645\u0633\u0626\u0644\u06c1 \u06a9\u0634\u0645\u06cc\u0631"
        ]
      },
      {
        "number": 7,
        "title": "\u0645\u0639\u0627\u0634\u06cc \u062a\u0631\u0642\u06cc \u0627\u0648\u0631 \u0648\u0633\u0627\u0626\u0644",
        "pageRange": "pp. 77-114",
        "topics": [
          "\u0632\u0631\u0627\u0639\u062a\u060c \u0645\u0639\u062f\u0646\u06cc \u0648\u0633\u0627\u0626\u0644\u060c \u062a\u0648\u0627\u0646\u0627\u0626\u06cc \u06a9\u06d2 \u0628\u062d\u0631\u0627\u0646\u060c \u0633\u06cc \u067e\u06cc\u06a9 (CPEC) \u0627\u0648\u0631 \u0635\u0646\u0639\u062a\u06cc \u062a\u0631\u0642\u06cc"
        ]
      },
      {
        "number": 8,
        "title": "\u0622\u0628\u0627\u062f\u06cc\u060c \u0645\u0639\u0627\u0634\u0631\u06c1 \u0627\u0648\u0631 \u062b\u0642\u0627\u0641\u062a",
        "pageRange": "pp. 115-142",
        "topics": [
          "\u067e\u0627\u06a9\u0633\u062a\u0627\u0646\u06cc \u062b\u0642\u0627\u0641\u062a \u06a9\u06cc \u062e\u0635\u0648\u0635\u06cc\u0627\u062a\u060c \u0639\u0644\u0627\u0642\u0627\u0626\u06cc \u0632\u0628\u0627\u0646\u06cc\u06ba\u060c \u062a\u0639\u0644\u06cc\u0645\u06cc \u0646\u0638\u0627\u0645 \u0627\u0648\u0631 \u0635\u062d\u062a \u06a9\u06d2 \u0645\u0633\u0627\u0626\u0644"
        ]
      }
    ]
  },
  {
    "id": "tb-pak-10-eng",
    "grade": "10",
    "subjectId": "pak_studies",
    "subjectName": "Pakistan Studies",
    "urduSubjectName": "\u0645\u0637\u0627\u0644\u0639\u06c1 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646",
    "bookTitle": "Pakistan Studies 10th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 16286470,
    "fileSizeFormatted": "15.5 MB",
    "totalPages": 130,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_pakistan-studies.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 4,
    "chapters": [
      {
        "number": 5,
        "title": "History of Pakistan (Part-II 1971 to Present)",
        "urduTitle": "\u062a\u0627\u0631\u06cc\u062e \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 (\u062d\u0635\u06c1 \u062f\u0648\u0645)",
        "pageRange": "pp. 1-36",
        "topics": [
          "Z.A. Bhutto Reforms & 1973 Constitution",
          "Zia-ul-Haq Era & Islamization",
          "Democratic Eras of Benazir Bhutto and Nawaz Sharif",
          "Nuclear Tests of 1998 & Musharraf Era Devolution of Power"
        ]
      },
      {
        "number": 6,
        "title": "Pakistan in World Affairs (Foreign Policy)",
        "urduTitle": "\u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u06d2 \u062e\u0627\u0631\u062c\u06c1 \u062a\u0639\u0644\u0642\u0627\u062a",
        "pageRange": "pp. 37-70",
        "topics": [
          "Objectives and Principles of Foreign Policy",
          "Relations with China, Saudi Arabia, USA and Russia",
          "Pakistan and the Muslim World (OIC)",
          "Kashmir Dispute and Relations with India"
        ]
      },
      {
        "number": 7,
        "title": "Economic Development of Pakistan",
        "urduTitle": "\u0645\u0639\u0627\u0634\u06cc \u062a\u0631\u0642\u06cc",
        "pageRange": "pp. 71-102",
        "topics": [
          "Major Crops and Agricultural Problems",
          "Mineral and Energy Resources",
          "CPEC (China-Pakistan Economic Corridor)",
          "International Trade, Seaports and Dry Ports"
        ]
      },
      {
        "number": 8,
        "title": "Population, Society and Culture of Pakistan",
        "urduTitle": "\u0622\u0628\u0627\u062f\u06cc\u060c \u0645\u0639\u0627\u0634\u0631\u06c1 \u0627\u0648\u0631 \u062b\u0642\u0627\u0641\u062a",
        "pageRange": "pp. 103-130",
        "topics": [
          "Characteristics of Pakistani Society & Cultural Heritage",
          "Languages of Pakistan (Urdu, Punjabi, Sindhi, Pashto, Balochi)",
          "Education System and Healthcare Infrastructure",
          "Tourism and Cultural Festivals"
        ]
      }
    ]
  },
  {
    "id": "tb-phy-10-eng",
    "grade": "10",
    "subjectId": "physics",
    "subjectName": "Physics",
    "urduSubjectName": "\u0637\u0628\u06cc\u0639\u06cc\u0627\u062a",
    "bookTitle": "Physics 10th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 41982443,
    "fileSizeFormatted": "40.0 MB",
    "totalPages": 364,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_physics.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 9,
    "chapters": [
      {
        "number": 10,
        "title": "Simple Harmonic Motion and Waves",
        "urduTitle": "\u0633\u0627\u062f\u06c1 \u06c1\u0627\u0631\u0645\u0648\u0646\u06a9 \u0645\u0648\u0634\u0646 \u0627\u0648\u0631 \u0644\u06c1\u0631\u06cc\u06ba",
        "pageRange": "pp. 1-38",
        "topics": [
          "Mass-spring system, simple pendulum and SHM",
          "Damped Oscillations & Wave Motion",
          "Mechanical Waves (Transverse and Longitudinal)",
          "Ripple Tank: Reflection, Refraction, Diffraction"
        ]
      },
      {
        "number": 11,
        "title": "Sound",
        "urduTitle": "\u0622\u0648\u0627\u0632",
        "pageRange": "pp. 39-74",
        "topics": [
          "Sound Waves Nature & Speed",
          "Characteristics: Loudness, Pitch, Quality",
          "Intensity of Sound & Decibel Scale",
          "Reflection (Echo) & Ultrasound Applications in Medicine"
        ]
      },
      {
        "number": 12,
        "title": "Geometrical Optics",
        "urduTitle": "\u062c\u06cc\u0648\u0645\u06cc\u0679\u0631\u06cc\u06a9\u0644 \u0622\u067e\u0679\u06a9\u0633",
        "pageRange": "pp. 75-122",
        "topics": [
          "Reflection of Light & Spherical Mirrors",
          "Mirror Formula & Magnification",
          "Refraction of Light, Snell's Law & Refractive Index",
          "Total Internal Reflection & Fiber Optics",
          "Lenses Formula & Optical Instruments (Microscope, Telescope)"
        ]
      },
      {
        "number": 13,
        "title": "Electrostatics",
        "urduTitle": "\u0627\u0644\u06cc\u06a9\u0679\u0631\u0648\u0633\u0679\u06cc\u0679\u06a9\u0633",
        "pageRange": "pp. 123-164",
        "topics": [
          "Electric Charges & Electrostatic Induction",
          "Coulomb's Law of Force",
          "Electric Field & Potential",
          "Capacitors: Parallel Plate, Series & Parallel Combinations"
        ]
      },
      {
        "number": 14,
        "title": "Current Electricity",
        "urduTitle": "\u06a9\u0631\u0646\u0679 \u0627\u0644\u06cc\u06a9\u0679\u0631\u06cc\u0633\u0679\u06cc",
        "pageRange": "pp. 165-214",
        "topics": [
          "Electric Current & Potential Difference",
          "Ohm's Law & Resistance",
          "Resistors in Series and Parallel",
          "Joule's Law & Electric Power (Kilowatt-Hour)",
          "Hazards of Electricity and Safe Wiring (Fuses, Earth Wire)"
        ]
      },
      {
        "number": 15,
        "title": "Electromagnetism",
        "urduTitle": "\u0627\u0644\u06cc\u06a9\u0679\u0631\u0648 \u0645\u0642\u0646\u0627\u0637\u06cc\u0633\u06cc\u062a",
        "pageRange": "pp. 215-262",
        "topics": [
          "Magnetic Effect of Current & Right Hand Rule",
          "Force on Current-Carrying Conductor in Magnetic Field",
          "Electromagnetic Induction & Faraday's Law",
          "Lenz's Law & AC Generator",
          "Mutual Induction & Step-Up / Step-Down Transformers"
        ]
      },
      {
        "number": 16,
        "title": "Basic Electronics",
        "urduTitle": "\u0628\u0646\u06cc\u0627\u062f\u06cc \u0627\u0644\u06cc\u06a9\u0679\u0631\u0627\u0646\u06a9\u0633",
        "pageRange": "pp. 263-304",
        "topics": [
          "Thermionic Emission & Cathode Rays",
          "Deflection of Electrons by Electric and Magnetic Fields",
          "Cathode Ray Oscilloscope (CRO)",
          "Analogue and Digital Electronics",
          "Logic Gates: AND, OR, NOT, NAND, NOR Truth Tables"
        ]
      },
      {
        "number": 17,
        "title": "Information & Communication Technology (ICT)",
        "urduTitle": "\u0627\u0646\u0641\u0627\u0631\u0645\u06cc\u0634\u0646 \u0627\u06cc\u0646\u0688 \u06a9\u0645\u06cc\u0648\u0646\u06cc\u06a9\u06cc\u0634\u0646 \u0679\u06cc\u06a9\u0646\u0627\u0644\u0648\u062c\u06cc",
        "pageRange": "pp. 305-334",
        "topics": [
          "Components of ICT & Transmission of Electrical Signals",
          "Optical Fibers, Microwaves and Satellites",
          "Primary and Secondary Storage Media (Hard Disk, Flash)",
          "Internet, Email and Cybersecurity Risks"
        ]
      },
      {
        "number": 18,
        "title": "Atomic and Nuclear Physics",
        "urduTitle": "\u0627\u06cc\u0679\u0645\u06cc \u0627\u0648\u0631 \u0646\u06cc\u0648\u06a9\u0644\u06cc\u0627\u0626\u06cc \u0641\u0632\u06a9\u0633",
        "pageRange": "pp. 335-364",
        "topics": [
          "Atomic Nucleus Structure and Isotopes",
          "Natural Radioactivity: Alpha, Beta and Gamma Rays",
          "Half-Life Calculations and Radioactive Decay",
          "Nuclear Fission and Nuclear Fusion Reactions",
          "Radiation Hazards and Safety Precautions"
        ]
      }
    ]
  },
  {
    "id": "tb-urd-10-ur",
    "grade": "10",
    "subjectId": "urdu",
    "subjectName": "Urdu",
    "urduSubjectName": "\u0627\u0631\u062f\u0648 \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "Urdu Lazmi 10th - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE National Curriculum Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 15134291,
    "fileSizeFormatted": "14.4 MB",
    "totalPages": 174,
    "fileUrl": "/fbise_books/Class_10/Access Book & Notes_urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 12,
    "chapters": [
      {
        "number": 1,
        "title": "Mirza Muhammad Saeed - Shahid Ahmad Dehlvi",
        "urduTitle": "\u0645\u0631\u0632\u0627 \u0645\u062d\u0645\u062f \u0633\u0639\u06cc\u062f - \u0634\u0627\u06c1\u062f \u0627\u062d\u0645\u062f \u062f\u06c1\u0644\u0648\u06cc",
        "pageRange": "pp. 1-16",
        "topics": [
          "\u062e\u0627\u06a9\u06c1 \u0646\u06af\u0627\u0631\u06cc\u060c \u0627\u062f\u0628\u06cc \u062e\u062f\u0645\u0627\u062a \u0627\u0648\u0631 \u0627\u0633\u0644\u0648\u0628"
        ]
      },
      {
        "number": 2,
        "title": "Nazaria-e-Pakistan - Dr. Ghulam Mustafa Khan",
        "urduTitle": "\u0646\u0638\u0631\u06cc\u06c1 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 - \u0688\u0627\u06a9\u0679\u0631 \u063a\u0644\u0627\u0645 \u0645\u0635\u0637\u0641\u06cc\u0670 \u062e\u0627\u0646",
        "pageRange": "pp. 17-30",
        "topics": [
          "\u062a\u062d\u0631\u06cc\u06a9 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u0627 \u067e\u0633 \u0645\u0646\u0638\u0631 \u0627\u0648\u0631 \u0627\u0633\u0644\u0627\u0645\u06cc \u0627\u0642\u062f\u0627\u0631"
        ]
      },
      {
        "number": 3,
        "title": "Paristan ki Malika - Ashraf Subuhi",
        "urduTitle": "\u067e\u0631\u0633\u062a\u0627\u0646 \u06a9\u06cc \u0645\u0644\u06a9\u06c1 - \u0627\u0634\u0631\u0641 \u0635\u0628\u0648\u062d\u06cc",
        "pageRange": "pp. 31-44",
        "topics": [
          "\u062f\u0627\u0633\u062a\u0627\u0646\u0648\u06cc \u0627\u0633\u0644\u0648\u0628 \u0627\u0648\u0631 \u06a9\u0631\u062f\u0627\u0631 \u0646\u06af\u0627\u0631\u06cc"
        ]
      },
      {
        "number": 4,
        "title": "Urdu Adab mein Eid-ul-Fitr - Dr. Waheed Qureshi",
        "urduTitle": "\u0627\u0631\u062f\u0648 \u0627\u062f\u0628 \u0645\u06cc\u06ba \u0639\u06cc\u062f \u0627\u0644\u0641\u0637\u0631 - \u0688\u0627\u06a9\u0679\u0631 \u0648\u062d\u06cc\u062f \u0642\u0631\u06cc\u0634\u06cc",
        "pageRange": "pp. 45-58",
        "topics": [
          "\u062a\u06c1\u0648\u0627\u0631 \u0627\u0648\u0631 \u0627\u062f\u0628\u06cc \u0631\u0648\u0627\u06cc\u0627\u062a \u06a9\u0627 \u062a\u0646\u0642\u06cc\u062f\u06cc \u062c\u0627\u0626\u0632\u06c1"
        ]
      },
      {
        "number": 5,
        "title": "Mujhe Mere Doston se Bachao - Sajjad Haider Yaldram",
        "urduTitle": "\u0645\u062c\u06be\u06d2 \u0645\u06cc\u0631\u06d2 \u062f\u0648\u0633\u062a\u0648\u06ba \u0633\u06d2 \u0628\u0686\u0627\u0624 - \u0633\u062c\u0627\u062f \u062d\u06cc\u062f\u0631 \u06cc\u0644\u062f\u0631\u0645",
        "pageRange": "pp. 59-72",
        "topics": [
          "\u0637\u0646\u0632 \u0648 \u0645\u0632\u0627\u062d \u0627\u0648\u0631 \u0634\u062e\u0635\u06cc \u0645\u06a9\u0627\u0644\u0645\u06c1 \u0646\u06af\u0627\u0631\u06cc"
        ]
      },
      {
        "number": 6,
        "title": "Nam Deo Mali - Maulvi Abdul Haq",
        "urduTitle": "\u0646\u0627\u0645 \u062f\u06cc\u0648 \u0645\u0627\u0644\u06cc - \u0645\u0648\u0644\u0648\u06cc \u0639\u0628\u062f\u0627\u0644\u062d\u0642",
        "pageRange": "pp. 73-86",
        "topics": [
          "\u0645\u062d\u0646\u062a \u06a9\u06cc \u0639\u0638\u0645\u062a \u0627\u0648\u0631 \u0633\u0648\u0627\u0646\u062d\u06cc \u062e\u0627\u06a9\u06c1"
        ]
      },
      {
        "number": 7,
        "title": "Ali Bakhsh - Qudrat Ullah Shahab",
        "urduTitle": "\u0639\u0644\u06cc \u0628\u062e\u0634 - \u0642\u062f\u0631\u062a \u0627\u0644\u0644\u06c1 \u0634\u06c1\u0627\u0628",
        "pageRange": "pp. 87-100",
        "topics": [
          "\u0639\u0644\u0627\u0645\u06c1 \u0627\u0642\u0628\u0627\u0644 \u06a9\u06d2 \u0630\u0627\u062a\u06cc \u0645\u0644\u0627\u0632\u0645 \u06a9\u06cc \u06cc\u0627\u062f\u062f\u0627\u0634\u062a\u06cc\u06ba"
        ]
      },
      {
        "number": 8,
        "title": "Hamd - Hafeez Jalandhari",
        "urduTitle": "\u062d\u0645\u062f - \u062d\u0641\u06cc\u0638 \u062c\u0627\u0644\u0646\u062f\u06be\u0631\u06cc",
        "pageRange": "pp. 101-110",
        "topics": [
          "\u0642\u062f\u0631\u062a \u0627\u0644\u0670\u06c1\u06cc \u06a9\u06d2 \u0645\u0638\u0627\u06c1\u0631 \u0627\u0648\u0631 \u0627\u0634\u0639\u0627\u0631 \u06a9\u06cc \u062a\u0634\u0631\u06cc\u062d"
        ]
      },
      {
        "number": 9,
        "title": "Naat - Ehsan Danish",
        "urduTitle": "\u0646\u0639\u062a - \u0627\u062d\u0633\u0627\u0646 \u062f\u0627\u0646\u0634",
        "pageRange": "pp. 111-120",
        "topics": [
          "\u0645\u062d\u0633\u0646 \u0627\u0646\u0633\u0627\u0646\u06cc\u062a \ufdfa \u06a9\u06cc \u0633\u06cc\u0631\u062a \u0637\u06cc\u0628\u06c1 \u06a9\u0627 \u0628\u06cc\u0627\u0646"
        ]
      },
      {
        "number": 10,
        "title": "Midan-e-Karbala mein Subah ka Manzar - Mir Anees",
        "urduTitle": "\u0645\u06cc\u062f\u0627\u0646 \u06a9\u0631\u0628\u0644\u0627 \u0645\u06cc\u06ba \u0635\u0628\u062d \u06a9\u0627 \u0645\u0646\u0638\u0631 - \u0645\u06cc\u0631 \u0627\u0646\u06cc\u0633",
        "pageRange": "pp. 121-134",
        "topics": [
          "\u0645\u0631\u062b\u06cc\u06c1 \u0646\u06af\u0627\u0631\u06cc\u060c \u0641\u0635\u0627\u062d\u062a \u0648 \u0628\u0644\u0627\u063a\u062a \u0627\u0648\u0631 \u0645\u0646\u0638\u0631 \u0646\u06af\u0627\u0631\u06cc"
        ]
      },
      {
        "number": 11,
        "title": "Ghazliyat (Hasrat Mohani, Jigar Muradabadi)",
        "urduTitle": "\u063a\u0632\u0644\u06cc\u0627\u062a - \u062d\u0633\u0631\u062a \u0645\u0648\u06c1\u0627\u0646\u06cc \u0648 \u062c\u06af\u0631 \u0645\u0631\u0627\u062f \u0622\u0628\u0627\u062f\u06cc",
        "pageRange": "pp. 135-150",
        "topics": [
          "\u062a\u063a\u0632\u0644\u060c \u062a\u0635\u0648\u0641 \u0627\u0648\u0631 \u0634\u0639\u0631\u06cc \u0645\u062d\u0627\u0633\u0646"
        ]
      },
      {
        "number": 12,
        "title": "Qawaid-o-Insha & Mazmoon Nigari",
        "urduTitle": "\u0642\u0648\u0627\u0639\u062f \u0648 \u0627\u0646\u0634\u0627\u0621 \u0627\u0648\u0631 \u0645\u0636\u0645\u0648\u0646 \u0646\u06af\u0627\u0631\u06cc",
        "pageRange": "pp. 151-174",
        "topics": [
          "\u0635\u0646\u0627\u0626\u0639 \u0628\u062f\u0627\u0626\u0639\u060c \u062a\u0644\u062e\u06cc\u0635 \u0646\u06af\u0627\u0631\u06cc\u060c \u0645\u0636\u0627\u0645\u06cc\u0646 \u0627\u0648\u0631 \u062a\u0641\u06c1\u06cc\u0645 \u0639\u0628\u0627\u0631\u062a"
        ]
      }
    ]
  },
  {
    "id": "tb-bio-11-eng",
    "grade": "11",
    "subjectId": "biology",
    "subjectName": "Biology",
    "urduSubjectName": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a",
    "bookTitle": "Biology 11th (HSSC-I) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 49870016,
    "fileSizeFormatted": "47.6 MB",
    "totalPages": 432,
    "fileUrl": "/fbise_books/Class_11/Access Book & Notes_biology.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 14,
    "chapters": [
      {
        "number": 1,
        "title": "Cell Structure and Function",
        "pageRange": "pp. 1-32",
        "topics": [
          "Techniques in Cell Biology, Ultra-structure of Organelles, Cytoskeleton"
        ]
      },
      {
        "number": 2,
        "title": "Biological Molecules",
        "pageRange": "pp. 33-64",
        "topics": [
          "Water, Carbohydrates, Proteins, Lipids, Nucleic Acids"
        ]
      },
      {
        "number": 3,
        "title": "Enzymes",
        "pageRange": "pp. 65-86",
        "topics": [
          "Mechanism of Enzyme Action, Enzyme Kinetics, Inhibition"
        ]
      },
      {
        "number": 4,
        "title": "Bioenergetics",
        "pageRange": "pp. 87-122",
        "topics": [
          "Photosynthetic Pigments, Light & Dark Reactions, Respiration, Krebs Cycle, Chemiosmosis"
        ]
      },
      {
        "number": 5,
        "title": "Acellular Life (Viruses)",
        "pageRange": "pp. 123-148",
        "topics": [
          "Structure of Viruses, Bacteriophage Life Cycle, Retroviruses & AIDS, Hepatitis"
        ]
      },
      {
        "number": 6,
        "title": "Prokaryotes (Bacteria)",
        "pageRange": "pp. 149-182",
        "topics": [
          "Bacterial Structure, Nutrition, Reproduction, Economic Importance, Control of Bacteria"
        ]
      },
      {
        "number": 7,
        "title": "Protists and Fungi",
        "pageRange": "pp. 183-220",
        "topics": [
          "Protozoa, Algae, Slime Molds, Fungal Structure, Mycorrhizae and Lichens"
        ]
      },
      {
        "number": 8,
        "title": "Diversity Among Plants",
        "pageRange": "pp. 221-260",
        "topics": [
          "Bryophytes, Pteridophytes, Gymnosperms and Angiosperms, Alternation of Generations"
        ]
      },
      {
        "number": 9,
        "title": "Diversity Among Animals",
        "pageRange": "pp. 261-300",
        "topics": [
          "Parazoa and Eumetazoa, Invertebrate Phyla, Chordates and Vertebrate Classes"
        ]
      },
      {
        "number": 10,
        "title": "Form and Function in Plants",
        "pageRange": "pp. 301-332",
        "topics": [
          "Nutrition in Plants, Transport of Water and Minerals, Pressure Flow Hypothesis"
        ]
      },
      {
        "number": 11,
        "title": "Digestion",
        "pageRange": "pp. 333-360",
        "topics": [
          "Digestion in Invertebrates and Humans, Swallowing, Stomach, Small Intestine, Liver"
        ]
      },
      {
        "number": 12,
        "title": "Circulation",
        "pageRange": "pp. 361-392",
        "topics": [
          "Open vs Closed Circulatory Systems, Human Heart, Blood Pressure, Lymphatic System"
        ]
      },
      {
        "number": 13,
        "title": "Immunity",
        "pageRange": "pp. 393-412",
        "topics": [
          "Innate and Adaptive Immunity, B & T Lymphocytes, Antibodies and Vaccines"
        ]
      },
      {
        "number": 14,
        "title": "Respiration",
        "pageRange": "pp. 413-432",
        "topics": [
          "Respiratory Surfaces, Human Ventilation, Gas Transport (Oxygen & CO2 Hemoglobin)"
        ]
      }
    ]
  },
  {
    "id": "tb-chm-11-eng",
    "grade": "11",
    "subjectId": "chemistry",
    "subjectName": "Chemistry",
    "urduSubjectName": "\u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc",
    "bookTitle": "Chemistry 11th (HSSC-I) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 36731665,
    "fileSizeFormatted": "35.0 MB",
    "totalPages": 418,
    "fileUrl": "/fbise_books/Class_11/Access Book & Notes_chemistry.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 12,
    "chapters": [
      {
        "number": 1,
        "title": "Stoichiometry",
        "pageRange": "pp. 1-36",
        "topics": [
          "Mole, Molar Volume, Avogadro's Number, Limiting Reactant, Yield (Theoretical, Actual, Percent)"
        ]
      },
      {
        "number": 2,
        "title": "Atomic Structure",
        "pageRange": "pp. 37-78",
        "topics": [
          "Discovery of Subatomic Particles, Planck's Quantum Theory, Bohr's Model, Quantum Numbers, Orbitals"
        ]
      },
      {
        "number": 3,
        "title": "Theories of Covalent Bonding & Shapes",
        "pageRange": "pp. 79-122",
        "topics": [
          "VSEPR Theory, Valence Bond Theory (Hybridization sp3, sp2, sp), Molecular Orbital Theory"
        ]
      },
      {
        "number": 4,
        "title": "States of Matter I: Gases",
        "pageRange": "pp. 123-162",
        "topics": [
          "Gas Laws (Boyle, Charles, Avogadro, Dalton, Graham), Ideal Gas Equation, Real Gases & van der Waals"
        ]
      },
      {
        "number": 5,
        "title": "States of Matter II: Liquids",
        "pageRange": "pp. 163-196",
        "topics": [
          "Intermolecular Forces (Dipole, Hydrogen Bonding), Vapor Pressure, Surface Tension, Liquid Crystals"
        ]
      },
      {
        "number": 6,
        "title": "States of Matter III: Solids",
        "pageRange": "pp. 197-230",
        "topics": [
          "Crystalline vs Amorphous, Crystal Lattice & Unit Cell, Types of Crystals (Ionic, Covalent, Molecular, Metallic)"
        ]
      },
      {
        "number": 7,
        "title": "Chemical Equilibrium",
        "pageRange": "pp. 231-266",
        "topics": [
          "Reversible Reactions, Kc, Kp, Le-Chatelier's Principle and Industrial Applications (Haber's Process)"
        ]
      },
      {
        "number": 8,
        "title": "Acids, Bases and Chemical Equilibrium",
        "pageRange": "pp. 267-302",
        "topics": [
          "Ionization of Water, pH, Buffer Solutions, Solubility Product (Ksp) & Common Ion Effect"
        ]
      },
      {
        "number": 9,
        "title": "Chemical Kinetics",
        "pageRange": "pp. 303-338",
        "topics": [
          "Rate of Reaction, Order and Molecularity, Half-Life Method, Arrhenius Equation and Activation Energy"
        ]
      },
      {
        "number": 10,
        "title": "Solutions and Colloids",
        "pageRange": "pp. 339-368",
        "topics": [
          "Concentration Units, Raoult's Law, Colligative Properties (Boiling Point Elevation, Freezing Depression)"
        ]
      },
      {
        "number": 11,
        "title": "Thermochemistry",
        "pageRange": "pp. 369-394",
        "topics": [
          "Spontaneous Processes, First Law of Thermodynamics, Enthalpy, Hess's Law, Born-Haber Cycle"
        ]
      },
      {
        "number": 12,
        "title": "Electrochemistry",
        "pageRange": "pp. 395-418",
        "topics": [
          "Oxidation States, Electrochemical Cells, Standard Electrode Potentials, Electrochemical Series, Batteries"
        ]
      }
    ]
  },
  {
    "id": "tb-cs-11-eng",
    "grade": "11",
    "subjectId": "computer_science",
    "subjectName": "Computer Science",
    "urduSubjectName": "\u06a9\u0645\u067e\u06cc\u0648\u0679\u0631 \u0633\u0627\u0626\u0646\u0633",
    "bookTitle": "Computer Science 11th (HSSC-I) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 22790457,
    "fileSizeFormatted": "21.7 MB",
    "totalPages": 226,
    "fileUrl": "/fbise_books/Class_11/Access Book & Notes_computer-science.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 6,
    "chapters": [
      {
        "number": 1,
        "title": "Overview of Computer System",
        "pageRange": "pp. 1-38",
        "topics": [
          "Hardware Architecture, Microprocessors, Primary & Secondary Storage, Bus Interconnections"
        ]
      },
      {
        "number": 2,
        "title": "Computer Memory and Storage Devices",
        "pageRange": "pp. 39-72",
        "topics": [
          "RAM, ROM, Cache Memory, Virtual Memory, Solid State Drives (SSD) and Optical Storage"
        ]
      },
      {
        "number": 3,
        "title": "Central Processing Unit & Instruction Cycle",
        "pageRange": "pp. 73-108",
        "topics": [
          "Registers, ALU, Control Unit, Fetch-Decode-Execute Cycle, Instruction Formats"
        ]
      },
      {
        "number": 4,
        "title": "Operating Systems & System Software",
        "pageRange": "pp. 109-152",
        "topics": [
          "Process Management, CPU Scheduling Algorithms, Deadlocks, Memory Management & Paging"
        ]
      },
      {
        "number": 5,
        "title": "Data Communication and Networks",
        "pageRange": "pp. 153-192",
        "topics": [
          "Data Transmission Modes, Multiplexing, Switching Techniques, Network Protocols & IP Addressing"
        ]
      },
      {
        "number": 6,
        "title": "Information Security & Computer Ethics",
        "pageRange": "pp. 193-226",
        "topics": [
          "Threats to Information Security, Cryptography (Symmetric & Asymmetric), Firewalls, Cyber Law in Pakistan"
        ]
      }
    ]
  },
  {
    "id": "tb-eng-11-eng",
    "grade": "11",
    "subjectId": "english",
    "subjectName": "English",
    "urduSubjectName": "\u0627\u0646\u06af\u0631\u06cc\u0632\u06cc \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "English Compulsory 11th (HSSC-I) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 21614654,
    "fileSizeFormatted": "20.6 MB",
    "totalPages": 220,
    "fileUrl": "/fbise_books/Class_11/Access Book & Notes_english.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 15,
    "chapters": [
      {
        "number": 1,
        "title": "Button, Button - Richard Matheson",
        "pageRange": "pp. 1-16",
        "topics": [
          "Short Story analysis, moral dilemma, character motivations"
        ]
      },
      {
        "number": 2,
        "title": "Clearing in the Sky - Jesse Stuart",
        "pageRange": "pp. 17-28",
        "topics": [
          "Father's grit, nature appreciation, descriptive vocabulary"
        ]
      },
      {
        "number": 3,
        "title": "Dark they were, and Golden-Eyed - Ray Bradbury",
        "pageRange": "pp. 29-42",
        "topics": [
          "Science fiction themes, Martian transformation, metaphorical language"
        ]
      },
      {
        "number": 4,
        "title": "Thank You, M'am - Langston Hughes",
        "pageRange": "pp. 43-52",
        "topics": [
          "Compassion and character building, dialogue mechanics"
        ]
      },
      {
        "number": 5,
        "title": "The Piece of String - Guy de Maupassant",
        "pageRange": "pp. 53-64",
        "topics": [
          "False accusation, tragedy of human nature, irony"
        ]
      },
      {
        "number": 6,
        "title": "The Reward - Lord Dunsany",
        "pageRange": "pp. 65-76",
        "topics": [
          "Ambition, determination and perseverance"
        ]
      },
      {
        "number": 7,
        "title": "The Use of Force - William Carlos Williams",
        "pageRange": "pp. 77-86",
        "topics": [
          "Doctor-patient struggle, psychological tension"
        ]
      },
      {
        "number": 8,
        "title": "The Gulistan of Sa'di",
        "pageRange": "pp. 87-98",
        "topics": [
          "Parables and moral maxims, translation analysis"
        ]
      },
      {
        "number": 9,
        "title": "The Foolish Quack",
        "pageRange": "pp. 99-108",
        "topics": [
          "Folk tale, humor and satirical lesson"
        ]
      },
      {
        "number": 10,
        "title": "A Mild Attack of Locusts - Doris Lessing",
        "pageRange": "pp. 109-120",
        "topics": [
          "Natural disaster, resilience of farmers, sensory descriptions"
        ]
      },
      {
        "number": 11,
        "title": "Poems: The Rain, Night Mail, Loveliest of Trees",
        "pageRange": "pp. 121-150",
        "topics": [
          "Poetic meters, stanza forms, literary devices"
        ]
      },
      {
        "number": 12,
        "title": "Poems: Ozymandias, The Feed, The Hollow Men",
        "pageRange": "pp. 151-175",
        "topics": [
          "Theme of transience of power, modern spiritual decay"
        ]
      },
      {
        "number": 13,
        "title": "One-Act Plays: Heat Lightning",
        "pageRange": "pp. 176-192",
        "topics": [
          "Dramatic suspense, stage directions, dialogue delivery"
        ]
      },
      {
        "number": 14,
        "title": "One-Act Plays: A Visit to a Small Planet - Gore Vidal",
        "pageRange": "pp. 193-208",
        "topics": [
          "Satire on human civilization, extraterrestrial visitor"
        ]
      },
      {
        "number": 15,
        "title": "One-Act Plays: The Oyster and the Pearl",
        "pageRange": "pp. 209-220",
        "topics": [
          "Community warmth, hope, human goodness"
        ]
      }
    ]
  },
  {
    "id": "tb-isl-11-ur",
    "grade": "11",
    "subjectId": "islamiat",
    "subjectName": "Islamic Education",
    "urduSubjectName": "\u0627\u0633\u0644\u0627\u0645\u06cc \u062a\u0639\u0644\u06cc\u0645\u0627\u062a \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "Islamic Education 11th (HSSC-I) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 12925214,
    "fileSizeFormatted": "12.3 MB",
    "totalPages": 151,
    "fileUrl": "/fbise_books/Class_11/Access Book & Notes_islamiat.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 4,
    "chapters": [
      {
        "number": 1,
        "title": "\u0628\u0646\u06cc\u0627\u062f\u06cc \u0639\u0642\u0627\u0626\u062f \u0648 \u0639\u0628\u0627\u062f\u0627\u062a",
        "pageRange": "pp. 1-42",
        "topics": [
          "\u0639\u0642\u06cc\u062f\u06c1 \u062a\u0648\u062d\u06cc\u062f\u060c \u0631\u0633\u0627\u0644\u062a\u060c \u0645\u0644\u0627\u0626\u06a9\u06c1\u060c \u06a9\u062a\u0628 \u0633\u0645\u0627\u0648\u06cc\u060c \u0622\u062e\u0631\u062a \u0627\u0648\u0631 \u0646\u0645\u0627\u0632\u060c \u0631\u0648\u0632\u06c1\u060c \u0632\u06a9\u0648\u0670\u06c3\u060c \u062d\u062c \u06a9\u0627 \u0641\u0644\u0633\u0641\u06c1"
        ]
      },
      {
        "number": 2,
        "title": "\u0633\u06cc\u0631\u062a \u0637\u06cc\u0628\u06c1 \u0627\u0648\u0631 \u0627\u0633\u0648\u06c1 \u062d\u0633\u0646\u06c1",
        "pageRange": "pp. 43-82",
        "topics": [
          "\u0645\u06a9\u06cc \u0648 \u0645\u062f\u0646\u06cc \u0632\u0646\u062f\u06af\u06cc \u06a9\u06d2 \u0627\u06c1\u0645 \u0648\u0627\u0642\u0639\u0627\u062a\u060c \u062e\u0637\u0628\u06c1 \u062d\u062c\u06c3 \u0627\u0644\u0648\u062f\u0627\u0639 \u06a9\u06d2 \u0622\u0641\u0627\u0642\u06cc \u0627\u0635\u0648\u0644\u060c \u0646\u0628\u06cc \u06a9\u0631\u06cc\u0645 \ufdfa \u0628\u062d\u06cc\u062b\u06cc\u062a \u0645\u0639\u0644\u0645 \u0648 \u0631\u062d\u0645\u062a \u0644\u0644\u0639\u0627\u0644\u0645\u06cc\u0646"
        ]
      },
      {
        "number": 3,
        "title": "\u0627\u062e\u0644\u0627\u0642\u06cc\u0627\u062a \u0627\u0648\u0631 \u0627\u0633\u0644\u0627\u0645\u06cc \u062a\u0645\u062f\u0646",
        "pageRange": "pp. 83-118",
        "topics": [
          "\u0634\u062c\u0627\u0639\u062a\u060c \u0639\u062f\u0644 \u0648 \u0627\u0646\u0635\u0627\u0641\u060c \u0639\u0641\u0648 \u0648 \u062f\u0631\u06af\u0632\u0631\u060c \u062d\u0642\u0648\u0642 \u0648\u0627\u0644\u062f\u06cc\u0646 \u0648 \u0627\u0633\u0627\u062a\u0630\u06c1\u060c \u0627\u0633\u0644\u0627\u0645\u06cc \u0641\u0644\u0627\u062d\u06cc \u0631\u06cc\u0627\u0633\u062a \u06a9\u0627 \u062a\u0635\u0648\u0631"
        ]
      },
      {
        "number": 4,
        "title": "\u0642\u0631\u0622\u0646 \u0648 \u062d\u062f\u06cc\u062b \u06a9\u0627 \u0645\u0637\u0627\u0644\u0639\u06c1",
        "pageRange": "pp. 119-151",
        "topics": [
          "\u0645\u0646\u062a\u062e\u0628 \u0642\u0631\u0622\u0646\u06cc \u0622\u06cc\u0627\u062a \u0627\u0648\u0631 \u0627\u062d\u0627\u062f\u06cc\u062b \u0646\u0628\u0648\u06cc \u06a9\u0627 \u062a\u0631\u062c\u0645\u06c1 \u0648 \u062a\u0634\u0631\u06cc\u062d \u0627\u0648\u0631 \u0631\u0648\u0632\u0645\u0631\u06c1 \u0646\u0641\u0627\u0630"
        ]
      }
    ]
  },
  {
    "id": "tb-mat-11-eng",
    "grade": "11",
    "subjectId": "mathematics",
    "subjectName": "Mathematics",
    "urduSubjectName": "\u0631\u06cc\u0627\u0636\u06cc",
    "bookTitle": "Mathematics 11th (HSSC-I) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 23044519,
    "fileSizeFormatted": "22.0 MB",
    "totalPages": 274,
    "fileUrl": "/fbise_books/Class_11/Access Book & Notes_mathematics.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 14,
    "chapters": [
      {
        "number": 1,
        "title": "Number Systems",
        "pageRange": "pp. 1-22",
        "topics": [
          "Real and Complex Numbers, Argand Diagram, De Moivre's Theorem"
        ]
      },
      {
        "number": 2,
        "title": "Sets, Functions and Groups",
        "pageRange": "pp. 23-48",
        "topics": [
          "Logic and Truth Tables, Functions, Introduction to Group Theory"
        ]
      },
      {
        "number": 3,
        "title": "Matrices and Determinants",
        "pageRange": "pp. 49-80",
        "topics": [
          "Rank of Matrix, Echelon & Reduced Echelon Form, System of Linear Equations, Cramer's Rule"
        ]
      },
      {
        "number": 4,
        "title": "Quadratic Equations",
        "pageRange": "pp. 81-106",
        "topics": [
          "Roots of Unity, Cube and Fourth Roots, Remainder Theorem, Reducible Equations"
        ]
      },
      {
        "number": 5,
        "title": "Partial Fractions",
        "pageRange": "pp. 107-120",
        "topics": [
          "Partial Fraction Decomposition Techniques"
        ]
      },
      {
        "number": 6,
        "title": "Sequences and Series",
        "pageRange": "pp. 121-148",
        "topics": [
          "Arithmetic, Geometric, Harmonic Progressions & Means, Infinite Geometric Series"
        ]
      },
      {
        "number": 7,
        "title": "Permutation, Combination and Probability",
        "pageRange": "pp. 149-174",
        "topics": [
          "Permutations, Combinations, Probability Theorems, Addition and Multiplication Laws"
        ]
      },
      {
        "number": 8,
        "title": "Mathematical Induction & Binomial Theorem",
        "pageRange": "pp. 175-196",
        "topics": [
          "Principle of Mathematical Induction, Binomial Theorem for any Index, Approximations"
        ]
      },
      {
        "number": 9,
        "title": "Fundamentals of Trigonometry",
        "pageRange": "pp. 197-214",
        "topics": [
          "Radian Measurement, Trigonometric Functions of Standard Angles, Fundamental Identities"
        ]
      },
      {
        "number": 10,
        "title": "Trigonometric Identities",
        "pageRange": "pp. 215-230",
        "topics": [
          "Deductions from Fundamental Law, Double, Half and Triple Angle Formulas"
        ]
      },
      {
        "number": 11,
        "title": "Trigonometric Functions and Their Graphs",
        "pageRange": "pp. 231-242",
        "topics": [
          "Periodicity of Trigonometric Functions, Graphs of sin, cos, tan"
        ]
      },
      {
        "number": 12,
        "title": "Applications of Trigonometry",
        "pageRange": "pp. 243-258",
        "topics": [
          "Law of Sines, Law of Cosines, Law of Tangents, Circles connected with Triangles"
        ]
      },
      {
        "number": 13,
        "title": "Inverse Trigonometric Functions",
        "pageRange": "pp. 259-266",
        "topics": [
          "Inverse Functions, Domain, Range and Addition Formulas"
        ]
      },
      {
        "number": 14,
        "title": "Solutions of Trigonometric Equations",
        "pageRange": "pp. 267-274",
        "topics": [
          "General Solutions of Trigonometric Equations"
        ]
      }
    ]
  },
  {
    "id": "tb-phy-11-eng",
    "grade": "11",
    "subjectId": "physics",
    "subjectName": "Physics",
    "urduSubjectName": "\u0637\u0628\u06cc\u0639\u06cc\u0627\u062a",
    "bookTitle": "Physics 11th (HSSC-I) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 34327335,
    "fileSizeFormatted": "32.7 MB",
    "totalPages": 292,
    "fileUrl": "/fbise_books/Class_11/Access Book & Notes_physics.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 11,
    "chapters": [
      {
        "number": 1,
        "title": "Measurements",
        "pageRange": "pp. 1-24",
        "topics": [
          "Errors and Uncertainties, Precision & Accuracy, Significant Figures, Dimensional Analysis"
        ]
      },
      {
        "number": 2,
        "title": "Vectors and Equilibrium",
        "pageRange": "pp. 25-54",
        "topics": [
          "Vector Addition by Rectangular Components, Dot and Cross Products, Torque, Conditions of Equilibrium"
        ]
      },
      {
        "number": 3,
        "title": "Motion and Force",
        "pageRange": "pp. 55-88",
        "topics": [
          "Velocity-Time Graphs, Momentum and Impulse, Elastic and Inelastic Collisions, Projectile Motion, Rocket Propulsion"
        ]
      },
      {
        "number": 4,
        "title": "Work and Energy",
        "pageRange": "pp. 89-114",
        "topics": [
          "Work done by Variable Force, Gravitational Potential Energy, Escape Velocity, Non-Conventional Energy Sources"
        ]
      },
      {
        "number": 5,
        "title": "Circular Motion",
        "pageRange": "pp. 115-146",
        "topics": [
          "Angular Displacement, Velocity & Acceleration, Centripetal Force, Moment of Inertia, Angular Momentum, Satellites & Weightlessness"
        ]
      },
      {
        "number": 6,
        "title": "Fluid Dynamics",
        "pageRange": "pp. 147-168",
        "topics": [
          "Viscous Drag & Stokes' Law, Terminal Velocity, Equation of Continuity, Bernoulli's Equation and Applications"
        ]
      },
      {
        "number": 7,
        "title": "Oscillations",
        "pageRange": "pp. 169-194",
        "topics": [
          "Simple Harmonic Motion, Phase, Simple Pendulum, Energy Conservation in SHM, Damped & Forced Oscillations, Resonance"
        ]
      },
      {
        "number": 8,
        "title": "Waves",
        "pageRange": "pp. 195-224",
        "topics": [
          "Speed of Sound in Air (Laplace Correction), Superposition of Waves, Interference, Stationary Waves (Strings & Air Columns), Doppler Effect"
        ]
      },
      {
        "number": 9,
        "title": "Physical Optics",
        "pageRange": "pp. 225-252",
        "topics": [
          "Wavefronts & Huygens' Principle, Young's Double Slit Experiment, Thin Film Interference, Newton's Rings, Diffraction Grating, Polarization"
        ]
      },
      {
        "number": 10,
        "title": "Optical Instruments",
        "pageRange": "pp. 253-272",
        "topics": [
          "Magnifying Power, Simple & Compound Microscope, Astronomical Telescope, Spectrometer, Fiber Optics Communication"
        ]
      },
      {
        "number": 11,
        "title": "Heat and Thermodynamics",
        "pageRange": "pp. 273-292",
        "topics": [
          "Kinetic Theory of Gases, First Law of Thermodynamics, Molar Specific Heats (Cp - Cv = R), Carnot Heat Engine, Second Law & Entropy"
        ]
      }
    ]
  },
  {
    "id": "tb-urd-11-ur",
    "grade": "11",
    "subjectId": "urdu",
    "subjectName": "Urdu",
    "urduSubjectName": "\u0627\u0631\u062f\u0648 \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "Urdu Lazmi 11th (HSSC-I) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 11592506,
    "fileSizeFormatted": "11.1 MB",
    "totalPages": 142,
    "fileUrl": "/fbise_books/Class_11/Access Book & Notes_urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 12,
    "chapters": [
      {
        "number": 1,
        "title": "Uswa-e-Hasana (S.A.W) - Syed Sulaiman Nadvi",
        "urduTitle": "\u0627\u0633\u0648\u06c1 \u062d\u0633\u0646\u06c1 \ufdfa - \u0633\u06cc\u062f \u0633\u0644\u06cc\u0645\u0627\u0646 \u0646\u062f\u0648\u06cc",
        "pageRange": "pp. 1-14",
        "topics": [
          "\u0633\u06cc\u0631\u062a \u0627\u0644\u0646\u0628\u06cc \ufdfa \u06a9\u0627 \u062c\u0627\u0645\u0639 \u0627\u0648\u0631 \u0622\u0641\u0627\u0642\u06cc \u0645\u0637\u0627\u0644\u0639\u06c1"
        ]
      },
      {
        "number": 2,
        "title": "Apni Madad Aap - Sir Syed Ahmad Khan",
        "urduTitle": "\u0627\u067e\u0646\u06cc \u0645\u062f\u062f \u0622\u067e - \u0633\u0631 \u0633\u06cc\u062f \u0627\u062d\u0645\u062f \u062e\u0627\u0646",
        "pageRange": "pp. 15-28",
        "topics": [
          "\u062e\u0648\u062f \u0627\u0639\u062a\u0645\u0627\u062f\u06cc \u0627\u0648\u0631 \u0642\u0648\u0645\u06cc \u0627\u0635\u0644\u0627\u062d \u06a9\u0627 \u0641\u0644\u0633\u0641\u06c1"
        ]
      },
      {
        "number": 3,
        "title": "Sir Syed ke Akhlaq-o-Khasail - Maulana Altaf Hussain Hali",
        "urduTitle": "\u0633\u0631 \u0633\u06cc\u062f \u06a9\u06d2 \u0627\u062e\u0644\u0627\u0642 \u0648 \u062e\u0635\u0627\u0626\u0644 - \u0645\u0648\u0644\u0627\u0646\u0627 \u0627\u0644\u0637\u0627\u0641 \u062d\u0633\u06cc\u0646 \u062d\u0627\u0644\u06cc",
        "pageRange": "pp. 29-42",
        "topics": [
          "\u0633\u0648\u0627\u0646\u062d \u0646\u06af\u0627\u0631\u06cc \u0627\u0648\u0631 \u062e\u0644\u0648\u0635 \u0646\u06cc\u062a \u06a9\u0627 \u0628\u06cc\u0627\u0646"
        ]
      },
      {
        "number": 4,
        "title": "Dawat-e-Islam - Maulana Shibli Nomani",
        "urduTitle": "\u062f\u0639\u0648\u062a \u0627\u0633\u0644\u0627\u0645 - \u0645\u0648\u0644\u0627\u0646\u0627 \u0634\u0628\u0644\u06cc \u0646\u0639\u0645\u0627\u0646\u06cc",
        "pageRange": "pp. 43-56",
        "topics": [
          "\u062a\u0627\u0631\u06cc\u062e \u0627\u0633\u0644\u0627\u0645 \u06a9\u06d2 \u0632\u0631\u06cc\u06ba \u0627\u0628\u0648\u0627\u0628"
        ]
      },
      {
        "number": 5,
        "title": "Aadhe Ghante ki Malika - Khwaja Hasan Nizami",
        "urduTitle": "\u0622\u062f\u06be\u06d2 \u06af\u06be\u0646\u0679\u06d2 \u06a9\u06cc \u0645\u0644\u06a9\u06c1 - \u062e\u0648\u0627\u062c\u06c1 \u062d\u0633\u0646 \u0646\u0638\u0627\u0645\u06cc",
        "pageRange": "pp. 57-68",
        "topics": [
          "\u0627\u0646\u0634\u0627\u0626\u06cc\u06c1 \u0646\u06af\u0627\u0631\u06cc \u0627\u0648\u0631 \u0627\u0633\u0644\u0648\u0628 \u0628\u06cc\u0627\u0646"
        ]
      },
      {
        "number": 6,
        "title": "Chor - Ghulam Abbas",
        "urduTitle": "\u0686\u0648\u0631 - \u063a\u0644\u0627\u0645 \u0639\u0628\u0627\u0633",
        "pageRange": "pp. 69-82",
        "topics": [
          "\u0645\u0639\u0627\u0634\u0631\u062a\u06cc \u0646\u0641\u0633\u06cc\u0627\u062a \u067e\u0631 \u0645\u0628\u0646\u06cc \u0634\u0627\u06c1\u06a9\u0627\u0631 \u0627\u0641\u0633\u0627\u0646\u06c1"
        ]
      },
      {
        "number": 7,
        "title": "Qurtuba ka Qazi - Imtiaz Ali Taj",
        "urduTitle": "\u0642\u0631\u0637\u0628\u06c1 \u06a9\u0627 \u0642\u0627\u0636\u06cc - \u0627\u0645\u062a\u06cc\u0627\u0632 \u0639\u0644\u06cc \u062a\u0627\u062c",
        "pageRange": "pp. 83-98",
        "topics": [
          "\u0627\u0646\u0635\u0627\u0641 \u06a9\u06cc \u0628\u0627\u0644\u0627\u062f\u0633\u062a\u06cc \u067e\u0631 \u062a\u0627\u0631\u06cc\u062e\u06cc \u0688\u0631\u0627\u0645\u0627"
        ]
      },
      {
        "number": 8,
        "title": "Hamd - Ameer Meenai",
        "urduTitle": "\u062d\u0645\u062f - \u0627\u0645\u06cc\u0631 \u0645\u06cc\u0646\u0627\u0626\u06cc",
        "pageRange": "pp. 99-106",
        "topics": [
          "\u0627\u0634\u0639\u0627\u0631 \u06a9\u06cc \u0627\u062f\u0628\u06cc \u062a\u0634\u0631\u06cc\u062d \u0627\u0648\u0631 \u0635\u0646\u0627\u0626\u0639"
        ]
      },
      {
        "number": 9,
        "title": "Naat - Hafeez Jalandhari",
        "urduTitle": "\u0646\u0639\u062a - \u062d\u0641\u06cc\u0638 \u062c\u0627\u0644\u0646\u062f\u06be\u0631\u06cc",
        "pageRange": "pp. 107-114",
        "topics": [
          "\u0645\u062d\u0627\u0633\u0646 \u06a9\u0644\u0627\u0645 \u0627\u0648\u0631 \u062d\u0636\u0648\u0631 \u0627\u06a9\u0631\u0645 \ufdfa \u06a9\u06cc \u062a\u0648\u0635\u06cc\u0641"
        ]
      },
      {
        "number": 10,
        "title": "Manajaat - Dr. Allama Muhammad Iqbal",
        "urduTitle": "\u0645\u0646\u0627\u062c\u0627\u062a - \u0639\u0644\u0627\u0645\u06c1 \u0627\u0642\u0628\u0627\u0644",
        "pageRange": "pp. 115-122",
        "topics": [
          "\u062e\u0648\u062f\u06cc \u0627\u0648\u0631 \u062f\u0639\u0627 \u06a9\u06d2 \u0641\u06a9\u0631\u06cc \u067e\u06c1\u0644\u0648"
        ]
      },
      {
        "number": 11,
        "title": "Ghazliyat (Mir, Dard, Ghalib, Momin)",
        "urduTitle": "\u06a9\u0644\u0627\u0633\u06cc\u06a9\u06cc \u063a\u0632\u0644\u06cc\u0627\u062a",
        "pageRange": "pp. 123-134",
        "topics": [
          "\u06a9\u0644\u0627\u0633\u06cc\u06a9\u06cc \u063a\u0632\u0644 \u06a9\u06d2 \u0627\u0633\u0627\u0644\u06cc\u0628 \u0627\u0648\u0631 \u0627\u0634\u0639\u0627\u0631 \u06a9\u06cc \u062a\u0634\u0631\u06cc\u062d"
        ]
      },
      {
        "number": 12,
        "title": "Adabi Istalahat, Qawaid-o-Insha",
        "urduTitle": "\u0627\u062f\u0628\u06cc \u0627\u0635\u0637\u0644\u0627\u062d\u0627\u062a \u0627\u0648\u0631 \u0642\u0648\u0627\u0639\u062f",
        "pageRange": "pp. 135-142",
        "topics": [
          "\u062a\u0634\u0628\u06cc\u06c1\u060c \u0627\u0633\u062a\u0639\u0627\u0631\u06c1\u060c \u062a\u0644\u0645\u06cc\u062d\u060c \u0642\u0627\u0641\u06cc\u06c1\u060c \u0631\u062f\u06cc\u0641 \u0627\u0648\u0631 \u0645\u06a9\u0627\u0644\u0645\u06c1 \u0648 \u0631\u0648\u062f\u0627\u062f \u0646\u0648\u06cc\u0633\u06cc"
        ]
      }
    ]
  },
  {
    "id": "tb-bio-exp-11",
    "grade": "11",
    "subjectId": "biology",
    "subjectName": "Biology Practical (HSSC-I)",
    "urduSubjectName": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a \u0639\u0645\u0644\u06cc \u062a\u062c\u0631\u0628\u0627\u062a",
    "bookTitle": "Biology Practical Work & Experiments 11th (HSSC-I)",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Practical Based Assessment (PBA) Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 7846618,
    "fileSizeFormatted": "7.5 MB",
    "totalPages": 48,
    "fileUrl": "/fbise_books/Class_11/Access Book_biology-experiment.pdf",
    "language": "English",
    "category": "Practical / Experiment",
    "totalChapters": 5,
    "chapters": [
      {
        "number": 1,
        "title": "Study of Plasmolysis & Deplasmolysis in Epidermal Cells",
        "pageRange": "pp. 1-10",
        "topics": [
          "Rheo discolor peel, hypertonic and hypotonic saline solutions"
        ]
      },
      {
        "number": 2,
        "title": "Extraction of Photosynthetic Pigments by Paper Chromatography",
        "pageRange": "pp. 11-20",
        "topics": [
          "Spinach leaf extract, Rf values of chlorophyll a, b, xanthophyll, carotene"
        ]
      },
      {
        "number": 3,
        "title": "Estimation of Stomatal Density in Dicot & Monocot Leaves",
        "pageRange": "pp. 21-30",
        "topics": [
          "Clear nail polish leaf imprint method, counting stomata under 40x"
        ]
      },
      {
        "number": 4,
        "title": "Biochemical Tests for Reducing Sugars, Starches, Proteins, and Lipids",
        "pageRange": "pp. 31-40",
        "topics": [
          "Quantitative Benedict's, Sudan III, Millon's reagents"
        ]
      },
      {
        "number": 5,
        "title": "Study of Mitosis in Onion Root Tip Squash",
        "pageRange": "pp. 41-48",
        "topics": [
          "Acetocarmine staining, identification of prophase, metaphase, anaphase, telophase"
        ]
      }
    ]
  },
  {
    "id": "tb-chm-exp-11",
    "grade": "11",
    "subjectId": "chemistry",
    "subjectName": "Chemistry Practical (HSSC-I)",
    "urduSubjectName": "\u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc \u0639\u0645\u0644\u06cc \u062a\u062c\u0631\u0628\u0627\u062a",
    "bookTitle": "Chemistry Practical Work & Experiments 11th (HSSC-I)",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Practical Based Assessment (PBA) Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 8474349,
    "fileSizeFormatted": "8.1 MB",
    "totalPages": 72,
    "fileUrl": "/fbise_books/Class_11/Access Book_chemistry-experiment.pdf",
    "language": "English",
    "category": "Practical / Experiment",
    "totalChapters": 6,
    "chapters": [
      {
        "number": 1,
        "title": "Preparation of Standard Solutions (0.1M, 0.05M)",
        "pageRange": "pp. 1-12",
        "topics": [
          "Primary standards: Oxalic Acid, Anhydrous Sodium Carbonate"
        ]
      },
      {
        "number": 2,
        "title": "Acid-Base Titration (HCl vs Standard Na2CO3 / NaOH)",
        "pageRange": "pp. 13-24",
        "topics": [
          "Methyl Orange & Phenolphthalein end points, volumetric calculations"
        ]
      },
      {
        "number": 3,
        "title": "Redox Titration (KMnO4 vs Mohr's Salt / Oxalic Acid)",
        "pageRange": "pp. 25-38",
        "topics": [
          "Self-indicator KMnO4, oxidation of Fe2+ to Fe3+, calculations of molarity"
        ]
      },
      {
        "number": 4,
        "title": "Determination of Heat of Neutralization (Strong Acid vs Strong Base)",
        "pageRange": "pp. 39-50",
        "topics": [
          "Polystyrene cup calorimeter, Delta H = -57.3 kJ/mol verification"
        ]
      },
      {
        "number": 5,
        "title": "Purification of Impure Sample by Crystallization",
        "pageRange": "pp. 51-62",
        "topics": [
          "Copper Sulfate / Benzoic acid purification, filter paper funnels"
        ]
      },
      {
        "number": 6,
        "title": "Paper Chromatography of Ink & Cation Mixtures",
        "pageRange": "pp. 63-72",
        "topics": [
          "Mobile vs stationary phase, Rf values of transition metal ions"
        ]
      }
    ]
  },
  {
    "id": "tb-bio-12-eng",
    "grade": "12",
    "subjectId": "biology",
    "subjectName": "Biology",
    "urduSubjectName": "\u062d\u06cc\u0627\u062a\u06cc\u0627\u062a",
    "bookTitle": "Biology 12th (HSSC-II) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 36276595,
    "fileSizeFormatted": "34.6 MB",
    "totalPages": 292,
    "fileUrl": "/fbise_books/Class_12/Access Book & Notes_biology.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 13,
    "chapters": [
      {
        "number": 15,
        "title": "Homeostasis",
        "pageRange": "pp. 1-28",
        "topics": [
          "Osmoregulation in Plants & Animals, Excretion in Vertebrates, Human Urinary System, Thermoregulation"
        ]
      },
      {
        "number": 16,
        "title": "Support and Movement",
        "pageRange": "pp. 29-58",
        "topics": [
          "Plant Movements, Human Skeletal System, Sliding Filament Model of Muscle Contraction"
        ]
      },
      {
        "number": 17,
        "title": "Coordination and Control",
        "pageRange": "pp. 59-92",
        "topics": [
          "Nerve Impulse (Resting & Action Potential), Synapses, Human Brain, Endocrine System, Feedback Mechanisms"
        ]
      },
      {
        "number": 18,
        "title": "Reproduction",
        "pageRange": "pp. 93-122",
        "topics": [
          "Reproduction in Plants (Photoperiodism, Vernalization), Human Reproduction, Menstrual Cycle, Birth, STDs"
        ]
      },
      {
        "number": 19,
        "title": "Growth and Development",
        "pageRange": "pp. 123-144",
        "topics": [
          "Development of Chick Embryo, Role of Cytoplasm in Development, Regeneration, Abnormal Development"
        ]
      },
      {
        "number": 20,
        "title": "Chromosomes and DNA",
        "pageRange": "pp. 145-174",
        "topics": [
          "Structure of Chromosomes, DNA as Hereditary Material, DNA Replication, Transcription & Genetic Code, Translation"
        ]
      },
      {
        "number": 21,
        "title": "Cell Cycle",
        "pageRange": "pp. 175-192",
        "topics": [
          "Mitosis, Meiosis, Non-disjunction (Down's, Turner's, Klinefelter's Syndrome), Cancer and Cell Cycle Checkpoints"
        ]
      },
      {
        "number": 22,
        "title": "Variation and Genetics",
        "pageRange": "pp. 193-222",
        "topics": [
          "Mendel's Laws, Incomplete Dominance, Multiple Alleles (ABO Blood Group), Epistasis, Sex Linkage in Drosophila & Humans"
        ]
      },
      {
        "number": 23,
        "title": "Biotechnology",
        "pageRange": "pp. 223-248",
        "topics": [
          "Recombinant DNA Technology, PCR and Gel Electrophoresis, DNA Fingerprinting, Gene Therapy, Transgenic Organisms"
        ]
      },
      {
        "number": 24,
        "title": "Evolution",
        "pageRange": "pp. 249-266",
        "topics": [
          "Lamarckism vs Darwinism, Evidence of Evolution, Hardy-Weinberg Principle and Factors affecting Gene Frequencies"
        ]
      },
      {
        "number": 25,
        "title": "Ecosystem",
        "pageRange": "pp. 267-280",
        "topics": [
          "Ecosystem Components, Energy Flow, Trophic Levels, Ecological Succession, Nitrogen & Phosphorus Cycles"
        ]
      },
      {
        "number": 26,
        "title": "Some Major Ecosystems",
        "pageRange": "pp. 281-288",
        "topics": [
          "Aquatic, Tundra, Grassland, Desert and Forest Ecosystems in Pakistan"
        ]
      },
      {
        "number": 27,
        "title": "Man and His Environment",
        "pageRange": "pp. 289-292",
        "topics": [
          "Renewable & Non-Renewable Resources, Environmental Pollution, Deforestation, Wildlife Conservation"
        ]
      }
    ]
  },
  {
    "id": "tb-chm-12-eng",
    "grade": "12",
    "subjectId": "chemistry",
    "subjectName": "Chemistry",
    "urduSubjectName": "\u06a9\u06cc\u0645\u0633\u0679\u0631\u06cc",
    "bookTitle": "Chemistry 12th (HSSC-II) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 36238704,
    "fileSizeFormatted": "34.6 MB",
    "totalPages": 360,
    "fileUrl": "/fbise_books/Class_12/Access Book & Notes_chemistry.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 16,
    "chapters": [
      {
        "number": 13,
        "title": "s-Block Elements",
        "pageRange": "pp. 1-24",
        "topics": [
          "Electronic Configuration, Trends in Atomic Radius, Ionization Energy, Oxides & Hydroxides of Group 1 & 2"
        ]
      },
      {
        "number": 14,
        "title": "p-Block Elements",
        "pageRange": "pp. 25-56",
        "topics": [
          "Group 13 to Group 18 Elements, Inert Pair Effect, Oxides of Nitrogen and Phosphorus, Allotropy"
        ]
      },
      {
        "number": 15,
        "title": "d-Block and f-Block Elements (Transition Elements)",
        "pageRange": "pp. 57-88",
        "topics": [
          "General Characteristics: Variable Oxidation States, Color, Magnetic Properties, Catalytic Action, Coordination Compounds"
        ]
      },
      {
        "number": 16,
        "title": "Fundamental Principles of Organic Chemistry",
        "pageRange": "pp. 89-118",
        "topics": [
          "Catenation, Hybridization, Classification of Organic Compounds, IUPAC Nomenclature, Structural and Stereo Isomerism"
        ]
      },
      {
        "number": 17,
        "title": "Hydrocarbons: Aliphatic and Aromatic",
        "pageRange": "pp. 119-158",
        "topics": [
          "Free Radical Substitution of Alkanes, Electrophilic Addition of Alkenes, Acidity of Alkynes, Benzene Structure & Electrophilic Substitution"
        ]
      },
      {
        "number": 18,
        "title": "Alkyl Halides and Organometallic Compounds",
        "pageRange": "pp. 159-190",
        "topics": [
          "Reactivity of C-X Bond, SN1 and SN2 Mechanisms, E1 and E2 Eliminations, Grignard Reagent Synthesis & Reactions"
        ]
      },
      {
        "number": 19,
        "title": "Alcohols, Phenols and Ethers",
        "pageRange": "pp. 191-224",
        "topics": [
          "Classification, Fermentation of Alcohols, Acidity of Phenols, Williamson's Synthesis of Ethers"
        ]
      },
      {
        "number": 20,
        "title": "Carbonyl Compounds I: Aldehydes and Ketones",
        "pageRange": "pp. 225-256",
        "topics": [
          "Preparation, Nucleophilic Addition (HCN, NaHSO3), Aldol Condensation, Cannizzaro's Reaction, Haloform Test"
        ]
      },
      {
        "number": 21,
        "title": "Carbonyl Compounds II: Carboxylic Acids & Derivatives",
        "pageRange": "pp. 257-284",
        "topics": [
          "Acidity of Carboxylic Acids, Acid Halides, Esters, Amides, Anhydrides"
        ]
      },
      {
        "number": 22,
        "title": "Biochemistry",
        "pageRange": "pp. 285-308",
        "topics": [
          "Carbohydrates Structure, Amino Acids & Zwitterion, Protein Conformations, Enzymes and Co-enzymes"
        ]
      },
      {
        "number": 23,
        "title": "Environmental Chemistry",
        "pageRange": "pp. 309-328",
        "topics": [
          "Smog (Photochemical vs Classical), Industrial Effluents, Pesticides, Green Chemistry Principles"
        ]
      },
      {
        "number": 24,
        "title": "Analytical Chemistry & Instrumental Methods",
        "pageRange": "pp. 329-360",
        "topics": [
          "UV-Visible Spectroscopy, Infrared (IR) Spectroscopy, Mass Spectrometry Basics, Chromatography"
        ]
      }
    ]
  },
  {
    "id": "tb-cs-12-eng",
    "grade": "12",
    "subjectId": "computer_science",
    "subjectName": "Computer Science",
    "urduSubjectName": "\u06a9\u0645\u067e\u06cc\u0648\u0679\u0631 \u0633\u0627\u0626\u0646\u0633",
    "bookTitle": "Computer Science 12th (HSSC-II) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 25279422,
    "fileSizeFormatted": "24.1 MB",
    "totalPages": 216,
    "fileUrl": "/fbise_books/Class_12/Access Book & Notes_computer-science.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 7,
    "chapters": [
      {
        "number": 1,
        "title": "Object-Oriented Programming (OOP) in C++",
        "pageRange": "pp. 1-36",
        "topics": [
          "OOP Paradigm vs Procedural, Classes, Objects, Access Specifiers (public, private, protected)"
        ]
      },
      {
        "number": 2,
        "title": "Constructors, Destructors and Operator Overloading",
        "pageRange": "pp. 37-72",
        "topics": [
          "Default, Parameterized, Copy Constructors, Destructor mechanics, Operator Overloading syntax"
        ]
      },
      {
        "number": 3,
        "title": "Inheritance and Polymorphism",
        "pageRange": "pp. 73-108",
        "topics": [
          "Single, Multiple, Multilevel Inheritance, Virtual Functions, Abstract Classes, Pure Virtual Functions"
        ]
      },
      {
        "number": 4,
        "title": "Pointers and File Handling in C++",
        "pageRange": "pp. 109-140",
        "topics": [
          "Pointers arithmetic, Dynamic Memory Allocation (new, delete), Stream Classes, fstream, Reading/Writing Text & Binary Files"
        ]
      },
      {
        "number": 5,
        "title": "Database Fundamentals and Architecture",
        "pageRange": "pp. 141-170",
        "topics": [
          "Traditional File System vs DBMS, Three-Schema Architecture, Data Independence, Relational Data Model"
        ]
      },
      {
        "number": 6,
        "title": "Entity Relationship (ER) Data Modeling & Normalization",
        "pageRange": "pp. 171-196",
        "topics": [
          "Entities, Attributes, Relationships, Cardinality, Normalization to 1NF, 2NF, 3NF"
        ]
      },
      {
        "number": 7,
        "title": "Structured Query Language (SQL) & Database Integrity",
        "pageRange": "pp. 197-216",
        "topics": [
          "DDL, DML, DQL (SELECT, INSERT, UPDATE, DELETE), Constraints, JOINs, Group By, Aggregate Functions"
        ]
      }
    ]
  },
  {
    "id": "tb-eng-12-eng",
    "grade": "12",
    "subjectId": "english",
    "subjectName": "English",
    "urduSubjectName": "\u0627\u0646\u06af\u0631\u06cc\u0632\u06cc \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "English Compulsory 12th (HSSC-II) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 24117042,
    "fileSizeFormatted": "23.0 MB",
    "totalPages": 194,
    "fileUrl": "/fbise_books/Class_12/Access Book & Notes_english.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 12,
    "chapters": [
      {
        "number": 1,
        "title": "The Dying Sun - Sir James Jeans",
        "pageRange": "pp. 1-16",
        "topics": [
          "Origin of Earth and Universe, cosmic loneliness of life"
        ]
      },
      {
        "number": 2,
        "title": "Using the Scientific Method - Darrel Barnard",
        "pageRange": "pp. 17-28",
        "topics": [
          "Sanitation, food preservation, rational attitudes vs superstitions"
        ]
      },
      {
        "number": 3,
        "title": "Why Boys Fail in College - Herbert E. Hawkes",
        "pageRange": "pp. 29-42",
        "topics": [
          "Lack of nervous energy, health issues, parental ambition, financial pressures"
        ]
      },
      {
        "number": 4,
        "title": "End of Term - David Daiches",
        "pageRange": "pp. 43-54",
        "topics": [
          "School boy attitude to holidays, longing for freedom, Scottish education"
        ]
      },
      {
        "number": 5,
        "title": "On Destroying Books - J.C. Squire",
        "pageRange": "pp. 55-66",
        "topics": [
          "Humorous dilemma of book disposal, midnight bridge adventure"
        ]
      },
      {
        "number": 6,
        "title": "The Man Who Was a Hospital - Jerome K. Jerome",
        "pageRange": "pp. 67-78",
        "topics": [
          "Hypochondria, comic medical diagnosis, doctor's prescription"
        ]
      },
      {
        "number": 7,
        "title": "My Financial Career - Stephen Leacock",
        "pageRange": "pp. 79-88",
        "topics": [
          "Bank visit anxieties, comic panic, savings withdrawal"
        ]
      },
      {
        "number": 8,
        "title": "China's Way to Progress - Galeazzo Santini",
        "pageRange": "pp. 89-104",
        "topics": [
          "Decentralization, agrarian communes, women empowerment, Chinese work ethic"
        ]
      },
      {
        "number": 9,
        "title": "Hunger and Population Explosion - Anna McKenzie",
        "pageRange": "pp. 105-120",
        "topics": [
          "Famines in history, birth rate control, food distribution challenges"
        ]
      },
      {
        "number": 10,
        "title": "The Jewel of the World - Philip K. Hitti",
        "pageRange": "pp. 121-138",
        "topics": [
          "Moorish Spain civilization, Abd-al-Rahman I, architectural wonders of Cordoba"
        ]
      },
      {
        "number": 11,
        "title": "Biographical Sketches: Alexander Fleming & Louis Pasteur",
        "pageRange": "pp. 139-166",
        "topics": [
          "Discovery of Penicillin, germ theory, rabies vaccine, scientific devotion"
        ]
      },
      {
        "number": 12,
        "title": "Novel: Goodbye, Mr. Chips - James Hilton",
        "pageRange": "pp. 167-194",
        "topics": [
          "Brookfield school chronicle, Mr. Chips' life, Katherine Bridges' influence, War years"
        ]
      }
    ]
  },
  {
    "id": "tb-mat-12-eng",
    "grade": "12",
    "subjectId": "mathematics",
    "subjectName": "Mathematics",
    "urduSubjectName": "\u0631\u06cc\u0627\u0636\u06cc",
    "bookTitle": "Mathematics 12th (HSSC-II) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 25445725,
    "fileSizeFormatted": "24.3 MB",
    "totalPages": 274,
    "fileUrl": "/fbise_books/Class_12/Access Book & Notes_mathematics.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 7,
    "chapters": [
      {
        "number": 1,
        "title": "Functions and Limits",
        "pageRange": "pp. 1-38",
        "topics": [
          "Real-valued Functions, Limits of Algebraic & Trigonometric Functions, Continuity of Functions"
        ]
      },
      {
        "number": 2,
        "title": "Differentiation",
        "pageRange": "pp. 39-92",
        "topics": [
          "Derivative from First Principles, Product & Quotient Rules, Chain Rule, Implicit Differentiation, Tangents & Normals, Maclaurin and Taylor Series, Maxima & Minima"
        ]
      },
      {
        "number": 3,
        "title": "Integration",
        "pageRange": "pp. 93-156",
        "topics": [
          "Indefinite Integrals, Standard Forms, Integration by Substitution, Integration by Parts, Partial Fractions, Definite Integrals & Area Under Curve, Differential Equations"
        ]
      },
      {
        "number": 4,
        "title": "Introduction to Analytic Geometry",
        "pageRange": "pp. 157-198",
        "topics": [
          "Distance and Ratio Formulas, Translation & Rotation of Axes, Equation of Straight Lines (Slope-Intercept, Two-Point, Normal), Angle between Two Lines, Distance from Point to Line"
        ]
      },
      {
        "number": 5,
        "title": "Linear Inequalities and Linear Programming",
        "pageRange": "pp. 199-220",
        "topics": [
          "Linear Inequalities in Two Variables, Feasible Region, Corner Point Theorem, Objective Function Optimization"
        ]
      },
      {
        "number": 6,
        "title": "Conic Sections",
        "pageRange": "pp. 221-254",
        "topics": [
          "Circle Equation, Tangents and Normals to Circle, Parabola, Ellipse, Hyperbola Equations, Foci, Directrices, Eccentricity"
        ]
      },
      {
        "number": 7,
        "title": "Vectors",
        "pageRange": "pp. 255-274",
        "topics": [
          "Vectors in 2D & 3D, Dot Product & Cross Product, Scalar Triple Product, Vector Triple Product, Applications in Geometry & Physics"
        ]
      }
    ]
  },
  {
    "id": "tb-pak-ur-12",
    "grade": "12",
    "subjectId": "pak_studies",
    "subjectName": "Pakistan Studies (Urdu)",
    "urduSubjectName": "\u0645\u0637\u0627\u0644\u0639\u06c1 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 (\u0627\u0631\u062f\u0648 \u0645\u06cc\u0688\u06cc\u0645)",
    "bookTitle": "Pakistan Studies 12th (Urdu Medium) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 21986549,
    "fileSizeFormatted": "21.0 MB",
    "totalPages": 266,
    "fileUrl": "/fbise_books/Class_12/Access Book & Notes_pakistan-studies-urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 6,
    "chapters": [
      {
        "number": 1,
        "title": "\u0627\u0633\u0644\u0627\u0645 \u0627\u0648\u0631 \u0646\u0638\u0631\u06cc\u06c1 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646",
        "pageRange": "pp. 1-42",
        "topics": [
          "\u0628\u0631\u0635\u063a\u06cc\u0631 \u0645\u06cc\u06ba \u0627\u0633\u0644\u0627\u0645 \u06a9\u06cc \u0622\u0645\u062f\u060c \u0645\u062c\u062f\u062f \u0627\u0644\u0641 \u062b\u0627\u0646\u06cc\u060c \u0634\u0627\u06c1 \u0648\u0644\u06cc \u0627\u0644\u0644\u06c1\u060c \u0633\u0631 \u0633\u06cc\u062f \u0627\u062d\u0645\u062f \u062e\u0627\u0646 \u06a9\u06cc \u062e\u062f\u0645\u0627\u062a"
        ]
      },
      {
        "number": 2,
        "title": "\u062a\u062d\u0631\u06cc\u06a9 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u06d2 \u0627\u06c1\u0645 \u0633\u0646\u06af \u0645\u06cc\u0644",
        "pageRange": "pp. 43-90",
        "topics": [
          "\u0645\u0633\u0644\u0645 \u0644\u06cc\u06af \u06a9\u0627 \u0642\u06cc\u0627\u0645\u060c \u0645\u06cc\u062b\u0627\u0642 \u0644\u06a9\u06be\u0646\u0624\u060c \u0646\u06c1\u0631\u0648 \u0631\u067e\u0648\u0631\u0679\u060c \u0642\u0627\u0626\u062f\u0627\u0639\u0638\u0645 \u06a9\u06d2 14 \u0646\u06a9\u0627\u062a\u060c \u062e\u0637\u0628\u06c1 \u0627\u0644\u06c1 \u0622\u0628\u0627\u062f\u060c \u0642\u0631\u0627\u0631\u062f\u0627\u062f \u0644\u0627\u06c1\u0648\u0631 1940"
        ]
      },
      {
        "number": 3,
        "title": "\u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u0627 \u062c\u063a\u0631\u0627\u0641\u06cc\u06c1\u060c \u0637\u0628\u0639\u06cc \u062e\u062f\u0648\u062e\u0627\u0644 \u0627\u0648\u0631 \u0645\u0627\u062d\u0648\u0644\u06cc\u0627\u062a",
        "pageRange": "pp. 91-140",
        "topics": [
          "\u0645\u062d\u0644 \u0648\u0642\u0648\u0639\u060c \u0633\u0631\u062d\u062f\u06cc\u06ba\u060c \u067e\u06c1\u0627\u0691\u06cc \u0633\u0644\u0633\u0644\u06d2\u060c \u062f\u0631\u06cc\u0627\u060c \u0645\u0648\u0633\u0645\u06cc\u0627\u062a\u06cc \u062a\u063a\u06cc\u0631 \u0627\u0648\u0631 \u0645\u0627\u062d\u0648\u0644\u06cc\u0627\u062a\u06cc \u062a\u062d\u0641\u0638"
        ]
      },
      {
        "number": 4,
        "title": "\u0622\u0626\u06cc\u0646\u06cc \u0627\u0631\u062a\u0642\u0627\u0621 \u0627\u0648\u0631 \u0633\u06cc\u0627\u0633\u06cc \u062a\u0627\u0631\u06cc\u062e (1947 \u062a\u0627 \u062d\u0627\u0644)",
        "pageRange": "pp. 141-190",
        "topics": [
          "\u0642\u0631\u0627\u0631\u062f\u0627\u062f \u0645\u0642\u0627\u0635\u062f\u060c 1956\u060c 1962 \u0627\u0648\u0631 1973 \u06a9\u06d2 \u062f\u0633\u0627\u062a\u06cc\u0631\u060c 18\u0648\u06cc\u06ba \u062a\u0631\u0645\u06cc\u0645 \u0627\u0648\u0631 \u0635\u0648\u0628\u0627\u0626\u06cc \u062e\u0648\u062f \u0645\u062e\u062a\u0627\u0631\u06cc"
        ]
      },
      {
        "number": 5,
        "title": "\u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u06d2 \u0645\u0639\u0627\u0634\u06cc \u0627\u0648\u0631 \u0635\u0646\u0639\u062a\u06cc \u0648\u0633\u0627\u0626\u0644",
        "pageRange": "pp. 191-232",
        "topics": [
          "\u0632\u0631\u0639\u06cc \u0627\u0635\u0644\u0627\u062d\u0627\u062a\u060c \u0635\u0646\u0639\u062a\u06cc \u0632\u0648\u0646\u0632\u060c \u0645\u0639\u062f\u0646\u06cc\u0627\u062a\u060c \u062a\u0648\u0627\u0646\u0627\u0626\u06cc \u0627\u0648\u0631 \u0633\u06cc \u067e\u06cc\u06a9 \u0631\u0627\u06c1\u062f\u0627\u0631\u06cc"
        ]
      },
      {
        "number": 6,
        "title": "\u062e\u0627\u0631\u062c\u06c1 \u067e\u0627\u0644\u06cc\u0633\u06cc \u0627\u0648\u0631 \u0628\u06cc\u0646 \u0627\u0644\u0627\u0642\u0648\u0627\u0645\u06cc \u06a9\u0631\u062f\u0627\u0631",
        "pageRange": "pp. 233-266",
        "topics": [
          "\u0627\u0642\u0648\u0627\u0645 \u0645\u062a\u062d\u062f\u06c1\u060c \u0627\u0648 \u0622\u0626\u06cc \u0633\u06cc\u060c \u0645\u0633\u0626\u0644\u06c1 \u06a9\u0634\u0645\u06cc\u0631 \u0627\u0648\u0631 \u0639\u0627\u0644\u0645\u06cc \u0627\u0645\u0646 \u0645\u06cc\u06ba \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u06cc \u062e\u062f\u0645\u0627\u062a"
        ]
      }
    ]
  },
  {
    "id": "tb-pak-12-eng",
    "grade": "12",
    "subjectId": "pak_studies",
    "subjectName": "Pakistan Studies",
    "urduSubjectName": "\u0645\u0637\u0627\u0644\u0639\u06c1 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646",
    "bookTitle": "Pakistan Studies 12th (English) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 28371006,
    "fileSizeFormatted": "27.1 MB",
    "totalPages": 234,
    "fileUrl": "/fbise_books/Class_12/Access Book & Notes_pakistan-studies.pdf",
    "language": "English",
    "category": "Textbook",
    "totalChapters": 6,
    "chapters": [
      {
        "number": 1,
        "title": "Islam and Pakistan Ideology",
        "urduTitle": "\u0627\u0633\u0644\u0627\u0645 \u0627\u0648\u0631 \u0646\u0638\u0631\u06cc\u06c1 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646",
        "pageRange": "pp. 1-38",
        "topics": [
          "Advent of Islam in South Asia, Reform movements, Sir Syed's Modern Educational Vision"
        ]
      },
      {
        "number": 2,
        "title": "Genesis of the Pakistan Movement",
        "urduTitle": "\u062a\u062d\u0631\u06cc\u06a9 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u0627 \u0622\u063a\u0627\u0632",
        "pageRange": "pp. 39-82",
        "topics": [
          "Simla Deputation 1906, All India Muslim League, Lucknow Pact, Iqbal's 1930 Address, 1940 Lahore Resolution, Independence Act 1947"
        ]
      },
      {
        "number": 3,
        "title": "Geo-Strategic Importance & Natural Resources",
        "urduTitle": "\u062c\u063a\u0631\u0627\u0641\u06cc\u0627\u0626\u06cc \u0627\u06c1\u0645\u06cc\u062a \u0627\u0648\u0631 \u0642\u062f\u0631\u062a\u06cc \u0648\u0633\u0627\u0626\u0644",
        "pageRange": "pp. 83-128",
        "topics": [
          "Location, Sea lanes of communication, Mountain passes, River Indus basin system, Mineral and Energy deposits"
        ]
      },
      {
        "number": 4,
        "title": "Constitutional Development & Governance",
        "urduTitle": "\u0622\u0626\u06cc\u0646\u06cc \u0627\u0631\u062a\u0642\u0627\u0621",
        "pageRange": "pp. 129-168",
        "topics": [
          "Objectives Resolution 1949, 1956, 1962 and 1973 Constitutions, 18th Constitutional Amendment, Federation & Provinces"
        ]
      },
      {
        "number": 5,
        "title": "Economic Growth, Planning & CPEC",
        "urduTitle": "\u0645\u0639\u0627\u0634\u06cc \u062a\u0631\u0642\u06cc \u0627\u0648\u0631 \u0633\u06cc \u067e\u06cc\u06a9",
        "pageRange": "pp. 169-204",
        "topics": [
          "Agrarian economy challenges, Industrial policies, Gwadar Port, China-Pakistan Economic Corridor projects"
        ]
      },
      {
        "number": 6,
        "title": "Pakistan in International Geopolitics",
        "urduTitle": "\u0639\u0627\u0644\u0645\u06cc \u0633\u06cc\u0627\u0633\u062a \u0645\u06cc\u06ba \u067e\u0627\u06a9\u0633\u062a\u0627\u0646",
        "pageRange": "pp. 205-234",
        "topics": [
          "Determinants of foreign policy, Relations with superpowers, OIC unity, Kashmir cause in UN diplomacy"
        ]
      }
    ]
  },
  {
    "id": "tb-urd-12-ur",
    "grade": "12",
    "subjectId": "urdu",
    "subjectName": "Urdu",
    "urduSubjectName": "\u0627\u0631\u062f\u0648 \u0644\u0627\u0632\u0645\u06cc",
    "bookTitle": "Urdu Lazmi 12th (HSSC-II) - National Book Foundation",
    "publisher": "National Book Foundation (NBF)",
    "edition": "2025-2026 FBISE Higher Secondary Master Edition",
    "isMastered": true,
    "academicYear": "2025-2026",
    "lastIngestedDate": "2026-09-14",
    "fileSizeBytes": 14048227,
    "fileSizeFormatted": "13.4 MB",
    "totalPages": 176,
    "fileUrl": "/fbise_books/Class_12/Access Book & Notes_urdu.pdf",
    "language": "Urdu",
    "category": "Textbook",
    "totalChapters": 12,
    "chapters": [
      {
        "number": 1,
        "title": "Manaqib-e-Umar bin Abdul Aziz - Maulana Shibli Nomani",
        "urduTitle": "\u0645\u0646\u0627\u0642\u0628 \u0639\u0645\u0631 \u0628\u0646 \u0639\u0628\u062f\u0627\u0644\u0639\u0632\u06cc\u0632 - \u0645\u0648\u0644\u0627\u0646\u0627 \u0634\u0628\u0644\u06cc \u0646\u0639\u0645\u0627\u0646\u06cc",
        "pageRange": "pp. 1-16",
        "topics": [
          "\u0639\u062f\u0644 \u06af\u0633\u062a\u0631\u06cc\u060c \u0646\u0638\u0627\u0645 \u062d\u06a9\u0648\u0645\u062a \u0627\u0648\u0631 \u0627\u0635\u0644\u0627\u062d\u0627\u062a"
        ]
      },
      {
        "number": 2,
        "title": "Tashkeel-e-Pakistan - Mian Bashir Ahmad",
        "urduTitle": "\u062a\u0634\u06a9\u06cc\u0644 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 - \u0645\u06cc\u0627\u06ba \u0628\u0634\u06cc\u0631 \u0627\u062d\u0645\u062f",
        "pageRange": "pp. 17-32",
        "topics": [
          "\u062a\u062d\u0631\u06cc\u06a9 \u067e\u0627\u06a9\u0633\u062a\u0627\u0646 \u06a9\u06d2 \u062a\u0627\u0631\u06cc\u062e\u06cc \u0645\u062d\u0631\u06a9\u0627\u062a \u0627\u0648\u0631 \u0648\u0627\u0642\u0639\u0627\u062a"
        ]
      },
      {
        "number": 3,
        "title": "Nawab Mohsin-ul-Mulk - Maulvi Abdul Haq",
        "urduTitle": "\u0646\u0648\u0627\u0628 \u0645\u062d\u0633\u0646 \u0627\u0644\u0645\u0644\u06a9 - \u0645\u0648\u0644\u0648\u06cc \u0639\u0628\u062f\u0627\u0644\u062d\u0642",
        "pageRange": "pp. 33-46",
        "topics": [
          "\u0633\u0648\u0627\u0646\u062d\u06cc \u062e\u0627\u06a9\u06c1\u060c \u0639\u0644\u06cc \u06af\u0691\u06be \u062a\u062d\u0631\u06cc\u06a9 \u0627\u0648\u0631 \u062e\u062f\u0645\u0627\u062a"
        ]
      },
      {
        "number": 4,
        "title": "Mehnat Pasand Lahori - Maulana Muhammad Hussain Azad",
        "urduTitle": "\u0645\u062d\u0646\u062a \u067e\u0633\u0646\u062f \u0644\u0627\u06c1\u0648\u0631\u06cc - \u0645\u0648\u0644\u0627\u0646\u0627 \u0645\u062d\u0645\u062f \u062d\u0633\u06cc\u0646 \u0622\u0632\u0627\u062f",
        "pageRange": "pp. 47-60",
        "topics": [
          "\u062a\u0645\u062b\u06cc\u0644 \u0646\u06af\u0627\u0631\u06cc\u060c \u0645\u062d\u0646\u062a \u06a9\u06cc \u0628\u0631\u06a9\u0627\u062a \u0627\u0648\u0631 \u0631\u0627\u062d\u062a \u0648 \u06a9\u0627\u06c1\u0644\u06cc \u06a9\u0627 \u062a\u0636\u0627\u062f"
        ]
      },
      {
        "number": 5,
        "title": "Akbari ki Hamaqatein - Deputy Nazeer Ahmad",
        "urduTitle": "\u0627\u06a9\u0628\u0631\u06cc \u06a9\u06cc \u062d\u0645\u0627\u0642\u062a\u06cc\u06ba - \u0688\u067e\u0679\u06cc \u0646\u0630\u06cc\u0631 \u0627\u062d\u0645\u062f",
        "pageRange": "pp. 61-74",
        "topics": [
          "\u0645\u0631\u0627\u06c3 \u0627\u0644\u0639\u0631\u0648\u0633 \u06a9\u0627 \u0627\u0642\u062a\u0628\u0627\u0633\u060c \u0637\u0646\u0632 \u0648 \u0627\u0635\u0644\u0627\u062d"
        ]
      },
      {
        "number": 6,
        "title": "Pehli Fatah - Naseem Hijazi",
        "urduTitle": "\u067e\u06c1\u0644\u06cc \u0641\u062a\u062d - \u0646\u0633\u06cc\u0645 \u062d\u062c\u0627\u0632\u06cc",
        "pageRange": "pp. 75-90",
        "topics": [
          "\u0645\u062d\u0645\u062f \u0628\u0646 \u0642\u0627\u0633\u0645 \u06a9\u06cc \u0633\u0646\u062f\u06be \u0641\u062a\u062d \u0627\u0648\u0631 \u062a\u0627\u0631\u06cc\u062e\u06cc \u0646\u0627\u0648\u0644 \u0646\u06af\u0627\u0631\u06cc"
        ]
      },
      {
        "number": 7,
        "title": "Dastak - Mirza Adeeb",
        "urduTitle": "\u062f\u0633\u062a\u06a9 - \u0645\u0631\u0632\u0627 \u0627\u062f\u06cc\u0628",
        "pageRange": "pp. 91-106",
        "topics": [
          "\u0636\u0645\u06cc\u0631 \u06a9\u06cc \u0622\u0648\u0627\u0632 \u067e\u0631 \u0645\u0628\u0646\u06cc \u06cc\u06a9 \u0628\u0627\u0628\u06cc \u0646\u0641\u0633\u06cc\u0627\u062a\u06cc \u0688\u0631\u0627\u0645\u0627"
        ]
      },
      {
        "number": 8,
        "title": "Hamd - Ismail Merathi",
        "urduTitle": "\u062d\u0645\u062f - \u0627\u0633\u0645\u0627\u0639\u06cc\u0644 \u0645\u06cc\u0631\u0679\u06be\u06cc",
        "pageRange": "pp. 107-114",
        "topics": [
          "\u0641\u0637\u0631\u062a \u06a9\u06d2 \u0646\u0638\u0627\u0631\u06d2 \u0627\u0648\u0631 \u0628\u0627\u0631\u06cc \u062a\u0639\u0627\u0644\u06cc\u0670 \u06a9\u06cc \u0635\u0641\u0627\u062a"
        ]
      },
      {
        "number": 9,
        "title": "Naat - Mohsin Kakorvi",
        "urduTitle": "\u0646\u0639\u062a - \u0645\u062d\u0633\u0646 \u06a9\u0627\u06a9\u0648\u0631\u0648\u06cc",
        "pageRange": "pp. 115-122",
        "topics": [
          "\u0642\u0635\u06cc\u062f\u06c1 \u0646\u0645\u0627 \u0646\u0639\u062a \u0627\u0648\u0631 \u0645\u062f\u062d\u062a \u062e\u06cc\u0631 \u0627\u0644\u0627\u0646\u0627\u0645 \ufdfa"
        ]
      },
      {
        "number": 10,
        "title": "Khitab ba Jawan-e-Islam - Dr. Allama Muhammad Iqbal",
        "urduTitle": "\u062e\u0637\u0627\u0628 \u0628\u06c1 \u062c\u0648\u0627\u0646\u0627\u0646 \u0627\u0633\u0644\u0627\u0645 - \u0639\u0644\u0627\u0645\u06c1 \u0627\u0642\u0628\u0627\u0644",
        "pageRange": "pp. 123-134",
        "topics": [
          "\u0639\u0642\u0627\u0628 \u06a9\u0627 \u0627\u0633\u062a\u0639\u0627\u0631\u06c1\u060c \u0641\u0642\u0631\u060c \u0628\u0644\u0646\u062f \u067e\u0631\u0648\u0627\u0632\u06cc \u0627\u0648\u0631 \u062e\u0648\u062f\u06cc"
        ]
      },
      {
        "number": 11,
        "title": "Ghazliyat (Khwaja Mir Dard, Atish, Ghalib, Iqbal, Nasir Kazmi)",
        "urduTitle": "\u0645\u0646\u062a\u062e\u0628 \u063a\u0632\u0644\u06cc\u0627\u062a",
        "pageRange": "pp. 135-156",
        "topics": [
          "\u062a\u063a\u0632\u0644 \u06a9\u06d2 \u0627\u0631\u062a\u0642\u0627\u0626\u06cc \u0646\u0642\u0648\u0634 \u0627\u0648\u0631 \u0627\u0634\u0639\u0627\u0631 \u06a9\u0627 \u0641\u06a9\u0631\u06cc \u0648 \u0641\u0646\u06cc \u062c\u0627\u0626\u0632\u06c1"
        ]
      },
      {
        "number": 12,
        "title": "Mazmoon Nigari, Khatoot aur Qawaid",
        "urduTitle": "\u0645\u0636\u0645\u0648\u0646 \u0646\u06af\u0627\u0631\u06cc\u060c \u062e\u0637\u0648\u0637 \u0627\u0648\u0631 \u0642\u0648\u0627\u0639\u062f",
        "pageRange": "pp. 157-176",
        "topics": [
          "\u0639\u0644\u0645 \u0628\u06cc\u0627\u0646 \u0648 \u0628\u062f\u06cc\u0639\u060c \u062e\u0637 \u0628\u0646\u0627\u0645 \u0645\u062f\u06cc\u0631\u060c \u062f\u0631\u062e\u0648\u0627\u0633\u062a \u0627\u0648\u0631 \u062a\u0641\u0635\u06cc\u0644\u06cc \u0627\u062f\u0628\u06cc \u0645\u0636\u0627\u0645\u06cc\u0646"
        ]
      }
    ]
  }
];

export function getMasterTextbooks(): MasterTextbook[] {
  if (typeof window === 'undefined') return DEFAULT_MASTER_TEXTBOOKS;
  const stored = localStorage.getItem('nova_master_textbooks_v2');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length >= 40) return parsed;
    } catch (e) {}
  }
  return DEFAULT_MASTER_TEXTBOOKS;
}

export function saveMasterTextbooks(textbooks: MasterTextbook[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('nova_master_textbooks_v2', JSON.stringify(textbooks));
  }
}

export function getTextbookForSubject(subjectId: string, grade: string, language: string = 'English'): MasterTextbook | undefined {
  const all = getMasterTextbooks();
  // Try exact match on subjectId + grade + language
  let found = all.find(b => b.grade === grade && b.subjectId === subjectId && b.language?.toLowerCase() === language.toLowerCase());
  if (!found) {
    // Try subjectId + grade
    found = all.find(b => b.grade === grade && b.subjectId === subjectId);
  }
  if (!found && subjectId === 'pakistan_studies') {
    found = all.find(b => b.grade === grade && b.subjectId === 'pak_studies');
  }
  if (!found && subjectId === 'pak_studies') {
    found = all.find(b => b.grade === grade && b.subjectId === 'pakistan_studies');
  }
  if (!found && subjectId === 'computer') {
    found = all.find(b => b.grade === grade && b.subjectId === 'computer_science');
  }
  if (!found && subjectId === 'computer_science') {
    found = all.find(b => b.grade === grade && b.subjectId === 'computer');
  }
  if (!found) {
    found = all.find(b => b.subjectId === subjectId);
  }
  return found || all[0];
}

export function getTextbooksByGrade(grade: string): MasterTextbook[] {
  const all = getMasterTextbooks();
  return all.filter(b => b.grade === grade);
}
