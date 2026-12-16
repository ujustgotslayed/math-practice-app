import { useApp } from '../app/context';
import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  const { warning } = useApp();
  return (
    <>
      <header className="header">
        <NavLink className="brand" to="/">
          Math Practice
        </NavLink>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/practice/setup">Practice</NavLink>
          <NavLink to="/statistics">Statistics</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
      </header>
      <main className="container">
        {warning && <p role="alert">{warning}</p>}
        <Outlet />
      </main>
    </>
  );
}
