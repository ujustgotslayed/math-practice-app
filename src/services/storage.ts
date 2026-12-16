import { empty, statistics, validQuestion, type Data } from './progress';
import { operations } from './questions';
const prefix = 'mathPractice.';
const keys = [
  'settings',
  'sessions',
  'attempts',
  'mistakePatterns',
  'activeSession',
] as const;
const obj = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown) =>
  typeof v === 'number' && Number.isSafeInteger(v) && v >= 0;
const str = (v: unknown) => typeof v === 'string';
const op = (v: unknown) => operations.some((x) => x === v);
const level = (v: unknown) => [1, 2, 3, 4].some((x) => x === v);
const length = (v: unknown) => [5, 10, 20, 'continuous'].some((x) => x === v);
const ops = (v: unknown) => Array.isArray(v) && v.length > 0 && v.every(op);
const date = (v: unknown) =>
  typeof v === 'string' && Number.isFinite(Date.parse(v));
const base = (v: unknown): v is Record<string, unknown> =>
  obj(v) &&
  str(v.id) &&
  op(v.operation) &&
  level(v.difficulty) &&
  num(v.firstOperand) &&
  num(v.secondOperand) &&
  num(v.correctAnswer);
const session = (v: unknown) =>
  obj(v) &&
  str(v.id) &&
  date(v.startedAt) &&
  (!v.completedAt || date(v.completedAt)) &&
  ops(v.operations) &&
  level(v.difficulty) &&
  length(v.sessionLength) &&
  num(v.attempted) &&
  num(v.correct) &&
  num(v.incorrect) &&
  Number(v.correct) + Number(v.incorrect) === v.attempted;
const validators: Record<(typeof keys)[number], (v: unknown) => boolean> = {
  settings: (v) =>
    obj(v) &&
    typeof v.soundEnabled === 'boolean' &&
    typeof v.animationEnabled === 'boolean' &&
    typeof v.showExplanations === 'boolean' &&
    ops(v.defaultOperations) &&
    level(v.defaultDifficulty) &&
    length(v.defaultSessionLength) &&
    num(v.masteryThreshold) &&
    Number(v.masteryThreshold) >= 1 &&
    Number(v.masteryThreshold) <= 20,
  sessions: (v) => Array.isArray(v) && v.every(session),
  attempts: (v) =>
    Array.isArray(v) &&
    v.every(
      (a) =>
        base(a) &&
        str(a.questionId) &&
        str(a.sessionId) &&
        num(a.selectedAnswer) &&
        typeof a.selfReportedCorrect === 'boolean' &&
        date(a.attemptedAt) &&
        ['regular', 'mistake-review'].includes(String(a.source)),
    ),
  mistakePatterns: (v) =>
    Array.isArray(v) &&
    v.every(
      (p) =>
        base(p) &&
        num(p.incorrectCount) &&
        num(p.similarCorrectCount) &&
        date(p.lastIncorrectAt) &&
        typeof p.mastered === 'boolean',
    ),
  activeSession: (v) =>
    v === null ||
    (obj(v) &&
      session(v.session) &&
      obj(v.config) &&
      ops(v.config.operations) &&
      level(v.config.difficulty) &&
      length(v.config.sessionLength) &&
      obj(v.question) &&
      validQuestion(
        v.question as unknown as NonNullable<Data['activeSession']>['question'],
      ) &&
      (v.selected === null ||
        (num(v.selected) &&
          (v.question.choices as unknown[]).includes(v.selected))) &&
      (!v.flipped || v.selected !== null) &&
      typeof v.flipped === 'boolean'),
};
export function load(): { data: Data; warning: string } {
  const data = empty();
  let warning = '';
  for (const k of keys) {
    try {
      const raw = localStorage.getItem(prefix + k);
      if (raw !== null) {
        const value: unknown = JSON.parse(raw);
        if (!validators[k](value)) throw new Error('Invalid data');
        Object.assign(data, { [k]: value });
      }
    } catch {
      warning =
        'Some saved progress could not be loaded. Other valid data was kept.';
    }
  }
  return { data, warning };
}
export function save(data: Data, previous?: Data): string {
  try {
    for (const k of keys) {
      if (!previous || previous[k] !== data[k])
        localStorage.setItem(prefix + k, JSON.stringify(data[k]));
    }
    if (!previous || previous.attempts !== data.attempts) {
      localStorage.setItem(
        prefix + 'statistics',
        JSON.stringify(statistics(data.attempts)),
      );
    }
    localStorage.setItem(prefix + 'version', '1');
    return '';
  } catch {
    return 'Progress could not be saved on this device. You can keep practicing, but refreshing may lose recent changes.';
  }
}
