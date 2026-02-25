import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { App } from './App'

const IndexPage = lazy(() => import('./pages/Index').then(m => ({ default: m.IndexPage })))
const ReactHooks101QuizPage = lazy(() => import('./pages/quizzes/react-hooks-101').then(m => ({ default: m.ReactHooks101QuizPage })))
const CssFlexboxFlashcardsPage = lazy(() => import('./pages/flashcards/css-flexbox').then(m => ({ default: m.CssFlexboxFlashcardsPage })))
const ObserverPatternFlashcardsPage = lazy(() => import('./pages/flashcards/observer-pattern').then(m => ({ default: m.ObserverPatternFlashcardsPage })))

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
