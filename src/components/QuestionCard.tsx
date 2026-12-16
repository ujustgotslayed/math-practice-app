import { useEffect, useRef, useState } from 'react';
import type { Question, SessionLength } from '../types';

export function AnswerChoice({
  answer,
  selected,
  disabled,
  onSelect,
}: {
  answer: number;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className="choice"
      aria-label={`Answer ${answer}`}
      aria-pressed={selected}
      disabled={disabled}
      onClick={onSelect}
    >
      {answer}
      {selected && <span className="selected-mark"> ✓</span>}
    </button>
  );
}

export default function QuestionCard({
  question,
  number,
  total,
  animation,
  onResult,
  explanation,
  saved,
  onState,
}: {
  question: Question;
  number: number;
  total: SessionLength;
  animation: boolean;
  explanation?: boolean;
  saved?: { selected: number | null; flipped: boolean };
  onState?: (selected: number | null, flipped: boolean) => void;
  onResult: (correct: boolean, selected: number) => void;
}) {
  const [selected, setSelected] = useState<number | null>(
    saved?.selected ?? null,
  );
  const [flipped, setFlipped] = useState(saved?.flipped ?? false);
  const reported = useRef(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        flipped ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        /INPUT|SELECT|TEXTAREA/.test((e.target as HTMLElement)?.tagName)
      )
        return;
      const i = Number(e.key) - 1;
      if (i >= 0 && i < 4 && Number.isInteger(i)) {
        setSelected(question.choices[i]);
        onState?.(question.choices[i], false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [flipped, question, onState]);
  function report(correct: boolean) {
    if (!flipped || selected === null || reported.current) return;
    reported.current = true;
    setDone(true);
    onResult(correct, selected);
  }
  return (
    <section className="card-stage" aria-label="Question card">
      <p>
        Question {number}
        {total === 'continuous' ? '' : ` of ${total}`}
      </p>
      <div className={`question-card ${animation && flipped ? 'flip-in' : ''}`}>
        {!flipped ? (
          <>
            <h2 className="math">{question.displayText}</h2>
            <div className="choices">
              {question.choices.map((answer) => (
                <AnswerChoice
                  key={answer}
                  answer={answer}
                  selected={selected === answer}
                  disabled={flipped}
                  onSelect={() => {
                    setSelected(answer);
                    onState?.(answer, false);
                  }}
                />
              ))}
            </div>
            <button
              className="primary"
              disabled={selected === null}
              aria-expanded={flipped}
              onClick={() => {
                setFlipped(true);
                onState?.(selected, true);
              }}
            >
              Flip Card
            </button>
          </>
        ) : (
          <>
            <h2 className="math">
              {question.displayText.replace(
                '?',
                String(question.correctAnswer),
              )}
            </h2>
            <p role="status">Correct answer: {question.correctAnswer}</p>
            <p>Your answer: {selected}</p>
            {explanation && (
              <p>
                {question.firstOperand}{' '}
                {
                  {
                    addition: 'plus',
                    subtraction: 'minus',
                    multiplication: 'times',
                    division: 'divided by',
                  }[question.operation]
                }{' '}
                {question.secondOperand} equals {question.correctAnswer}.
              </p>
            )}
            <div className="actions">
              <button
                className="primary"
                disabled={done}
                onClick={() => report(true)}
              >
                I Got It Right
              </button>
              <button disabled={done} onClick={() => report(false)}>
                I Got It Wrong
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
