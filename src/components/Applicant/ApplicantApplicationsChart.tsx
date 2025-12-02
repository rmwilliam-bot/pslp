import React from 'react'

const ApplicantApplicationsChart: React.FC = () => {
  const data = [
    { label: 'Oct', submitted: 1 },
    { label: 'Nov', submitted: 2 },
    { label: 'Dec', submitted: 0 },
  ]

  return (
    <div className="h-72 rounded-xl border bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          My Applications Timeline
        </p>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Sample data
        </span>
      </div>

      <div className="flex h-full items-end gap-4 rounded-md bg-slate-50 p-4 dark:bg-slate-800">
        {data.map((item) => (
          <div key={item.label} className="flex flex-1 flex-col items-center">
            <div
              className="w-10 rounded-t-md bg-emerald-600 dark:bg-emerald-400"
              style={{ height: `${30 + item.submitted * 20}%` }}
            />
            <span className="mt-2 text-xs text-slate-600 dark:text-slate-300">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ApplicantApplicationsChart
