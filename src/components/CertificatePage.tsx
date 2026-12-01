import React from 'react';
import { Award, Download, Lock, Printer, Star } from 'lucide-react';
import { MAX_TOTAL_STARS, TOTAL_CLASSES } from '../data/courseData';
import { StudentData } from '../types/typing';
import { downloadCertificatePng } from '../utils/certificateCanvas';
import {
  getBestAccuracy,
  getBestWpm,
  getCompletedClassCount,
  getTotalStarsEarned,
} from '../utils/storage';

interface CertificatePageProps {
  student: StudentData;
  onGoToCourse: () => void;
}

export const CertificatePage: React.FC<CertificatePageProps> = ({
  student,
  onGoToCourse,
}) => {
  const completedCount = getCompletedClassCount(student.classProgress);
  const allCompleted = completedCount === TOTAL_CLASSES;
  const totalStars = getTotalStarsEarned(student.classProgress);
  const bestAccuracy = getBestAccuracy(student.classProgress);
  const bestWpm = getBestWpm(student.classProgress);

  const completionDate = student.courseCompletedAt
    ? new Date(student.courseCompletedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

  if (!allCompleted) {
    const remaining = TOTAL_CLASSES - completedCount;
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="glass-panel-elevated rounded-3xl p-8 sm:p-10 text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-300/20 bg-[#151032] text-violet-300">
            <Lock className="h-8 w-8" />
          </div>
          <h1 className="font-display text-3xl font-bold text-white">
            Graduation Certificate Locked
          </h1>
          <p className="text-base text-violet-200/80 max-w-md mx-auto">
            Complete all {TOTAL_CLASSES} classes with at least 80% accuracy to unlock your official TypeNova Complete Laptop Keyboard Certificate. You have{' '}
            <span className="font-semibold text-cyan-300">{remaining}</span>{' '}
            {remaining === 1 ? 'class' : 'classes'} remaining.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onGoToCourse}
              className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:brightness-110"
            >
              Continue Your Course ({completedCount}/{TOTAL_CLASSES})
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10 space-y-8">
      {/* Congratulatory Banner (hidden on print) */}
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Congratulations, {student.nickname}!
          </h1>
          <p className="mt-1 text-base text-cyan-300">
            You have successfully completed your first typing course!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() =>
              downloadCertificatePng({
                studentName: student.name,
                completionDate,
                totalStars,
                maxStars: MAX_TOTAL_STARS,
                bestAccuracy,
                bestWpm,
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:brightness-105"
          >
            <Download className="h-4 w-4" />
            <span>Download Certificate</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-300/25 bg-[#151032] px-5 py-2.5 text-sm font-semibold text-white hover:border-cyan-400/50"
          >
            <Printer className="h-4 w-4 text-cyan-300" />
            <span>Print Certificate</span>
          </button>
        </div>
      </div>

      {/* Printable Certificate Card */}
      <div className="print-only-full relative overflow-hidden rounded-3xl border-2 border-amber-400/55 bg-gradient-to-br from-[#0E0922] via-[#13183A] to-[#0C091E] p-6 sm:p-12 shadow-[0_24px_60px_rgba(6,4,20,0.8)]">
        <div className="rounded-2xl border border-violet-300/25 p-6 sm:p-10 text-center space-y-6">
          <div className="flex flex-col items-center gap-2">
            <Award className="h-10 w-10 text-amber-400" />
            <p className="font-display text-sm font-semibold tracking-widest text-cyan-300 uppercase">
              TypeNova Typing Institute
            </p>
          </div>

          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Certificate of Completion
          </h2>

          <div className="mx-auto h-0.5 w-48 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

          <div className="space-y-2 pt-2">
            <p className="text-xs font-medium tracking-wider text-violet-200/75 uppercase">
              This certificate is proudly presented to
            </p>
            <p className="font-display text-4xl font-bold text-amber-300 sm:text-5xl">
              {student.name}
            </p>
          </div>

          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-violet-100/90">
            Successfully completed the TypeNova Complete Laptop Keyboard Typing Course.
          </p>

          {/* Metrics Summary */}
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
            <div className="rounded-xl border border-violet-300/20 bg-[#0B0718]/75 p-4">
              <p className="text-xs text-violet-300/70">Classes</p>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-white">
                {completedCount} / {TOTAL_CLASSES}
              </p>
            </div>

            <div className="rounded-xl border border-violet-300/20 bg-[#0B0718]/75 p-4">
              <p className="text-xs text-violet-300/70">Total Stars</p>
              <p className="mt-1 inline-flex items-center gap-1 font-mono text-xl font-bold tabular-nums text-amber-300">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {totalStars} / {MAX_TOTAL_STARS}
              </p>
            </div>

            <div className="rounded-xl border border-violet-300/20 bg-[#0B0718]/75 p-4">
              <p className="text-xs text-violet-300/70">Best Accuracy</p>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-400">
                {bestAccuracy}%
              </p>
            </div>

            <div className="rounded-xl border border-violet-300/20 bg-[#0B0718]/75 p-4">
              <p className="text-xs text-violet-300/70">Final Speed</p>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-cyan-300">
                {bestWpm} WPM
              </p>
            </div>
          </div>

          {/* Date & Academy Signature */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-violet-300/15 pt-6 text-left">
            <div>
              <p className="text-xs text-violet-300/65">Completion Date</p>
              <p className="font-display text-base font-semibold text-white">{completionDate}</p>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-xs text-violet-300/65">Certified By</p>
              <p className="font-display text-base font-semibold text-cyan-300">TypeNova Academy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
