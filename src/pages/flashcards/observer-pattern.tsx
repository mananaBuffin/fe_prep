import { observerPattern } from '@/data/flashcards/observer-pattern'
import { FlashcardDeck } from '@/components/Flashcard/FlashcardDeck'

export function ObserverPatternFlashcardsPage() {
  return <FlashcardDeck set={observerPattern} />
}
