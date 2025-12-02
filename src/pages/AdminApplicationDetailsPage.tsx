import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const AdminApplicationDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'history'>('overview')

  // Mock data
  const application = {
    id: id,
    applicant: 'TechPay Solutions Ltd',
    type: 'PSP License',
    status: 'UNDER_REVIEW',
    submittedDate: '2025-11-15',
    assignee: 'Mike Ross',
    riskScore: 'Low',
    documents: [
      { name: 'Certificate of Incorporation', status: 'Approved', date: '2025-11-15' },
      { name: 'Business Plan', status: 'Pending Review', date: '2025-11-15' },
      { name: 'Financial Statements', status: 'Pending Review', date: '2025-11-15' },
      { name: 'AML/CFT Policy', status: 'Approved', date: '2025-11-16' },
    ],
    history: [
      { date: '2025-11-22 14:30', user: 'Mike Ross', action: 'Changed status to Under Review', note: 'Initial screening passed.' },
      { date: '2025-11-20 09:15', user: 'System', action: 'Application Submitted', note: 'All mandatory fields completed.' },
    ]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {application.applicant}
            </h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
              {application.status}
            </span>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            Application ID: <span className="font-mono text-slate-700 dark:text-slate-300">{id}</span> • {application.type}
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => navigate(-1)}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Back
          </button>
          <button className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700">
            Approve Application
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-700">
        <nav className="-mb-px flex space-x-8">
          {['overview', 'documents', 'history'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`
                whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium
                ${activeTab === tab
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400'
                  : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300'}
              `}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'overview' && (
            <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                Application Details
              </h3>
              <dl className="grid gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Applicant Name</dt>
                  <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{application.applicant}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">License Type</dt>
                  <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{application.type}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Submission Date</dt>
                  <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{application.submittedDate}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Assigned Reviewer</dt>
                  <dd className="mt-1 text-sm text-slate-900 dark:text-slate-100">{application.assignee}</dd>
                </div>
              </dl>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="rounded-xl border bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Document Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Status</th>
                    <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-900">
                  {application.documents.map((doc, idx) => (
                    <tr key={idx}>
                      <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900 dark:text-slate-100">{doc.name}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{doc.date}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-sm">
                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${
                          doc.status === 'Approved' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' 
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300'
                        }`}>
                          {doc.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                        <button className="text-emerald-600 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
              <div className="flow-root">
                <ul className="-mb-8">
                  {application.history.map((event, eventIdx) => (
                    <li key={eventIdx}>
                      <div className="relative pb-8">
                        {eventIdx !== application.history.length - 1 ? (
                          <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-slate-200 dark:bg-slate-700" aria-hidden="true" />
                        ) : null}
                        <div className="relative flex space-x-3">
                          <div>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 ring-8 ring-white dark:bg-slate-800 dark:ring-slate-900">
                              <svg className="h-5 w-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </span>
                          </div>
                          <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                            <div>
                              <p className="text-sm text-slate-500 dark:text-slate-400">
                                {event.action} <span className="font-medium text-slate-900 dark:text-slate-100">by {event.user}</span>
                              </p>
                              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{event.note}</p>
                            </div>
                            <div className="whitespace-nowrap text-right text-sm text-slate-500 dark:text-slate-400">
                              <time dateTime={event.date}>{event.date}</time>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
          <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                Request More Info
              </button>
              <button className="w-full rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700">
                Flag for Review
              </button>
              <button className="w-full rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-700">
                Reject Application
              </button>
            </div>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h3 className="mb-4 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Risk Assessment
            </h3>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500 dark:text-slate-400">Risk Score</span>
              <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/40 dark:text-green-300">
                {application.riskScore}
              </span>
            </div>
            <div className="mt-4 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700">
              <div className="h-2 w-1/4 rounded-full bg-green-500"></div>
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Automated risk check passed. No sanctions found.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminApplicationDetailsPage