import { expect, test } from 'vitest';
import { empty, start, record, statistics } from './progress';
import { load, save } from './storage';

test('recovers a revealed active question and settings', () => {
  const d = empty();
  const a = start(
    { operations: ['addition'], difficulty: 1, sessionLength: 5 },
    [],
  );
  d.activeSession = { ...a, selected: a.question.correctAnswer, flipped: true };
  d.settings.soundEnabled = true;
  expect(save(d)).toBe('');
  expect(load().data).toEqual(d);
});

test('rejects malformed storage without discarding valid settings', () => {
  const d = empty();
  d.settings.soundEnabled = true;
  save(d);
  localStorage.setItem('mathPractice.attempts', '{broken');
  expect(load().warning).not.toBe('');
  expect(load().data.settings.soundEnabled).toBe(true);
  expect(load().data.attempts).toEqual([]);
});

test('preserves aggregate counts across 3000 attempts and storage reload', () => {
  let d = empty();
  d.activeSession = start(
    { operations: ['addition'], difficulty: 1, sessionLength: 'continuous' },
    [],
  );
  for (let i = 0; i < 3000; i++) {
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
      i % 3 !== 0,
    );
  }
  expect(save(d)).toBe('');
  const restored = load().data;
  expect(statistics(restored.attempts)).toMatchObject({
    attempted: 3000,
    correct: 2000,
    incorrect: 1000,
  });
  expect(JSON.stringify(restored).length).toBeLessThan(2500000);
});
