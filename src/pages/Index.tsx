import { useState } from 'react'
import { Link } from 'react-router-dom'
import { quizzes, flashcardSets } from '@/data/registry'
import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { ExternalLink, BookOpen, Layers, Tag } from 'lucide-react'

function getAllTags(): string[] {
  const quizTags = quizzes.flatMap((q) => q.meta.tags)
  const fcTags = flashcardSets.flatMap((s) => s.meta.tags)
  return Array.from(new Set([...quizTags, ...fcTags])).sort()
}

export function IndexPage() {
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const allTags = getAllTags()

  const filteredQuizzes = activeTag
    ? quizzes.filter((q) => q.meta.tags.includes(activeTag))
    : quizzes

  const filteredFlashcards = activeTag
    ? flashcardSets.filter((s) => s.meta.tags.includes(activeTag))
    : flashcardSets

  const toggleTag = (tag: string) => setActiveTag((prev) => (prev === tag ? null : tag))

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Interview Prep</h1>
        <p className="text-muted-foreground text-lg">
          Quizzes and flashcard sets to sharpen your technical skills.
        </p>
      </div>

      {/* Tag filter */}
      {allTags.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Tag className="h-3.5 w-3.5" />
            Filter by topic
          </div>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className="focus:outline-none"
              >
                <Badge
                  variant={activeTag === tag ? 'default' : 'outline'}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {tag}
                </Badge>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Quizzes */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-semibold">Quizzes</h2>
          <span className="text-sm text-muted-foreground">({filteredQuizzes.length})</span>
        </div>

        {filteredQuizzes.length === 0 ? (
          <p className="text-muted-foreground text-sm">No quizzes match the selected filter.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredQuizzes.map((quiz) => (
              <Link key={quiz.meta.id} to={`/quizzes/${quiz.meta.id}`} className="group block">
                <Card className="h-full hover:shadow-md transition-shadow group-hover:border-primary/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base leading-snug">{quiz.meta.title}</CardTitle>
                    <CardDescription>{quiz.meta.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <p className="text-xs text-muted-foreground">
                      {quiz.questions.length} question{quiz.questions.length !== 1 ? 's' : ''}
                    </p>
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-2 pt-0">
                    <div className="flex flex-wrap gap-1">
                      {quiz.meta.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                    <a
                      href={quiz.meta.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {quiz.meta.sourceUrl}
                    </a>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Flashcard Sets */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-muted-foreground" />
          <h2 className="text-xl font-semibold">Flashcard Sets</h2>
          <span className="text-sm text-muted-foreground">({filteredFlashcards.length})</span>
        </div>

        {filteredFlashcards.length === 0 ? (
          <p className="text-muted-foreground text-sm">No flashcard sets match the selected filter.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFlashcards.map((set) => (
              <Link key={set.meta.id} to={`/flashcards/${set.meta.id}`} className="group block">
                <Card className="h-full hover:shadow-md transition-shadow group-hover:border-primary/40">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base leading-snug">{set.meta.title}</CardTitle>
                    <CardDescription>{set.meta.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <p className="text-xs text-muted-foreground">
                      {set.cards.length} card{set.cards.length !== 1 ? 's' : ''}
                    </p>
                  </CardContent>
                  <CardFooter className="flex flex-col items-start gap-2 pt-0">
                    <div className="flex flex-wrap gap-1">
                      {set.meta.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                    <a
                      href={set.meta.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="h-3 w-3" />
                      {set.meta.sourceUrl}
                    </a>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
