import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders the Math Practice welcome screen', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: 'Math Practice', level: 1 }),
  ).toBeInTheDocument();
  expect(
    screen.getByText('Welcome! Our math adventure starts here.'),
  ).toBeInTheDocument();
});
