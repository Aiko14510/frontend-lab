
import { useParams, useNavigate } from 'react-router-dom'
import { useUser } from '../hooks/useUsers.js'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'

export default function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const {
    data: user,
    isPending,
    isError,
    error,
  } = useUser(id)

  if (isPending) {
    return <p role="status">Loading user…</p>
  }

  if (isError) {
    return (
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-fg">
          Failed to load user
        </h1>

        <p role="alert" className="text-muted">
          {error.message}
        </p>

        <Button variant="ghost" onClick={() => navigate('/users')}>
          Back to Users
        </Button>
      </section>
    )
  }

  if (!user) {
    return (
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-fg">User not found</h1>

        <Button variant="ghost" onClick={() => navigate('/users')}>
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

        <Button variant="ghost" onClick={() => navigate('/users')}>
          Back to Users
        </Button>
      </Card>
    </section>
  )
}