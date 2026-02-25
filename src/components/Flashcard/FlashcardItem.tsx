import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'
import type { Flashcard } from '@/schemas/flashcard.schema'
import { Lightbulb, RotateCw } from 'lucide-react'

interface FlashcardItemProps {
  card: Flashcard
  onKnewIt: () => void
  onReviewAgain: () => void
}

export function FlashcardItem({ card, onKnewIt, onReviewAgain }: FlashcardItemProps) {
  const [flipped, setFlipped] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const handleFlip = () => setFlipped((f) => !f)

  return (
    <div className="space-y-4">
      {/* Card */}
      <div className="card-scene w-full" style={{ height: '320px' }}>
        <div className={`card-inner ${flipped ? 'is-flipped' : ''}`}>
          {/* Front */}
          <div className="card-face rounded-xl border bg-card shadow-sm p-8 flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center w-full">
                <MarkdownRenderer content={card.front} className="text-base" />
              </div>
            </div>
            <div className="flex items-center justify-between pt-4">
              <div>
                {card.hint && !showHint && (
                  <button
                    onClick={() => setShowHint(true)}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    Show hint
                  </button>
                )}
                {showHint && card.hint && (
                  <p className="text-xs text-muted-foreground italic">
                    Hint: <MarkdownRenderer content={card.hint} />
                  </p>
                )}
              </div>
              <button
                onClick={handleFlip}
                className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                <RotateCw className="h-4 w-4" />
                Flip
              </button>
            </div>
          </div>

          {/* Back */}
          <div className="card-face card-face-back rounded-xl border border-primary/20 bg-primary/5 shadow-sm p-8 flex flex-col justify-between">
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center w-full">
                <MarkdownRenderer content={card.back} className="text-base" />
              </div>
            </div>
            <div className="flex items-center justify-end pt-4">
              <button
                onClick={handleFlip}
                className="flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                <RotateCw className="h-4 w-4" />
                Flip back
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Self-assessment buttons — only shown after flip */}
      {flipped && (
        <div className="flex gap-3 justify-center">
          <Button
            onClick={() => { setFlipped(false); setShowHint(false); onKnewIt() }}
            className="bg-green-600 hover:bg-green-700 text-white gap-2"
          >
            ✓ Knew it
          </Button>
          <Button
            onClick={() => { setFlipped(false); setShowHint(false); onReviewAgain() }}
            variant="outline"
            className="border-orange-400 text-orange-600 hover:bg-orange-50 gap-2"
          >
            ↩ Review again
          </Button>
        </div>
      )}
    </div>
  )
}
