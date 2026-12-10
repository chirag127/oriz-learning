// NCERT textbook catalogue. Every chapter PDF links straight to ncert.nic.in; nothing is re-hosted.
//
// Book codes and chapter counts were checked against https://ncert.nic.in/textbook/pdf/<code><NN>.pdf
// on 2026-12-11 (a chapter counts when the URL answers with application/pdf). Chapter titles are listed
// only for the rationalised Class 10 to 12 books where the title list matches the verified count; other
// books show "Chapter N" so the app never shows a title that may belong to an older edition.

export type Lang = 'en' | 'hi';

export interface Book {
  /** NCERT book code, for example `jesc1` (j = Class 10, e = English medium, sc = Science, 1 = part). */
  readonly code: string;
  readonly classNum: number;
  readonly subject: string;
  readonly title: string;
  readonly lang: Lang;
  /** Number of chapter PDFs on ncert.nic.in. */
  readonly chapters: number;
  readonly chapterTitles?: readonly string[];
  /** Code of the Hindi-medium edition of the same book, when NCERT publishes one. */
  readonly hindiCode?: string;
}

export const CATALOG_CHECKED_ON = '2026-12-11';

export const CLASSES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

const CLASS_LETTERS = 'abcdefghijkl';

/** The first letter of an NCERT code encodes the class: a = Class 1 ... l = Class 12. */
export function classFromCode(code: string): number {
  const index = CLASS_LETTERS.indexOf(code.charAt(0));
  if (index < 0) throw new Error(`Unknown NCERT class letter in code "${code}"`);
  return index + 1;
}

const SCIENCE_10 = [
  'Chemical Reactions and Equations',
  'Acids, Bases and Salts',
  'Metals and Non-metals',
  'Carbon and its Compounds',
  'Life Processes',
  'Control and Coordination',
  'How do Organisms Reproduce?',
  'Heredity',
  'Light – Reflection and Refraction',
  'The Human Eye and the Colourful World',
  'Electricity',
  'Magnetic Effects of Electric Current',
  'Our Environment',
] as const;

const MATHS_10 = [
  'Real Numbers',
  'Polynomials',
  'Pair of Linear Equations in Two Variables',
  'Quadratic Equations',
  'Arithmetic Progressions',
  'Triangles',
  'Coordinate Geometry',
  'Introduction to Trigonometry',
  'Some Applications of Trigonometry',
  'Circles',
  'Areas Related to Circles',
  'Surface Areas and Volumes',
  'Statistics',
  'Probability',
] as const;

const MATHS_11 = [
  'Sets',
  'Relations and Functions',
  'Trigonometric Functions',
  'Complex Numbers and Quadratic Equations',
  'Linear Inequalities',
  'Permutations and Combinations',
  'Binomial Theorem',
  'Sequences and Series',
  'Straight Lines',
  'Conic Sections',
  'Introduction to Three Dimensional Geometry',
  'Limits and Derivatives',
  'Statistics',
  'Probability',
] as const;

const MATHS_12_1 = [
  'Relations and Functions',
  'Inverse Trigonometric Functions',
  'Matrices',
  'Determinants',
  'Continuity and Differentiability',
  'Application of Derivatives',
] as const;

export const BOOKS: readonly Book[] = [
  // Class 1 and 2 (NCF 2023 books)
  { code: 'aemr1', classNum: 1, subject: 'English', title: 'Mridang', lang: 'en', chapters: 9 },
  {
    code: 'aejm1',
    classNum: 1,
    subject: 'Mathematics',
    title: 'Joyful Mathematics',
    lang: 'en',
    chapters: 13,
  },
  { code: 'bemr1', classNum: 2, subject: 'English', title: 'Mridang', lang: 'en', chapters: 13 },
  {
    code: 'bejm1',
    classNum: 2,
    subject: 'Mathematics',
    title: 'Joyful Mathematics',
    lang: 'en',
    chapters: 11,
  },
  // Class 3 to 5
  { code: 'cesa1', classNum: 3, subject: 'English', title: 'Santoor', lang: 'en', chapters: 12 },
  { code: 'cemm1', classNum: 3, subject: 'Mathematics', title: 'Maths Mela', lang: 'en', chapters: 14 },
  {
    code: 'ceev1',
    classNum: 3,
    subject: 'Environmental Studies',
    title: 'Our Wondrous World',
    lang: 'en',
    chapters: 12,
  },
  { code: 'desa1', classNum: 4, subject: 'English', title: 'Santoor', lang: 'en', chapters: 12 },
  { code: 'demm1', classNum: 4, subject: 'Mathematics', title: 'Maths Mela', lang: 'en', chapters: 14 },
  {
    code: 'deev1',
    classNum: 4,
    subject: 'Environmental Studies',
    title: 'Our Wondrous World',
    lang: 'en',
    chapters: 10,
  },
  { code: 'eesa1', classNum: 5, subject: 'English', title: 'Santoor', lang: 'en', chapters: 10 },
  { code: 'eemm1', classNum: 5, subject: 'Mathematics', title: 'Maths Mela', lang: 'en', chapters: 15 },
  {
    code: 'eeev1',
    classNum: 5,
    subject: 'Environmental Studies',
    title: 'Our Wondrous World',
    lang: 'en',
    chapters: 10,
  },
  // Class 6 to 8
  { code: 'fepr1', classNum: 6, subject: 'English', title: 'Poorvi', lang: 'en', chapters: 5 },
  { code: 'fegp1', classNum: 6, subject: 'Mathematics', title: 'Ganita Prakash', lang: 'en', chapters: 10 },
  { code: 'fecu1', classNum: 6, subject: 'Science', title: 'Curiosity', lang: 'en', chapters: 12 },
  {
    code: 'fees1',
    classNum: 6,
    subject: 'Social Science',
    title: 'Exploring Society: India and Beyond',
    lang: 'en',
    chapters: 14,
  },
  { code: 'gepr1', classNum: 7, subject: 'English', title: 'Poorvi', lang: 'en', chapters: 5 },
  { code: 'gegp1', classNum: 7, subject: 'Mathematics', title: 'Ganita Prakash', lang: 'en', chapters: 8 },
  { code: 'gecu1', classNum: 7, subject: 'Science', title: 'Curiosity', lang: 'en', chapters: 12 },
  {
    code: 'gees1',
    classNum: 7,
    subject: 'Social Science',
    title: 'Exploring Society: India and Beyond',
    lang: 'en',
    chapters: 12,
  },
  { code: 'hepr1', classNum: 8, subject: 'English', title: 'Poorvi', lang: 'en', chapters: 5 },
  { code: 'hegp1', classNum: 8, subject: 'Mathematics', title: 'Ganita Prakash', lang: 'en', chapters: 7 },
  { code: 'hecu1', classNum: 8, subject: 'Science', title: 'Curiosity', lang: 'en', chapters: 13 },
  {
    code: 'hees1',
    classNum: 8,
    subject: 'Social Science',
    title: 'Exploring Society: India and Beyond',
    lang: 'en',
    chapters: 7,
  },
  // Class 9
  { code: 'iebe1', classNum: 9, subject: 'English', title: 'Beehive', lang: 'en', chapters: 8 },
  { code: 'iemh1', classNum: 9, subject: 'Mathematics', title: 'Mathematics', lang: 'en', chapters: 8 },
  { code: 'iesc1', classNum: 9, subject: 'Science', title: 'Science', lang: 'en', chapters: 13 },
  // Class 10
  { code: 'jeff1', classNum: 10, subject: 'English', title: 'First Flight', lang: 'en', chapters: 9 },
  {
    code: 'jemh1',
    classNum: 10,
    subject: 'Mathematics',
    title: 'Mathematics',
    lang: 'en',
    chapters: 14,
    chapterTitles: MATHS_10,
    hindiCode: 'jhmh1',
  },
  {
    code: 'jesc1',
    classNum: 10,
    subject: 'Science',
    title: 'Science',
    lang: 'en',
    chapters: 13,
    chapterTitles: SCIENCE_10,
    hindiCode: 'jhsc1',
  },
  {
    code: 'jess1',
    classNum: 10,
    subject: 'Geography',
    title: 'Contemporary India II',
    lang: 'en',
    chapters: 7,
    chapterTitles: [
      'Resources and Development',
      'Forest and Wildlife Resources',
      'Water Resources',
      'Agriculture',
      'Minerals and Energy Resources',
      'Manufacturing Industries',
      'Lifelines of National Economy',
    ],
  },
  {
    code: 'jess2',
    classNum: 10,
    subject: 'Political Science',
    title: 'Democratic Politics II',
    lang: 'en',
    chapters: 5,
    chapterTitles: [
      'Power-sharing',
      'Federalism',
      'Gender, Religion and Caste',
      'Political Parties',
      'Outcomes of Democracy',
    ],
  },
  {
    code: 'jess3',
    classNum: 10,
    subject: 'History',
    title: 'India and the Contemporary World II',
    lang: 'en',
    chapters: 5,
    chapterTitles: [
      'The Rise of Nationalism in Europe',
      'Nationalism in India',
      'The Making of a Global World',
      'The Age of Industrialisation',
      'Print Culture and the Modern World',
    ],
  },
  {
    code: 'jess4',
    classNum: 10,
    subject: 'Economics',
    title: 'Understanding Economic Development',
    lang: 'en',
    chapters: 5,
  },
  {
    code: 'jhsc1',
    classNum: 10,
    subject: 'Science (Hindi medium)',
    title: 'Vigyan',
    lang: 'hi',
    chapters: 13,
    chapterTitles: undefined,
  },
  {
    code: 'jhmh1',
    classNum: 10,
    subject: 'Mathematics (Hindi medium)',
    title: 'Ganit',
    lang: 'hi',
    chapters: 14,
  },
  { code: 'jhks1', classNum: 10, subject: 'Hindi', title: 'Kshitij II', lang: 'hi', chapters: 12 },
  // Class 11
  { code: 'kehb1', classNum: 11, subject: 'English', title: 'Hornbill', lang: 'en', chapters: 6 },
  {
    code: 'kemh1',
    classNum: 11,
    subject: 'Mathematics',
    title: 'Mathematics',
    lang: 'en',
    chapters: 14,
    chapterTitles: MATHS_11,
    hindiCode: 'khmh1',
  },
  {
    code: 'keph1',
    classNum: 11,
    subject: 'Physics',
    title: 'Physics Part I',
    lang: 'en',
    chapters: 7,
    chapterTitles: [
      'Units and Measurements',
      'Motion in a Straight Line',
      'Motion in a Plane',
      'Laws of Motion',
      'Work, Energy and Power',
      'System of Particles and Rotational Motion',
      'Gravitation',
    ],
  },
  {
    code: 'keph2',
    classNum: 11,
    subject: 'Physics',
    title: 'Physics Part II',
    lang: 'en',
    chapters: 7,
    chapterTitles: [
      'Mechanical Properties of Solids',
      'Mechanical Properties of Fluids',
      'Thermal Properties of Matter',
      'Thermodynamics',
      'Kinetic Theory',
      'Oscillations',
      'Waves',
    ],
  },
  {
    code: 'kech1',
    classNum: 11,
    subject: 'Chemistry',
    title: 'Chemistry Part I',
    lang: 'en',
    chapters: 6,
    chapterTitles: [
      'Some Basic Concepts of Chemistry',
      'Structure of Atom',
      'Classification of Elements and Periodicity in Properties',
      'Chemical Bonding and Molecular Structure',
      'Thermodynamics',
      'Equilibrium',
    ],
  },
  {
    code: 'kech2',
    classNum: 11,
    subject: 'Chemistry',
    title: 'Chemistry Part II',
    lang: 'en',
    chapters: 3,
    chapterTitles: [
      'Redox Reactions',
      'Organic Chemistry – Some Basic Principles and Techniques',
      'Hydrocarbons',
    ],
  },
  {
    code: 'kebo1',
    classNum: 11,
    subject: 'Biology',
    title: 'Biology',
    lang: 'en',
    chapters: 19,
    chapterTitles: [
      'The Living World',
      'Biological Classification',
      'Plant Kingdom',
      'Animal Kingdom',
      'Morphology of Flowering Plants',
      'Anatomy of Flowering Plants',
      'Structural Organisation in Animals',
      'Cell: The Unit of Life',
      'Biomolecules',
      'Cell Cycle and Cell Division',
      'Photosynthesis in Higher Plants',
      'Respiration in Plants',
      'Plant Growth and Development',
      'Breathing and Exchange of Gases',
      'Body Fluids and Circulation',
      'Excretory Products and their Elimination',
      'Locomotion and Movement',
      'Neural Control and Coordination',
      'Chemical Coordination and Integration',
    ],
  },
  {
    code: 'keac1',
    classNum: 11,
    subject: 'Accountancy',
    title: 'Financial Accounting Part I',
    lang: 'en',
    chapters: 7,
  },
  {
    code: 'kebs1',
    classNum: 11,
    subject: 'Business Studies',
    title: 'Business Studies',
    lang: 'en',
    chapters: 11,
  },
  { code: 'keec1', classNum: 11, subject: 'Economics', title: 'Economics', lang: 'en', chapters: 8 },
  { code: 'kegy1', classNum: 11, subject: 'Geography', title: 'Geography Part I', lang: 'en', chapters: 6 },
  {
    code: 'kehs1',
    classNum: 11,
    subject: 'History',
    title: 'Themes in World History',
    lang: 'en',
    chapters: 7,
  },
  {
    code: 'keps1',
    classNum: 11,
    subject: 'Political Science',
    title: 'Political Science Part I',
    lang: 'en',
    chapters: 8,
  },
  {
    code: 'kepy1',
    classNum: 11,
    subject: 'Psychology',
    title: 'Introduction to Psychology',
    lang: 'en',
    chapters: 8,
  },
  {
    code: 'khmh1',
    classNum: 11,
    subject: 'Mathematics (Hindi medium)',
    title: 'Ganit',
    lang: 'hi',
    chapters: 14,
  },
  // Class 12
  { code: 'lefl1', classNum: 12, subject: 'English', title: 'Flamingo', lang: 'en', chapters: 8 },
  {
    code: 'lemh1',
    classNum: 12,
    subject: 'Mathematics',
    title: 'Mathematics Part I',
    lang: 'en',
    chapters: 6,
    chapterTitles: MATHS_12_1,
    hindiCode: 'lhmh1',
  },
  {
    code: 'lemh2',
    classNum: 12,
    subject: 'Mathematics',
    title: 'Mathematics Part II',
    lang: 'en',
    chapters: 7,
    chapterTitles: [
      'Integrals',
      'Application of Integrals',
      'Differential Equations',
      'Vector Algebra',
      'Three Dimensional Geometry',
      'Linear Programming',
      'Probability',
    ],
  },
  {
    code: 'leph1',
    classNum: 12,
    subject: 'Physics',
    title: 'Physics Part I',
    lang: 'en',
    chapters: 8,
    chapterTitles: [
      'Electric Charges and Fields',
      'Electrostatic Potential and Capacitance',
      'Current Electricity',
      'Moving Charges and Magnetism',
      'Magnetism and Matter',
      'Electromagnetic Induction',
      'Alternating Current',
      'Electromagnetic Waves',
    ],
  },
  {
    code: 'leph2',
    classNum: 12,
    subject: 'Physics',
    title: 'Physics Part II',
    lang: 'en',
    chapters: 6,
    chapterTitles: [
      'Ray Optics and Optical Instruments',
      'Wave Optics',
      'Dual Nature of Radiation and Matter',
      'Atoms',
      'Nuclei',
      'Semiconductor Electronics',
    ],
  },
  {
    code: 'lech1',
    classNum: 12,
    subject: 'Chemistry',
    title: 'Chemistry Part I',
    lang: 'en',
    chapters: 5,
    chapterTitles: [
      'Solutions',
      'Electrochemistry',
      'Chemical Kinetics',
      'The d- and f-Block Elements',
      'Coordination Compounds',
    ],
  },
  {
    code: 'lech2',
    classNum: 12,
    subject: 'Chemistry',
    title: 'Chemistry Part II',
    lang: 'en',
    chapters: 5,
    chapterTitles: [
      'Haloalkanes and Haloarenes',
      'Alcohols, Phenols and Ethers',
      'Aldehydes, Ketones and Carboxylic Acids',
      'Amines',
      'Biomolecules',
    ],
  },
  {
    code: 'lebo1',
    classNum: 12,
    subject: 'Biology',
    title: 'Biology',
    lang: 'en',
    chapters: 13,
    chapterTitles: [
      'Sexual Reproduction in Flowering Plants',
      'Human Reproduction',
      'Reproductive Health',
      'Principles of Inheritance and Variation',
      'Molecular Basis of Inheritance',
      'Evolution',
      'Human Health and Disease',
      'Microbes in Human Welfare',
      'Biotechnology: Principles and Processes',
      'Biotechnology and its Applications',
      'Organisms and Populations',
      'Ecosystem',
      'Biodiversity and Conservation',
    ],
  },
  {
    code: 'leac1',
    classNum: 12,
    subject: 'Accountancy',
    title: 'Accountancy Part I',
    lang: 'en',
    chapters: 4,
  },
  {
    code: 'lebs1',
    classNum: 12,
    subject: 'Business Studies',
    title: 'Business Studies Part I',
    lang: 'en',
    chapters: 8,
  },
  {
    code: 'leec1',
    classNum: 12,
    subject: 'Economics',
    title: 'Introductory Macroeconomics',
    lang: 'en',
    chapters: 6,
  },
  {
    code: 'legy1',
    classNum: 12,
    subject: 'Geography',
    title: 'Fundamentals of Human Geography',
    lang: 'en',
    chapters: 8,
  },
  {
    code: 'lehs1',
    classNum: 12,
    subject: 'History',
    title: 'Themes in Indian History Part I',
    lang: 'en',
    chapters: 4,
  },
  {
    code: 'leps1',
    classNum: 12,
    subject: 'Political Science',
    title: 'Contemporary World Politics',
    lang: 'en',
    chapters: 7,
  },
  { code: 'lesy1', classNum: 12, subject: 'Sociology', title: 'Indian Society', lang: 'en', chapters: 7 },
  { code: 'lepy1', classNum: 12, subject: 'Psychology', title: 'Psychology', lang: 'en', chapters: 7 },
  {
    code: 'lhmh1',
    classNum: 12,
    subject: 'Mathematics (Hindi medium)',
    title: 'Ganit Part I',
    lang: 'hi',
    chapters: 6,
  },
];

export function classSlug(classNum: number): string {
  return `class-${classNum}`;
}

export function classLabel(classNum: number): string {
  return `Class ${classNum}`;
}

export function parseClassSlug(slug: string): number | null {
  const match = /^class-(\d{1,2})$/.exec(slug);
  if (!match) return null;
  const n = Number(match[1]);
  return (CLASSES as readonly number[]).includes(n) ? n : null;
}

export function booksForClass(classNum: number): Book[] {
  return BOOKS.filter((book) => book.classNum === classNum);
}

export function getBook(code: string): Book | undefined {
  return BOOKS.find((book) => book.code === code);
}

export function chapterPdfUrl(code: string, chapter: number): string {
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > 99)
    throw new Error(`Bad chapter number ${chapter}`);
  return `https://ncert.nic.in/textbook/pdf/${code}${String(chapter).padStart(2, '0')}.pdf`;
}

/** The official reader page for the whole book (all chapters plus prelims). */
export function bookPageUrl(book: Pick<Book, 'code' | 'chapters'>): string {
  return `https://ncert.nic.in/textbook.php?${book.code}=0-${book.chapters}`;
}

export function chapterTitle(book: Book, chapter: number): string {
  return book.chapterTitles?.[chapter - 1] ?? `Chapter ${chapter}`;
}

export function bookLabel(book: Book): string {
  return book.title === book.subject ? `${book.subject}` : `${book.subject}: ${book.title}`;
}

/** A stable key for one chapter, used by the progress tracker. */
export function chapterKey(code: string, chapter: number): string {
  return `${code}:${chapter}`;
}
