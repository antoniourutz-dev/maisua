import '@fontsource-variable/plus-jakarta-sans/index.css';
import '@fontsource-variable/bricolage-grotesque/index.css';
import { createRoot } from 'react-dom/client';
import { lazy, Suspense } from 'react';
import { CourseBar, currentLevel } from './CourseBar';
import './index.css';
import './maisua.css';
import './workshop.css';
import './design/design.css';

const level = currentLevel();
const App = lazy(() => import('./App'));
const Primary = lazy(() => import('./primary/Primary'));
createRoot(document.getElementById('root')!).render(
  <Suspense
    fallback={
      <div role="status" className="page">
        Maisua…
      </div>
    }
  >
    {level === 'eso1' ? (
      <>
        <CourseBar grade={level} />
        <App />
      </>
    ) : (
      <Primary grade={level === 'lh3' ? 3 : 4} />
    )}
  </Suspense>,
);
