import React, { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'

const AdminApplicationsPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const filterStatus = searchParams.get('status')
  const [searchTerm, setSearchTerm] = useState('')

  // Mock data
  const allApplications = [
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
    { 
      id: 'APP-EMI-003', 
      type: 'EMI License', 
      applicant: 'Digital Wallet Co',
      status: 'APPROVED', 
      updated: '2025-11-20',
      assignee: 'Sarah Jenkins'
    },
  ]

  const filteredApps = allApplications.filter((app) => {
    const matchesStatus = filterStatus 
      ? app.status.toLowerCase() === filterStatus.toLowerCase() || 
        (filterStatus === 'review' && app.status === 'UNDER_REVIEW')
      : true
    
    const matchesSearch = 
      app.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.applicant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.assignee.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesStatus && matchesSearch
  })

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
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {filterStatus ? `${filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)} Applications` : 'All Applications'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Manage and review license applications.
          </p>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search applications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <button 
            onClick={() => navigate('/')}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      <div className="rounded-xl border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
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
              {filteredApps.length > 0 ? (
                filteredApps.map((r) => (
                  <tr
                    key={r.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/70"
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
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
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
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500 dark:text-slate-400">
                    No applications found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminApplicationsPage