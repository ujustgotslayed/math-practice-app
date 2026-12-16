import { createBrowserRouter, RouterProvider, Link } from 'react-router-dom';
import { useState, lazy, Suspense } from 'react';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import Setup from '../pages/Setup';
import Practice from '../pages/Practice';
import Summary from '../pages/Summary';
const Settings = lazy(() => import('../pages/Settings'));
const Statistics = lazy(() => import('../pages/Statistics'));
import Provider from './Provider';
export default function App() {
  const [router] = useState(() =>
    createBrowserRouter([
      {
        element: <Layout />,
        errorElement: (
          <main className="panel">
            <h1>Something went wrong</h1>
            <p>Please return home and try again.</p>
            <a href="/">Return home</a>
          </main>
        ),
        children: [
          { index: true, element: <Home /> },
          { path: 'practice/setup', element: <Setup /> },
          { path: 'practice/session', element: <Practice /> },
          { path: 'practice/summary', element: <Summary /> },
          { path: 'statistics', element: <Statistics /> },
          { path: 'settings', element: <Settings /> },
          {
            path: '*',
            element: (
              <section className="panel">
                <h1>Page not found</h1>
                <Link to="/">Return home</Link>
              </section>
            ),
          },
        ],
      },
    ]),
  );
  return (
    <Provider>
      <Suspense fallback={<p role="status">Loading…</p>}>
        <RouterProvider router={router} />
      </Suspense>
    </Provider>
  );
}
