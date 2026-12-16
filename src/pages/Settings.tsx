import { useNavigate } from 'react-router-dom';
import { useApp } from '../app/context';
import { empty } from '../services/progress';
import {
  DifficultySelector,
  LengthSelector,
  OperationSelector,
} from '../components/Selectors';
import type { AppSettings } from '../types';
export default function Settings() {
  const { data, change } = useApp();
  const nav = useNavigate();
  const s = data.settings;
  function update(p: Partial<AppSettings>) {
    change((d) => {
      const settings = { ...d.settings, ...p };
      return {
        ...d,
        settings,
        mistakePatterns: d.mistakePatterns.map((x) => ({
          ...x,
          mastered: x.similarCorrectCount >= settings.masteryThreshold,
        })),
      };
    });
  }
  return (
    <section className="panel">
      <h1>Settings</h1>
      {(['soundEnabled', 'animationEnabled', 'showExplanations'] as const).map(
        (k, i) => (
          <label className="option" key={k}>
            <input
              type="checkbox"
              checked={s[k]}
              onChange={(e) => update({ [k]: e.target.checked })}
            />
            {['Sound effects', 'Card animation', 'Show explanations'][i]}
          </label>
        ),
      )}
      <OperationSelector
        value={s.defaultOperations}
        onChange={(v) => {
          if (v.length) update({ defaultOperations: v });
        }}
      />
      <DifficultySelector
        value={s.defaultDifficulty}
        onChange={(v) => update({ defaultDifficulty: v })}
      />
      <LengthSelector
        value={s.defaultSessionLength}
        onChange={(v) => update({ defaultSessionLength: v })}
      />
      <label>
        Correct reviews for mastery{' '}
        <select
          value={s.masteryThreshold}
          onChange={(e) => update({ masteryThreshold: Number(e.target.value) })}
        >
          {Array.from({ length: 20 }, (_, i) => (
            <option key={i + 1}>{i + 1}</option>
          ))}
        </select>
      </label>
      <p role="status">Settings save automatically.</p>
      <p>Progress stays in this browser. Clearing browser data may erase it.</p>
      <button
        onClick={() => {
          if (
            window.confirm(
              'Erase ALL practice history, mistakes and settings? This cannot be undone.',
            )
          ) {
            change(() => empty());
            nav('/');
          }
        }}
      >
        Clear All Application Data
      </button>
    </section>
  );
}
