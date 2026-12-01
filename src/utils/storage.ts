import { COURSE_CLASSES, TOTAL_CLASSES } from '../data/courseData';
import { ClassProgress, InProgressClassState, StudentData } from '../types/typing';

const STORAGE_KEY = 'typenova_student_data_v1';

export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateString(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadStudentData(): StudentData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StudentData;
    if (!parsed || !parsed.name || !parsed.nickname) return null;

    // Update streak if opened on a new day
    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();
    let streakDays = parsed.streakDays || 1;
    if (parsed.lastActiveDate !== today) {
      streakDays = parsed.lastActiveDate === yesterday ? streakDays + 1 : 1;
      const updated: StudentData = {
        ...parsed,
        streakDays,
        lastActiveDate: today,
      };
      saveStudentData(updated);
      return updated;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function saveStudentData(data: StudentData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function createNewStudentData(name: string, nickname: string): StudentData {
  const today = getTodayDateString();
  const data: StudentData = {
    name: name.trim(),
    nickname: nickname.trim(),
    joinedAt: new Date().toISOString(),
    streakDays: 1,
    lastActiveDate: today,
    classProgress: {},
    inProgress: null,
  };
  saveStudentData(data);
  return data;
}

export function clearStudentData(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function calculateStars(accuracy: number): number {
  if (accuracy >= 95) return 3;
  if (accuracy >= 85) return 2;
  if (accuracy >= 80) return 1;
  return 0;
}

export function isClassUnlocked(classId: number, classProgress: Record<number, ClassProgress>): boolean {
  if (classId === 1) return true;
  const prev = classProgress[classId - 1];
  return Boolean(prev && prev.completed);
}

export function getHighestUnlockedClassId(classProgress: Record<number, ClassProgress>): number {
  for (let i = 1; i <= TOTAL_CLASSES; i++) {
    const prog = classProgress[i];
    if (!prog || !prog.completed) {
      return i;
    }
  }
  return TOTAL_CLASSES;
}

export function getCompletedClassCount(classProgress: Record<number, ClassProgress>): number {
  return COURSE_CLASSES.filter((c) => classProgress[c.id]?.completed).length;
}

export function getTotalStarsEarned(classProgress: Record<number, ClassProgress>): number {
  return COURSE_CLASSES.reduce((sum, c) => sum + (classProgress[c.id]?.stars || 0), 0);
}

export function getBestAccuracy(classProgress: Record<number, ClassProgress>): number {
  return COURSE_CLASSES.reduce((max, c) => Math.max(max, classProgress[c.id]?.bestAccuracy || 0), 0);
}

export function getBestWpm(classProgress: Record<number, ClassProgress>): number {
  return COURSE_CLASSES.reduce((max, c) => Math.max(max, classProgress[c.id]?.bestWpm || 0), 0);
}

export function getCoursePercentage(classProgress: Record<number, ClassProgress>): number {
  const completed = getCompletedClassCount(classProgress);
  return Math.round((completed / TOTAL_CLASSES) * 100);
}

export function getTypingLevelTitle(completedCount: number): string {
  if (completedCount === 0) return 'Beginner · Getting Started';
  if (completedCount < 5) return 'Level 1 · Home Row Apprentice';
  if (completedCount < 8) return 'Level 2 · Home Row Graduate';
  if (completedCount < 12) return 'Level 3 · Top Row Explorer';
  if (completedCount < 15) return 'Level 4 · Number & Symbol Specialist';
  return 'Level 5 · Complete Keyboard Master';
}

export function saveInProgressClass(
  student: StudentData,
  inProgress: InProgressClassState | null
): StudentData {
  const updated: StudentData = {
    ...student,
    lastActiveDate: getTodayDateString(),
    inProgress,
  };
  saveStudentData(updated);
  return updated;
}

export function calculateWpm(correctChars: number, elapsedSeconds: number): number {
  if (elapsedSeconds <= 0 || correctChars <= 0) return 0;
  const minutes = Math.max(elapsedSeconds / 60, 1 / 60);
  return Math.round(correctChars / 5 / minutes);
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
