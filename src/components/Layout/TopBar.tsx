import React from 'react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

const TopBar: React.FC = () => {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center gap-2">
        <h1 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-100">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="rounded-full border px-3 py-1 text-xs text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
        {user && (
          <>
            <div className="hidden text-xs text-slate-500 dark:text-slate-300 md:block">
              <p className="font-medium text-slate-700 dark:text-slate-100">{user.name}</p>
              <p>{user.role.toUpperCase()}</p>
            </div>
            <button
              onClick={logout}
              className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  )
}

export default TopBar
