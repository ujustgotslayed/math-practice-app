import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  DifficultySelector,
  LengthSelector,
  OperationSelector,
} from '../components/Selectors';
import { useApp } from '../app/context';
import { eligible, finish, start, type Config } from '../services/progress';
export default function Setup() {
  const { data, change } = useApp();
  const nav = useNavigate();
  const location = useLocation();
  const [config, setConfig] = useState<Config>(() => ({
    operations: data.settings.defaultOperations,
    difficulty: data.settings.defaultDifficulty,
    sessionLength: data.settings.defaultSessionLength,
    ...(location.state as Partial<Config> | null),
  }));
  const count = eligible(data.mistakePatterns, config).length;
  return (
    <section className="panel">
      <h1>Let's practice!</h1>
      {data.activeSession && (
        <p>
          <Link to="/practice/session">Resume saved session</Link>
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!config.operations.length || (config.review && !count)) return;
          if (
            data.activeSession &&
            !window.confirm('Replace your saved session?')
          )
            return;
          change((d) => ({
            ...finish(d),
            activeSession: start(config, d.mistakePatterns),
          }));
          nav('/practice/session');
        }}
      >
        <OperationSelector
          value={config.operations}
          onChange={(operations) => setConfig({ ...config, operations })}
        />
        <DifficultySelector
          value={config.difficulty}
          onChange={(difficulty) => setConfig({ ...config, difficulty })}
        />
        <LengthSelector
          value={config.sessionLength}
          onChange={(sessionLength) => setConfig({ ...config, sessionLength })}
        />
        <fieldset>
          <legend>Practice mode</legend>
          <label className="option">
            <input
              type="radio"
              checked={!config.review}
              onChange={() => setConfig({ ...config, review: false })}
            />
            Regular practice
          </label>
          <label className="option">
            <input
              type="radio"
              disabled={!count}
              checked={!!config.review}
              onChange={() => setConfig({ ...config, review: true })}
            />
            Practice mistakes ({count} active)
          </label>
          {!count && (
            <p>No active mistakes match these operations and difficulty yet.</p>
          )}
        </fieldset>
        <button
          className="primary"
          disabled={!config.operations.length || (!!config.review && !count)}
        >
          Start Session
        </button>
      </form>
    </section>
  );
}
