export type AppView =
  | 'welcome'
  | 'home'
  | 'course'
  | 'learn'
  | 'practice'
  | 'complete'
  | 'progress'
  | 'certificate';

export type FingerId =
  | 'left-pinky'
  | 'left-ring'
  | 'left-middle'
  | 'left-index'
  | 'thumb'
  | 'right-index'
  | 'right-middle'
  | 'right-ring'
  | 'right-pinky';

export interface KeyDefinition {
  id: string;
  label: string;
  shiftLabel?: string;
  codeMatch: string[]; // lowercase characters or key names that trigger this key
  width?: number; // relative flex units (1 = standard 1u key)
  finger: FingerId;
  hasBump?: boolean;
  isSpecial?: boolean;
}

export interface SpecialKeyStep {
  id: string;
  expectedKey: string;
  displayLabel: string;
  instruction: string;
  fingerHint: string;
}

export interface Exercise {
  id: string;
  title: string;
  text: string;
  caseSensitive?: boolean;
  isTimedChallenge?: boolean;
  specialKeySteps?: SpecialKeyStep[];
}

export interface CourseClass {
  id: number;
  title: string;
  shortTitle: string;
  stage: 'home-row' | 'alpha-expansion' | 'complete-keyboard';
  stageLabel: string;
  objective: string;
  fingerGuideSummary: string;
  targetKeys: string[];
  lessonGreeting?: string;
  lessonPoints: string[];
  fingerTips: {
    finger: string;
    keys: string;
    instruction: string;
  }[];
  exercises: Exercise[];
}

export interface ClassProgress {
  completed: boolean;
  stars: number; // 0-3, keeps highest earned
  bestAccuracy: number;
  bestWpm: number;
  lastCompletedAt?: string;
}

export interface InProgressClassState {
  classId: number;
  exerciseIndex: number;
  totalCorrect: number;
  totalIncorrect: number;
  elapsedSeconds: number;
}

export interface ClassResultSummary {
  classId: number;
  passed: boolean;
  starsEarned: number;
  previousBestStars: number;
  accuracy: number;
  wpm: number;
  correctChars: number;
  incorrectChars: number;
  timeSeconds: number;
  unlockedNextClassId: number | null;
}

export interface StudentData {
  name: string;
  nickname: string;
  joinedAt: string;
  streakDays: number;
  lastActiveDate: string; // YYYY-MM-DD
  courseCompletedAt?: string;
  classProgress: Record<number, ClassProgress>;
  inProgress: InProgressClassState | null;
}
