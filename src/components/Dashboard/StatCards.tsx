import React from 'react'
import { useNavigate } from 'react-router-dom'

const StatCards: React.FC = () => {
  const navigate = useNavigate()

  const stats = [
    {
      label: 'Total Applications',
      value: 120,
      trend: '+12% from last month',
      trendUp: true,
      icon: (
        <svg className="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      link: '/applications'
    },
    {
      label: 'Under Review',
      value: 28,
      trend: '+5 new today',
      trendUp: true,
      icon: (
        <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      link: '/applications?status=review'
    },
    {
      label: 'Returned',
      value: 12,
      trend: '-2% from last week',
      trendUp: false,
      icon: (
        <svg className="h-5 w-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
        </svg>
      ),
      link: '/applications?status=returned'
    },
    {
      label: 'Approved / Licensed',
      value: 85,
      trend: '+8% from last month',
      trendUp: true,
      icon: (
        <svg className="h-5 w-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      link: '/applications?status=approved'
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          onClick={() => navigate(s.link)}
          className="cursor-pointer rounded-xl border bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {s.label}
              </p>
              <p className="mt-2 text-3xl font-bold text-slate-800 dark:text-slate-100">
                {s.value}
              </p>
            </div>
            <div className="rounded-full bg-slate-50 p-3 dark:bg-slate-800">
              {s.icon}
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs">
            <span className={`font-medium ${s.trendUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {s.trend}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default StatCards
