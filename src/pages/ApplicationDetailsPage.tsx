import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const ApplicationDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  // Mock data lookup
  const application = {
    id: id,
    type: id?.includes('EMI') ? 'EMI License' : 'Product Approval',
    details: id?.includes('EMI') ? 'Electronic Money Issuer License Application' : 'Mobile Wallet Service',
    status: 'UNDER_REVIEW',
    submittedDate: '2025-11-15',
    lastUpdated: '2025-11-22',
    reviewer: 'John Doe (Senior Analyst)',
    comments: [
      {
        date: '2025-11-20',
        user: 'System',
        text: 'Application submitted successfully.',
      },
      {
        date: '2025-11-22',
        user: 'Reviewer',
        text: 'Initial review started. Pending compliance check.',
      },
    ],
    documents: [
      { name: 'Business Plan.pdf', status: 'Verified' },
      { name: 'Financial Projections.xlsx', status: 'Pending Review' },
      { name: 'IT Security Policy.pdf', status: 'Verified' },
    ]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Application Details
            </h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
              {application.status}
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            ID: <span className="font-mono text-slate-700 dark:text-slate-300">{id}</span>
          </p>
        </div>
        <button 
          onClick={() => navigate(-1)}
          className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          &larr; Back
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Info */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Application Information
            </h3>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Application Type</dt>
                <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{application.type}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Description</dt>
                <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{application.details}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Submitted Date</dt>
                <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{application.submittedDate}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Last Updated</dt>
                <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{application.lastUpdated}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Submitted Documents
            </h3>
            <ul className="divide-y dark:divide-slate-700">
              {application.documents.map((doc, idx) => (
                <li key={idx} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{doc.name}</span>
                  </div>
                  <span className="text-xs text-slate-500 dark:text-slate-400">{doc.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sidebar / Timeline */}
        <div className="space-y-6">
          <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
              Activity Timeline
            </h3>
            <div className="space-y-6 border-l-2 border-slate-100 pl-4 dark:border-slate-800">
              {application.comments.map((comment, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{comment.date}</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{comment.user}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{comment.text}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
             <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">Need Help?</h3>
             <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
               Contact the licensing department if you have questions about your application status.
             </p>
             <button className="w-full rounded-md bg-slate-100 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
               Contact Support
             </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ApplicationDetailsPage