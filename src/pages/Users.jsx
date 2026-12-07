
import { useEffect, useState } from 'react'
import {
  useCreateUser,
  useUsers,
} from '../hooks/useUsers.js'
import { useUiStore } from '../store/ui.js'
import { Button } from '../components/ui/Button.jsx'
import { Card } from '../components/ui/Card.jsx'

export default function Users() {
  const [width, setWidth] = useState(window.innerWidth)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  // Zustand UI state
  const view = useUiStore((s) => s.view)
  const search = useUiStore((s) => s.search)
  const setView = useUiStore((s) => s.setView)
  const setSearch = useUiStore((s) => s.setSearch)

  // TanStack Query server state
  const {
    data: users = [],
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useUsers()

  const createUserMutation = useCreateUser()

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth)

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  )

  function handleSubmit(event) {
    event.preventDefault()

    createUserMutation.mutate(
      { name, email },
      {
        onSuccess: () => {
          setName('')
          setEmail('')
        },
      },
    )
  }

  // Reserved space and skeleton placeholders
  if (isPending) {
    return (
      <section
        className="min-h-[500px] space-y-6"
        aria-busy="true"
      >
        <h1 className="text-3xl font-bold text-fg">Users</h1>

        <p role="status" className="text-muted">
          Loading users…
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="min-h-32 animate-pulse rounded-card border border-line bg-surface"
            />
          ))}
        </div>
      </section>
    )
  }

  if (isError) {
    return (
      <p role="alert">
        Failed: {error.message}{' '}
        <Button onClick={refetch}>Retry</Button>
      </p>
    )
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-fg">Users</h1>

      <p className="text-muted">Viewport width: {width}px</p>

      {/* Add User Form */}
      <Card>
        <h2 className="text-xl font-semibold text-fg">Add user</h2>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-card border border-line bg-surface p-3 text-fg"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-card border border-line bg-surface p-3 text-fg"
          />

          <Button
            type="submit"
            disabled={createUserMutation.isPending}
          >
            {createUserMutation.isPending ? 'Adding…' : 'Add user'}
          </Button>

          {createUserMutation.isError && (
            <p role="alert" className="text-muted">
              Failed to add user: {createUserMutation.error.message}
            </p>
          )}
        </form>
      </Card>

      {/* Search and View Toggle */}
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md rounded-card border border-line bg-surface p-3 text-fg"
        />

        <Button
          variant={view === 'grid' ? 'primary' : 'ghost'}
          onClick={() => setView('grid')}
        >
          Grid
        </Button>

        <Button
          variant={view === 'list' ? 'primary' : 'ghost'}
          onClick={() => setView('list')}
        >
          List
        </Button>
      </div>

      {isFetching && !isPending && (
        <small className="text-muted">Refreshing…</small>
      )}

      {/* Users Display */}
      {filteredUsers.length > 0 ? (
        <div
          className={
            view === 'grid'
              ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
              : 'flex flex-col gap-3'
          }
        >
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
