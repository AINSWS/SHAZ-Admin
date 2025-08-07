import React from 'react'
import { TrendingUp, Package, CheckCircle, Clock } from 'lucide-react'

interface DashboardStatsProps {
  historyData: any
  loading: boolean
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ historyData, loading }) => {
  const stats = [
    {
      title: 'Total Bookings',
      value: historyData?.totalBookings || 0,
      change: '+12%',
      changeType: 'positive' as const,
      icon: Package,
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Completed',
      value: historyData?.completedBookings || 0,
      change: '+8%',
      changeType: 'positive' as const,
      icon: CheckCircle,
      gradient: 'from-success-500 to-success-600',
    },
    {
      title: 'Waste Collected',
      value: `${historyData?.totalWasteCollected || 0}kg`,
      change: '+15%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      gradient: 'from-primary-500 to-primary-600',
    },
    {
      title: 'Pending',
      value: (historyData?.totalBookings || 0) - (historyData?.completedBookings || 0),
      change: '-5%',
      changeType: 'negative' as const,
      icon: Clock,
      gradient: 'from-warning-500 to-warning-600',
    },
  ]

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="card p-5 skeleton h-28"></div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-1">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div key={index} className="card p-5 hover:scale-105 mobile-transition">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 bg-gradient-to-r ${stat.gradient} rounded-2xl flex items-center justify-center shadow-mobile`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                stat.changeType === 'positive' 
                  ? 'text-success-700 bg-success-100' 
                  : 'text-error-700 bg-error-100'
              }`}>
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-900 mb-1">{stat.value}</p>
              <p className="text-sm text-secondary-600 font-medium">{stat.title}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default DashboardStats
