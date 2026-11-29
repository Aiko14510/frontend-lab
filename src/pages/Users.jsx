
import { useEffect, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'

const users = [
  { id: 1, name: 'Aastha', email: 'aastha@example.com' },
  { id: 2, name: 'Alex', email: 'alex@example.com' },
  { id: 3, name: 'Sam', email: 'sam@example.com' },
]

export default function Users() {
  const [search, setSearch] = useLocalStorage('users-search', '')
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth)

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-fg">Users</h1>

      <p className="text-muted">Viewport width: {width}px</p>

      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md rounded-card border border-line bg-surface p-3 text-fg"
        />

        <Button variant="ghost" onClick={() => setSearch('')}>
          Clear search
        </Button>
      </div>

      {filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUsers.map((user) => (
            <Card key={user.id}>
              <h2 className="text-xl font-semibold text-fg">
                {user.name}
              </h2>
              <p className="mt-2 text-muted">{user.email}</p>
            </Card>
          ))}
        </div>
      ) : (
        <p className="text-muted">No users found.</p>
      )}
    </section>
  )
}
