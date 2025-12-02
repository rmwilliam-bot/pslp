import React from 'react'
import { useNavigate } from 'react-router-dom'

const ApplicationsTable: React.FC = () => {
  const navigate = useNavigate()

  const rows = [
    {
      id: 'APP-PSP-002',
      type: 'PSP License',
      applicant: 'TechPay Solutions Ltd',
      status: 'RETURNED',
      updated: '2025-11-24',
      assignee: 'Mike Ross'
    },
    {
      id: 'APP-EMI-001',
      type: 'EMI License',
      applicant: 'Global Finance Corp',
      status: 'UNDER_REVIEW',
      updated: '2025-11-22',
      assignee: 'Sarah Jenkins'
    },
    {
      id: 'APP-PSP-001',
      type: 'PSP License',
      applicant: 'QuickTransfer Inc',
      status: 'LICENSED',
      updated: '2025-11-01',
      assignee: 'John Doe'
    },
    {
      id: 'APP-PROD-005',
      type: 'Product Approval',
      applicant: 'MobileMoney Ltd',
      status: 'SUBMITTED',
      updated: '2025-11-27',
      assignee: 'Unassigned'
    },
  ]

  const statusClass = (status: string) => {
    const s = status.toUpperCase()
    if (s === 'LICENSED' || s === 'APPROVED')
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
    if (s === 'RETURNED')
      return 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
    if (s === 'UNDER_REVIEW')
      return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
    if (s === 'SUBMITTED')
      return 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300'
    return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
  }

  return (
    <div className="rounded-xl border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          Applications Overview
        </p>
        <button
          onClick={() => navigate('/applications')}
          className="text-xs font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
        >
          View All Applications
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-t text-sm dark:border-slate-700">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3 text-left">Application ID</th>
              <th className="px-4 py-3 text-left">Applicant</th>
              <th className="px-4 py-3 text-left">Type</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Assignee</th>
              <th className="px-4 py-3 text-left">Last Updated</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-slate-700">
            {rows.map((r) => (
              <tr
                key={r.id}
                className="group hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-100">
                  {r.id}
                </td>
                <td className="px-4 py-3 text-slate-700 dark:text-slate-200">
                  {r.applicant}
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  {r.type}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${statusClass(
                      r.status,
                    )}`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  {r.assignee}
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                  {r.updated}
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => navigate(`/applications/${r.id}`)}
                    className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                  >
                    Review
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ApplicationsTable
