import React from 'react'
import LicenseExpiryTable from '../components/Dashboard/LicenseExpiryTable' // << Using final table component

const LicenseExpiryPage: React.FC = () => {
  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          License Expiry Monitoring
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Overview of license validity and remaining time to expiry.
        </p>
      </div>

      {/* Main Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* In the future this can be KPIs or charts */}
        <div className="lg:col-span-3">
          <LicenseExpiryTable />
        </div>
      </div>

    </div>
  )
}

export default LicenseExpiryPage
