import React from 'react';
import { ArrowRight, CheckCircle2, Flame, Gauge, Lock, Star, Target } from 'lucide-react';
import { COURSE_CLASSES, MAX_TOTAL_STARS, TOTAL_CLASSES } from '../data/courseData';
import { StudentData } from '../types/typing';
import {
  getBestAccuracy,
  getBestWpm,
  getCompletedClassCount,
  getCoursePercentage,
  getHighestUnlockedClassId,
  getTotalStarsEarned,
  isClassUnlocked,
} from '../utils/storage';

interface ProgressDashboardProps {
  student: StudentData;
  onSelectClass: (classId: number) => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  student,
  onSelectClass,
}) => {
  const completedCount = getCompletedClassCount(student.classProgress);
  const totalStars = getTotalStarsEarned(student.classProgress);
  const coursePct = getCoursePercentage(student.classProgress);
  const bestAccuracy = getBestAccuracy(student.classProgress);
  const bestWpm = getBestWpm(student.classProgress);
  const currentClassId = getHighestUnlockedClassId(student.classProgress);
  const currentClass = COURSE_CLASSES.find((c) => c.id === currentClassId) ?? COURSE_CLASSES[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10 space-y-8">
      {/* Student Overview Header */}
      <section className="glass-panel-elevated rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium text-cyan-300">
              {student.name} · Nickname: {student.nickname}
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Progress Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-violet-200/80">
              Current focus: Class {currentClass.id} — {currentClass.title}
            </p>
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs text-violet-200/70">Overall Course Completion</p>
            <p className="font-mono text-4xl font-bold tabular-nums text-cyan-300">
              {coursePct}%
            </p>
          </div>
        </div>

        <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-[#0D0A21] border border-violet-300/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 transition-all duration-500"
            style={{ width: `${Math.max(coursePct, 2)}%` }}
          />
        </div>

        {/* Summary Metrics Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
          <div className="rounded-2xl border border-violet-300/15 bg-[#0E0A24]/80 p-4">
            <div className="flex items-center justify-between text-xs text-violet-200/70">
              <span>Completed</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-white">
              {completedCount} / {TOTAL_CLASSES}
            </p>
          </div>

          <div className="rounded-2xl border border-violet-300/15 bg-[#0E0A24]/80 p-4">
            <div className="flex items-center justify-between text-xs text-violet-200/70">
              <span>Total Stars</span>
              <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
            </div>
            <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-amber-300">
              {totalStars} / {MAX_TOTAL_STARS}
            </p>
          </div>

          <div className="rounded-2xl border border-violet-300/15 bg-[#0E0A24]/80 p-4">
            <div className="flex items-center justify-between text-xs text-violet-200/70">
              <span>Best Accuracy</span>
              <Target className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-white">
              {bestAccuracy > 0 ? `${bestAccuracy}%` : '—'}
            </p>
          </div>

          <div className="rounded-2xl border border-violet-300/15 bg-[#0E0A24]/80 p-4">
            <div className="flex items-center justify-between text-xs text-violet-200/70">
              <span>Best Speed</span>
              <Gauge className="h-4 w-4 text-cyan-400" />
            </div>
            <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-white">
              {bestWpm > 0 ? `${bestWpm} WPM` : '—'}
            </p>
          </div>

          <div className="col-span-2 lg:col-span-1 rounded-2xl border border-violet-300/15 bg-[#0E0A24]/80 p-4">
            <div className="flex items-center justify-between text-xs text-violet-200/70">
              <span>Learning Streak</span>
              <Flame className="h-4 w-4 text-fuchsia-400" />
            </div>
            <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-white">
              {student.streakDays} {student.streakDays === 1 ? 'Day' : 'Days'}
            </p>
          </div>
        </div>
      </section>

      {/* 15-Class Learning Path */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-white">
          Complete 15-Class Learning Path
        </h2>
        <p className="mt-1 text-sm text-violet-200/75">
          Completed classes glow in green and gold, your active class shines in cyan, and upcoming classes unlock sequentially.
        </p>

        <div className="mt-6 space-y-3">
          {COURSE_CLASSES.map((courseClass) => {
            const prog = student.classProgress[courseClass.id];
            const unlocked = isClassUnlocked(courseClass.id, student.classProgress);
            const completed = Boolean(prog?.completed);
            const isCurrent = unlocked && !completed && courseClass.id === currentClassId;
            const stars = prog?.stars ?? 0;

            return (
              <div
                key={courseClass.id}
                className={`flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between transition-all ${
                  completed
                    ? 'border-emerald-400/40 bg-emerald-500/10'
                    : isCurrent
                    ? 'border-cyan-400/70 bg-gradient-to-r from-violet-600/25 to-cyan-500/15 shadow-[0_0_24px_rgba(34,211,238,0.18)]'
                    : unlocked
                    ? 'border-violet-300/20 bg-[#130F2D]/70'
                    : 'border-violet-300/10 bg-[#0D0A21]/50 opacity-55'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold tabular-nums ${
                      completed
                        ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                        : isCurrent
                        ? 'bg-cyan-500/25 text-cyan-200 border border-cyan-400/60'
                        : 'bg-[#171234] text-violet-300/50 border border-violet-300/15'
                    }`}
                  >
                    {unlocked ? (
                      completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                      ) : (
                        String(courseClass.id).padStart(2, '0')
                      )
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-medium text-violet-300/75">
                      Class {courseClass.id} · {courseClass.stageLabel}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                      {courseClass.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                  {/* Stars */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`h-4 w-4 ${
                          n <= stars
                            ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.5)]'
                            : 'text-violet-300/20'
                        }`}
                      />
                    ))}
                  </div>

                  {prog?.bestAccuracy ? (
                    <span className="font-mono text-xs tabular-nums text-violet-200/80">
                      {prog.bestAccuracy}% · {prog.bestWpm} WPM
                    </span>
                  ) : null}

                  {unlocked ? (
                    <button
                      type="button"
                      onClick={() => onSelectClass(courseClass.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isCurrent
                          ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'
                          : 'border border-violet-300/25 text-violet-100 hover:border-cyan-400/50 hover:text-white'
                      }`}
                    >
                      <span>{completed ? 'Practice Again' : 'Open Class'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <span className="text-xs text-violet-300/50 whitespace-nowrap">Locked</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
