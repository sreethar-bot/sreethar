import { FingerId, KeyDefinition } from '../types/typing';

export const FINGER_INFO: Record<
  FingerId,
  {
    label: string;
    shortLabel: string;
    accentColor: string;
    glowClass: string;
    badgeBorder: string;
  }
> = {
  'left-pinky': {
    label: 'Left Little Finger',
    shortLabel: 'L. Little',
    accentColor: '#E879F9',
    glowClass: 'border-fuchsia-400 bg-fuchsia-500/25 text-fuchsia-100 shadow-[0_0_16px_rgba(232,121,249,0.45)]',
    badgeBorder: 'border-fuchsia-400/50 text-fuchsia-200',
  },
  'left-ring': {
    label: 'Left Ring Finger',
    shortLabel: 'L. Ring',
    accentColor: '#A78BFA',
    glowClass: 'border-violet-400 bg-violet-500/25 text-violet-100 shadow-[0_0_16px_rgba(167,139,250,0.45)]',
    badgeBorder: 'border-violet-400/50 text-violet-200',
  },
  'left-middle': {
    label: 'Left Middle Finger',
    shortLabel: 'L. Middle',
    accentColor: '#38BDF8',
    glowClass: 'border-sky-400 bg-sky-500/25 text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.45)]',
    badgeBorder: 'border-sky-400/50 text-sky-200',
  },
  'left-index': {
    label: 'Left Index Finger',
    shortLabel: 'L. Index',
    accentColor: '#22D3EE',
    glowClass: 'border-cyan-400 bg-cyan-500/25 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.55)]',
    badgeBorder: 'border-cyan-400/50 text-cyan-200',
  },
  thumb: {
    label: 'Either Thumb',
    shortLabel: 'Thumb',
    accentColor: '#C4B5FD',
    glowClass: 'border-indigo-300 bg-indigo-500/25 text-indigo-100 shadow-[0_0_14px_rgba(165,180,252,0.45)]',
    badgeBorder: 'border-indigo-300/50 text-indigo-200',
  },
  'right-index': {
    label: 'Right Index Finger',
    shortLabel: 'R. Index',
    accentColor: '#22D3EE',
    glowClass: 'border-cyan-400 bg-cyan-500/25 text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,0.55)]',
    badgeBorder: 'border-cyan-400/50 text-cyan-200',
  },
  'right-middle': {
    label: 'Right Middle Finger',
    shortLabel: 'R. Middle',
    accentColor: '#38BDF8',
    glowClass: 'border-sky-400 bg-sky-500/25 text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.45)]',
    badgeBorder: 'border-sky-400/50 text-sky-200',
  },
  'right-ring': {
    label: 'Right Ring Finger',
    shortLabel: 'R. Ring',
    accentColor: '#A78BFA',
    glowClass: 'border-violet-400 bg-violet-500/25 text-violet-100 shadow-[0_0_16px_rgba(167,139,250,0.45)]',
    badgeBorder: 'border-violet-400/50 text-violet-200',
  },
  'right-pinky': {
    label: 'Right Little Finger',
    shortLabel: 'R. Little',
    accentColor: '#E879F9',
    glowClass: 'border-fuchsia-400 bg-fuchsia-500/25 text-fuchsia-100 shadow-[0_0_16px_rgba(232,121,249,0.45)]',
    badgeBorder: 'border-fuchsia-400/50 text-fuchsia-200',
  },
};

export const KEYBOARD_ROWS: KeyDefinition[][] = [
  // Row 0: Number row
  [
    { id: 'backtick', label: '`', shiftLabel: '~', codeMatch: ['`', '~'], width: 1, finger: 'left-pinky' },
    { id: '1', label: '1', shiftLabel: '!', codeMatch: ['1', '!'], width: 1, finger: 'left-pinky' },
    { id: '2', label: '2', shiftLabel: '@', codeMatch: ['2', '@'], width: 1, finger: 'left-ring' },
    { id: '3', label: '3', shiftLabel: '#', codeMatch: ['3', '#'], width: 1, finger: 'left-middle' },
    { id: '4', label: '4', shiftLabel: '$', codeMatch: ['4', '$'], width: 1, finger: 'left-index' },
    { id: '5', label: '5', shiftLabel: '%', codeMatch: ['5', '%'], width: 1, finger: 'left-index' },
    { id: '6', label: '6', shiftLabel: '^', codeMatch: ['6', '^'], width: 1, finger: 'right-index' },
    { id: '7', label: '7', shiftLabel: '&', codeMatch: ['7', '&'], width: 1, finger: 'right-index' },
    { id: '8', label: '8', shiftLabel: '*', codeMatch: ['8', '*'], width: 1, finger: 'right-middle' },
    { id: '9', label: '9', shiftLabel: '(', codeMatch: ['9', '('], width: 1, finger: 'right-ring' },
    { id: '0', label: '0', shiftLabel: ')', codeMatch: ['0', ')'], width: 1, finger: 'right-pinky' },
    { id: 'minus', label: '-', shiftLabel: '_', codeMatch: ['-', '_'], width: 1, finger: 'right-pinky' },
    { id: 'equal', label: '=', shiftLabel: '+', codeMatch: ['=', '+'], width: 1, finger: 'right-pinky' },
    { id: 'backspace', label: 'Backspace', codeMatch: ['backspace'], width: 2, finger: 'right-pinky', isSpecial: true },
  ],
  // Row 1: Top alpha row
  [
    { id: 'tab', label: 'Tab', codeMatch: ['tab'], width: 1.5, finger: 'left-pinky', isSpecial: true },
    { id: 'q', label: 'Q', codeMatch: ['q'], width: 1, finger: 'left-pinky' },
    { id: 'w', label: 'W', codeMatch: ['w'], width: 1, finger: 'left-ring' },
    { id: 'e', label: 'E', codeMatch: ['e'], width: 1, finger: 'left-middle' },
    { id: 'r', label: 'R', codeMatch: ['r'], width: 1, finger: 'left-index' },
    { id: 't', label: 'T', codeMatch: ['t'], width: 1, finger: 'left-index' },
    { id: 'y', label: 'Y', codeMatch: ['y'], width: 1, finger: 'right-index' },
    { id: 'u', label: 'U', codeMatch: ['u'], width: 1, finger: 'right-index' },
    { id: 'i', label: 'I', codeMatch: ['i'], width: 1, finger: 'right-middle' },
    { id: 'o', label: 'O', codeMatch: ['o'], width: 1, finger: 'right-ring' },
    { id: 'p', label: 'P', codeMatch: ['p'], width: 1, finger: 'right-pinky' },
    { id: 'lbracket', label: '[', shiftLabel: '{', codeMatch: ['[', '{'], width: 1, finger: 'right-pinky' },
    { id: 'rbracket', label: ']', shiftLabel: '}', codeMatch: [']', '}'], width: 1, finger: 'right-pinky' },
    { id: 'backslash', label: '\\', shiftLabel: '|', codeMatch: ['\\', '|'], width: 1.5, finger: 'right-pinky' },
  ],
  // Row 2: Home row
  [
    { id: 'caps', label: 'Caps Lock', codeMatch: ['capslock'], width: 1.8, finger: 'left-pinky', isSpecial: true },
    { id: 'a', label: 'A', codeMatch: ['a'], width: 1, finger: 'left-pinky' },
    { id: 's', label: 'S', codeMatch: ['s'], width: 1, finger: 'left-ring' },
    { id: 'd', label: 'D', codeMatch: ['d'], width: 1, finger: 'left-middle' },
    { id: 'f', label: 'F', codeMatch: ['f'], width: 1, finger: 'left-index', hasBump: true },
    { id: 'g', label: 'G', codeMatch: ['g'], width: 1, finger: 'left-index' },
    { id: 'h', label: 'H', codeMatch: ['h'], width: 1, finger: 'right-index' },
    { id: 'j', label: 'J', codeMatch: ['j'], width: 1, finger: 'right-index', hasBump: true },
    { id: 'k', label: 'K', codeMatch: ['k'], width: 1, finger: 'right-middle' },
    { id: 'l', label: 'L', codeMatch: ['l'], width: 1, finger: 'right-ring' },
    { id: 'semicolon', label: ';', shiftLabel: ':', codeMatch: [';', ':'], width: 1, finger: 'right-pinky' },
    { id: 'quote', label: "'", shiftLabel: '"', codeMatch: ["'", '"'], width: 1, finger: 'right-pinky' },
    { id: 'enter', label: 'Enter', codeMatch: ['enter'], width: 2.2, finger: 'right-pinky', isSpecial: true },
  ],
  // Row 3: Bottom alpha row
  [
    { id: 'shift-left', label: 'Shift', codeMatch: ['shift-left'], width: 2.3, finger: 'left-pinky', isSpecial: true },
    { id: 'z', label: 'Z', codeMatch: ['z'], width: 1, finger: 'left-pinky' },
    { id: 'x', label: 'X', codeMatch: ['x'], width: 1, finger: 'left-ring' },
    { id: 'c', label: 'C', codeMatch: ['c'], width: 1, finger: 'left-middle' },
    { id: 'v', label: 'V', codeMatch: ['v'], width: 1, finger: 'left-index' },
    { id: 'b', label: 'B', codeMatch: ['b'], width: 1, finger: 'left-index' },
    { id: 'n', label: 'N', codeMatch: ['n'], width: 1, finger: 'right-index' },
    { id: 'm', label: 'M', codeMatch: ['m'], width: 1, finger: 'right-index' },
    { id: 'comma', label: ',', shiftLabel: '<', codeMatch: [',', '<'], width: 1, finger: 'right-middle' },
    { id: 'period', label: '.', shiftLabel: '>', codeMatch: ['.', '>'], width: 1, finger: 'right-ring' },
    { id: 'slash', label: '/', shiftLabel: '?', codeMatch: ['/', '?'], width: 1, finger: 'right-pinky' },
    { id: 'shift-right', label: 'Shift', codeMatch: ['shift-right'], width: 2.7, finger: 'right-pinky', isSpecial: true },
  ],
  // Row 4: Bottom modifier & space row
  [
    { id: 'ctrl-l', label: 'Ctrl', codeMatch: ['control'], width: 1.4, finger: 'left-pinky', isSpecial: true },
    { id: 'alt-l', label: 'Alt', codeMatch: ['alt'], width: 1.4, finger: 'thumb', isSpecial: true },
    { id: 'space', label: 'Spacebar', codeMatch: [' '], width: 7.2, finger: 'thumb', isSpecial: true },
    { id: 'alt-r', label: 'Alt', codeMatch: ['alt'], width: 1.4, finger: 'thumb', isSpecial: true },
    { id: 'ctrl-r', label: 'Ctrl', codeMatch: ['control'], width: 1.6, finger: 'right-pinky', isSpecial: true },
  ],
];

const SHIFTED_SYMBOLS = new Set(['~', '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '_', '+', '{', '}', '|', ':', '"', '<', '>', '?']);

export function requiresShiftForChar(char: string, caseSensitive: boolean): boolean {
  if (!char) return false;
  if (SHIFTED_SYMBOLS.has(char)) return true;
  if (caseSensitive && char.length === 1 && char >= 'A' && char <= 'Z') {
    return true;
  }
  return false;
}

export function findKeyForChar(char: string): KeyDefinition | undefined {
  if (!char) return undefined;
  const lower = char.toLowerCase();
  for (const row of KEYBOARD_ROWS) {
    for (const key of row) {
      if (key.codeMatch.includes(lower) || key.codeMatch.includes(char)) {
        return key;
      }
    }
  }
  return undefined;
}

export function getKeyHintForChar(
  char: string,
  caseSensitive = false
): {
  keyDef?: KeyDefinition;
  shiftSide: 'shift-left' | 'shift-right' | null;
  fingerLabel: string;
  keyDisplay: string;
} {
  if (char === ' ') {
    return {
      keyDef: findKeyForChar(' '),
      shiftSide: null,
      fingerLabel: 'Either Thumb',
      keyDisplay: 'Spacebar',
    };
  }

  const keyDef = findKeyForChar(char);
  if (!keyDef) {
    return {
      shiftSide: null,
      fingerLabel: 'Standard Finger',
      keyDisplay: char,
    };
  }

  const needsShift = requiresShiftForChar(char, caseSensitive);
  const isLeftHandKey = keyDef.finger.startsWith('left-');
  const shiftSide = needsShift ? (isLeftHandKey ? 'shift-right' : 'shift-left') : null;

  return {
    keyDef,
    shiftSide,
    fingerLabel: FINGER_INFO[keyDef.finger].label,
    keyDisplay: char === ' ' ? 'Spacebar' : char,
  };
}
