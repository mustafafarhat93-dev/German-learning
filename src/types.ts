export type GermanLevel = "A1" | "A2" | "B1" | "B2";

export interface VocabularyItem {
  id: string;
  word: string; // German
  translation: string; // Pashto
  translationEn?: string; // English
  pronunciation: string; // Romanized guide
  category: string; // Travel, Family, Food, Work, Banking, Health, Government, School
  example: string; // German example sentence
  exampleTranslation: string; // Pashto translation
  exampleTranslationEn?: string; // English translation
  isFavorite?: boolean;
  box?: number; // For Leitner flashcard system (1 - 5)
  nextReview?: string; // ISO string
}

export type ExerciseType = "vocabulary" | "listening" | "reading" | "writing" | "speaking";

export interface ExerciseQuestion {
  id: string;
  type: ExerciseType;
  prompt: string; // Instructions or Audio trigger text
  promptPs?: string; // Instructions in Pashto
  options?: string[]; // Multiple choice options
  correctAnswer: string; // The text of the correct choice or exact translation
  audioText?: string; // Text to synthesize for listening/speaking
}

export interface LessonUnit {
  id: string;
  title: string;
  titlePs: string;
  titleEn: string;
  description: string;
  descriptionPs: string;
  xpReward: number;
  vocabList: VocabularyItem[];
  exercises: ExerciseQuestion[];
}

export interface TopicSection {
  id: string;
  level: GermanLevel;
  title: string;
  titlePs: string;
  titleEn: string;
  icon: string; // Lucide icon identity
  units: LessonUnit[];
}

export interface Achievement {
  id: string;
  title: string;
  titlePs: string;
  titleEn: string;
  description: string;
  descriptionPs: string;
  descriptionEn: string;
  badge: string; // Badge shape helper
  progress: number;
  maxProgress: number;
  unlocked: boolean;
}

export interface UserStats {
  xp: number;
  streak: number;
  lastActive: string; // ISO date string
  completedLessons: string[]; // List of completed LessonUnit IDs
  wordsLearned: string[]; // List of vocabulary IDs fully studied (box > 1)
  listeningScore: number;
  speakingScore: number;
  readingScore: number;
  writingScore: number;
  downloadedLessons: string[]; // Downloaded Lesson IDs for offline mode
  notificationsActive: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface ReviewSessionCard {
  vocab: VocabularyItem;
  mode: "learn" | "review" | "test";
  revealed: boolean;
}

export interface PracticeExam {
  id: string;
  level: GermanLevel;
  title: string;
  examType: "Goethe" | "TELC" | "Quiz";
  durationMinutes: number;
  questions: {
    id: string;
    section: "Listening" | "Reading" | "Writing" | "Speaking";
    question: string;
    questionPs?: string;
    options: string[];
    correctAnswer: string;
    audioPrompt?: string; // German audio context
  }[];
}
