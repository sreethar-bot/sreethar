import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Timer,
} from 'lucide-react';
import { findKeyForChar, getKeyHintForChar } from '../data/keyboardLayout';
import {
  ClassResultSummary,
  CourseClass,
  InProgressClassState,
  KeyDefinition,
} from '../types/typing';
import {
  calculateStars,
  calculateWpm,
  formatDuration,
} from '../utils/storage';
import { InteractiveKeyboard } from './InteractiveKeyboard';

interface TypingPracticePageProps {
  courseClass: CourseClass;
  initialProgress: InProgressClassState | null;
  previousBestStars: number;
  onSaveInProgress: (state: InProgressClassState | null) => void;
  onCompleteClass: (summary: ClassResultSummary) => void;
  onBackToLesson: () => void;
}

interface CharState {
  status: 'pending' | 'correct' | 'incorrect';
}

const ENCOURAGING_MESSAGES = [
  'Great job!',
  'Keep going!',
  'Your fingers are learning!',
  'Excellent typing!',
];

export const TypingPracticePage: React.FC<TypingPracticePageProps> = ({
  courseClass,
  initialProgress,
  previousBestStars,
  onSaveInProgress,
  onCompleteClass,
  onBackToLesson,
}) => {
  const startingIndex =
    initialProgress &&
    initialProgress.classId === courseClass.id &&
    initialProgress.exerciseIndex < courseClass.exercises.length
      ? initialProgress.exerciseIndex
      : 0;

  const [exerciseIndex, setExerciseIndex] = useState<number>(startingIndex);
  const [cursorIndex, setCursorIndex] = useState<number>(0);
  const [charStates, setCharStates] = useState<CharState[]>(() =>
    courseClass.exercises[startingIndex].text.split('').map(() => ({ status: 'pending' }))
  );

  // Special Keys interactive drill state (Class 14)
  const [specialStepIndex, setSpecialStepIndex] = useState<number>(0);
  const [specialFeedback, setSpecialFeedback] = useState<string | null>(null);

  // Cumulative stats across all exercises in this class attempt
  const [totalCorrect, setTotalCorrect] = useState<number>(
    initialProgress && initialProgress.classId === courseClass.id
      ? initialProgress.totalCorrect
      : 0
  );
  const [totalIncorrect, setTotalIncorrect] = useState<number>(
    initialProgress && initialProgress.classId === courseClass.id
      ? initialProgress.totalIncorrect
      : 0
  );
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(
    initialProgress && initialProgress.classId === courseClass.id
      ? initialProgress.elapsedSeconds
      : 0
  );
  const [timerStarted, setTimerStarted] = useState<boolean>(false);
  const [encouragement, setEncouragement] = useState<string | null>(null);
  const [transitioning, setTransitioning] = useState<boolean>(false);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(true);
  const [lastPressed, setLastPressed] = useState<{
    keyId: string;
    status: 'correct' | 'incorrect' | 'neutral';
    timestamp: number;
  } | null>(null);

  const mobileInputRef = useRef<HTMLInputElement>(null);
  const currentExercise = courseClass.exercises[exerciseIndex];
  const isSpecialKeyDrill = Boolean(currentExercise.specialKeySteps?.length);

  // Live timer once typing begins
  useEffect(() => {
    if (!timerStarted || transitioning) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerStarted, transitioning]);

  // Reset char states whenever exercise changes
  useEffect(() => {
    setCursorIndex(0);
    setSpecialStepIndex(0);
    setSpecialFeedback(null);
    setCharStates(currentExercise.text.split('').map(() => ({ status: 'pending' })));
  }, [exerciseIndex, currentExercise.text]);

  // Clear pressed key visual flash
  useEffect(() => {
    if (!lastPressed) return;
    const t = window.setTimeout(() => setLastPressed(null), 180);
    return () => window.clearTimeout(t);
  }, [lastPressed]);

  const finishExercise = useCallback(
    (nextCorrectTotal: number, nextIncorrectTotal: number) => {
      setTransitioning(true);
      const nextIdx = exerciseIndex + 1;
      const msg = ENCOURAGING_MESSAGES[exerciseIndex % ENCOURAGING_MESSAGES.length];
      setEncouragement(msg);

      if (nextIdx >= courseClass.exercises.length) {
        // Class finished! Compute final accuracy, WPM, and star rating
        const totalAttempts = nextCorrectTotal + nextIncorrectTotal;
        const accuracy =
          totalAttempts > 0 ? Math.round((nextCorrectTotal / totalAttempts) * 100) : 100;
        const safeElapsed = Math.max(elapsedSeconds, 1);
        const wpm = calculateWpm(nextCorrectTotal, safeElapsed);
        const starsEarned = calculateStars(accuracy);
        const passed = accuracy >= 80;

        onSaveInProgress(null);

        window.setTimeout(() => {
          onCompleteClass({
            classId: courseClass.id,
            passed,
            starsEarned,
            previousBestStars,
            accuracy,
            wpm,
            correctChars: nextCorrectTotal,
            incorrectChars: nextIncorrectTotal,
            timeSeconds: safeElapsed,
            unlockedNextClassId:
              passed && courseClass.id < 15 ? courseClass.id + 1 : null,
          });
        }, 550);
      } else {
        // Save mid-class progress and move automatically to next exercise
        onSaveInProgress({
          classId: courseClass.id,
          exerciseIndex: nextIdx,
          totalCorrect: nextCorrectTotal,
          totalIncorrect: nextIncorrectTotal,
          elapsedSeconds,
        });

        window.setTimeout(() => {
          setEncouragement(null);
          setExerciseIndex(nextIdx);
          setTransitioning(false);
        }, 550);
      }
    },
    [
      courseClass.exercises.length,
      courseClass.id,
      elapsedSeconds,
      exerciseIndex,
      onCompleteClass,
      onSaveInProgress,
      previousBestStars,
    ]
  );

  // Main keystroke handler
  const processKey = useCallback(
    (e: KeyboardEvent) => {
      if (transitioning) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      // Prevent browser scrolling on Space or focus jumping on Tab
      if (e.key === ' ' || e.key === 'Tab') {
        e.preventDefault();
      }

      if (!timerStarted) {
        setTimerStarted(true);
      }

      // 1. Special Keys Interactive Drill (Class 14 Exercise 5)
      if (isSpecialKeyDrill && currentExercise.specialKeySteps) {
        const currentStep = currentExercise.specialKeySteps[specialStepIndex];
        if (!currentStep) return;

        let pressedKeyDef: KeyDefinition | undefined;
        if (e.key === 'Shift') {
          pressedKeyDef = findKeyForChar(e.location === 2 ? 'shift-right' : 'shift-left');
        } else {
          pressedKeyDef = findKeyForChar(e.key);
        }

        const isMatch = e.key === currentStep.expectedKey;
        if (isMatch) {
          const nextCorrect = totalCorrect + 1;
          setTotalCorrect(nextCorrect);
          setSpecialFeedback(null);
          if (pressedKeyDef) {
            setLastPressed({ keyId: pressedKeyDef.id, status: 'correct', timestamp: Date.now() });
          }

          if (specialStepIndex + 1 >= currentExercise.specialKeySteps.length) {
            finishExercise(nextCorrect, totalIncorrect);
          } else {
            setSpecialStepIndex((prev) => prev + 1);
          }
        } else {
          const nextIncorrect = totalIncorrect + 1;
          setTotalIncorrect(nextIncorrect);
          setSpecialFeedback(
            `Expected ${currentStep.displayLabel} — you pressed ${e.key === ' ' ? 'Spacebar' : e.key}`
          );
          if (pressedKeyDef) {
            setLastPressed({ keyId: pressedKeyDef.id, status: 'incorrect', timestamp: Date.now() });
          }
        }
        return;
      }

      // 2. Standard Character Typing Mode
      if (e.key === 'Backspace') {
        e.preventDefault();
        if (cursorIndex > 0) {
          const prevIdx = cursorIndex - 1;
          setCharStates((prev) => {
            const copy = [...prev];
            copy[prevIdx] = { status: 'pending' };
            return copy;
          });
          setCursorIndex(prevIdx);
        }
        const bkKey = findKeyForChar('backspace');
        if (bkKey) {
          setLastPressed({ keyId: bkKey.id, status: 'neutral', timestamp: Date.now() });
        }
        return;
      }

      // Ignore standalone modifier keys during normal text typing
      if (
        e.key === 'Shift' ||
        e.key === 'CapsLock' ||
        e.key === 'Tab' ||
        e.key === 'Enter' ||
        e.key === 'Escape' ||
        e.key.length !== 1
      ) {
        return;
      }

      const expectedChar = currentExercise.text[cursorIndex];
      if (expectedChar === undefined) return;

      const typedChar = e.key;
      const isCaseSensitive = Boolean(currentExercise.caseSensitive);
      const isCorrect = isCaseSensitive
        ? typedChar === expectedChar
        : typedChar.toLowerCase() === expectedChar.toLowerCase();

      const pressedKeyDef = findKeyForChar(typedChar);
      if (pressedKeyDef) {
        setLastPressed({
          keyId: pressedKeyDef.id,
          status: isCorrect ? 'correct' : 'incorrect',
          timestamp: Date.now(),
        });
      }

      const nextCorrect = isCorrect ? totalCorrect + 1 : totalCorrect;
      const nextIncorrect = isCorrect ? totalIncorrect : totalIncorrect + 1;

      if (isCorrect) {
        setTotalCorrect(nextCorrect);
      } else {
        setTotalIncorrect(nextIncorrect);
      }

      setCharStates((prev) => {
        const copy = [...prev];
        copy[cursorIndex] = { status: isCorrect ? 'correct' : 'incorrect' };
        return copy;
      });

      const nextCursor = cursorIndex + 1;
      setCursorIndex(nextCursor);

      if (nextCursor >= currentExercise.text.length) {
        finishExercise(nextCorrect, nextIncorrect);
      }
    },
    [
      currentExercise.caseSensitive,
      currentExercise.specialKeySteps,
      currentExercise.text,
      cursorIndex,
      finishExercise,
      isSpecialKeyDrill,
      specialStepIndex,
      timerStarted,
      totalCorrect,
      totalIncorrect,
      transitioning,
    ]
  );

  useEffect(() => {
    window.addEventListener('keydown', processKey);
    return () => window.removeEventListener('keydown', processKey);
  }, [processKey]);

  const handleRestartClass = () => {
    onSaveInProgress(null);
    setExerciseIndex(0);
    setCursorIndex(0);
    setSpecialStepIndex(0);
    setSpecialFeedback(null);
    setTotalCorrect(0);
    setTotalIncorrect(0);
    setElapsedSeconds(0);
    setTimerStarted(false);
    setEncouragement(null);
    setTransitioning(false);
    setCharStates(courseClass.exercises[0].text.split('').map(() => ({ status: 'pending' })));
  };

  // Compute live metrics
  const totalAttempts = totalCorrect + totalIncorrect;
  const liveAccuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 100;
  const liveWpm = calculateWpm(totalCorrect, Math.max(elapsedSeconds, 1));
  const exercisePct = Math.round(
    ((exerciseIndex + (isSpecialKeyDrill ? specialStepIndex / (currentExercise.specialKeySteps?.length || 1) : cursorIndex / Math.max(currentExercise.text.length, 1))) /
      courseClass.exercises.length) *
      100
  );

  // Next key hint for interactive keyboard
  const nextChar = !isSpecialKeyDrill ? currentExercise.text[cursorIndex] ?? null : null;
  const charHint = useMemo(
    () =>
      nextChar
        ? getKeyHintForChar(nextChar, Boolean(currentExercise.caseSensitive))
        : null,
    [nextChar, currentExercise.caseSensitive]
  );

  const activeSpecialStep =
    isSpecialKeyDrill && currentExercise.specialKeySteps
      ? currentExercise.specialKeySteps[specialStepIndex]
      : null;

  const specialTargetKeyId = useMemo(() => {
    if (!activeSpecialStep) return null;
    if (activeSpecialStep.expectedKey === 'Shift') return 'shift-left';
    if (activeSpecialStep.expectedKey === ' ') return 'space';
    return findKeyForChar(activeSpecialStep.expectedKey)?.id ?? null;
  }, [activeSpecialStep]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8 space-y-6">
      {/* Top Controls & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackToLesson}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-200/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Lesson Guide</span>
          </button>
          <span className="text-violet-300/30" aria-hidden="true">|</span>
          <span className="font-display text-base font-semibold text-white">
            Class {courseClass.id}: {courseClass.title}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowKeyboard((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/20 bg-[#140F2D] px-3 py-1.5 text-xs font-medium text-violet-200 hover:border-cyan-400/50 hover:text-white"
          >
            {showKeyboard ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            <span>{showKeyboard ? 'Hide Keyboard' : 'Show Keyboard'}</span>
          </button>

          <button
            type="button"
            onClick={handleRestartClass}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300/20 bg-[#140F2D] px-3 py-1.5 text-xs font-medium text-violet-200 hover:border-rose-400/50 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart Class</span>
          </button>
        </div>
      </div>

      {/* Live Metrics Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className="glass-panel rounded-xl px-4 py-3">
          <p className="text-xs text-violet-200/70">Exercise</p>
          <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-white">
            {exerciseIndex + 1} / {courseClass.exercises.length}
          </p>
        </div>

        <div className="glass-panel rounded-xl px-4 py-3">
          <p className="text-xs text-violet-200/70">Accuracy</p>
          <p
            className={`mt-0.5 font-mono text-lg font-bold tabular-nums ${
              liveAccuracy >= 95
                ? 'text-emerald-400'
                : liveAccuracy >= 80
                ? 'text-cyan-300'
                : 'text-rose-400'
            }`}
          >
            {liveAccuracy}%
          </p>
        </div>

        <div className="glass-panel rounded-xl px-4 py-3">
          <p className="text-xs text-violet-200/70">Typing Speed</p>
          <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-white">
            {liveWpm} <span className="text-xs font-normal text-violet-300/70">WPM</span>
          </p>
        </div>

        <div className="glass-panel rounded-xl px-4 py-3">
          <p className="text-xs text-violet-200/70">Correct / Errors</p>
          <p className="mt-0.5 font-mono text-lg font-bold tabular-nums">
            <span className="text-emerald-400">{totalCorrect}</span>
            <span className="mx-1 text-violet-300/40">/</span>
            <span className="text-rose-400">{totalIncorrect}</span>
          </p>
        </div>

        <div className="glass-panel col-span-2 sm:col-span-1 rounded-xl px-4 py-3">
          <p className="flex items-center gap-1 text-xs text-violet-200/70">
            <Timer className="h-3.5 w-3.5 text-cyan-300" />
            <span>Time</span>
          </p>
          <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-white">
            {formatDuration(elapsedSeconds)}
          </p>
        </div>
      </div>

      {/* Main Typing Stage */}
      <section
        onClick={() => mobileInputRef.current?.focus()}
        className="glass-panel-elevated relative rounded-3xl p-6 sm:p-9 cursor-text"
      >
        {/* Hidden input fallback for mobile touchscreens */}
        <input
          ref={mobileInputRef}
          type="text"
          aria-label="Typing input area"
          value=""
          onChange={(e) => {
            const val = e.target.value;
            if (val) {
              const ch = val[val.length - 1];
              processKey(new KeyboardEvent('keydown', { key: ch }));
            }
          }}
          className="sr-only"
        />

        {/* Progress Bar inside Typing Card */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-violet-300/12">
          <div>
            <p className="text-xs font-medium text-cyan-300">
              {currentExercise.isTimedChallenge
                ? 'Timed Challenge · Speed & Accuracy Recorded'
                : 'Practice Exercise'}
              {currentExercise.caseSensitive ? ' · Case-Sensitive (Use Shift)' : ''}
            </p>
            <h2 className="mt-0.5 font-display text-xl font-semibold text-white">
              {currentExercise.title}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {encouragement && (
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                {encouragement}
              </span>
            )}
            <span className="font-mono text-xs font-semibold tabular-nums text-violet-200/80">
              {exercisePct}% class complete
            </span>
          </div>
        </div>

        {/* Progress Track */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#0D0A21]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
            style={{ width: `${Math.max(exercisePct, 3)}%` }}
          />
        </div>

        {/* Typing Display Content */}
        {isSpecialKeyDrill && currentExercise.specialKeySteps ? (
          <div className="mt-7 space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {currentExercise.specialKeySteps.map((step, idx) => {
                const done = idx < specialStepIndex;
                const active = idx === specialStepIndex;
                return (
                  <div
                    key={step.id}
                    className={`rounded-xl border p-3.5 text-center transition-all ${
                      done
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                        : active
                        ? 'border-cyan-400 bg-cyan-500/20 text-white shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                        : 'border-violet-300/15 bg-[#0E0A24]/70 text-violet-300/50'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1.5 font-mono text-sm font-bold">
                      {done && <Check className="h-4 w-4 text-emerald-300" />}
                      <span>{step.displayLabel}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {activeSpecialStep && (
              <div className="rounded-2xl border border-cyan-400/30 bg-[#0D0A21]/90 p-5 text-center space-y-2">
                <p className="font-display text-2xl font-bold text-cyan-300">
                  Press {activeSpecialStep.displayLabel}
                </p>
                <p className="text-sm text-violet-100/85">{activeSpecialStep.instruction}</p>
                <p className="font-mono text-xs text-violet-300/75">{activeSpecialStep.fingerHint}</p>
                {specialFeedback && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-rose-400">
                    <AlertCircle className="h-4 w-4" />
                    <span>{specialFeedback}</span>
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-7 space-y-5">
            <div
              className="rounded-2xl border border-violet-300/15 bg-[#0D0A21]/90 px-5 py-7 sm:px-8 sm:py-9 font-mono text-2xl sm:text-3xl md:text-4xl leading-relaxed tracking-wider break-words select-none"
              aria-live="polite"
            >
              {currentExercise.text.split('').map((char, idx) => {
                const state = charStates[idx]?.status ?? 'pending';
                const isCurrent = idx === cursorIndex && !transitioning;
                const displayChar = char === ' ' ? '\u00A0' : char;

                let charClass = 'text-violet-200/45';
                if (state === 'correct') {
                  charClass = 'text-emerald-400';
                } else if (state === 'incorrect') {
                  charClass =
                    'text-rose-400 bg-rose-500/20 rounded underline decoration-rose-400 decoration-2 underline-offset-4';
                } else if (isCurrent) {
                  charClass =
                    'text-cyan-300 bg-cyan-400/18 rounded border-b-2 border-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.45)]';
                }

                return (
                  <span key={idx} className={`inline-block px-[1px] transition-colors duration-75 ${charClass}`}>
                    {displayChar}
                  </span>
                );
              })}
            </div>

            {/* Active Finger Hint Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-violet-200/80">
              {charHint && !transitioning ? (
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-cyan-300">Next Key:</span>
                  <span className="font-mono font-bold text-white">
                    {charHint.keyDisplay === 'Spacebar' ? 'Spacebar' : `"${charHint.keyDisplay}"`}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {charHint.fingerLabel}
                    {charHint.shiftSide
                      ? ` + ${charHint.shiftSide === 'shift-left' ? 'Left Shift' : 'Right Shift'}`
                      : ''}
                  </span>
                </div>
              ) : (
                <span className="text-emerald-300 font-medium">Exercise complete! Loading next...</span>
              )}

              <span className="text-xs text-violet-300/60">
                Type directly on your keyboard · Goal: 80%+ accuracy
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Interactive 3D Keyboard Guidance */}
      {showKeyboard && (
        <InteractiveKeyboard
          compact
          showFingerLegend={false}
          lessonKeys={courseClass.targetKeys}
          activeTargetChar={nextChar}
          activeTargetKeyId={specialTargetKeyId}
          activeShiftSide={charHint?.shiftSide ?? null}
          lastPressed={lastPressed}
        />
      )}
    </div>
  );
};
