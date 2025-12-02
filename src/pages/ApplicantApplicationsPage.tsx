import React from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'

const ApplicantApplicationsPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const filterStatus = searchParams.get('status')

  // Mock data - in a real app, this would come from an API, filtered by the status
  const allApplications = [
    {
      id: 'APP-EMI-001',
      type: 'EMI License',
      details: 'Electronic Money Issuer License Application',
      status: 'UNDER_REVIEW',
      updated: '2025-11-22',
    },
    {
      id: 'APP-PROD-001',
      type: 'Product Approval',
      details: 'Mobile Wallet Service',
      status: 'APPROVED',
      updated: '2025-11-25',
    },
    {
      id: 'APP-PROD-002',
      type: 'Product Approval',
      details: 'International Remittance Feature',
      status: 'RETURNED',
      updated: '2025-11-24',
    },
    {
      id: 'APP-PROD-003',
      type: 'Product Approval',
      details: 'Merchant Payment Gateway',
      status: 'UNDER_REVIEW',
      updated: '2025-11-26',
    },
  ]

  const filteredApps = filterStatus
    ? allApplications.filter(
        (app) => app.status.toLowerCase() === filterStatus.toLowerCase() || 
                 (filterStatus === 'review' && app.status === 'UNDER_REVIEW')
      )
    : allApplications

  const statusClass = (status: string) => {
    const s = status.toUpperCase()
    if (s === 'LICENSED' || s === 'APPROVED')
      return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
    if (s === 'RETURNED')
      return 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
    if (s === 'UNDER_REVIEW')
      return 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
    return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {filterStatus ? `${filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)} Applications` : 'All Applications'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Manage and track your license and product applications.
          </p>
        </div>
        <button 
          onClick={() => navigate('/applicant')}
          className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          &larr; Back to Dashboard
        </button>
      </div>

      <div className="rounded-xl border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="min-w-full border-t text-sm dark:border-slate-700">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-300">
              <tr>
                <th className="px-4 py-3 text-left">Application ID</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Details</th>
                <th className="px-4 py-3 text-left">Status</th>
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
                      {r.type}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                      {r.details}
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
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {r.updated}
                    </td>
                    <td className="px-4 py-3">
                      <button 
                        onClick={() => navigate(`/applicant/applications/${r.id}`)}
                        className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500 dark:text-slate-400">
                    No applications found matching this filter.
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

export default ApplicantApplicationsPage