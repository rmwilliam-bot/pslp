import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard,
  FileText,
  User,
  Briefcase,
  PlusCircle,
  FileStack,
} from 'lucide-react'

const Sidebar: React.FC = () => {
  const { user } = useAuth()

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'flex items-center gap-3 w-full rounded-md px-3 py-2 text-left text-sm font-medium transition-colors',
      isActive
        ? 'bg-emerald-600 text-white'
        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
    ].join(' ')

  return (
    <aside className="hidden w-64 flex-col border-r bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900 md:flex">
      <div className="flex h-16 items-center border-b px-6 dark:border-slate-700">
        <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400">
          PSLP Admin
        </span>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Admin Area
        </div>
        <NavLink to="/" end className={navLinkClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>
        <NavLink to="/applications" className={navLinkClass}>
          <FileText size={18} />
          Applications
        </NavLink>

        <NavLink to="/license-expiry" className={navLinkClass}>
          <FileText size={18} />
          Application Status
        </NavLink>

        <NavLink to="/application-progress" className={navLinkClass}>
          <FileText size={18} />
          Application Progress
        </NavLink>

        <NavLink to="/active-license-products" className={navLinkClass}>
          <FileText size={18} />
          Active License Products
        </NavLink>
        <NavLink to="/task-review" className={navLinkClass}>
          <FileText size={18} />
          Task Review
        </NavLink>

        
        <div className="mb-2 mt-6 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Applicant Area
        </div>
        <NavLink to="/applicant" end className={navLinkClass}>
          <User size={18} />
          My Dashboard
        </NavLink>
        <NavLink to="/applicant/applications" className={navLinkClass}>
          <Briefcase size={18} />
          My Applications
        </NavLink>
        <NavLink to="/applicant/instruments" className={navLinkClass}>
          <FileStack size={18} />
          My Instruments
        </NavLink>
        <NavLink to="/applicant/apply" className={navLinkClass}>
          <PlusCircle size={18} />
          New Application
        </NavLink>
      </nav>

      <div className="border-t p-3 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
        <p className="font-medium text-slate-700 dark:text-slate-200">
          {user?.name || 'Guest'}
        </p>
        <p>{user?.role ? user.role.toUpperCase() : 'Not authenticated'}</p>
      </div>
    </aside>
  )
}

export default Sidebar
