import { useMemo } from 'react';
import { useApp } from '../app/context';
import { accuracy, empty, levels, statistics } from '../services/progress';
import { operations, symbols } from '../services/questions';
import type { OperationStatistics } from '../types';
function Stat({ title, s }: { title: string; s: OperationStatistics }) {
  return (
    <article className="stat">
      <h3>{title}</h3>
      <strong>{accuracy(s)}% accuracy</strong>
      <p>
        {s.attempted} attempted · {s.correct} correct · {s.incorrect} incorrect
      </p>
    </article>
  );
}
export default function Statistics() {
  const { data, change } = useApp();
  const s = useMemo(() => statistics(data.attempts), [data.attempts]);
  const patterns = [...data.mistakePatterns].sort(
    (a, b) => b.incorrectCount - a.incorrectCount,
  );
  const review = data.attempts.filter((a) => a.source === 'mistake-review');
  const missed = operations
    .map((op) => ({ op, count: s.byOperation[op].incorrect }))
    .sort((a, b) => b.count - a.count);
  return (
    <section className="panel">
      <h1>Statistics</h1>
      {!s.attempted && (
        <p>No practice yet. Start a session to see your progress!</p>
      )}
      <Stat title="Overall" s={s} />
      <h2>By operation</h2>
      <div className="stats-grid">
        {operations.map((op) => (
          <Stat key={op} title={op} s={s.byOperation[op]} />
        ))}
      </div>
      <h2>By difficulty</h2>
      <div className="stats-grid">
        {([1, 2, 3, 4] as const).map((d) => (
          <Stat key={d} title={levels[d]} s={s.byDifficulty[d]} />
        ))}
      </div>
      <h2>Mistake review</h2>
      <p>
        {patterns.filter((p) => !p.mastered).length} active ·{' '}
        {patterns.filter((p) => p.mastered).length} mastered · {review.length}{' '}
        similar questions practiced ·{' '}
        {review.filter((a) => a.selfReportedCorrect).length} correct
      </p>
      <p>
        Most missed operation:{' '}
        {missed[0].count
          ? missed
              .filter((x) => x.count === missed[0].count)
              .map((x) => x.op)
              .join(', ')
          : 'None yet'}
      </p>
      {[false, true].map((mastered) => (
        <details key={String(mastered)} open={!mastered}>
          <summary>
            {mastered ? 'Mastered facts' : 'Active / frequently missed facts'}
          </summary>
          {patterns
            .filter((p) => p.mastered === mastered)
            .map((p) => (
              <article className="stat" key={p.id}>
                <strong>
                  {p.firstOperand} {symbols[p.operation]} {p.secondOperand} ={' '}
                  {p.correctAnswer}
                </strong>
                <p>
                  {p.incorrectCount} misses · {p.similarCorrectCount}/
                  {data.settings.masteryThreshold} mastery ·{' '}
                  {new Date(p.lastIncorrectAt).toLocaleDateString()}
                </p>
              </article>
            ))}
          {!patterns.some((p) => p.mastered === mastered) && <p>None yet.</p>}
        </details>
      ))}
      <h2>Recent sessions</h2>
      {!data.sessions.length && <p>No completed sessions yet.</p>}
      {[...data.sessions]
        .sort((a, b) => b.startedAt.localeCompare(a.startedAt))
        .slice(0, 20)
        .map((x) => (
          <article className="stat" key={x.id}>
            <h3>{new Date(x.startedAt).toLocaleString()}</h3>
            <p>
              {x.operations.join(', ')} · {levels[x.difficulty]}
            </p>
            <p>
              {x.attempted} attempted · {x.correct} correct · {x.incorrect}{' '}
              incorrect · {accuracy(x)}%
            </p>
          </article>
        ))}
      <button
        onClick={() => {
          if (
            window.confirm(
              'Are you sure you want to erase all practice history and statistics?',
            )
          )
            change((d) => ({ ...empty(), settings: d.settings }));
        }}
      >
        Reset Statistics
      </button>
    </section>
  );
}
