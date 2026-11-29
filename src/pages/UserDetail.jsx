
import { useParams } from 'react-router-dom'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'

const users = [
  { id: 1, name: 'Aastha', email: 'aastha@example.com' },
  { id: 2, name: 'Alex', email: 'alex@example.com' },
  { id: 3, name: 'Sam', email: 'sam@example.com' },
]

export default function UserDetail() {
  const { id } = useParams()

  const user = users.find((user) => user.id === Number(id))

  if (!user) {
    return (
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-fg">User not found</h1>
        <Button variant="ghost" onClick={() => window.location.href = '/users'}>
          Back to Users
        </Button>
      </section>
    )
  }

  return (
    <section className="max-w-lg space-y-6">
      <h1 className="text-3xl font-bold text-fg">User Details</h1>

      <Card className="space-y-3">
        <h2 className="text-xl font-semibold text-fg">{user.name}</h2>
        <p className="text-muted">Email: {user.email}</p>

        <Button variant="ghost" onClick={() => window.location.href = '/users'}>
          Back to Users
        </Button>
      </Card>
    </section>
  )
}
