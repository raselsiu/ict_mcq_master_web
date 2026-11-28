export interface AppInfo {
  developer: string;
  playStoreName: string;
  shortName: string;
  privacyPolicyUrl: string;
  email: string;
  totalMcqs: number;
  totalQuizSets: number;
  categoriesCount: number;
  subcategoriesCount: number;
}

export const APP_INFO: AppInfo = {
  developer: 'Evo App Studios',
  playStoreName: 'ICT MCQ Master - All Exams BD',
  shortName: 'ICT MCQ Master',
  privacyPolicyUrl: 'https://raselsiu.github.io/27112026/privacy-policy.html',
  email: 'mshaharina1997@gmail.com',
  totalMcqs: 1752,
  totalQuizSets: 37,
  categoriesCount: 5,
  subcategoriesCount: 7,
};

export interface FeaturePillar {
  id: string;
  index: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  pointsEn: string[];
  pointsBn: string[];
  screenshot: string;
  screenshotAlt: string;
  span?: 'wide' | 'standard';
}

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: 'quiz-sets',
    index: '01',
    titleEn: 'Category Question Bank & 50-MCQ Quiz Sets',
    titleBn: 'ক্যাটাগরিভিত্তিক প্রশ্নব্যাংক ও ৫০ প্রশ্নের কুইজ সেট',
    summaryEn:
      'Structured Bangla ICT question bank covering BCS, NTRCA, PSC, Bank, Primary & HSC syllabi, automatically grouped into 50-question sets.',
    summaryBn:
      'BCS, NTRCA, PSC, ব্যাংক, প্রাইমারি ও অন্যান্য পরীক্ষার প্রস্তুতির জন্য ক্যাটাগরি ও সাব-ক্যাটাগরি অনুযায়ী সাজানো প্রশ্নব্যাংক ও ৫০ প্রশ্নের স্বয়ংক্রিয় সেট।',
    pointsEn: [
      'Instant green/red answer verification with detailed Bangla explanations.',
      'Live timer, direct question navigator grid, and Previous/Next controls.',
      'First 20 questions open directly; Q21 & Q41 unlock smoothly via rewarded ads.',
    ],
    pointsBn: [
      'উত্তর দেওয়ার সাথে সাথে সঠিক/ভুল হাইলাইট ও প্রতিটি প্রশ্নের বিস্তারিত ব্যাখ্যা।',
      'লাইভ টাইমার, প্রশ্ন ন্যাভিগেটর (যেকোনো প্রশ্নে সরাসরি যাওয়া) ও আগের/পরের বাটন।',
      'প্রথম ২০টি প্রশ্ন সরাসরি উন্মুক্ত; ২১ ও ৪১ নম্বরে রিওয়ার্ডেড অ্যাডের মাধ্যমে পরবর্তী অংশ আনলক।',
    ],
    screenshot: './assets/aistudio/3-portrait_e1c91ce0.png',
    screenshotAlt: 'Active Bengali ICT MCQ screen showing instant verification and explanation',
    span: 'wide',
  },
  {
    id: 'dashboard-offline',
    index: '02',
    titleEn: 'Dashboard & 100% Offline Progress',
    titleBn: 'ড্যাশবোর্ড ও অফলাইন অগ্রগতি ট্র্যাকিং',
    summaryEn:
      'Track total categories, subcategories, 1,752+ MCQs, and completed sets at a glance. Resume unfinished quizzes or retake completed ones offline.',
    summaryBn:
      'মোট ক্যাটাগরি, সাব-ক্যাটাগরি, ১৭৫২+ MCQ ও সম্পন্ন কুইজ সেট এক নজরে দেখুন। ইন্টারনেট ছাড়াই অগ্রগতি ও ফলাফল ডিভাইসে সংরক্ষিত থাকে।',
    pointsEn: [
      'Recent Activity cards with one-tap Resume Quiz, View Result, or Retake.',
      'All quiz progress, results, and bookmarks stored locally without internet.',
    ],
    pointsBn: [
      'সাম্প্রতিক কার্যক্রম থেকে অসমাপ্ত কুইজ Resume বা সম্পন্ন কুইজের ফলাফল ও Retake।',
      'ইন্টারনেট ছাড়াই কুইজের অগ্রগতি, ফলাফল ও বুকমার্ক ডিভাইসে সংরক্ষিত থাকে।',
    ],
    screenshot: './assets/aistudio/1-portrait_bf9fcbdd.png',
    screenshotAlt: 'Home dashboard with preparation statistics and quick start',
    span: 'standard',
  },
  {
    id: 'daily-challenge',
    index: '03',
    titleEn: 'Daily Challenge Flashcards',
    titleBn: 'ডেইলি চ্যালেঞ্জ ফ্ল্যাশকার্ড অনুশীলন',
    summaryEn:
      'Pick 5 to 30 random flashcards across all ICT subjects every day. Pause, resume anytime, review answers, and get a fresh set next day.',
    summaryBn:
      'প্রতিদিন ৫ থেকে ৩০টি পর্যন্ত প্রশ্ন বেছে নিয়ে ডেইলি চ্যালেঞ্জ খেলুন। চলমান চ্যালেঞ্জ পরে আবার শুরু ও শেষে পূর্ণ রিভিউ দেখুন।',
    pointsEn: [
      'Interactive 5–30 card slider with preset quick selectors.',
      'Progress saved all day with automatic daily challenge refresh.',
    ],
    pointsBn: [
      '৫–৩০ কার্ড নির্বাচনের স্লাইডার ও প্রিসেট অপশন।',
      'চলমান চ্যালেঞ্জ পরে আবার শুরু করা ও পরের দিন স্বয়ংক্রিয় নতুন চ্যালেঞ্জ।',
    ],
    screenshot: './assets/aistudio/9-portrait_d1c41f43.png',
    screenshotAlt: 'Daily Challenge smart flashcard selector screen',
    span: 'standard',
  },
  {
    id: 'sudden-death',
    index: '04',
    titleEn: 'Sudden Death Survival Mode',
    titleBn: 'সাডেন ডেথ মোড (২০ প্রশ্নের কঠিন পরীক্ষা)',
    summaryEn:
      'Face 20 unique random questions across the entire pool. One wrong answer ends the run immediately; 20 straight wins the challenge.',
    summaryBn:
      'পুরো প্রশ্নব্যাংক থেকে বাছাই করা ২০টি ইউনিক প্রশ্নের চ্যালেঞ্জ। একটি উত্তর ভুল হলেই খেলা শেষ, টানা ২০টি সঠিক উত্তরে জয়।',
    pointsEn: [
      'High-stakes accuracy drill drawn from 1,752+ unique questions.',
      'Every missed question automatically logs into your Smart Revision calendar.',
    ],
    pointsBn: [
      '১৭৫২+ ইউনিক প্রশ্ন থেকে র‍্যান্ডম ২০টি প্রশ্নের একিউরেসি চ্যালেঞ্জ।',
      'ভুল হওয়া প্রশ্ন স্বয়ংক্রিয়ভাবে স্মার্ট রিভিশনে যুক্ত হয়।',
    ],
    screenshot: './assets/aistudio/15-portrait_7c38684e.png',
    screenshotAlt: 'Sudden Death mode rules and launch screen',
    span: 'standard',
  },
  {
    id: 'smart-revision',
    index: '05',
    titleEn: 'Smart Revision Calendar',
    titleBn: 'স্মার্ট রিভিশন ক্যালেন্ডার',
    summaryEn:
      'Every mistake from quizzes or Sudden Death is logged by date on a monthly calendar so you can target weak topics systematically.',
    summaryBn:
      'কুইজ বা সাডেন ডেথে ভুল করা প্রশ্নগুলো তারিখ অনুযায়ী ক্যালেন্ডারে সংরক্ষিত হয়। নির্দিষ্ট দিনের বা সব ভুল প্রশ্ন আলাদাভাবে রিভিশন দিন।',
    pointsEn: [
      'Date-wise mistake badges showing exact wrong counts per day.',
      'Practice Day, Revise All, mistake frequency history, and single/multi/all delete.',
    ],
    pointsBn: [
      'তারিখভিত্তিক ভুল সংখ্যা ট্র্যাকিং ও কতবার ভুল হয়েছে তার ইতিহাস।',
      'নির্দিষ্ট দিনের বা সব ভুল প্রশ্ন অনুশীলন এবং একটি, একাধিক বা সব মুছে ফেলার সুবিধা।',
    ],
    screenshot: './assets/aistudio/7-portrait_497315db.png',
    screenshotAlt: 'Smart Revision monthly calendar showing date-wise mistake tracking',
    span: 'wide',
  },
  {
    id: 'practice-mode',
    index: '06',
    titleEn: 'Practice Mode & Custom Timed Drills',
    titleBn: 'প্র্যাকটিস মোড ও কাস্টম প্র্যাকটিস',
    summaryEn:
      'Drill freely without affecting main quiz set progress using Quick 10, Random 20, Bookmark drills, or Custom Timed sessions (10–60 MCQs).',
    summaryBn:
      'মূল সেটের অগ্রগতি নষ্ট না করেই Quick 10, Random 20, বুকমার্ক প্র্যাকটিস ও নিজের মতো সময় ঠিক করে ১০–৬০ প্রশ্নের কাস্টম পরীক্ষা।',
    pointsEn: [
      'Quick 10 & Random 20 mixed-category warmups.',
      'Custom Practice: pick category, 10–60 questions, and custom duration.',
    ],
    pointsBn: [
      'Quick 10 ও Random 20 মোডে দ্রুত অনুশীলন।',
      'পছন্দের ক্যাটাগরি, প্রশ্ন সংখ্যা (১০–৬০) ও কাস্টম টাইমার নির্ধারণ।',
    ],
    screenshot: './assets/aistudio/5-portrait_45909742.png',
    screenshotAlt: 'Practice Mode hub with Quick 10, Random 20, and Custom Practice',
    span: 'standard',
  },
  {
    id: 'smart-search',
    index: '07',
    titleEn: 'Smart Bilingual Search & Question Detail',
    titleBn: 'স্মার্ট সার্চ ও প্রশ্ন বিস্তারিত',
    summaryEn:
      'Search instantly in Bangla or English with live keyword highlighting, topic chips, bookmark filters, related MCQs, and direct Google lookup.',
    summaryBn:
      'বাংলা বা ইংরেজি কিওয়ার্ড দিয়ে দ্রুত প্রশ্ন খোঁজা, ম্যাচিং শব্দ হাইলাইট, ক্যাটাগরি/বুকমার্ক ফিল্টার ও সরাসরি Google Search সুবিধা।',
    pointsEn: [
      'Popular topic shortcuts: CPU, RAM, ROM, ASCII, HTML, TCP, DNS.',
      'Dedicated Question Detail view with related questions and Google Search button.',
    ],
    pointsBn: [
      'জনপ্রিয় টপিক কিওয়ার্ড (CPU, RAM, ROM, ASCII, HTML, TCP, DNS) ও স্মার্ট সাজেশন।',
      'প্রতিটি প্রশ্নের আলাদা বিস্তারিত পেজ, সম্পর্কিত MCQ ও Google Search অপশন।',
    ],
    screenshot: './assets/aistudio/8-portrait_3724d1e8.png',
    screenshotAlt: 'Search MCQs screen with popular topic keywords and category counts',
    span: 'standard',
  },
  {
    id: 'pdf-maker',
    index: '08',
    titleEn: 'Printable A4 PDF Question Paper Maker',
    titleBn: 'পিডিএফ মেকার (প্রিন্টযোগ্য A4 প্রশ্নপত্র তৈরি)',
    summaryEn:
      'Create exam-ready A4 PDFs from the full bank, specific categories, or manually picked questions—with live print preview before exporting.',
    summaryBn:
      'পুরো প্রশ্নব্যাংক, নির্দিষ্ট ক্যাটাগরি বা ম্যানুয়ালি বাছাই করা প্রশ্ন দিয়ে প্রিন্টযোগ্য A4 PDF প্রশ্নপত্র তৈরি ও প্রিভিউ সুবিধা।',
    pointsEn: [
      'Two output modes: Question Paper only OR Question Paper + Separate Answer Key & Explanations.',
      'Customize exam title, duration, and filename; preview A4 pages and share or save.',
    ],
    pointsBn: [
      'দুটি আউটপুট মোড: শুধু প্রশ্নপত্র অথবা উত্তরপত্র ও ব্যাখ্যাসহ প্রশ্নপত্র।',
      'শিরোনাম, সময় ও ফাইলের নাম পরিবর্তন, লাইভ A4 প্রিভিউ এবং সেভ বা শেয়ার সুবিধা।',
    ],
    screenshot: './assets/aistudio/11-portrait_66970d5e.png',
    screenshotAlt: 'PDF Maker A4 print preview showing formatted Bengali ICT question paper',
    span: 'wide',
  },
  {
    id: 'results-favorites',
    index: '09',
    titleEn: 'Detailed Results, History & Favorites',
    titleBn: 'ফলাফল বিশ্লেষণ, ইতিহাস ও বুকমার্ক',
    summaryEn:
      'Review every completed quiz by score %, total time, and Right/Wrong/All tabs. Star crucial MCQs into Favorites for one-tap revision.',
    summaryBn:
      'স্কোর, শতকরা হার, ব্যয়কৃত সময় ও Right / Wrong / All ট্যাবে সব প্রশ্ন রিভিউ করুন। গুরুত্বপূর্ণ প্রশ্ন স্টার/বুকমার্ক করে রাখুন।',
    pointsEn: [
      'Complete Results History archive with timestamps and accuracy percentages.',
      'Starred Favorites list with dedicated Practice All button.',
    ],
    pointsBn: [
      'পূর্বের সকল পরীক্ষার ফলাফল সংরক্ষণ ও যেকোনো সময় পুনরায় দেখার সুবিধা।',
      'গুরুত্বপূর্ণ প্রশ্ন স্টার/বুকমার্ক করে আলাদা অনুশীলন।',
    ],
    screenshot: './assets/aistudio/4-portrait_98b62390.png',
    screenshotAlt: 'Quiz Result analytics screen with score ring and answer review tabs',
    span: 'standard',
  },
  {
    id: 'themes-settings',
    index: '10',
    titleEn: '6 Themes, Granular Controls & Safe Exit',
    titleBn: '৬টি আকর্ষণীয় থিম, সেটিংস ও অ্যাপ কন্ট্রোল',
    summaryEn:
      'Switch among 6 curated themes, toggle timer/auto-next/compact view, manage local data, and stay protected with an Exit Confirmation dialog.',
    summaryBn:
      '৬টি থিম (System Default, Light, Dark, Aurora Indigo, Emerald Oasis, Cosmic Violet), কুইজ সেটিংস, ডেটা রিসেট ও Exit Confirmation ডায়ালগ।',
    pointsEn: [
      'Crisp Hind Siliguri Bengali question rendering paired with clean English UI.',
      'Yes/No Exit Confirmation prevents accidental exit from Back button or sidebar.',
    ],
    pointsBn: [
      'স্পষ্ট বাংলা পড়ার জন্য Hind Siliguri ফন্ট ও পরিচ্ছন্ন ইংরেজি UI।',
      'ভুলবশত বের হওয়া আটকাতে Yes / No Exit Confirmation ডায়ালগ।',
    ],
    screenshot: './assets/aistudio/2-portrait_8f54e586.png',
    screenshotAlt: 'Sidebar navigation drawer showing all sections and appearance theme switcher',
    span: 'standard',
  },
];

export type ScreenCategory =
  | 'all'
  | 'quiz'
  | 'revision'
  | 'pdf'
  | 'themes';

export interface AppScreen {
  id: string;
  title: string;
  category: Exclude<ScreenCategory, 'all'>;
  categoryLabel: string;
  src: string;
  caption: string;
}

export const APP_SCREENS: AppScreen[] = [
  {
    id: 'home-welcome',
    title: 'Home Dashboard & Stats',
    category: 'themes',
    categoryLabel: 'Dashboard & Navigation',
    src: './assets/aistudio/1-portrait_bf9fcbdd.png',
    caption: 'Quick Start Quiz, Daily Challenge status, and live statistics across 5 categories & 1,752 MCQs.',
  },
  {
    id: 'dashboard-activity',
    title: 'Recent Activity & Quick Access',
    category: 'themes',
    categoryLabel: 'Dashboard & Navigation',
    src: './assets/aistudio/13-portrait_adb00117.png',
    caption: 'Resume unfinished quizzes, view completed scores, or jump directly to PDF Maker and Categories.',
  },
  {
    id: 'nav-themes',
    title: 'Navigation Drawer & 6 Themes',
    category: 'themes',
    categoryLabel: 'Dashboard & Navigation',
    src: './assets/aistudio/2-portrait_8f54e586.png',
    caption: 'Instant access to every module plus Light, Dark, Aurora, Emerald, and Cosmos theme switching.',
  },
  {
    id: 'active-quiz',
    title: 'Active 50-MCQ Quiz Screen',
    category: 'quiz',
    categoryLabel: 'Quiz & Practice',
    src: './assets/aistudio/3-portrait_e1c91ce0.png',
    caption: 'Live timer, Hind Siliguri Bengali question, instant green/red feedback, explanation box, and question navigator.',
  },
  {
    id: 'quiz-sets',
    title: 'Auto 50-Question Quiz Sets',
    category: 'quiz',
    categoryLabel: 'Quiz & Practice',
    src: './assets/aistudio/12-portrait_7233526c.png',
    caption: 'Subcategories like কম্পিউটার বেসিক (382 MCQs) automatically split into trackable 50-question sets.',
  },
  {
    id: 'quiz-result',
    title: 'Quiz Result & Answer Review',
    category: 'pdf',
    categoryLabel: 'PDF & Analytics',
    src: './assets/aistudio/4-portrait_98b62390.png',
    caption: 'Score ring, Correct/Wrong breakdown, time taken, and Right/Wrong/All review tabs.',
  },
  {
    id: 'practice-hub',
    title: 'Practice Mode Hub',
    category: 'quiz',
    categoryLabel: 'Quiz & Practice',
    src: './assets/aistudio/5-portrait_45909742.png',
    caption: 'Free practice with Quick 10, Random 20, Custom Timed Practice, and Sudden Death Mode.',
  },
  {
    id: 'practice-categories',
    title: 'Bookmarks & Category Practice',
    category: 'quiz',
    categoryLabel: 'Quiz & Practice',
    src: './assets/aistudio/14-portrait_36517fd9.png',
    caption: 'Practice saved bookmarks or drill individual categories like সংখ্যা পদ্ধতি (546) and বুলিয়ান অ্যালজেবরা (624).',
  },
  {
    id: 'daily-challenge',
    title: 'Daily Challenge Flashcards',
    category: 'quiz',
    categoryLabel: 'Quiz & Practice',
    src: './assets/aistudio/9-portrait_d1c41f43.png',
    caption: 'Choose 5 to 30 smart flashcards daily with saved progress and automatic daily refresh.',
  },
  {
    id: 'sudden-death',
    title: 'Sudden Death Mode (20 MCQs)',
    category: 'quiz',
    categoryLabel: 'Quiz & Practice',
    src: './assets/aistudio/15-portrait_7c38684e.png',
    caption: '20 unique questions across 1,752 MCQs where one mistake ends the run and feeds Smart Revision.',
  },
  {
    id: 'smart-revision',
    title: 'Smart Revision Calendar',
    category: 'revision',
    categoryLabel: 'Revision & Search',
    src: './assets/aistudio/7-portrait_497315db.png',
    caption: 'Date-wise mistake calendar showing wrong counts per day with Practice Day, Revise All, and multi-delete.',
  },
  {
    id: 'smart-search',
    title: 'Bilingual Smart Search',
    category: 'revision',
    categoryLabel: 'Revision & Search',
    src: './assets/aistudio/8-portrait_3724d1e8.png',
    caption: 'Search in Bangla or English with topic keywords (CPU, RAM, ROM, ASCII, HTML, TCP, DNS) and category filters.',
  },
  {
    id: 'favorites',
    title: 'Favorite Questions List',
    category: 'revision',
    categoryLabel: 'Revision & Search',
    src: './assets/aistudio/10-portrait_8d6999d6.png',
    caption: 'Starred high-yield ICT questions with correct answers visible and one-tap Practice All.',
  },
  {
    id: 'results-history',
    title: 'Completed Quiz History',
    category: 'pdf',
    categoryLabel: 'PDF & Analytics',
    src: './assets/aistudio/6-portrait_d80b75c5.png',
    caption: 'Chronological log of all past tests with percentages, correct/wrong counts, and completion times.',
  },
  {
    id: 'pdf-maker',
    title: 'PDF Maker Configuration',
    category: 'pdf',
    categoryLabel: 'PDF & Analytics',
    src: './assets/aistudio/16-portrait_2401c2e0.png',
    caption: 'Pick questions manually or by category, toggle Answer Key + Explanations, and customize paper header & filename.',
  },
  {
    id: 'pdf-preview',
    title: 'A4 PDF Print Preview',
    category: 'pdf',
    categoryLabel: 'PDF & Analytics',
    src: './assets/aistudio/11-portrait_66970d5e.png',
    caption: 'Review clean A4 print layout with Bengali typography, question numbering, and full marks before generating.',
  },
];

export interface SampleQuestion {
  id: number;
  category: string;
  question: string;
  options: { label: string; text: string }[];
  correctIndex: number;
  explanation: string;
}

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: 1,
    category: 'কম্পিউটার পরিচিতি · কম্পিউটার বেসিক',
    question: 'বাংলাদেশের প্রথম কম্পিউটার মডেল কী ছিল?',
    options: [
      { label: 'A', text: 'IBM 360' },
      { label: 'B', text: 'IBM 1024' },
      { label: 'C', text: 'IBM 1620' },
      { label: 'D', text: 'IBM 2048' },
    ],
    correctIndex: 2,
    explanation:
      '১৯৬৪ সালে পরমাণু শক্তি কেন্দ্র, ঢাকায় বাংলাদেশের প্রথম কম্পিউটার "IBM 1620" মডেলের মেইনফ্রেম কম্পিউটারটি স্থাপন করা হয়।',
  },
  {
    id: 2,
    category: 'কম্পিউটার পরিচিতি · হার্ডওয়্যার ও ইতিহাস',
    question: 'প্রথম কম্পিউটার প্রোগ্রামার কে?',
    options: [
      { label: 'A', text: 'চার্লস ব্যাবেজ' },
      { label: 'B', text: 'বিল গেটস' },
      { label: 'C', text: 'অ্যাডা অগাস্টা' },
      { label: 'D', text: 'অ্যালান টিউরিং' },
    ],
    correctIndex: 2,
    explanation:
      'লেডি অ্যাডা অগাস্টা লাভলেস ১৮৪৩ সালে চার্লস ব্যাবেজের অ্যানালিটিক্যাল ইঞ্জিনের জন্য প্রথম অ্যালগরিদম রচনা করেন, তাই তাঁকে প্রথম কম্পিউটার প্রোগ্রামার বলা হয়।',
  },
  {
    id: 3,
    category: 'বিসিএস ও ব্যাংক প্রশ্ন সমাধান',
    question: 'বাংলাদেশ কম্পিউটার কাউন্সিল কত সালে প্রতিষ্ঠিত হয়?',
    options: [
      { label: 'A', text: '১৯৮৮' },
      { label: 'B', text: '১৯৯০' },
      { label: 'C', text: '১৯৯২' },
      { label: 'D', text: '১৯৯৬' },
    ],
    correctIndex: 1,
    explanation:
      'বাংলাদেশে তথ্যপ্রযুক্তির প্রসার ও গবেষণার লক্ষ্যে ১৯৯০ সালে বাংলাদেশ কম্পিউটার কাউন্সিল (BCC) প্রতিষ্ঠিত হয়।',
  },
];

export interface AppThemePreview {
  id: string;
  name: string;
  note: string;
  bg: string;
  surface: string;
  border: string;
  text: string;
  mutedText: string;
  accentBg: string;
  accentText: string;
  optionBg: string;
}

export const APP_THEMES: AppThemePreview[] = [
  {
    id: 'emerald',
    name: 'Emerald Oasis',
    note: 'Default Study Palette',
    bg: '#F2FAF6',
    surface: '#FFFFFF',
    border: '#CBEAD9',
    text: '#0F2922',
    mutedText: '#48665D',
    accentBg: '#047857',
    accentText: '#FFFFFF',
    optionBg: '#ECFDF5',
  },
  {
    id: 'light',
    name: 'Light',
    note: 'Crisp Daylight Paper',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#0F172A',
    mutedText: '#475569',
    accentBg: '#0F766E',
    accentText: '#FFFFFF',
    optionBg: '#F1F5F9',
  },
  {
    id: 'dark',
    name: 'Dark',
    note: 'Late-Night Revision',
    bg: '#0B1215',
    surface: '#131D22',
    border: '#23353D',
    text: '#F1F5F9',
    mutedText: '#94A3B8',
    accentBg: '#10B981',
    accentText: '#052E24',
    optionBg: '#1B282E',
  },
  {
    id: 'aurora',
    name: 'Aurora Indigo',
    note: 'Focused Blue-Indigo',
    bg: '#F1F5FE',
    surface: '#FFFFFF',
    border: '#C7D2FE',
    text: '#1E1B4B',
    mutedText: '#4338CA',
    accentBg: '#3730A3',
    accentText: '#FFFFFF',
    optionBg: '#EEF2FF',
  },
  {
    id: 'cosmos',
    name: 'Cosmic Violet',
    note: 'Deep Evening Contrast',
    bg: '#130F23',
    surface: '#1D1735',
    border: '#342A5C',
    text: '#F5F3FF',
    mutedText: '#C4B5FD',
    accentBg: '#8B5CF6',
    accentText: '#FFFFFF',
    optionBg: '#271F45',
  },
  {
    id: 'system',
    name: 'System Default',
    note: 'Follows Device Mode',
    bg: '#F4F7F6',
    surface: '#FFFFFF',
    border: '#D1DDD8',
    text: '#11221D',
    mutedText: '#4B635C',
    accentBg: '#065F46',
    accentText: '#FFFFFF',
    optionBg: '#EBF3F0',
  },
];

export const EXAM_TRACKS = [
  {
    name: 'BCS Preliminary & Written',
    detail: '10th to 50th BCS ICT question bank with explanations',
    count: '198+ Solved',
  },
  {
    name: 'NTRCA & PSC Non-Cadre',
    detail: 'Computer basics, networking, database & digital logic',
    count: '382+ MCQs',
  },
  {
    name: 'Bank & Primary Recruitment',
    detail: 'Rapid Quick 10, Random 20 & timed exam simulation',
    count: '37 Quiz Sets',
  },
  {
    name: 'HSC ICT Board Exam',
    detail: 'Number systems, Boolean algebra, HTML & programming',
    count: '1,170+ MCQs',
  },
];
