import { createBrowserRouter } from 'react-router-dom'
import { App } from './App'
import { IndexPage } from './pages/Index'
import { ReactHooks101QuizPage } from './pages/quizzes/react-hooks-101'
import { CssFlexboxFlashcardsPage } from './pages/flashcards/css-flexbox'
import { ObserverPatternFlashcardsPage } from './pages/flashcards/observer-pattern'

// ─── AGENT: append new imports above this line ───────────────────────────────

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <IndexPage /> },
      { path: 'quizzes/react-hooks-101', element: <ReactHooks101QuizPage /> },
      { path: 'flashcards/css-flexbox', element: <CssFlexboxFlashcardsPage /> },
      { path: 'flashcards/observer-pattern', element: <ObserverPatternFlashcardsPage /> },
      // ─── AGENT: append new routes above this line ─────────────────────────
    ],
  },
])
