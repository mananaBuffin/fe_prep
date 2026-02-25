export type QuestionType = 'single' | 'multi'

export interface QuizOption {
  /** Unique within question, e.g. "a", "b", "c", "d" */
  id: string
  /** Option display text. Markdown supported. */
  text: string
}

export interface QuizQuestion {
  /** Unique within quiz, e.g. "q1" */
  id: string
  /** 'single' = one correct answer (radio); 'multi' = multiple correct answers (checkbox) */
  type: QuestionType
  /** The question text. Markdown supported. */
  question: string
  /** 2–6 answer options */
  options: QuizOption[]
  /**
   * IDs of ALL correct options. For 'single', exactly one ID.
   * For 'multi', all listed IDs must be selected to score the question.
   */
  correctIds: string[]
  /** Explanation shown in results view. Markdown supported. Optional but recommended. */
  explanation?: string
}

export interface QuizMeta {
  /** Unique kebab-case slug, e.g. "react-hooks-101". Used as route path. */
  id: string
  title: string
  description: string
  /** Origin URL this content was generated from. Displayed as a clickable link. */
  sourceUrl: string
  /** E.g. ["React", "Hooks", "JavaScript"] */
  tags: string[]
  /** ISO 8601 date string, e.g. "2026-02-24" */
  createdAt: string
}

export interface Quiz {
  meta: QuizMeta
  questions: QuizQuestion[]
}
