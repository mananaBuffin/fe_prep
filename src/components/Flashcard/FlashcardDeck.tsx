import { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { FlashcardItem } from './FlashcardItem'
import type { FlashcardSet } from '@/schemas/flashcard.schema'
import { ExternalLink, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react'

interface FlashcardProgress {
  knewIt: string[]
  reviewAgain: string[]
}

function loadProgress(setId: string): FlashcardProgress {
  try {
    const raw = localStorage.getItem(`flashcard-progress-${setId}`)
    if (raw) return JSON.parse(raw) as FlashcardProgress
  } catch {
    // ignore
  }
  return { knewIt: [], reviewAgain: [] }
}

function saveProgress(setId: string, progress: FlashcardProgress) {
  localStorage.setItem(`flashcard-progress-${setId}`, JSON.stringify(progress))
}

interface FlashcardDeckProps {
  set: FlashcardSet
}

export function FlashcardDeck({ set }: FlashcardDeckProps) {
  const [cards, setCards] = useState(set.cards)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [progress, setProgress] = useState<FlashcardProgress>(() => loadProgress(set.meta.id))
  const [done, setDone] = useState(false)

  useEffect(() => {
    saveProgress(set.meta.id, progress)
  }, [progress, set.meta.id])

  const currentCard = cards[currentIndex]
  const progressPct = Math.round(
    ((progress.knewIt.length + progress.reviewAgain.length) / set.cards.length) * 100,
  )

  const goNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex((i) => i + 1)
    } else {
      setDone(true)
    }
  }

  const goPrev = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1)
  }

  const handleKnewIt = () => {
    setProgress((p) => ({
      knewIt: p.knewIt.includes(currentCard.id) ? p.knewIt : [...p.knewIt, currentCard.id],
      reviewAgain: p.reviewAgain.filter((id) => id !== currentCard.id),
    }))
    goNext()
  }

  const handleReviewAgain = () => {
    setProgress((p) => ({
      reviewAgain: p.reviewAgain.includes(currentCard.id)
        ? p.reviewAgain
        : [...p.reviewAgain, currentCard.id],
      knewIt: p.knewIt.filter((id) => id !== currentCard.id),
    }))
    goNext()
  }

  const handleRestartAll = () => {
    setCards(set.cards)
    setCurrentIndex(0)
    setProgress({ knewIt: [], reviewAgain: [] })
    setDone(false)
  }

  const handlePracticeReviewAgain = () => {
    const reviewCards = set.cards.filter((c) => progress.reviewAgain.includes(c.id))
    if (reviewCards.length === 0) return
    setCards(reviewCards)
    setCurrentIndex(0)
    setDone(false)
  }

  if (done) {
    const reviewCount = progress.reviewAgain.length
    const knewCount = progress.knewIt.length
    return (
      <div className="max-w-xl mx-auto space-y-6">
        <DeckHeader set={set} />
        <div className="rounded-xl border bg-card p-8 text-center space-y-4">
          <p className="text-2xl font-bold">Deck Complete!</p>
          <div className="flex justify-center gap-8 text-sm">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{knewCount}</p>
              <p className="text-muted-foreground">Knew it</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-orange-500">{reviewCount}</p>
              <p className="text-muted-foreground">Review again</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            {reviewCount > 0 && (
              <Button onClick={handlePracticeReviewAgain} className="gap-2">
                <RefreshCw className="h-4 w-4" />
                Practice {reviewCount} review card{reviewCount !== 1 ? 's' : ''}
              </Button>
            )}
            <Button variant="outline" onClick={handleRestartAll} className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Restart all
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <DeckHeader set={set} />

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Card {currentIndex + 1} of {cards.length}</span>
          <span>{progress.knewIt.length} knew it · {progress.reviewAgain.length} review again</span>
        </div>
        <Progress value={progressPct} className="h-2" />
      </div>

      <FlashcardItem
        key={currentCard.id}
        card={currentCard}
        onKnewIt={handleKnewIt}
        onReviewAgain={handleReviewAgain}
      />

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button variant="ghost" size="sm" onClick={goPrev} disabled={currentIndex === 0} className="gap-1">
          <ChevronLeft className="h-4 w-4" /> Previous
        </Button>
        <Button variant="outline" size="sm" onClick={handleRestartAll}>
          Reset
        </Button>
        <Button variant="ghost" size="sm" onClick={goNext} className="gap-1">
          {currentIndex < cards.length - 1 ? (
            <>Next <ChevronRight className="h-4 w-4" /></>
          ) : (
            'See Summary'
          )}
        </Button>
      </div>
    </div>
  )
}

function DeckHeader({ set }: { set: FlashcardSet }) {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">{set.meta.title}</h1>
      <p className="text-muted-foreground">{set.meta.description}</p>
      <div className="flex flex-wrap items-center gap-2">
        {set.meta.tags.map((tag) => (
          <Badge key={tag} variant="secondary">{tag}</Badge>
        ))}
        <a
          href={set.meta.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
        >
          <ExternalLink className="h-3 w-3" />
          Source
        </a>
      </div>
    </div>
  )
}
