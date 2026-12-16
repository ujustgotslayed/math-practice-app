import { expect, test } from 'vitest';
import {
  empty,
  start,
  record,
  statistics,
  similar,
  updateMistakes,
  validQuestion,
} from './progress';
import { generateQuestion, operations } from './questions';
test('records once, completes fixed session, computes statistics', () => {
  let d = empty();
  d.activeSession = start(
    { operations: ['addition'], difficulty: 1, sessionLength: 5 },
    [],
  );
  expect(record(d, true)).toBe(d);
  for (let i = 0; i < 5; i++) {
    const a = d.activeSession!;
    d = record(
      {
        ...d,
        activeSession: {
          ...a,
          selected: a.question.correctAnswer,
          flipped: true,
        },
      },
      i !== 0,
    );
  }
  expect(d.activeSession).toBeNull();
  expect(d.sessions[0].attempted).toBe(5);
  expect(statistics(d.attempts).correct).toBe(4);
  expect(d.mistakePatterns).toHaveLength(1);
});
test.each(operations)('valid similar questions and mastery for %s', (op) => {
  const q = generateQuestion(op, 2);
  let p = updateMistakes([], q, false, 3, new Date().toISOString());
  for (let i = 0; i < 3; i++) {
    const review = similar(p[0], operations);
    expect(validQuestion(review)).toBe(true);
    p = updateMistakes(p, review, true, 3, new Date().toISOString());
  }
  expect(p[0].mastered).toBe(true);
});
