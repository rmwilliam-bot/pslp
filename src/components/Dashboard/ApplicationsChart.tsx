import React from 'react'

const ApplicationsChart: React.FC = () => {
  const bars = [
    {
      label: 'Submitted',
      height: 55,
      value: 55,
      color: 'bg-blue-500 dark:bg-blue-400',
      hoverColor: 'hover:bg-blue-600 dark:hover:bg-blue-300'
    },
    {
      label: 'Under Review',
      height: 80,
      value: 80,
      color: 'bg-amber-500 dark:bg-amber-400',
      hoverColor: 'hover:bg-amber-600 dark:hover:bg-amber-300'
    },
    {
      label: 'Returned',
      height: 45,
      value: 45,
      color: 'bg-red-500 dark:bg-red-400',
      hoverColor: 'hover:bg-red-600 dark:hover:bg-red-300'
    },
    {
      label: 'Approved',
      height: 95,
      value: 95,
      color: 'bg-emerald-500 dark:bg-emerald-400',
      hoverColor: 'hover:bg-emerald-600 dark:hover:bg-emerald-300'
    },
  ]

  return (
    <div className="h-72 rounded-xl border bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Applications by Status (Last 30 Days)
        </p>
        <span className="text-xs text-slate-500 dark:text-slate-400">Sample data</span>
      </div>
      <div className="flex h-full items-end gap-4 rounded-md bg-slate-50 p-4 dark:bg-slate-800">
        {bars.map((bar) => (
          <div key={bar.label} className="group relative flex flex-1 flex-col items-center justify-end h-full">
            <div
              className={`relative w-full max-w-[60px] rounded-t-md transition-all ${bar.color} ${bar.hoverColor}`}
              style={{ height: `${bar.height}%` }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-slate-700 dark:text-slate-200">
                {bar.value}
              </div>
            </div>
            <span className="mt-3 text-xs font-medium text-slate-600 dark:text-slate-300">
              {bar.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ApplicationsChart
