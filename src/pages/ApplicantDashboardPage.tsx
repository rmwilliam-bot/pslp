import React from 'react'
import ApplicantStatCards from '../components/Applicant/ApplicantStatCards'
import ApplicantApplicationsChart from '../components/Applicant/ApplicantApplicationsChart'
import ApplicantNotifications from '../components/Applicant/ApplicantNotifications'
import ApplicantApplicationsTable from '../components/Applicant/ApplicantApplicationsTable'

const ApplicantDashboardPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <ApplicantStatCards />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ApplicantApplicationsChart />
        </div>
        <ApplicantNotifications />
      </div>

      <ApplicantApplicationsTable />
    </div>
  )
}

export default ApplicantDashboardPage
