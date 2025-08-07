import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import { useGetBookingsQuery, useGetBookingHistoryQuery } from '../../store/api/bookingApi'
import DashboardStats from './DashboardStats'
import QuickActions from './QuickActions'
import RecentBookings from './RecentBookings'
import ComplianceAlerts from './ComplianceAlerts'
import PullToRefresh from '../mobile/PullToRefresh'

const Dashboard: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth)
  const { isOnline } = useSelector((state: RootState) => state.app)
  
  const { data: bookingsData, isLoading: bookingsLoading, refetch: refetchBookings } = useGetBookingsQuery({ 
    page: 1, 
    limit: 5 
  })
  
  const { data: historyData, isLoading: historyLoading } = useGetBookingHistoryQuery({ 
    months: 3 
  })

  const handleRefresh = async () => {
    await refetchBookings()
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good Morning'
    if (hour < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <PullToRefresh onRefresh={handleRefresh}>
      <div className="space-y-8 pb-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-6 text-white shadow-mobile-lg">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-1">
                {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
              </h2>
              <p className="text-primary-100 text-sm mb-3">
                {user?.companyName}
              </p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-success-400' : 'bg-error-400'} animate-pulse`}></div>
                  <span className="text-xs text-primary-100 font-medium">
                    {isOnline ? 'Online' : 'Offline'}
                  </span>
                </div>
                <div className="text-xs text-primary-100 font-medium">
                  {new Date().toLocaleDateString('en-IN', { 
                    weekday: 'short', 
                    day: 'numeric', 
                    month: 'short' 
                  })}
                </div>
              </div>
            </div>
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Dashboard Stats */}
        <DashboardStats 
          historyData={historyData}
          loading={historyLoading}
        />

        {/* Quick Actions */}
        <QuickActions />

        {/* Compliance Alerts */}
        <ComplianceAlerts />

        {/* Recent Bookings */}
        <RecentBookings 
          bookings={bookingsData?.bookings || []}
          loading={bookingsLoading}
        />
      </div>
    </PullToRefresh>
  )
}

export default Dashboard
