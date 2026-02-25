import { cn } from '@/lib/utils'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'
import type { QuizQuestion as QuizQuestionType } from '@/schemas/quiz.schema'

interface QuizQuestionProps {
  question: QuizQuestionType
  questionNumber: number
  totalQuestions: number
  selectedIds: string[]
  onToggle: (optionId: string) => void
  submitted: boolean
}

export function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedIds,
  onToggle,
  submitted,
}: QuizQuestionProps) {
  const isMulti = question.type === 'multi'

  const getOptionStyle = (optionId: string) => {
    if (!submitted) {
      return selectedIds.includes(optionId)
        ? 'border-primary bg-primary/5 ring-1 ring-primary'
        : 'border-border hover:border-primary/50 hover:bg-accent'
    }
    const isCorrect = question.correctIds.includes(optionId)
    const isSelected = selectedIds.includes(optionId)
    if (isCorrect) return 'border-green-500 bg-green-50 ring-1 ring-green-500'
    if (isSelected && !isCorrect) return 'border-red-400 bg-red-50 ring-1 ring-red-400'
    return 'border-border opacity-60'
  }

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Question {questionNumber} of {totalQuestions}
        </p>
        <div className="text-base font-medium leading-relaxed">
          <MarkdownRenderer content={question.question} />
        </div>
        {isMulti && (
          <p className="text-xs text-muted-foreground italic">Select all that apply</p>
        )}
      </div>

      <div className="space-y-2">
        {question.options.map((option) => {
          const selected = selectedIds.includes(option.id)
          return (
            <button
              key={option.id}
              onClick={() => !submitted && onToggle(option.id)}
              disabled={submitted}
              className={cn(
                'w-full text-left px-4 py-3 rounded-lg border transition-all duration-150 cursor-pointer disabled:cursor-default',
                getOptionStyle(option.id),
              )}
            >
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    'mt-0.5 flex-shrink-0 w-5 h-5 rounded flex items-center justify-center text-xs font-bold border transition-colors',
                    isMulti ? 'rounded' : 'rounded-full',
                    selected && !submitted ? 'bg-primary text-primary-foreground border-primary' : 'border-current',
                  )}
                >
                  {isMulti ? (selected ? '✓' : '') : (selected ? '●' : '')}
                </span>
                <div className="flex-1 min-w-0">
                  <MarkdownRenderer content={option.text} />
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {submitted && question.explanation && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          <p className="font-semibold mb-1">Explanation</p>
          <MarkdownRenderer content={question.explanation} />
        </div>
      )}
    </div>
  )
}
