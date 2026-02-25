export interface Flashcard {
  /** Unique within set, e.g. "fc1" */
  id: string
  /** Question / term shown on the front. Markdown supported. */
  front: string
  /** Answer / definition shown on the back. Markdown supported. */
  back: string
  /** Optional hint shown on the front before the card is flipped. Markdown supported. */
  hint?: string
}

export interface FlashcardSetMeta {
  /** Unique kebab-case slug, e.g. "css-flexbox". Used as route path. */
  id: string
  title: string
  description: string
  /** Origin URL this content was generated from. Displayed as a clickable link. */
  sourceUrl: string
  /** E.g. ["CSS", "Layout"] */
  tags: string[]
  /** ISO 8601 date string, e.g. "2026-02-24" */
  createdAt: string
}

export interface FlashcardSet {
  meta: FlashcardSetMeta
  cards: Flashcard[]
}
