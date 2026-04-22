// --- User & Auth Types ---
export interface User {
  id: string;
  email: string;
  name: string;
  nativeLanguage: string;
  level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
}

// --- Lesson Types ---
export type LessonType = "ALPHABET" | "WORD" | "SENTENCE" | "READING";

export interface BaseLesson {
  id: string;
  type: LessonType;
  title: string;
  moduleId: string;
}

export interface LessonResponse {
  success: boolean;
  data: BaseLesson & { content: any }; // Content shape depends on LessonType
}

// --- Audio & AI Types ---
export interface PronunciationScore {
  score: number;        // 0-100
  feedback: string;     // e.g., "Elongate the 'zha' sound."
  phonemeErrors?: string[]; // Optional specific letter errors
}

// --- Progress Types ---
export interface UserProgress {
  userId: string;
  fluencyScore: number;
  wordsMastered: number;
  currentStreak: number;
  recentScores: number[];
}