
import { useState, lazy, Suspense } from 'react'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'

const LearningDetails = lazy(
  () => import('../components/LearningDetails.jsx')
)

export default function Home() {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <section className="space-y-12">
      <div className="flex flex-col items-center gap-8 rounded-card bg-surface p-8 md:flex-row md:justify-between md:p-12">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-fg md:text-5xl">
            Welcome to Frontend Lab
          </h1>

          <p className="max-w-xl text-muted">
            Learn and explore React, responsive layouts, Tailwind CSS,
            and reusable components.
          </p>

          <Button onClick={() => window.location.href = '/users'}>
            Explore users
          </Button>
        </div>

        <div className="rounded-card bg-primary p-8 text-center text-primary-contrast">
          <p className="text-2xl font-bold">Frontend Lab</p>
          <p className="mt-2">Learn. Build. Create.</p>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-fg">React</h2>
          <p className="mt-2 text-muted">
            Build interactive user interfaces with React.
          </p>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-fg">Tailwind CSS</h2>
          <p className="mt-2 text-muted">
            Style pages using reusable utility classes.
          </p>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold text-fg">Responsive Design</h2>
          <p className="mt-2 text-muted">
            Create layouts that work on mobile, tablet, and desktop.
          </p>
        </Card>
      </div>

      <div className="space-y-4">
        <Button onClick={() => setShowDetails(true)}>
          Load learning details
        </Button>

        {showDetails && (
          <Suspense fallback={<p role="status">Loading details...</p>}>
            <LearningDetails />
          </Suspense>
        )}
      </div>
    </section>
  )
}
