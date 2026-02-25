import { Button } from '@/components/ui/button'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'
import type { QuizQuestion } from '@/schemas/quiz.schema'
import { RotateCcw, CheckCircle2, XCircle } from 'lucide-react'

interface AnswerRecord {
  question: QuizQuestion
  selectedIds: string[]
  correct: boolean
}

interface QuizResultsProps {
  answers: AnswerRecord[]
  onRetry: () => void
}

export function QuizResults({ answers, onRetry }: QuizResultsProps) {
  const score = answers.filter((a) => a.correct).length
  const total = answers.length
  const pct = Math.round((score / total) * 100)
  const wrong = answers.filter((a) => !a.correct)

  const scoreColor =
    pct >= 80 ? 'text-green-600' : pct >= 50 ? 'text-yellow-600' : 'text-red-600'

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      {/* Score card */}
      <div className="rounded-xl border bg-card p-8 text-center space-y-2">
        <p className="text-muted-foreground text-sm font-medium uppercase tracking-wide">Your Score</p>
        <p className={`text-6xl font-bold ${scoreColor}`}>{pct}%</p>
        <p className="text-muted-foreground">
          {score} out of {total} correct
        </p>
        <div className="pt-4">
          <Button onClick={onRetry} variant="outline" className="gap-2">
            <RotateCcw className="h-4 w-4" />
            Retry (Shuffled)
          </Button>
        </div>
      </div>

      {/* Wrong answers */}
      {wrong.length === 0 ? (
        <div className="flex items-center justify-center gap-2 text-green-600 font-medium py-4">
          <CheckCircle2 className="h-5 w-5" />
          Perfect score! All answers correct.
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="font-semibold text-lg">Review Wrong Answers ({wrong.length})</h2>
          {wrong.map(({ question, selectedIds }) => {
            const correctOptions = question.options.filter((o) =>
              question.correctIds.includes(o.id),
            )
            const selectedOptions = question.options.filter((o) => selectedIds.includes(o.id))

            return (
              <div key={question.id} className="rounded-lg border bg-card p-5 space-y-3">
                <div className="flex gap-2 items-start">
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="font-medium">
                    <MarkdownRenderer content={question.question} />
                  </div>
                </div>

                <div className="pl-7 space-y-2 text-sm">
                  {selectedOptions.length > 0 && (
                    <div>
                      <span className="text-muted-foreground">Your answer: </span>
                      <span className="text-red-600 font-medium">
                        {selectedOptions.map((o) => o.text).join(', ')}
                      </span>
                    </div>
                  )}
                  {selectedOptions.length === 0 && (
                    <div className="text-muted-foreground italic">No answer selected</div>
                  )}
                  <div>
                    <span className="text-muted-foreground">Correct answer: </span>
                    <span className="text-green-600 font-medium">
                      {correctOptions.map((o) => o.text).join(', ')}
                    </span>
                  </div>
                  {question.explanation && (
                    <div className="rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-blue-900 mt-1">
                      <MarkdownRenderer content={question.explanation} />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
