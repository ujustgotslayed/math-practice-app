import type {
  AppSettings,
  AppStatistics,
  PracticeAttempt,
  PracticeSession,
  MistakePattern,
  Question,
  MathOperation,
  DifficultyLevel,
} from '../types';
import type { PracticeConfig } from '../types/config';
import {
  calculate,
  distractors,
  generateMixedQuestion,
  operations,
  symbols,
  validOperands,
} from './questions';
import { shuffle, uniqueId } from '../utils/random';
export const defaults: AppSettings = {
  soundEnabled: false,
  animationEnabled: true,
  showExplanations: true,
  defaultSessionLength: 10,
  defaultDifficulty: 1,
  defaultOperations: ['addition'],
  masteryThreshold: 3,
};
export type Config = PracticeConfig & { review?: boolean };
export type Active = {
  session: PracticeSession;
  config: Config;
  question: Question;
  selected: number | null;
  flipped: boolean;
};
export type Data = {
  settings: AppSettings;
  sessions: PracticeSession[];
  attempts: PracticeAttempt[];
  mistakePatterns: MistakePattern[];
  activeSession: Active | null;
};
export const empty = (): Data => ({
  settings: { ...defaults, defaultOperations: ['addition'] },
  sessions: [],
  attempts: [],
  mistakePatterns: [],
  activeSession: null,
});
export const accuracy = (s: { attempted: number; correct: number }) =>
  s.attempted ? Math.round((100 * s.correct) / s.attempted) : 0;
export function statistics(attempts: PracticeAttempt[]): AppStatistics {
  const zero = () => ({ attempted: 0, correct: 0, incorrect: 0 });
  const s: AppStatistics = {
    ...zero(),
    byOperation: {
      addition: zero(),
      subtraction: zero(),
      multiplication: zero(),
      division: zero(),
    },
    byDifficulty: { 1: zero(), 2: zero(), 3: zero(), 4: zero() },
  };
  for (const a of attempts) {
    for (const t of [
      s,
      s.byOperation[a.operation],
      s.byDifficulty[a.difficulty],
    ]) {
      t.attempted++;
      t[a.selfReportedCorrect ? 'correct' : 'incorrect']++;
    }
  }
  return s;
}
export function key(
  q: Pick<
    Question,
    'operation' | 'firstOperand' | 'secondOperand' | 'difficulty'
  >,
) {
  let a = q.firstOperand,
    b = q.secondOperand;
  if (q.operation === 'addition' || q.operation === 'multiplication')
    [a, b] = [Math.min(a, b), Math.max(a, b)];
  return `${q.operation}:${q.difficulty}:${a}:${b}`;
}
export function updateMistakes(
  patterns: MistakePattern[],
  q: Question,
  right: boolean,
  threshold: number,
  now: string,
): MistakePattern[] {
  let p = patterns.map((x) => ({ ...x }));
  const original = p.find((x) => x.id === q.mistakePatternId);
  if (original) {
    original.similarCorrectCount = right ? original.similarCorrectCount + 1 : 0;
    original.mastered = original.similarCorrectCount >= threshold;
    if (!right) {
      original.incorrectCount++;
      original.lastIncorrectAt = now;
    }
  }
  if (!right) {
    const existing = p.find((x) => key(x) === key(q));
    if (existing && existing !== original) {
      existing.incorrectCount++;
      existing.similarCorrectCount = 0;
      existing.mastered = false;
      existing.lastIncorrectAt = now;
    } else if (!existing) {
      p = [
        ...p,
        {
          id: uniqueId(),
          operation: q.operation,
          firstOperand: q.firstOperand,
          secondOperand: q.secondOperand,
          correctAnswer: q.correctAnswer,
          difficulty: q.difficulty,
          incorrectCount: 1,
          similarCorrectCount: 0,
          lastIncorrectAt: now,
          mastered: false,
        },
      ];
    }
  }
  return p;
}
export const eligible = (p: MistakePattern[], c: Config) =>
  p.filter(
    (x) =>
      !x.mastered &&
      x.difficulty === c.difficulty &&
      c.operations.includes(x.operation),
  );
export function similar(
  p: MistakePattern,
  enabled: MathOperation[],
  previous?: Question,
): Question {
  const a = p.firstOperand,
    b = p.secondOperand,
    r = p.correctAnswer,
    o = p.operation,
    d = p.difficulty;
  const candidates: [MathOperation, number, number][] = [];
  for (const delta of [-2, -1, 1, 2]) {
    candidates.push([o, a + delta, b], [o, a, b + delta]);
    if (o === 'division') candidates.push([o, (r + delta) * b, b]);
  }
  if (o === 'addition' || o === 'multiplication') candidates.push([o, b, a]);
  if (o === 'addition')
    candidates.push(['subtraction', r, a], ['subtraction', r, b]);
  if (o === 'subtraction')
    candidates.push(['addition', r, b], ['addition', b, r]);
  if (o === 'multiplication')
    candidates.push(['division', r, a], ['division', r, b]);
  if (o === 'division')
    candidates.push(['multiplication', b, r], ['multiplication', r, b]);
  const valid = shuffle(candidates).filter(
    ([op, x, y]) =>
      enabled.includes(op) &&
      validOperands(op, d, x, y) &&
      !(
        previous &&
        previous.operation === op &&
        previous.firstOperand === x &&
        previous.secondOperand === y
      ),
  );
  const [op, x, y] = valid[0] ?? [o, a, b];
  const answer = calculate(op, x, y);
  return {
    id: uniqueId(),
    operation: op,
    firstOperand: x,
    secondOperand: y,
    difficulty: d,
    correctAnswer: answer,
    displayText: `${x} ${symbols[op]} ${y} = ?`,
    choices: shuffle([answer, ...distractors(op, x, y, answer)]),
    source: 'mistake-review',
    mistakePatternId: p.id,
  };
}
export function validQuestion(q: Question) {
  return (
    operations.includes(q.operation) &&
    [1, 2, 3, 4].includes(q.difficulty) &&
    validOperands(q.operation, q.difficulty, q.firstOperand, q.secondOperand) &&
    q.correctAnswer ===
      calculate(q.operation, q.firstOperand, q.secondOperand) &&
    q.choices.length === 4 &&
    new Set(q.choices).size === 4 &&
    q.choices.includes(q.correctAnswer) &&
    q.choices.every((n) => Number.isSafeInteger(n) && n >= 0)
  );
}
export function nextQuestion(
  c: Config,
  p: MistakePattern[],
  previous?: Question,
): Question {
  const pool = shuffle(eligible(p, c)).sort((a, b) => score(b) - score(a));
  for (let i = 0; i < 8; i++) {
    try {
      const q =
        c.review && pool.length
          ? similar(pool[i % pool.length], c.operations, previous)
          : generateMixedQuestion(c.operations, c.difficulty);
      if (
        validQuestion(q) &&
        (!previous || q.displayText !== previous.displayText)
      )
        return q;
    } catch (e) {
      console.warn('Question generation retry', e);
    }
  }
  const op = c.operations[0];
  const a = op === 'multiplication' && c.difficulty === 4 ? 10 : 1;
  const b = 1;
  const answer = calculate(op, a, b);
  return {
    id: uniqueId(),
    operation: op,
    difficulty: c.difficulty,
    firstOperand: a,
    secondOperand: b,
    correctAnswer: answer,
    displayText: `${a} ${symbols[op]} ${b} = ?`,
    choices: shuffle([answer, ...distractors(op, a, b, answer)]),
    source: 'regular',
  };
}
function score(p: MistakePattern) {
  return (
    p.incorrectCount * 3 -
    p.similarCorrectCount * 2 +
    Math.max(
      0,
      1 - (Date.now() - Date.parse(p.lastIncorrectAt)) / 86400000 / 30,
    )
  );
}
export function start(c: Config, p: MistakePattern[]): Active {
  return {
    config: c,
    session: {
      id: uniqueId(),
      startedAt: new Date().toISOString(),
      operations: c.operations,
      difficulty: c.difficulty,
      sessionLength: c.sessionLength,
      attempted: 0,
      correct: 0,
      incorrect: 0,
    },
    question: nextQuestion(c, p),
    selected: null,
    flipped: false,
  };
}
export function finish(d: Data): Data {
  if (!d.activeSession) return d;
  return {
    ...d,
    sessions: [
      { ...d.activeSession.session, completedAt: new Date().toISOString() },
      ...d.sessions,
    ],
    activeSession: null,
  };
}
export function record(d: Data, right: boolean): Data {
  const a = d.activeSession;
  if (
    !a ||
    !a.flipped ||
    a.selected === null ||
    !a.question.choices.includes(a.selected) ||
    d.attempts.some((x) => x.questionId === a.question.id)
  )
    return d;
  const q = a.question,
    now = new Date().toISOString();
  const attempt: PracticeAttempt = {
    id: uniqueId(),
    questionId: q.id,
    operation: q.operation,
    firstOperand: q.firstOperand,
    secondOperand: q.secondOperand,
    correctAnswer: q.correctAnswer,
    selectedAnswer: a.selected,
    selfReportedCorrect: right,
    difficulty: q.difficulty,
    source: q.source,
    attemptedAt: now,
    sessionId: a.session.id,
  };
  const patterns = updateMistakes(
    d.mistakePatterns,
    q,
    right,
    d.settings.masteryThreshold,
    now,
  );
  const session = {
    ...a.session,
    attempted: a.session.attempted + 1,
    correct: a.session.correct + Number(right),
    incorrect: a.session.incorrect + Number(!right),
  };
  const updated = {
    ...d,
    attempts: [...d.attempts, attempt],
    mistakePatterns: patterns,
    activeSession: { ...a, session },
  };
  if (
    typeof session.sessionLength === 'number' &&
    session.attempted >= session.sessionLength
  )
    return finish(updated);
  return {
    ...updated,
    activeSession: {
      ...a,
      session,
      question: nextQuestion(a.config, patterns, q),
      selected: null,
      flipped: false,
    },
  };
}
export const levels: Record<DifficultyLevel, string> = {
  1: 'Beginner',
  2: 'Easy',
  3: 'Intermediate',
  4: 'Advanced',
};
