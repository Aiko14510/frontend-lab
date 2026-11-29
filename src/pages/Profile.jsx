
import { useAuth } from '../context/AuthContext.jsx'
import { Card } from '../components/ui/Card.jsx'
import { Button } from '../components/ui/Button.jsx'
import { useNavigate } from 'react-router-dom'

export default function Profile() {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <section className="mx-auto max-w-lg space-y-6">
      <h1 className="text-3xl font-bold text-fg">My Profile</h1>

      <Card className="space-y-4">
        <div>
          <p className="text-sm text-muted">Name</p>
          <p className="font-medium text-fg">{user.name}</p>
        </div>

        <div>
          <p className="text-sm text-muted">Email</p>
          <p className="font-medium text-fg">{user.email}</p>
        </div>

        <Button variant="ghost" onClick={() => navigate('/users')}>
          Back to Users
        </Button>
      </Card>
    </section>
  )
}
