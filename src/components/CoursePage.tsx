import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Play, Star } from 'lucide-react';
import { COURSE_CLASSES, MAX_TOTAL_STARS, TOTAL_CLASSES } from '../data/courseData';
import { StudentData } from '../types/typing';
import { getCompletedClassCount, getHighestUnlockedClassId, getTotalStarsEarned, isClassUnlocked } from '../utils/storage';

interface CoursePageProps {
  student: StudentData;
  onSelectClass: (classId: number) => void;
}

type StageFilter = 'all' | 'home-row' | 'alpha-expansion' | 'complete-keyboard';

export const CoursePage: React.FC<CoursePageProps> = ({ student, onSelectClass }) => {
  const [filter, setFilter] = useState<StageFilter>('all');

  const completedCount = getCompletedClassCount(student.classProgress);
  const totalStars = getTotalStarsEarned(student.classProgress);
  const currentClassId = getHighestUnlockedClassId(student.classProgress);

  const filteredClasses =
    filter === 'all'
      ? COURSE_CLASSES
      : COURSE_CLASSES.filter((c) => c.stage === filter);

  const filterTabs: { id: StageFilter; label: string }[] = [
    { id: 'all', label: 'All 15 Classes' },
    { id: 'home-row', label: 'Home Row (1–5)' },
    { id: 'alpha-expansion', label: 'Alphabet (6–12)' },
    { id: 'complete-keyboard', label: 'Numbers & Mastery (13–15)' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10 space-y-8">
      {/* Header & Stage Filter */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-cyan-300">
            Complete Laptop Keyboard Curriculum · {completedCount} of {TOTAL_CLASSES} Completed · {totalStars} / {MAX_TOTAL_STARS} Stars
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            TypeNova Typing Course
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-violet-200/75">
            Each class teaches a specific set of keys and finger positions. Score at least 80% accuracy to complete a class and unlock the next one.
          </p>
        </div>

        {/* Interactive Stage Filter Buttons */}
        <div
          role="tablist"
          aria-label="Course stage filter"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-violet-300/15 bg-[#120D28] p-1"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white'
                    : 'text-violet-200/75 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 15 Classes Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredClasses.map((courseClass) => {
          const progress = student.classProgress[courseClass.id];
          const unlocked = isClassUnlocked(courseClass.id, student.classProgress);
          const completed = Boolean(progress?.completed);
          const stars = progress?.stars ?? 0;
          const isCurrent = unlocked && !completed && courseClass.id === currentClassId;
          const hasInProgress = student.inProgress?.classId === courseClass.id;

          return (
            <div
              key={courseClass.id}
              className={`glass-panel flex flex-col justify-between rounded-2xl p-6 transition-all ${
                !unlocked
                  ? 'opacity-60 border-violet-300/10'
                  : isCurrent
                  ? 'border-cyan-400/60 shadow-[0_0_28px_rgba(34,211,238,0.16)]'
                  : completed
                  ? 'border-emerald-400/35'
                  : 'hover:border-violet-300/35'
              }`}
            >
              <div>
                {/* Top metadata line — clean unboxed text */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-cyan-300">
                    Class {String(courseClass.id).padStart(2, '0')} · {courseClass.stageLabel}
                  </span>

                  {/* Star display */}
                  <div className="flex items-center gap-1" aria-label={`${stars} of 3 stars earned`}>
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`h-4 w-4 ${
                          n <= stars
                            ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.6)]'
                            : 'text-violet-300/25'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h2 className="mt-2.5 font-display text-xl font-semibold text-white">
                  {courseClass.title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-violet-200/80">
                  {courseClass.objective}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-violet-300/10 pt-3.5 text-xs text-violet-200/75">
                  <p>
                    <span className="font-semibold text-violet-100">Finger Guide: </span>
                    {courseClass.fingerGuideSummary}
                  </p>
                  <p className="font-mono tabular-nums text-violet-300/70">
                    {courseClass.exercises.length} practice exercises
                    {progress?.bestAccuracy ? ` · Best: ${progress.bestAccuracy}% (${progress.bestWpm} WPM)` : ''}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                {!unlocked ? (
                  <div className="flex w-full items-center justify-between rounded-xl border border-violet-300/10 bg-[#0C091D]/80 px-4 py-2.5 text-xs font-medium text-violet-300/60">
                    <span>Complete Class {courseClass.id - 1} to unlock</span>
                    <Lock className="h-4 w-4 shrink-0" />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectClass(courseClass.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      completed
                        ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                        : 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-[0_0_18px_rgba(124,58,237,0.35)] hover:brightness-110'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {completed ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                          <span>Completed · Review</span>
                        </>
                      ) : hasInProgress ? (
                        <>
                          <Play className="h-4 w-4" />
                          <span>Resume Class</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4" />
                          <span>Start Class</span>
                        </>
                      )}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
