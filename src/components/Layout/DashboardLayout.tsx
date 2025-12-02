import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import { ThemeProvider } from '../../context/ThemeContext'

const DashboardLayout: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <TopBar />
          <main className="flex-1 p-2 md:p-4">
            <Outlet />
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default DashboardLayout
