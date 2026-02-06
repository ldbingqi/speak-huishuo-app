
export enum Difficulty {
  JUNIOR = 'Junior',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export interface Scenario {
  id: string;
  title: string;
  enTitle: string;
  icon: string;
  lessons: number;
  color: string;
  difficulty: Difficulty;
  rating: number; // 0 to 5 stars
}

export type WordStatus = 'mastered' | 'review' | 'new' | 'wrong' | 'skipped';

export interface Word {
  id: string;
  spelling: string;
  phonetic: string;
  meaning: string;
  partOfSpeech: string; // n., v., adj., etc.
  status: WordStatus;
  category?: string;
}

export interface LearningStats {
  totalPoints: number;
  streak: number;
  learningTimeMinutes: number;
  wordsMastered: number;
}

export interface WordHint {
  word: string;
  translation: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  ipa?: string;
  feedback?: string;
  wordHints?: WordHint[];
}

export interface LearningStats {
  totalPoints: number;
  streak: number;
  learningTimeMinutes: number;
  wordsMastered: number;
}
