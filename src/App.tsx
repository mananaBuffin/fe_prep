import { Suspense } from 'react'
import { Outlet, Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

export function App() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 h-14 flex items-center">
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold text-lg hover:opacity-80 transition-opacity"
          >
            <BookOpen className="h-5 w-5" />
            Interview Prep
          </Link>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}
