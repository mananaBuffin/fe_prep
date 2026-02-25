import { reactHooks101 } from './quizzes/react-hooks-101'
import { cssFlexbox } from './flashcards/css-flexbox'
import { observerPattern } from './flashcards/observer-pattern'
// ─── AGENT: append new imports above this line ────────────────────────────────

import type { Quiz } from '@/schemas/quiz.schema'
import type { FlashcardSet } from '@/schemas/flashcard.schema'

export const quizzes: Quiz[] = [
  reactHooks101,
  // ─── AGENT: append new quiz entries above this line ───────────────────────
]

export const flashcardSets: FlashcardSet[] = [
  cssFlexbox,
  observerPattern,
  // ─── AGENT: append new flashcard set entries above this line ──────────────
]
