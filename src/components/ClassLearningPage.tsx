import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Hand, Keyboard } from 'lucide-react';
import { FINGER_INFO, findKeyForChar } from '../data/keyboardLayout';
import { CourseClass, InProgressClassState, KeyDefinition } from '../types/typing';
import { InteractiveKeyboard } from './InteractiveKeyboard';

interface ClassLearningPageProps {
  courseClass: CourseClass;
  inProgress: InProgressClassState | null;
  onStartPractice: (resumeFromSaved: boolean) => void;
  onBackToCourse: () => void;
}

export const ClassLearningPage: React.FC<ClassLearningPageProps> = ({
  courseClass,
  inProgress,
  onStartPractice,
  onBackToCourse,
}) => {
  const [inspectedKey, setInspectedKey] = useState<KeyDefinition | null>(null);
  const [lastPressed, setLastPressed] = useState<{
    keyId: string;
    status: 'correct' | 'incorrect' | 'neutral';
    timestamp: number;
  } | null>(null);

  const canResume = Boolean(inProgress && inProgress.classId === courseClass.id && inProgress.exerciseIndex > 0);

  // Let students test pressing keys right on the Learning Page
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === ' ') e.preventDefault();

      let matchedKey: KeyDefinition | undefined;
      if (e.key === 'Shift') {
        matchedKey = findKeyForChar(e.location === 2 ? 'shift-right' : 'shift-left');
      } else {
        matchedKey = findKeyForChar(e.key);
      }

      if (matchedKey) {
        setInspectedKey(matchedKey);
        const isTarget =
          courseClass.targetKeys.includes(matchedKey.id.toLowerCase()) ||
          matchedKey.codeMatch.some((c) => courseClass.targetKeys.includes(c.toLowerCase()));

        setLastPressed({
          keyId: matchedKey.id,
          status: isTarget ? 'correct' : 'neutral',
          timestamp: Date.now(),
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [courseClass.targetKeys]);

  // Clear pressed highlight after 220ms
  useEffect(() => {
    if (!lastPressed) return;
    const timer = window.setTimeout(() => setLastPressed(null), 220);
    return () => window.clearTimeout(timer);
  }, [lastPressed]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10 space-y-7">
      {/* Top Breadcrumb & Action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToCourse}
          className="inline-flex items-center gap-2 text-sm font-medium text-violet-200/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Course</span>
        </button>

        <span className="font-mono text-xs font-medium text-cyan-300">
          Class {String(courseClass.id).padStart(2, '0')} · {courseClass.stageLabel} · {courseClass.exercises.length} Exercises
        </span>
      </div>

      {/* Teaching Card */}
      <section className="glass-panel-elevated rounded-3xl p-6 sm:p-9">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            {courseClass.lessonGreeting && (
              <p className="text-sm font-semibold text-cyan-300">
                {courseClass.lessonGreeting}
              </p>
            )}
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Class {courseClass.id}: {courseClass.title}
            </h1>
            <p className="text-base text-violet-100/85 leading-relaxed">
              {courseClass.objective}
            </p>

            <ul className="space-y-3 pt-2">
              {courseClass.lessonPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-sm sm:text-base text-violet-100/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Finger Placement Guide Panel */}
          <div className="lg:col-span-5 rounded-2xl border border-violet-300/18 bg-[#0E0A24]/85 p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Hand className="h-4 w-4 text-fuchsia-400" />
              <span>Finger Placement Guide</span>
            </div>

            <div className="space-y-3">
              {courseClass.fingerTips.map((tip, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-violet-300/12 bg-[#161135]/75 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-cyan-300">{tip.finger}</span>
                    <span className="font-mono text-xs font-bold text-amber-300">{tip.keys}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-violet-200/80">
                    {tip.instruction}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {canResume && (
                <button
                  type="button"
                  onClick={() => onStartPractice(true)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] hover:brightness-110 whitespace-nowrap"
                >
                  <span>Resume Practice (Ex {(inProgress?.exerciseIndex ?? 0) + 1})</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => onStartPractice(false)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all whitespace-nowrap ${
                  canResume
                    ? 'border border-violet-300/25 bg-[#191339] text-violet-100 hover:border-cyan-400/50 hover:text-white'
                    : 'bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] hover:brightness-110'
                }`}
              >
                <span>{canResume ? 'Restart Practice' : 'Start Practice'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Keyboard Preview */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-violet-200/85">
            <Keyboard className="h-4 w-4 text-cyan-300" />
            <span>
              Interactive Keyboard — try pressing the highlighted keys on your keyboard or click any key to inspect its finger assignment.
            </span>
          </div>
          {inspectedKey && (
            <span className="font-mono text-xs font-medium text-cyan-300">
              Key: {inspectedKey.label} · {FINGER_INFO[inspectedKey.finger].label}
            </span>
          )}
        </div>

        <InteractiveKeyboard
          lessonKeys={courseClass.targetKeys}
          lastPressed={lastPressed}
          onKeyInspect={(keyDef) => setInspectedKey(keyDef)}
        />
      </section>
    </div>
  );
};
