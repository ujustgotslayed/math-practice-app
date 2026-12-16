import type { DifficultyLevel, MathOperation, Question } from '../types';
import { randomInt, shuffle, uniqueId } from '../utils/random';

export const operations: MathOperation[] = [
  'addition',
  'subtraction',
  'multiplication',
  'division',
];
export const symbols: Record<MathOperation, string> = {
  addition: '+',
  subtraction: '−',
  multiplication: '×',
  division: '÷',
};
const limits = [10, 50, 100, 1000];

export function calculate(op: MathOperation, a: number, b: number): number {
  switch (op) {
    case 'addition':
      return a + b;
    case 'subtraction':
      return a - b;
    case 'multiplication':
      return a * b;
    case 'division':
      return a / b;
  }
}

export function validOperands(
  op: MathOperation,
  d: DifficultyLevel,
  a: number,
  b: number,
): boolean {
  if (![a, b].every((n) => Number.isSafeInteger(n) && n >= 0)) return false;
  const limit = limits[d - 1];
  switch (op) {
    case 'addition':
      return a <= limit && b <= limit;
    case 'subtraction':
      return a <= limit && b <= a;
    case 'multiplication':
      return d === 1
        ? a <= 5 && b <= 5
        : d === 2
          ? a <= 10 && b <= 10
          : d === 3
            ? a <= 9 && b <= 99
            : a >= 10 && a <= 99 && b <= 99;
    case 'division': {
      const q = a / b;
      return (
        b >= 1 &&
        Number.isInteger(q) &&
        q >= 1 &&
        (d === 1
          ? b <= 5 && q <= 5
          : d === 2
            ? b <= 10 && q <= 10
            : d === 3
              ? b <= 12 && a <= 144
              : b <= 99 && q <= 99)
      );
    }
  }
}

export function distractors(
  op: MathOperation,
  a: number,
  b: number,
  answer: number,
): number[] {
  const specific =
    op === 'addition'
      ? [answer + 10, answer - 10, Math.abs(a - b)]
      : op === 'subtraction'
        ? [answer + 10, answer - 10, answer + 2]
        : op === 'multiplication'
          ? [answer + a, answer - a, answer + b, answer - b]
          : [answer + 1, answer - 1, (a + b) / b, (a - b) / b];
  const candidates = shuffle([
    ...specific,
    answer - 1,
    answer + 1,
    answer - 2,
    answer + 2,
  ]);
  const result = new Set<number>();
  for (const n of candidates) {
    if (Number.isSafeInteger(n) && n >= 0 && n !== answer) result.add(n);
    if (result.size === 3) break;
  }
  for (let i = 1; result.size < 3 && i <= 3; i++) result.add(answer + i);
  return [...result];
}

export function generateQuestion(
  op: MathOperation,
  d: DifficultyLevel,
): Question {
  if (!operations.includes(op) || ![1, 2, 3, 4].includes(d))
    throw new Error('Invalid practice configuration');
  let a: number;
  let b: number;
  if (op === 'addition' || op === 'subtraction') {
    a = randomInt(0, limits[d - 1]);
    b = randomInt(0, op === 'subtraction' ? a : limits[d - 1]);
  } else if (op === 'multiplication') {
    a = randomInt(d === 4 ? 10 : 0, [5, 10, 9, 99][d - 1]);
    b = randomInt(0, [5, 10, 99, 99][d - 1]);
  } else {
    b = randomInt(1, [5, 10, 12, 99][d - 1]);
    a =
      b * randomInt(1, d === 3 ? Math.floor(144 / b) : [5, 10, 12, 99][d - 1]);
  }
  const correctAnswer = calculate(op, a, b);
  if (!validOperands(op, d, a, b))
    throw new Error('Question generation failed validation');
  return {
    id: uniqueId(),
    operation: op,
    difficulty: d,
    firstOperand: a,
    secondOperand: b,
    displayText: `${a} ${symbols[op]} ${b} = ?`,
    correctAnswer,
    choices: shuffle([correctAnswer, ...distractors(op, a, b, correctAnswer)]),
    source: 'regular',
  };
}

export function generateMixedQuestion(
  enabled: readonly MathOperation[],
  d: DifficultyLevel,
): Question {
  if (!enabled.length) throw new Error('Select at least one operation');
  return generateQuestion(enabled[randomInt(0, enabled.length - 1)], d);
}
