
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Layout() {
  const { theme, toggle } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <header className="border-b border-line bg-surface">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
          <span className="mr-auto text-lg font-semibold text-fg">
            frontend-lab
          </span>

          <NavLink
            to="/"
            className="text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-primary"
          >
            Home
          </NavLink>

          <NavLink
            to="/users"
            onMouseEnter={() => import('../pages/Users.jsx')}
            className="text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-primary"
          >
            Users
          </NavLink>

          <NavLink
            to="/login"
            className="text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-primary"
          >
            Login
          </NavLink>

          <NavLink
            to="/profile"
            className="text-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-primary"
          >
            Profile
          </NavLink>

          <button
            onClick={toggle}
            className="rounded-card bg-primary px-3 py-2 text-primary-contrast"
          >
            Switch to {theme === 'light' ? 'dark' : 'light'} mode
          </button>

          {user && (
            <button
              onClick={handleLogout}
              className="rounded-card border border-line px-3 py-2 text-fg"
            >
              Logout
            </button>
          )}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl p-4 md:p-8">
        <Outlet />
      </main>
    </>
  )
}
