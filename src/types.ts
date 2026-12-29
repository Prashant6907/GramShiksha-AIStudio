export type Language = 'en' | 'hi';

export type SubjectId = 'math' | 'science' | 'agriculture' | 'digital' | 'english';

export type GradeBand = '6-8' | '9-10' | '11-12';

export type AppSection = 'home' | 'lessons' | 'practice' | 'offline' | 'centers';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface LessonStep {
  heading: LocalizedText;
  body: LocalizedText;
  example?: LocalizedText;
  keyTerm?: {
    en: string;
    hi: string;
    meaning: LocalizedText;
  };
}

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export type InteractiveWidgetType = 'ratio-field' | 'soil-ph' | 'crop-interest';

export interface Lesson {
  id: string;
  subject: SubjectId;
  grade: GradeBand;
  durationMin: number;
  sizeKB: number;
  image: string;
  title: LocalizedText;
  summary: LocalizedText;
  objective: LocalizedText;
  steps: LessonStep[];
  quiz: QuizQuestion[];
  interactiveWidget?: InteractiveWidgetType;
}

export interface StudyCenter {
  id: string;
  name: string;
  village: string;
  district: string;
  state: string;
  schedule: LocalizedText;
  services: ('solar' | 'offline-hub' | 'mentor' | 'library')[];
  coordinator: string;
  nextSession: LocalizedText;
}

export interface QuizResult {
  lessonId: string;
  score: number;
  total: number;
  completedAt: string;
}

export interface StudentProgress {
  completedLessonIds: string[];
  savedOfflineIds: string[];
  quizResults: Record<string, QuizResult>;
  language: Language;
  dataSaver: boolean;
  studyDates: string[];
}
