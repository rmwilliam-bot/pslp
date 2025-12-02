import React from 'react'
import { Link } from 'react-router-dom'

const RecentActivity: React.FC = () => {
  const items = [
    {
      time: '10:12 AM',
      date: 'Today',
      text: 'APP-EMI-001 moved to Under Review',
      user: 'System',
      type: 'status'
    },
    {
      time: '04:40 PM',
      date: 'Yesterday',
      text: 'Document approved: Certificate of Incorporation',
      user: 'Sarah Jenkins',
      type: 'success'
    },
    {
      time: '09:05 AM',
      date: 'Nov 25',
      text: 'APP-PSP-002 returned for corrections',
      user: 'Mike Ross',
      type: 'warning'
    },
    {
      time: '02:15 PM',
      date: 'Nov 24',
      text: 'New application submitted: APP-PROD-005',
      user: 'Applicant',
      type: 'info'
    },
  ]

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <div className="h-2 w-2 rounded-full bg-emerald-500" />
      case 'warning':
        return <div className="h-2 w-2 rounded-full bg-red-500" />
      case 'info':
        return <div className="h-2 w-2 rounded-full bg-blue-500" />
      default:
        return <div className="h-2 w-2 rounded-full bg-amber-500" />
    }
  }

  return (
    <div className="flex h-72 flex-col rounded-xl border bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Recent Activity
        </p>
        <Link to="/activity" className="text-xs font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
          View All
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto pr-2">
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="mt-1.5 flex h-full flex-col items-center">
                {getIcon(item.type)}
                {idx !== items.length - 1 && (
                  <div className="mt-1 h-full w-px bg-slate-200 dark:bg-slate-700" />
                )}
              </div>
              <div className="pb-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {item.date} • {item.time}
                </p>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {item.text}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  by {item.user}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RecentActivity
