import React, { useState } from 'react';
import { ArrowRight, Award, BookOpen, CheckCircle2, Flame, Lock, Pencil, Star, Trophy } from 'lucide-react';
import { COURSE_CLASSES, MAX_TOTAL_STARS, TOTAL_CLASSES } from '../data/courseData';
import { AppView, StudentData } from '../types/typing';
import {
  getBestAccuracy,
  getBestWpm,
  getCompletedClassCount,
  getCoursePercentage,
  getHighestUnlockedClassId,
  getTotalStarsEarned,
  getTypingLevelTitle,
  isClassUnlocked,
} from '../utils/storage';

interface StudentHomePageProps {
  student: StudentData;
  onNavigate: (view: AppView) => void;
  onOpenClass: (classId: number) => void;
  onUpdateProfile: (name: string, nickname: string) => void;
}

export const StudentHomePage: React.FC<StudentHomePageProps> = ({
  student,
  onNavigate,
  onOpenClass,
  onUpdateProfile,
}) => {
  const [editingProfile, setEditingProfile] = useState(false);
  const [editName, setEditName] = useState(student.name);
  const [editNick, setEditNick] = useState(student.nickname);
  const [profileError, setProfileError] = useState<string | null>(null);

  const completedCount = getCompletedClassCount(student.classProgress);
  const totalStars = getTotalStarsEarned(student.classProgress);
  const coursePct = getCoursePercentage(student.classProgress);
  const bestAccuracy = getBestAccuracy(student.classProgress);
  const bestWpm = getBestWpm(student.classProgress);
  const levelTitle = getTypingLevelTitle(completedCount);
  const activeClassId = student.inProgress?.classId ?? getHighestUnlockedClassId(student.classProgress);
  const activeClass = COURSE_CLASSES.find((c) => c.id === activeClassId) ?? COURSE_CLASSES[0];
  const allCompleted = completedCount === TOTAL_CLASSES;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editNick.trim()) {
      setProfileError('Both name and nickname are required.');
      return;
    }
    onUpdateProfile(editName.trim(), editNick.trim());
    setEditingProfile(false);
    setProfileError(null);
  };

  const journeyStages = [
    {
      title: 'Stage 1 · Home Row Mastery',
      range: 'Classes 1–5',
      description: 'Anchor your fingers on F & J and master A S D F J K L ;',
      classIds: [1, 2, 3, 4, 5],
    },
    {
      title: 'Stage 2 · Full Alphabet Expansion',
      range: 'Classes 6–12',
      description: 'Expand upward to Q–P and downward to C, V, B, N, and M',
      classIds: [6, 7, 8, 9, 10, 11, 12],
    },
    {
      title: 'Stage 3 · Complete Laptop Keyboard',
      range: 'Classes 13–15',
      description: 'Numbers 1–0, 20 essential symbols, special keys, and full graduation test',
      classIds: [13, 14, 15],
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10 space-y-8">
      {/* Hero Greeting Card */}
      <section className="glass-panel-elevated rounded-3xl p-6 sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-cyan-300">
              <span>{student.name}</span>
              <span aria-hidden="true">·</span>
              <span>Nickname: {student.nickname}</span>
              <span aria-hidden="true">·</span>
              <span>{levelTitle}</span>
              <button
                type="button"
                onClick={() => {
                  setEditName(student.name);
                  setEditNick(student.nickname);
                  setEditingProfile((prev) => !prev);
                }}
                className="inline-flex items-center gap-1 text-violet-300/80 hover:text-white underline-offset-2 hover:underline ml-1"
              >
                <Pencil className="h-3 w-3" />
                <span>Edit</span>
              </button>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Welcome, {student.nickname}!
            </h1>
            <p className="text-lg text-violet-100/85">
              {allCompleted
                ? 'You have completed every class on the laptop keyboard. Your certificate is ready!'
                : 'Ready to become a typing master?'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenClass(activeClass.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] transition-all hover:brightness-110 whitespace-nowrap shrink-0"
            >
              <span>
                {student.inProgress
                  ? `Continue Class ${activeClass.id}`
                  : allCompleted
                  ? 'Practice Final Challenge'
                  : 'Continue Learning'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('course')}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-300/25 bg-[#171232]/70 px-5 py-3 text-sm font-semibold text-violet-100 transition-colors hover:border-cyan-400/50 hover:text-white whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4 text-cyan-300" />
              <span>Start Course</span>
            </button>
          </div>
        </div>

        {/* Inline Edit Profile Form */}
        {editingProfile && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-6 border-t border-violet-300/15 pt-5 grid grid-cols-1 gap-4 sm:grid-cols-3 items-end"
          >
            <div>
              <label htmlFor="edit-name" className="block text-xs font-medium text-violet-200/80">
                Full Name
              </label>
              <input
                id="edit-name"
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-violet-300/25 bg-[#0D0A21] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="edit-nick" className="block text-xs font-medium text-violet-200/80">
                Nickname
              </label>
              <input
                id="edit-nick"
                type="text"
                value={editNick}
                onChange={(e) => setEditNick(e.target.value)}
                className="mt-1 w-full rounded-lg border border-violet-300/25 bg-[#0D0A21] px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="rounded-lg border border-violet-300/20 px-4 py-2 text-sm text-violet-200 hover:text-white"
              >
                Cancel
              </button>
            </div>
            {profileError && <p className="text-xs text-rose-400 sm:col-span-3">{profileError}</p>}
          </form>
        )}

        {/* Course Progress Bar */}
        <div className="mt-7 pt-6 border-t border-violet-300/12">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-violet-100">
              Current Progress · Next up: Class {activeClass.id} — {activeClass.title}
            </span>
            <span className="font-mono font-semibold tabular-nums text-cyan-300">
              {coursePct}%
            </span>
          </div>
          <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#0D0A21] border border-violet-300/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${Math.max(coursePct, 2)}%` }}
            />
          </div>
        </div>
      </section>

      {/* 4-column KPI Strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-violet-200/70">
            <span>Completed Classes</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
            {completedCount} <span className="text-base font-normal text-violet-300/60">/ {TOTAL_CLASSES}</span>
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-violet-200/70">
            <span>Total Stars Earned</span>
            <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-amber-300">
            {totalStars} <span className="text-base font-normal text-violet-300/60">/ {MAX_TOTAL_STARS}</span>
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-violet-200/70">
            <span>Best Accuracy & Speed</span>
            <Trophy className="h-4 w-4 text-cyan-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
            {bestAccuracy > 0 ? `${bestAccuracy}%` : '—'}{' '}
            <span className="text-sm font-normal text-cyan-300">
              {bestWpm > 0 ? `· ${bestWpm} WPM` : ''}
            </span>
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-violet-200/70">
            <span>Learning Streak</span>
            <Flame className="h-4 w-4 text-fuchsia-400" />
          </div>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-white">
            {student.streakDays} {student.streakDays === 1 ? 'Day' : 'Days'}
          </p>
        </div>
      </section>

      {/* Journey from Beginner to Complete Keyboard Master */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">
              Your Typing Journey: Beginner to Master
            </h2>
            <p className="mt-1 text-sm text-violet-200/75">
              Complete each class with at least 80% accuracy to unlock the next lesson automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('progress')}
            className="text-sm font-medium text-cyan-300 hover:text-cyan-200 underline-offset-4 hover:underline whitespace-nowrap shrink-0"
          >
            Open Full Progress Path
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {journeyStages.map((stage) => {
            const stageCompleted = stage.classIds.filter(
              (id) => student.classProgress[id]?.completed
            ).length;
            return (
              <div
                key={stage.title}
                className="rounded-2xl border border-violet-300/15 bg-[#120E29]/80 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-violet-300/75">
                    <span>{stage.range}</span>
                    <span className="font-mono tabular-nums text-cyan-300">
                      {stageCompleted}/{stage.classIds.length} done
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-violet-200/75">{stage.description}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {stage.classIds.map((id) => {
                    const prog = student.classProgress[id];
                    const unlocked = isClassUnlocked(id, student.classProgress);
                    const completed = Boolean(prog?.completed);

                    return (
                      <button
                        key={id}
                        type="button"
                        disabled={!unlocked}
                        onClick={() => unlocked && onOpenClass(id)}
                        title={`Class ${id}: ${COURSE_CLASSES[id - 1]?.title}`}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums transition-all ${
                          completed
                            ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                            : unlocked
                            ? 'border border-cyan-400/70 bg-violet-600/35 text-white shadow-[0_0_12px_rgba(34,211,238,0.35)] hover:brightness-110'
                            : 'border border-violet-300/10 bg-[#0D0A21]/60 text-violet-300/35 cursor-not-allowed'
                        }`}
                      >
                        {unlocked ? id : <Lock className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {allCompleted && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-5">
            <div className="flex items-center gap-3">
              <Award className="h-7 w-7 text-amber-300 shrink-0" />
              <div>
                <p className="font-display text-base font-semibold text-white">
                  Course Graduated!
                </p>
                <p className="text-sm text-amber-100/80">
                  You completed all 15 classes. Download or print your official TypeNova certificate.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('certificate')}
              className="rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300 whitespace-nowrap shrink-0"
            >
              Open Certificate
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
