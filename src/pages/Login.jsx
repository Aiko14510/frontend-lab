
import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(email)
    navigate('/profile')
  }

  return (
    <section className="mx-auto max-w-md space-y-6">
      <h1 className="text-3xl font-bold text-fg">Login</h1>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="block font-medium text-fg">
              Email:
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-card border border-line bg-surface p-3 text-fg"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block font-medium text-fg">
              Password:
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              className="w-full rounded-card border border-line bg-surface p-3 text-fg"
              required
            />
          </div>

          <Button type="submit">Login</Button>
        </form>
      </Card>
    </section>
  )
}
