
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'
import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <section className="mx-auto max-w-lg space-y-6">
      <Card className="space-y-4 text-center">
        <h1 className="text-3xl font-bold text-fg">
          404 - Page Not Found
        </h1>

        <p className="text-muted">
          Sorry, the page you are looking for does not exist.
        </p>

        <Button onClick={() => navigate('/')}>
          Go back Home
        </Button>
      </Card>
    </section>
  )
}
