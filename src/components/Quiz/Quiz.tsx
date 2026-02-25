import { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { QuizQuestion } from './QuizQuestion'
import { QuizResults } from './QuizResults'
import type { Quiz as QuizType, QuizQuestion as QuizQuestionType } from '@/schemas/quiz.schema'
import { ExternalLink } from 'lucide-react'

interface QuizProps {
  quiz: QuizType
}

type Answers = Record<string, string[]>

function isCorrect(question: QuizQuestionType, selected: string[]): boolean {
  if (selected.length !== question.correctIds.length) return false
  const sortedSelected = [...selected].sort()
  const sortedCorrect = [...question.correctIds].sort()
  return sortedSelected.every((id, i) => id === sortedCorrect[i])
}

export function Quiz({ quiz }: QuizProps) {
  const questions = quiz.questions
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [submitted, setSubmitted] = useState(false)
  const [showResults, setShowResults] = useState(false)

  const currentQuestion = questions[currentIndex]
  const currentSelected = answers[currentQuestion.id] ?? []
  const progress = (currentIndex / questions.length) * 100

  const handleToggle = useCallback(
    (optionId: string) => {
      setAnswers((prev) => {
        const current = prev[currentQuestion.id] ?? []
        if (currentQuestion.type === 'single') {
          return { ...prev, [currentQuestion.id]: [optionId] }
        }
        const next = current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId]
        return { ...prev, [currentQuestion.id]: next }
      })
    },
    [currentQuestion],
  )

  const handleSubmitQuestion = () => {
    setSubmitted(true)
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1)
      setSubmitted(false)
    } else {
      setShowResults(true)
    }
  }

  const handleRetry = () => {
    setCurrentIndex(0)
    setAnswers({})
    setSubmitted(false)
    setShowResults(false)
  }

  if (showResults) {
    const answerRecords = questions.map((q) => ({
      question: q,
      selectedIds: answers[q.id] ?? [],
      correct: isCorrect(q, answers[q.id] ?? []),
    }))
    return (
      <div className="space-y-6">
        <QuizHeader quiz={quiz} />
        <QuizResults answers={answerRecords} onRetry={handleRetry} />
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <QuizHeader quiz={quiz} />

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Progress</span>
          <span>{currentIndex + 1} / {questions.length}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="rounded-xl border bg-card p-6">
        <QuizQuestion
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          totalQuestions={questions.length}
          selectedIds={currentSelected}
          onToggle={handleToggle}
          submitted={submitted}
        />

        <div className="mt-6 flex justify-end gap-3">
          {!submitted ? (
            <Button
              onClick={handleSubmitQuestion}
              disabled={currentSelected.length === 0}
            >
              Submit Answer
            </Button>
          ) : (
            <Button onClick={handleNext}>
              {currentIndex < questions.length - 1 ? 'Next Question →' : 'See Results'}
            </Button>
          )}
        </div>
      </div>

      <div className="flex justify-start">
        <Button variant="ghost" size="sm" onClick={handleRetry}>
          Reset quiz
        </Button>
      </div>
    </div>
  )
}

function QuizHeader({ quiz }: { quiz: QuizType }) {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">{quiz.meta.title}</h1>
      <p className="text-muted-foreground">{quiz.meta.description}</p>
      <div className="flex flex-wrap items-center gap-2">
        {quiz.meta.tags.map((tag) => (
          <Badge key={tag} variant="secondary">{tag}</Badge>
        ))}
        <a
          href={quiz.meta.sourceUrl}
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
