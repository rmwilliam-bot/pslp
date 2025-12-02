import React from 'react'

const ApplicantNotifications: React.FC = () => {
  const items = [
    {
      title: 'Application returned: APP-PSP-002',
      text: 'Please correct ICT security section and resubmit.',
    },
    {
      title: 'Status update: APP-EMI-001',
      text: 'Your EMI application is now Under Review.',
    },
  ]

  return (
    <div className="h-72 rounded-xl border bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <p className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
        Notifications
      </p>
      <div className="space-y-3 text-xs text-slate-700 dark:text-slate-200">
        {items.map((item, idx) => (
          <div key={idx} className="border-b pb-2 last:border-b-0 last:pb-0 dark:border-slate-700">
            <p className="font-semibold text-slate-800 dark:text-slate-100">
              {item.title}
            </p>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ApplicantNotifications
