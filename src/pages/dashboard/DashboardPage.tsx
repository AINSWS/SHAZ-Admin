import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import DashboardMetrics from '../../components/dashboard/DashboardMetrics'
import RecentActivity from '../../components/dashboard/RecentActivity'
import SystemHealth from '../../components/dashboard/SystemHealth'
import QuickActions from '../../components/dashboard/QuickActions'
import AlertsPanel from '../../components/dashboard/AlertsPanel'

const DashboardPage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth)

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            {getGreeting()}, {user?.name}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with HazWaste Connect today.
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Metrics Overview */}
      <DashboardMetrics />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>

        {/* Alerts and System Health */}
        <div className="space-y-6">
          <AlertsPanel />
          <SystemHealth />
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
