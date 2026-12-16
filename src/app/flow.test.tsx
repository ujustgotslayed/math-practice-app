import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';
import QuestionCard from '../components/QuestionCard';
import type { Question } from '../types';

test('configure practice and reveal a card', async () => {
  localStorage.clear();
  window.history.replaceState(null, '', '/');
  render(<App />);
  fireEvent.click(screen.getByRole('link', { name: 'Start Practice' }));
  fireEvent.click(await screen.findByRole('checkbox', { name: /addition/i }));
  expect(screen.getByRole('button', { name: 'Start Session' })).toBeDisabled();
  fireEvent.click(
    screen.getByRole('button', { name: 'Select all operations' }),
  );
  fireEvent.click(screen.getByRole('button', { name: 'Start Session' }));
  expect(
    await screen.findByRole('button', { name: 'Flip Card' }),
  ).toBeDisabled();
  fireEvent.click(screen.getAllByRole('button', { name: /^Answer / })[0]);
  fireEvent.click(screen.getByRole('button', { name: 'Flip Card' }));
  expect(screen.getByText(/Correct answer:/)).toBeInTheDocument();
  window.history.replaceState(null, '', '/');
});

test('selection changes before reveal and result is reported once', () => {
  const q: Question = {
    id: 'test',
    operation: 'addition',
    difficulty: 1,
    firstOperand: 2,
    secondOperand: 3,
    displayText: '2 + 3 = ?',
    correctAnswer: 5,
    choices: [4, 5, 6, 7],
    source: 'regular',
  };
  const report = vi.fn();
  render(
    <QuestionCard
      question={q}
      number={1}
      total={5}
      animation={false}
      onResult={report}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Answer 4' }));
  fireEvent.click(screen.getByRole('button', { name: 'Answer 5' }));
  expect(report).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Flip Card' }));
  expect(screen.getByText('Your answer: 5')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'I Got It Wrong' }));
  fireEvent.click(screen.getByRole('button', { name: 'I Got It Right' }));
  expect(report).toHaveBeenCalledTimes(1);
  expect(report).toHaveBeenCalledWith(false, 5);
});
