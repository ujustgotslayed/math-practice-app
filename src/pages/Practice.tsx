import { useEffect, useState } from 'react';
import { Link, useNavigate, useBlocker } from 'react-router-dom';
import { useApp } from '../app/context';
import { finish, record } from '../services/progress';
import QuestionCard from '../components/QuestionCard';
export default function Practice() {
  const { data, change } = useApp();
  const a = data.activeSession;
  const nav = useNavigate();
  const [feedback, setFeedback] = useState('');
  const blocker = useBlocker(
    ({ nextLocation }) =>
      !!a &&
      nextLocation.pathname !== '/practice/session' &&
      nextLocation.pathname !== '/practice/summary',
  );
  useEffect(() => {
    if (!a) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [a]);
  if (!a)
    return (
      <section className="panel">
        <h1>No active session</h1>
        <Link to="/practice/setup">Choose practice settings</Link>
      </section>
    );
  function report(right: boolean) {
    setFeedback(right ? 'Great job!' : 'Keep practicing — you are learning!');
    if (data.settings.soundEnabled) {
      try {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = right ? 660 : 440;
        gain.gain.value = 0.035;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
        osc.onended = () => {
          void ctx.close();
        };
      } catch {
        /* Audio is optional. */
      }
    }
    const ending =
      typeof a!.session.sessionLength === 'number' &&
      a!.session.attempted + 1 >= a!.session.sessionLength;
    change((d) => record(d, right));
    if (ending) nav('/practice/summary');
  }
  return (
    <section className="panel">
      <h1>Practice</h1>
      <p role="status">{feedback}</p>
      <p role="status">
        {a.session.attempted} completed · {a.session.correct} correct ·{' '}
        {a.session.incorrect} incorrect
      </p>
      {typeof a.session.sessionLength === 'number' && (
        <progress
          aria-label="Session progress"
          max={a.session.sessionLength}
          value={a.session.attempted}
        />
      )}
      <QuestionCard
        key={a.question.id}
        question={a.question}
        number={a.session.attempted + 1}
        total={a.session.sessionLength}
        animation={data.settings.animationEnabled}
        explanation={data.settings.showExplanations}
        saved={{ selected: a.selected, flipped: a.flipped }}
        onState={(selected, flipped) =>
          change((d) =>
            d.activeSession
              ? {
                  ...d,
                  activeSession: { ...d.activeSession, selected, flipped },
                }
              : d,
          )
        }
        onResult={report}
      />
      <button
        onClick={() => {
          if (window.confirm('End this session and see your results?')) {
            change(finish);
            nav('/practice/summary');
          }
        }}
      >
        End Session
      </button>
      {blocker.state === 'blocked' && (
        <section role="alertdialog" aria-label="Leave practice?">
          <p>End this session and leave?</p>
          <button onClick={() => blocker.reset()}>Continue practice</button>
          <button
            onClick={() => {
              change(finish);
              blocker.proceed();
            }}
          >
            End and leave
          </button>
        </section>
      )}
    </section>
  );
}
