import React from 'react'
import { useNavigate } from 'react-router-dom'

const ApplicantStatCards: React.FC = () => {
  const navigate = useNavigate()

  // mock data – “my” applications only
  const stats = [
    { label: 'My Applications', value: 3, link: '/applicant/applications' },
    { label: 'Under Review', value: 1, link: '/applicant/applications?status=review' },
    { label: 'Returned for Corrections', value: 1, link: '/applicant/applications?status=returned' },
    { label: 'Approved / Licensed', value: 1, link: '/applicant/applications?status=approved' },
    { label: 'Approved Instruments', value: 5, link: '/applicant/instruments' },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {stats.map((s) => (
        <div
          key={s.label}
          onClick={() => navigate(s.link)}
          className="cursor-pointer rounded-xl border bg-white p-4 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {s.label}
          </p>
          <p className="mt-3 text-2xl font-semibold text-slate-800 dark:text-slate-100">
            {s.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export default ApplicantStatCards
