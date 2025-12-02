import React from 'react'
import StatCards from '../components/Dashboard/StatCards'
import ApplicationsChart from '../components/Dashboard/ApplicationsChart'
import RecentActivity from '../components/Dashboard/RecentActivity'
import ApplicationsTable from '../components/Dashboard/ApplicationsTable'

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <StatCards />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ApplicationsChart />
        </div>
        <RecentActivity />
      </div>
      <ApplicationsTable />
    </div>
  )
}

export default DashboardPage
