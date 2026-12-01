import React from 'react';
import { FINGER_INFO, KEYBOARD_ROWS } from '../data/keyboardLayout';
import { FingerId, KeyDefinition } from '../types/typing';

interface InteractiveKeyboardProps {
  /** Keys that belong to the lesson (highlighted gently in learning mode) */
  lessonKeys?: string[];
  /** Currently expected key ID or character to type next */
  activeTargetChar?: string | null;
  /** Explicit expected key ID (e.g. 'tab', 'enter', 'capslock', 'shift-left') */
  activeTargetKeyId?: string | null;
  /** Which shift key to highlight if uppercase/shifted symbol is next */
  activeShiftSide?: 'shift-left' | 'shift-right' | null;
  /** Most recently pressed key ID + status for tactile animation */
  lastPressed?: {
    keyId: string;
    status: 'correct' | 'incorrect' | 'neutral';
    timestamp: number;
  } | null;
  /** Optional finger legend display */
  showFingerLegend?: boolean;
  /** Optional click callback for interactive exploration */
  onKeyInspect?: (keyDef: KeyDefinition) => void;
  /** Compact mode for practice screen */
  compact?: boolean;
}

const FINGER_LEGEND_ORDER: FingerId[] = [
  'left-pinky',
  'left-ring',
  'left-middle',
  'left-index',
  'thumb',
  'right-index',
  'right-middle',
  'right-ring',
  'right-pinky',
];

export const InteractiveKeyboard: React.FC<InteractiveKeyboardProps> = ({
  lessonKeys = [],
  activeTargetChar = null,
  activeTargetKeyId = null,
  activeShiftSide = null,
  lastPressed = null,
  showFingerLegend = true,
  onKeyInspect,
  compact = false,
}) => {
  const lowerLessonSet = new Set(lessonKeys.map((k) => k.toLowerCase()));

  const isKeyTarget = (key: KeyDefinition): boolean => {
    if (activeTargetKeyId && key.id === activeTargetKeyId) return true;
    if (activeShiftSide && key.id === activeShiftSide) return true;
    if (activeTargetChar !== null) {
      if (activeTargetChar === ' ' && key.id === 'space') return true;
      const lower = activeTargetChar.toLowerCase();
      if (key.codeMatch.includes(lower) || key.codeMatch.includes(activeTargetChar)) {
        return true;
      }
    }
    return false;
  };

  const isLessonKey = (key: KeyDefinition): boolean => {
    if (lowerLessonSet.has(key.id.toLowerCase())) return true;
    return key.codeMatch.some((m) => lowerLessonSet.has(m.toLowerCase()));
  };

  return (
    <div className="w-full select-none">
      <div
        className={`glass-panel-elevated mx-auto w-full rounded-2xl ${
          compact ? 'p-3 sm:p-4' : 'p-4 sm:p-6'
        }`}
      >
        <div className="flex flex-col gap-1.5 sm:gap-2">
          {KEYBOARD_ROWS.map((row, rowIndex) => (
            <div key={rowIndex} className="flex w-full items-stretch gap-1 sm:gap-1.5">
              {row.map((keyDef) => {
                const target = isKeyTarget(keyDef);
                const inLesson = isLessonKey(keyDef);
                const pressed = lastPressed?.keyId === keyDef.id;
                const fingerMeta = FINGER_INFO[keyDef.finger];

                let surfaceClasses =
                  'bg-[#171230]/90 border-violet-300/15 text-violet-100/85 hover:border-violet-300/35';

                if (pressed && lastPressed?.status === 'correct') {
                  surfaceClasses =
                    'bg-emerald-500/30 border-emerald-400 text-emerald-100 shadow-[0_0_18px_rgba(34,197,94,0.55)] key-3d-pressed';
                } else if (pressed && lastPressed?.status === 'incorrect') {
                  surfaceClasses =
                    'bg-rose-500/35 border-rose-400 text-rose-100 shadow-[0_0_18px_rgba(244,63,94,0.55)] key-3d-pressed';
                } else if (pressed && lastPressed?.status === 'neutral') {
                  surfaceClasses =
                    'bg-violet-500/35 border-cyan-300 text-white shadow-[0_0_18px_rgba(34,211,238,0.5)] key-3d-pressed';
                } else if (target) {
                  surfaceClasses =
                    'bg-gradient-to-b from-cyan-500/35 to-violet-600/35 border-cyan-300 text-white shadow-[0_0_20px_rgba(34,211,238,0.55)]';
                } else if (inLesson) {
                  surfaceClasses = `${fingerMeta.glowClass}`;
                }

                const heightClass = compact
                  ? 'h-9 sm:h-11 text-[11px] sm:text-xs'
                  : 'h-10 sm:h-12 md:h-13 text-xs sm:text-sm';

                return (
                  <button
                    key={keyDef.id}
                    type="button"
                    tabIndex={-1}
                    onClick={() => onKeyInspect?.(keyDef)}
                    style={{ flexGrow: keyDef.width ?? 1, flexBasis: 0 }}
                    className={`key-3d relative flex flex-col items-center justify-center rounded-lg border px-1 font-mono font-medium transition-all ${heightClass} ${surfaceClasses}`}
                    aria-label={`${keyDef.label} key (${fingerMeta.label})`}
                  >
                    {keyDef.shiftLabel && (
                      <span className="text-[9px] sm:text-[10px] leading-none opacity-65 mb-0.5">
                        {keyDef.shiftLabel}
                      </span>
                    )}
                    <span
                      className={`leading-none ${
                        keyDef.isSpecial ? 'text-[10px] sm:text-xs font-sans font-medium' : ''
                      }`}
                    >
                      {keyDef.label}
                    </span>
                    {/* Raised tactile homing bump indicator on F and J */}
                    {keyDef.hasBump && (
                      <span
                        aria-hidden="true"
                        className="mt-1 h-0.5 w-3 rounded-full bg-cyan-300 shadow-[0_0_6px_rgba(34,211,238,0.9)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {showFingerLegend && (
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-violet-200/80">
          {FINGER_LEGEND_ORDER.map((fingerId) => {
            const info = FINGER_INFO[fingerId];
            return (
              <div key={fingerId} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: info.accentColor }}
                />
                <span>{info.shortLabel}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
