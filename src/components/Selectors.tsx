import type { DifficultyLevel, MathOperation, SessionLength } from '../types';
import { operations, symbols } from '../services/questions';

const levels = [
  { value: 1, label: 'Beginner', description: 'Small numbers and basic facts' },
  {
    value: 2,
    label: 'Easy',
    description: 'Build confidence with larger numbers',
  },
  {
    value: 3,
    label: 'Intermediate',
    description: 'Carrying, borrowing and bigger facts',
  },
  {
    value: 4,
    label: 'Advanced',
    description: 'Challenge yourself with larger numbers',
  },
] as const;

export function OperationSelector({
  value,
  onChange,
}: {
  value: MathOperation[];
  onChange: (v: MathOperation[]) => void;
}) {
  return (
    <fieldset>
      <legend>Choose operations</legend>
      <button type="button" onClick={() => onChange([...operations])}>
        Select all operations
      </button>
      <div className="options">
        {operations.map((op) => (
          <label className="option" key={op}>
            <input
              type="checkbox"
              checked={value.includes(op)}
              onChange={(e) =>
                onChange(
                  e.target.checked
                    ? [...value, op]
                    : value.filter((x) => x !== op),
                )
              }
            />
            <span>
              {symbols[op]} {op}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function DifficultySelector({
  value,
  onChange,
}: {
  value: DifficultyLevel;
  onChange: (v: DifficultyLevel) => void;
}) {
  return (
    <fieldset>
      <legend>Difficulty</legend>
      <div className="options">
        {levels.map((level) => (
          <label className="option" key={level.value}>
            <input
              type="radio"
              name="difficulty"
              checked={value === level.value}
              onChange={() => onChange(level.value)}
            />
            <span>
              <strong>{level.label}</strong>
              <small>{level.description}</small>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function LengthSelector({
  value,
  onChange,
}: {
  value: SessionLength;
  onChange: (v: SessionLength) => void;
}) {
  const lengths = [5, 10, 20, 'continuous'] as const;
  return (
    <fieldset>
      <legend>Session length</legend>
      <div className="options">
        {lengths.map((length) => (
          <label className="option" key={length}>
            <input
              type="radio"
              name="length"
              checked={value === length}
              onChange={() => onChange(length)}
            />
            <span>
              {length === 'continuous'
                ? 'Continuous practice'
                : `${length} questions`}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
