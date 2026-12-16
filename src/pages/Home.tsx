import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="panel hero">
      <p className="eyebrow">Learn a little every day</p>
      <h1>Math Practice</h1>
      <p>Welcome! Our math adventure starts here.</p>
      <p>Pick your favorite math skills and practice at your own pace.</p>
      <div className="actions">
        <Link className="button primary" to="/practice/setup">
          Start Practice
        </Link>
        <Link className="button" to="/statistics">
          View Statistics
        </Link>
        <Link className="button" to="/settings">
          Settings
        </Link>
      </div>
    </section>
  );
}
