import { Link } from 'react-router-dom';
import { useApp } from '../app/context';
import { accuracy, eligible, levels } from '../services/progress';
export default function Summary() {
  const { data } = useApp();
  const s = data.sessions[0];
  if (!s)
    return (
      <section className="panel">
        <h1>No completed session</h1>
        <Link to="/practice/setup">Start practice</Link>
      </section>
    );
  const config = {
    operations: s.operations,
    difficulty: s.difficulty,
    sessionLength: s.sessionLength,
  };
  return (
    <section className="panel">
      <h1>Great work!</h1>
      <p>You finished your practice session.</p>
      <p>
        {s.attempted} attempted · {s.correct} correct · {s.incorrect} incorrect
        · {accuracy(s)}% accuracy
      </p>
      <p>
        {s.operations.join(', ')} · {levels[s.difficulty]}
      </p>
      <p>
        {
          data.attempts.filter(
            (a) => a.sessionId === s.id && a.source === 'mistake-review',
          ).length
        }{' '}
        mistake-review questions
      </p>
      <div className="actions">
        <Link className="button primary" to="/practice/setup" state={config}>
          Practice Again
        </Link>
        {eligible(data.mistakePatterns, config).length ? (
          <Link
            className="button"
            to="/practice/setup"
            state={{ ...config, review: true }}
          >
            Practice Mistakes
          </Link>
        ) : (
          <p>No matching mistakes to review yet.</p>
        )}
        <Link className="button" to="/settings">
          Change Settings
        </Link>
        <Link className="button" to="/statistics">
          View Statistics
        </Link>
        <Link className="button" to="/">
          Return Home
        </Link>
      </div>
    </section>
  );
}
