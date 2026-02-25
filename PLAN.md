# Interview Prep App — Final Plan

## Decisions

| Topic | Decision |
|-------|----------|
| Schema validation | TypeScript types only — no runtime validation library |
| Per-page data | Each page file statically imports its own JSON |
| Routing | Manual React Router routes; index page included |
| Flashcard flip | CSS 3D transform flip animation |
| Quiz scoring | All options must be correct (no partial credit) |
| Progress persistence | Flashcard self-assessment ("knew it" / "review again") via localStorage only |
| Source URL | Clickable link, opens in new tab; shown on index page |
| Tags | Shown on index page with filtering |
| Markdown rendering | `react-markdown` + `rehype-highlight` + `highlight.js` (supports JS, JSX, TSX, Python, etc.) |
| Text rendering | All text fields (question, option text, explanation, card front/back) are **always** rendered via `<MarkdownRenderer>`. No flag needed — plain text renders as-is, markdown syntax is styled automatically. |
| Styling | Tailwind CSS + shadcn/ui + Radix UI primitives |
| Quiz retry | Allowed; questions shuffled on retry |

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Bundler | Vite |
| Framework | React 18 + TypeScript |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 |
| UI primitives | shadcn/ui (built on Radix UI) |
| Markdown | `react-markdown` + `rehype-highlight` + `highlight.js` |
| Icons | `lucide-react` (bundled with shadcn) |

---

## Project Structure

```
quiz/
├── public/
├── src/
│   ├── components/
│   │   ├── Quiz/
│   │   │   ├── Quiz.tsx              # Orchestrates quiz state (questions → results)
│   │   │   ├── QuizQuestion.tsx      # Renders a single question (single/multi choice)
│   │   │   └── QuizResults.tsx       # Score summary + list of wrong answers with explanations
│   │   ├── Flashcard/
│   │   │   ├── FlashcardDeck.tsx     # Deck navigator: progress bar, prev/next, self-assessment
│   │   │   └── FlashcardItem.tsx     # Single card with CSS 3D flip
│   │   ├── MarkdownRenderer.tsx      # Shared: react-markdown + rehype-highlight wrapper
│   │   └── ui/                       # shadcn/ui generated components (Button, Badge, Card, etc.)
│   ├── data/
│   │   ├── quizzes/                  # *.json quiz data files
│   │   └── flashcards/               # *.json flashcard set data files
│   ├── pages/
│   │   ├── Index.tsx                 # Landing: lists all quizzes + flashcard sets with tags/source
│   │   ├── quizzes/                  # One .tsx per quiz — imports JSON, renders <Quiz />
│   │   └── flashcards/               # One .tsx per set — imports JSON, renders <FlashcardDeck />
│   ├── schemas/
│   │   ├── quiz.schema.ts            # Quiz TypeScript types
│   │   └── flashcard.schema.ts       # Flashcard TypeScript types
│   ├── lib/
│   │   └── utils.ts                  # shadcn cn() helper + shuffle utility
│   ├── router.tsx                    # All React Router <Route> definitions
│   ├── App.tsx
│   └── main.tsx
├── PLAN.md
├── AGENT_INSTRUCTIONS.md             # Step-by-step for AI agents generating content
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

---

## Schemas

### Quiz — `src/schemas/quiz.schema.ts`

```typescript
export type QuestionType = 'single' | 'multi';

export interface QuizOption {
  id: string;        // e.g. "a", "b", "c", "d"
  text: string;      // Markdown supported
}

export interface QuizQuestion {
  id: string;                // Unique within quiz, e.g. "q1"
  type: QuestionType;        // 'single' | 'multi'
  question: string;          // Markdown supported
  options: QuizOption[];     // 2–6 options
  correctIds: string[];      // IDs of ALL correct options (all must be selected to score)
  explanation?: string;      // Shown in results view. Markdown supported.
}

export interface QuizMeta {
  id: string;          // Unique kebab-case slug, e.g. "react-hooks-101"
  title: string;
  description: string;
  sourceUrl: string;   // Origin URL, displayed as clickable link
  tags: string[];      // e.g. ["React", "Hooks", "JavaScript"]
  createdAt: string;   // ISO 8601 date string
}

export interface Quiz {
  meta: QuizMeta;
  questions: QuizQuestion[];
}
```

**Example JSON** (`src/data/quizzes/react-hooks-101.json`):
```json
{
  "meta": {
    "id": "react-hooks-101",
    "title": "React Hooks 101",
    "description": "Core concepts of React hooks",
    "sourceUrl": "https://react.dev/reference/react",
    "tags": ["React", "Hooks"],
    "createdAt": "2026-02-24"
  },
  "questions": [
    {
      "id": "q1",
      "type": "single",
      "question": "Which hook runs **after every render** by default?",
      "options": [
        { "id": "a", "text": "`useMemo`" },
        { "id": "b", "text": "`useEffect`" },
        { "id": "c", "text": "`useRef`" },
        { "id": "d", "text": "`useCallback`" }
      ],
      "correctIds": ["b"],
      "explanation": "`useEffect` without a dependency array runs after every render."
    }
  ]
}
```

---

### Flashcard — `src/schemas/flashcard.schema.ts`

```typescript
export interface Flashcard {
  id: string;      // Unique within set, e.g. "fc1"
  front: string;   // Question / term. Markdown supported.
  back: string;    // Answer / definition. Markdown supported.
  hint?: string;   // Optional hint shown before flip
}

export interface FlashcardSetMeta {
  id: string;          // Unique kebab-case slug, e.g. "css-flexbox"
  title: string;
  description: string;
  sourceUrl: string;
  tags: string[];
  createdAt: string;   // ISO 8601
}

export interface FlashcardSet {
  meta: FlashcardSetMeta;
  cards: Flashcard[];
}
```

**Example JSON** (`src/data/flashcards/css-flexbox.json`):
```json
{
  "meta": {
    "id": "css-flexbox",
    "title": "CSS Flexbox",
    "description": "Key flexbox properties and their effects",
    "sourceUrl": "https://css-tricks.com/snippets/css/a-guide-to-flexbox/",
    "tags": ["CSS", "Layout"],
    "createdAt": "2026-02-24"
  },
  "cards": [
    {
      "id": "fc1",
      "front": "What does `justify-content: space-between` do?",
      "back": "Distributes items evenly; **first item at start, last item at end**.",
      "hint": "Think about the gaps between items"
    }
  ]
}
```

---

## Component Behaviour

### Quiz Component
- Displays one question at a time (or all at once — TBD during build, defaulting to one at a time)
- Single choice: radio-button style, one selection allowed
- Multi choice: checkbox style, multiple selections allowed; hint shown that multiple answers exist
- On submit: shows results screen
  - Overall score (e.g. "7 / 10")
  - Lists only wrongly answered questions with: the question, user's answer(s), correct answer(s), explanation
- Retry button: reshuffles question order, clears answers

### Flashcard Deck Component
- Progress bar: "Card 3 of 12"
- Front shows question; tap/click to flip and reveal back
- Hint button (if `hint` present) shows hint before flip
- After flip: two buttons — **Knew it** (green) / **Review again** (orange)
  - localStorage key: `flashcard-progress-<setId>`
  - Stores `{ knewIt: string[], reviewAgain: string[] }` (arrays of card IDs)
- Navigation: Previous / Next buttons
- End of deck: summary screen showing counts and option to re-practice "review again" cards

### Index Page
- Two sections: Quizzes and Flashcard Sets
- Each card shows: title, description, tags (as Badge chips), source URL (linked), question/card count
- Tag filter: clicking a tag filters both sections simultaneously

---

## Agent Instructions (`AGENT_INSTRUCTIONS.md`)

When asked to generate quiz or flashcard content from a URL:

### Step 1 — Read & Decide
- Fetch the URL content
- Decide: **quiz** (conceptual knowledge testing) or **flashcard** (term/definition or Q&A pairs)
- Generate a kebab-case slug from the page title (e.g. "React Hooks" → `react-hooks`)

### Step 2 — Create the JSON data file
- Quiz: `src/data/quizzes/<slug>.json` conforming to `Quiz` schema
- Flashcard: `src/data/flashcards/<slug>.json` conforming to `FlashcardSet` schema
- Populate `meta.sourceUrl` with the original URL
- Use ISO 8601 date for `createdAt`
- Write questions/cards using markdown where helpful (code blocks, bold, etc.)
- For quizzes: include a mix of `single` and `multi` type questions
- For quizzes: always include `explanation` fields
- All text fields are rendered through `react-markdown` — you can write plain text or markdown in any field and it will display correctly. No special flag is needed.

### Step 3 — Create the page file
**Quiz page** (`src/pages/quizzes/<slug>.tsx`):
```tsx
import data from '../../data/quizzes/<slug>.json';
import { Quiz } from '../../components/Quiz/Quiz';
import type { Quiz as QuizType } from '../../schemas/quiz.schema';

export default function SlugQuizPage() {
  return <Quiz quiz={data as QuizType} />;
}
```

**Flashcard page** (`src/pages/flashcards/<slug>.tsx`):
```tsx
import data from '../../data/flashcards/<slug>.json';
import { FlashcardDeck } from '../../components/Flashcard/FlashcardDeck';
import type { FlashcardSet } from '../../schemas/flashcard.schema';

export default function SlugFlashcardPage() {
  return <FlashcardDeck set={data as FlashcardSet} />;
}
```

### Step 4 — Add a route to `src/router.tsx`
Append inside the existing route list:
```tsx
// Quiz:
<Route path="/quizzes/<slug>" element={<SlugQuizPage />} />

// Flashcard:
<Route path="/flashcards/<slug>" element={<SlugFlashcardPage />} />
```
And add the corresponding import at the top of the file.

### Step 5 — Done
The index page auto-renders all content by importing from both data folders via explicit registry. No changes to the index page are needed.

> **Note for agents:** Do not modify any existing component files. Only create new JSON and page files, and append to `router.tsx`.

---

## Index Page Registry Strategy

Since we avoid `import.meta.glob` complexity, the index page will use a hand-maintained (or agent-appended) `src/data/registry.ts`:

```typescript
import reactHooks from './quizzes/react-hooks-101.json';
import cssFlexbox from './flashcards/css-flexbox.json';
// ...agent appends new imports here

export const quizzes = [reactHooks, /* ... */];
export const flashcardSets = [cssFlexbox, /* ... */];
```

Agents append one import line and one array entry per new piece of content — straightforward and explicit.
