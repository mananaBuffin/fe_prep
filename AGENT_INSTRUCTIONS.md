# Agent Instructions — Generating Content from a URL

When asked to create a quiz or flashcard set from a URL, follow these steps exactly.

---

## Step 1 — Read & Decide

1. Fetch and read the URL content thoroughly.
2. Decide the content type:
   - **Quiz** — for conceptual knowledge where answers are testable (APIs, rules, behavior)
   - **Flashcard set** — for term/definition pairs or open-ended Q&A

3. Generate a kebab-case slug from the page title:
   - e.g. "React Server Components" → `react-server-components`
   - Must be unique — check `src/data/quizzes/` and `src/data/flashcards/` for existing `.ts` files.

---

## Step 2 — Create the typed data file

Data is stored as typed TypeScript constants — **not JSON**. This gives full type safety with no casting.

### Quiz → `src/data/quizzes/<slug>.ts`

```ts
import type { Quiz } from '@/schemas/quiz.schema'

export const <camelCaseSlug>: Quiz = {
  meta: {
    id: '<slug>',
    title: '...',
    description: '...',
    sourceUrl: '<the original URL>',
    tags: ['...'],
    createdAt: '<today ISO 8601, e.g. 2026-02-24>',
  },
  questions: [
    {
      id: 'q1',
      type: 'single',  // or 'multi'
      question: '...',  // markdown supported
      options: [
        { id: 'a', text: '...' },  // markdown supported
        { id: 'b', text: '...' },
        { id: 'c', text: '...' },
        { id: 'd', text: '...' },
      ],
      correctIds: ['b'],  // ALL correct IDs — all must be selected to score
      explanation: '...',  // always include — markdown supported
    },
    // ...
  ],
}
```

**Guidelines:**
- Aim for 8–15 questions per quiz.
- Mix `single` and `multi` type questions.
- For `multi` questions, phrase as "Which of the following... (select all that apply)".
- Always include `explanation`.
- Use markdown for code (backticks, fenced blocks), bold, etc. in any text field.

### Flashcard set → `src/data/flashcards/<slug>.ts`

```ts
import type { FlashcardSet } from '@/schemas/flashcard.schema'

export const <camelCaseSlug>: FlashcardSet = {
  meta: {
    id: '<slug>',
    title: '...',
    description: '...',
    sourceUrl: '<the original URL>',
    tags: ['...'],
    createdAt: '<today ISO 8601>',
  },
  cards: [
    {
      id: 'fc1',
      front: '...',   // markdown supported
      back: '...',    // markdown supported
      hint: '...',    // optional, markdown supported
    },
    // ...
  ],
}
```

**Guidelines:**
- Aim for 10–20 cards per set.
- Keep fronts concise (a question or term).
- Backs can be longer — use markdown lists and code blocks.
- Add `hint` for non-obvious concepts.

---

## Step 3 — Create the page file

### Quiz page → `src/pages/quizzes/<slug>.tsx`

```tsx
import { <camelCaseSlug> } from '@/data/quizzes/<slug>'
import { Quiz } from '@/components/Quiz/Quiz'

export function <PascalCaseSlug>QuizPage() {
  return <Quiz quiz={<camelCaseSlug>} />
}
```

### Flashcard page → `src/pages/flashcards/<slug>.tsx`

```tsx
import { <camelCaseSlug> } from '@/data/flashcards/<slug>'
import { FlashcardDeck } from '@/components/Flashcard/FlashcardDeck'

export function <PascalCaseSlug>FlashcardsPage() {
  return <FlashcardDeck set={<camelCaseSlug>} />
}
```

---

## Step 4 — Register in registry and router

### Update `src/data/registry.ts`

Append at the marked comment lines:

```ts
// Add import near the top:
import { <camelCaseSlug> } from './quizzes/<slug>'   // or ./flashcards/

// Add to the correct array:
export const quizzes: Quiz[] = [
  ...,
  <camelCaseSlug>,
]
```

### Update `src/router.tsx`

Append at the marked comment lines:

```tsx
// Add lazy import near the top (quiz example):
const <PascalCaseSlug>QuizPage = lazy(() => import('./pages/quizzes/<slug>').then(m => ({ default: m.<PascalCaseSlug>QuizPage })))

// Add lazy import near the top (flashcard example):
const <PascalCaseSlug>FlashcardsPage = lazy(() => import('./pages/flashcards/<slug>').then(m => ({ default: m.<PascalCaseSlug>FlashcardsPage })))

// Add route inside the children array:
{ path: 'quizzes/<slug>', element: <<PascalCaseSlug>QuizPage /> },
{ path: 'flashcards/<slug>', element: <<PascalCaseSlug>FlashcardsPage /> },
```

---

## Step 5 — Done

The index page reads from `registry.ts` and will automatically show the new content.

**Do not modify any component files** (`Quiz.tsx`, `FlashcardDeck.tsx`, etc.).

Only touch:
- `src/data/quizzes/<slug>.ts` or `src/data/flashcards/<slug>.ts` (create)
- `src/pages/quizzes/<slug>.tsx` or `src/pages/flashcards/<slug>.tsx` (create)
- `src/data/registry.ts` (append)
- `src/router.tsx` (append)
