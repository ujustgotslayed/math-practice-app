import { describe, expect, test } from 'vitest';
import {
  calculate,
  distractors,
  generateMixedQuestion,
  generateQuestion,
  operations,
  validOperands,
} from './questions';
import { randomInt, shuffle, uniqueId } from '../utils/random';

describe('question generation', () => {
  for (const op of operations)
    for (const difficulty of [1, 2, 3, 4] as const) {
      test(`${op} level ${difficulty}`, () => {
        for (let i = 0; i < 200; i++) {
          const q = generateQuestion(op, difficulty);
          expect(
            validOperands(op, difficulty, q.firstOperand, q.secondOperand),
          ).toBe(true);
          expect(q.correctAnswer).toBe(
            calculate(op, q.firstOperand, q.secondOperand),
          );
          expect(q.choices).toHaveLength(4);
          expect(new Set(q.choices).size).toBe(4);
          expect(q.choices.filter((n) => n === q.correctAnswer)).toHaveLength(
            1,
          );
          expect(q.choices.every((n) => Number.isInteger(n) && n >= 0)).toBe(
            true,
          );
        }
      });
    }
  test('bounds and zero cases', () => {
    expect(validOperands('addition', 1, 10, 10)).toBe(true);
    expect(validOperands('addition', 1, 11, 0)).toBe(false);
    expect(validOperands('subtraction', 4, 0, 1)).toBe(false);
    expect(validOperands('division', 3, 144, 12)).toBe(true);
    expect(validOperands('division', 3, 145, 1)).toBe(false);
    expect(validOperands('division', 4, 0, 0)).toBe(false);
    expect(new Set(distractors('multiplication', 0, 0, 0)).size).toBe(3);
    expect(() => generateMixedQuestion([], 1)).toThrow();
    expect(generateMixedQuestion(['division'], 1).operation).toBe('division');
  });
  test('correct answer appears in different positions', () => {
    const positions = new Set<number>();
    for (let i = 0; i < 100; i++) {
      const q = generateQuestion('addition', 1);
      positions.add(q.choices.indexOf(q.correctAnswer));
    }
    expect(positions.size).toBe(4);
  });
  test('utilities', () => {
    expect(randomInt(2, 2)).toBe(2);
    expect(() => randomInt(3, 2)).toThrow();
    const original = [1, 2, 3];
    expect(shuffle(original).sort()).toEqual(original);
    expect(uniqueId()).not.toBe(uniqueId());
  });
});
