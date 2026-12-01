import React from 'react';
import { ArrowRight, Award, CheckCircle2, RotateCcw, Star, XCircle } from 'lucide-react';
import { COURSE_CLASSES, TOTAL_CLASSES } from '../data/courseData';
import { ClassResultSummary } from '../types/typing';
import { formatDuration } from '../utils/storage';

interface ClassCompletionPageProps {
  summary: ClassResultSummary;
  nickname: string;
  onContinueNext: (nextClassId: number) => void;
  onRetryClass: (classId: number) => void;
  onBackToCourse: () => void;
  onViewCertificate: () => void;
}

export const ClassCompletionPage: React.FC<ClassCompletionPageProps> = ({
  summary,
  nickname,
  onContinueNext,
  onRetryClass,
  onBackToCourse,
  onViewCertificate,
}) => {
  const courseClass = COURSE_CLASSES.find((c) => c.id === summary.classId) ?? COURSE_CLASSES[0];
  const isFinalClass = summary.classId === TOTAL_CLASSES;
  const earnedThreeStars = summary.passed && summary.starsEarned === 3;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="glass-panel-elevated rounded-3xl p-7 sm:p-10 text-center space-y-7">
        {/* Status Header */}
        {summary.passed ? (
          <div className="space-y-3">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_24px_rgba(34,197,94,0.3)]">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="text-xs font-semibold text-cyan-300">
              Class {summary.classId} Completed · {courseClass.title}
            </p>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              {earnedThreeStars
                ? `Outstanding work, ${nickname}!`
                : `Great job, ${nickname}!`}
            </h1>
            <p className="text-base text-violet-100/80 max-w-lg mx-auto">
              {earnedThreeStars
                ? 'You achieved 95%+ accuracy and earned all 3 Golden Stars!'
                : isFinalClass
                ? 'You passed the final Complete Laptop Keyboard Challenge!'
                : `You passed with ${summary.accuracy}% accuracy and unlocked Class ${summary.classId + 1}.`}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-rose-400/40 bg-rose-500/15 text-rose-300">
              <XCircle className="h-9 w-9" />
            </div>
            <p className="text-xs font-semibold text-rose-300">
              Class {summary.classId} · Practice Needed
            </p>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Almost there, {nickname}!
            </h1>
            <p className="text-base text-violet-100/80 max-w-lg mx-auto">
              You scored {summary.accuracy}% accuracy. Reach at least 80% accuracy to complete this class and unlock the next lesson.
            </p>
          </div>
        )}

        {/* Animated Golden Stars */}
        <div className="flex items-center justify-center gap-4 py-2" aria-label={`Earned ${summary.starsEarned} of 3 stars`}>
          {[1, 2, 3].map((starIndex) => {
            const earned = summary.passed && starIndex <= summary.starsEarned;
            return (
              <div
                key={starIndex}
                style={{ animationDelay: `${starIndex * 110}ms` }}
                className={`${earned ? 'animate-star-pop' : ''}`}
              >
                <Star
                  className={`h-12 w-12 sm:h-14 sm:w-14 transition-all ${
                    earned
                      ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.75)]'
                      : 'text-violet-300/20'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Star Rubric Reference */}
        <p className="text-xs text-violet-300/70">
          3 Stars: 95%+ · 2 Stars: 85–94% · 1 Star: 80–84% · Below 80%: Practice again
        </p>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-left">
          <div className="rounded-2xl border border-violet-300/15 bg-[#0E0A24]/85 p-4">
            <p className="text-xs text-violet-200/70">Accuracy</p>
            <p
              className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                summary.accuracy >= 80 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {summary.accuracy}%
            </p>
          </div>

          <div className="rounded-2xl border border-violet-300/15 bg-[#0E0A24]/85 p-4">
            <p className="text-xs text-violet-200/70">Typing Speed</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-cyan-300">
              {summary.wpm} <span className="text-xs font-normal">WPM</span>
            </p>
          </div>

          <div className="rounded-2xl border border-violet-300/15 bg-[#0E0A24]/85 p-4">
            <p className="text-xs text-violet-200/70">Characters</p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums">
              <span className="text-emerald-400">{summary.correctChars}</span>
              <span className="mx-1 text-violet-300/40">/</span>
              <span className="text-rose-400">{summary.incorrectChars}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-violet-300/15 bg-[#0E0A24]/85 p-4">
            <p className="text-xs text-violet-200/70">Time Taken</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-white">
              {formatDuration(summary.timeSeconds)}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {summary.passed && summary.unlockedNextClassId && (
            <button
              type="button"
              onClick={() => onContinueNext(summary.unlockedNextClassId!)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] hover:brightness-110"
            >
              <span>Continue to Class {summary.unlockedNextClassId}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {summary.passed && isFinalClass && (
            <button
              type="button"
              onClick={onViewCertificate}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(250,204,21,0.45)] hover:brightness-105"
            >
              <Award className="h-4 w-4" />
              <span>View Graduation Certificate</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onRetryClass(summary.classId)}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
              !summary.passed
                ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:brightness-110'
                : 'border border-violet-300/25 bg-[#151032] text-violet-100 hover:border-cyan-400/50 hover:text-white'
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            <span>Practice Again</span>
          </button>

          <button
            type="button"
            onClick={onBackToCourse}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-300/20 px-5 py-3 text-sm font-medium text-violet-200 hover:text-white"
          >
            <span>Return to Course</span>
          </button>
        </div>
      </div>
    </div>
  );
};
