import React from 'react'
import { useNavigate } from 'react-router-dom'

const ApplicantInstrumentsPage: React.FC = () => {
  const navigate = useNavigate()

  const instruments = [
    {
      id: 'INST-001',
      name: 'Mobile Wallet',
      type: 'E-Money',
      approvalDate: '2024-01-15',
      status: 'ACTIVE',
    },
    {
      id: 'INST-002',
      name: 'QR Payment',
      type: 'Payment Instrument',
      approvalDate: '2024-03-10',
      status: 'ACTIVE',
    },
    {
      id: 'INST-003',
      name: 'Virtual Card',
      type: 'Card Scheme',
      approvalDate: '2024-06-22',
      status: 'ACTIVE',
    },
    {
      id: 'INST-004',
      name: 'Bill Pay API',
      type: 'API Service',
      approvalDate: '2024-08-05',
      status: 'SUSPENDED',
    },
    {
      id: 'INST-005',
      name: 'Agent Network',
      type: 'Channel',
      approvalDate: '2024-09-01',
      status: 'ACTIVE',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Approved Instruments
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            List of all payment instruments and products currently approved for your license.
          </p>
        </div>
        <button 
          onClick={() => navigate('/applicant')}
          className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          &larr; Back to Dashboard
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {instruments.map((inst) => (
          <div
            key={inst.id}
            className="rounded-xl border bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {inst.type}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {inst.name}
                </h3>
              </div>
              <span
                className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${
                  inst.status === 'ACTIVE'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                    : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                }`}
              >
                {inst.status}
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-slate-500 dark:text-slate-400">Approved: {inst.approvalDate}</span>
              <span className="font-mono text-xs text-slate-400">{inst.id}</span>
            </div>
            <div className="mt-4 border-t pt-4 dark:border-slate-700">
              <button className="w-full rounded-md border border-slate-200 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                View Configuration
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ApplicantInstrumentsPage