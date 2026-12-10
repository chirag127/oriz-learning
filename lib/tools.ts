// Registry of learning tools: routes, descriptions, HowTo steps and FAQs for per-tool SEO pages.
import type { FaqItem, HowToStep } from './seo';

export type ToolGroup = 'ncert' | 'practice' | 'tools';

export interface LearningTool {
  readonly slug: string;
  readonly href: string;
  readonly group: ToolGroup;
  readonly title: string;
  readonly shortName: string;
  readonly summary: string;
  readonly description: string;
  readonly howToTitle: string;
  readonly steps: readonly HowToStep[];
  readonly faqs: readonly FaqItem[];
}

export const LEARNING_TOOLS: readonly LearningTool[] = [
  {
    slug: 'ncert',
    href: '/ncert/',
    group: 'ncert',
    title: 'NCERT Textbooks (Classes 1 to 12)',
    shortName: 'NCERT browser',
    summary:
      'Browse official NCERT chapter PDFs by class, subject and language, with local chapter tracking.',
    description:
      'Browse free NCERT textbooks for Classes 1 to 12 in English and Hindi. Every PDF links straight to ncert.nic.in and your reading progress stays on your device.',
    howToTitle: 'How to browse NCERT chapter PDFs',
    steps: [
      {
        title: 'Pick a class',
        text: 'Choose Class 1 to 12 from the class list. Each class page lists its English and Hindi books.',
      },
      {
        title: 'Open a textbook',
        text: 'Select a book to see every chapter PDF link and its official reader page on ncert.nic.in.',
      },
      {
        title: 'Track your reading',
        text: 'Mark each chapter as reading, done or revised. Progress stays in your browser.',
      },
    ],
    faqs: [
      {
        question: 'Are the PDFs hosted on Oriz?',
        answer:
          'No. Every link opens the official chapter PDF directly from ncert.nic.in. Nothing is re-hosted.',
      },
      {
        question: 'Are Hindi-medium books included?',
        answer:
          'Yes, for Class 10 to 12 Science and Maths. Hindi books are listed on each class page, and English books show a Hindi-medium link where NCERT publishes a matching edition.',
      },
      {
        question: 'Does this cover the rationalised NCF 2023 editions?',
        answer:
          'Yes. Chapter counts and book codes were verified against ncert.nic.in, including Mridang, Santoor, Poorvi, Ganita Prakash and Curiosity.',
      },
    ],
  },
  {
    slug: 'flashcards',
    href: '/flashcards/',
    group: 'practice',
    title: 'Spaced-Repetition Flashcards (SM-2)',
    shortName: 'Flashcards',
    summary: 'Revise built-in NCERT chapter decks, scheduled with the SM-2 algorithm.',
    description:
      'Free spaced-repetition flashcards with built-in NCERT chapter decks and CSV export for Anki. Scheduled with SM-2 and saved privately on your device.',
    howToTitle: 'How to revise with spaced-repetition flashcards',
    steps: [
      { title: 'Pick a deck', text: 'Choose an NCERT chapter deck.' },
      {
        title: 'Recall, then reveal',
        text: 'Read the question, think of the answer, and press Space or tap Show answer.',
      },
      {
        title: 'Rate your recall',
        text: 'Choose Again, Hard, Good or Easy. SM-2 schedules the next review automatically.',
      },
    ],
    faqs: [
      {
        question: 'How does SM-2 schedule reviews?',
        answer:
          'Cards you recall well move to longer gaps (1 day, 6 days, then multiplied by an ease factor). Cards marked Again reset to 1 day.',
      },
      {
        question: 'Can I export decks to Anki?',
        answer:
          'Yes. Use the Export CSV button to download a front,back CSV file that imports directly into Anki or Quizlet.',
      },
      {
        question: 'Where is my review history stored?',
        answer: 'Only in your browser localStorage. You can back it up as JSON on the Progress page.',
      },
    ],
  },
  {
    slug: 'mock-tests',
    href: '/mock-tests/',
    group: 'practice',
    title: 'Timed NCERT Mock Tests',
    shortName: 'Mock tests',
    summary:
      'Practise multiple-choice NCERT tests with a countdown timer, negative marking options and explanations.',
    description:
      'Take free timed NCERT mock tests with instant scoring, optional +4/-1 negative marking, deterministic paper seeds and step-by-step explanations.',
    howToTitle: 'How to take a timed mock test',
    steps: [
      {
        title: 'Choose chapters and settings',
        text: 'Select one chapter or all chapters, pick question count, time limit and marking scheme.',
      },
      {
        title: 'Answer before the clock ends',
        text: 'Move freely between questions or skip tricky ones; the timer submits when it reaches zero.',
      },
      {
        title: 'Review every explanation',
        text: 'Inspect your score, accuracy and the explanation for each question. Attempts save locally.',
      },
    ],
    faqs: [
      {
        question: 'Does the mock test support negative marking?',
        answer: 'Yes. Choose between standard +1 / 0 (board exams) and +4 / -1 (JEE/NEET style).',
      },
      {
        question: 'Can I share the exact same test paper with a friend?',
        answer:
          'Yes. Every test uses a numeric seed; entering the same seed and settings builds the exact same question order.',
      },
      {
        question: 'Does this tool require an account or internet after loading?',
        answer: 'No. All questions and scoring run offline in your browser.',
      },
    ],
  },
  {
    slug: 'explainers',
    href: '/explainers/',
    group: 'practice',
    title: 'Chapter Study Explainers',
    shortName: 'Explainers',
    summary:
      'Step-by-step plain-English NCERT chapter explainers with official English and Hindi-medium PDF links.',
    description:
      'Read concise, step-by-step NCERT chapter explainers written for fast revision, linked to official English and Hindi PDFs on ncert.nic.in.',
    howToTitle: 'How to revise with chapter explainers',
    steps: [
      {
        title: 'Select a chapter',
        text: 'Pick a chapter from Class 10 Science, Class 10 Maths or Class 12 Physics.',
      },
      {
        title: 'Read step by step',
        text: 'Work through the numbered concepts, formulas and worked examples.',
      },
      {
        title: 'Test yourself',
        text: 'Jump to flashcards, mock tests or short-answer practice. Ask follow-up questions in the optional AI study helper.',
      },
    ],
    faqs: [
      {
        question: 'Are these explainers written by runtime AI?',
        answer:
          'No. All chapter explainers are static study notes written ahead of time. Only the separate AI study helper page uses AI, and only when you ask it.',
      },
      {
        question: 'How do I read the chapter in Hindi?',
        answer:
          'Each explainer links to the official Hindi-medium NCERT PDF on ncert.nic.in when NCERT publishes one.',
      },
    ],
  },
  {
    slug: 'short-answer',
    href: '/short-answer/',
    group: 'practice',
    title: 'Short-Answer Rubric Checker',
    shortName: 'Short-answer check',
    summary: 'Practise written NCERT short answers and check covered key points locally with zero AI needed.',
    description:
      'Check your written NCERT short answers against key-point rubrics directly in your browser. See covered points, missing points and model answers instantly.',
    howToTitle: 'How to check a short answer',
    steps: [
      { title: 'Pick a board-style question', text: 'Choose a chapter question and read what it asks.' },
      {
        title: 'Write your answer in your own words',
        text: 'Type a 2 to 4 sentence explanation without peeking at the model answer.',
      },
      {
        title: 'Check key points',
        text: 'Click Check answer to see which key concepts you covered and which to add.',
      },
    ],
    faqs: [
      {
        question: 'Does the short-answer checker send my text to an AI server?',
        answer:
          'No. The rubric checker runs keyword matching in your browser. Nothing you type leaves the device.',
      },
      {
        question: 'Is the rubric score an official board mark?',
        answer:
          'No. It is a revision checklist to spot missing concepts. Always compare with the model answer and the NCERT textbook.',
      },
    ],
  },
  {
    slug: 'ai-tutor',
    href: '/ai-tutor/',
    group: 'practice',
    title: 'AI Study Helper (Optional)',
    shortName: 'AI study helper',
    summary:
      'Ask follow-up chapter questions or simplify notes with client-side AI. Skips Gemini and shows no ads.',
    description:
      'Optional client-side AI study helper for NCERT follow-up questions, custom quiz drafting and plain-language explanations. Skips Gemini and shows no ads.',
    howToTitle: 'How to use the optional AI study helper',
    steps: [
      {
        title: 'Enter a topic or paste study notes',
        text: 'Choose a task (explain simpler, follow-up question, or generate extra practice) and enter non-private study text.',
      },
      {
        title: 'Grant once-per-device AI consent',
        text: 'The first AI click asks for consent and explains that prompts go to your chosen provider.',
      },
      {
        title: 'Verify against the textbook',
        text: 'AI can make mistakes. Cross-check formulas, dates and definitions with NCERT.',
      },
    ],
    faqs: [
      {
        question: 'Why does Oriz Learning skip Google Gemini?',
        answer:
          'Many learners are under 18. Google free-tier Gemini terms allow human review of prompts and require developers to be 18 or older. Learning AI screens skip Gemini and never show ads.',
      },
      {
        question: 'Can I run the AI helper completely on my device?',
        answer:
          'Yes. Turn on Chrome built-in AI or a small WebLLM model in the shared AI settings and move it to the top of the order.',
      },
    ],
  },
  {
    slug: 'timer',
    href: '/timer/',
    group: 'tools',
    title: 'Pomodoro Study Timer',
    shortName: 'Study timer',
    summary:
      'Focus and break timer that logs daily study minutes and tracks your study streak on this device.',
    description:
      'Free browser Pomodoro study timer with custom focus and break lengths, automatic phase transitions and local daily minute tracking.',
    howToTitle: 'How to use the study timer',
    steps: [
      {
        title: 'Set your focus length',
        text: 'Keep the classic 25/5/15 minute rhythm or adjust durations to fit your chapter.',
      },
      {
        title: 'Start a focus block',
        text: 'Click Start and study distraction-free until the session completes.',
      },
      {
        title: 'Build a daily streak',
        text: 'Finished focus blocks automatically log minutes to your local progress dashboard.',
      },
    ],
    faqs: [
      {
        question: 'Are my study minutes saved if I close the tab?',
        answer: 'Completed focus sessions are saved to localStorage on your device immediately.',
      },
    ],
  },
  {
    slug: 'grades',
    href: '/grades/',
    group: 'tools',
    title: 'Marks, Percentage & CGPA Calculator',
    shortName: 'Marks & CGPA',
    summary: 'Calculate subject percentage, best-of-five score, CBSE CGPA conversion and marks needed.',
    description:
      'Free Indian school marks calculator: subject percentage, best-of-five board score, CBSE CGPA × 9.5 conversion and target marks needed.',
    howToTitle: 'How to calculate your marks or CGPA',
    steps: [
      {
        title: 'Pick a calculator',
        text: 'Use the subject percentage, CGPA and percentage, or marks-needed card on the page.',
      },
      { title: 'Enter your marks or credits', text: 'Add or edit subjects with obtained and maximum marks.' },
      { title: 'Read instant results', text: 'All calculations run locally with zero sign-in.' },
    ],
    faqs: [
      {
        question: 'Why does CBSE CGPA multiply by 9.5?',
        answer:
          'CBSE published 9.5 as the standard indicative conversion factor during its CGPA years. You can change the factor if your university uses a different rule (such as × 10).',
      },
      {
        question: 'How does Best of Five work?',
        answer:
          'It picks your five highest-percentage subjects from the list and computes their aggregate percentage.',
      },
    ],
  },
  {
    slug: 'progress',
    href: '/progress/',
    group: 'tools',
    title: 'My Study Progress & Backup',
    shortName: 'My progress',
    summary:
      'View NCERT chapters finished, flashcards due, mock test scores, study streak, and JSON backup/restore.',
    description:
      'Track your NCERT chapter reading status, SM-2 flashcards mastered, timed mock test history and daily study streak. Export or import a JSON backup anytime.',
    howToTitle: 'How to back up or move your study progress',
    steps: [
      {
        title: 'Review your dashboard',
        text: 'See chapters completed, due flashcards, recent test attempts and active study streak.',
      },
      {
        title: 'Export a JSON backup',
        text: 'Click Export backup to download a single file with all your learning history.',
      },
      {
        title: 'Import on another device',
        text: 'Upload that JSON file on any browser to restore your progress without creating an account.',
      },
    ],
    faqs: [
      {
        question: 'Do I need an account to save progress?',
        answer:
          'No. Everything saves automatically to your browser localStorage, and JSON export lets you move data to another device.',
      },
    ],
  },
];

export function getTool(slug: string): LearningTool {
  const found = LEARNING_TOOLS.find((t) => t.slug === slug);
  if (!found) throw new Error(`Unknown learning tool: ${slug}`);
  return found;
}
