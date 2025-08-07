import React from 'react'
import { Users, Truck, Calendar, FileText, TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const DashboardMetrics: React.FC = () => {
  // Mock data - in real app this would come from API
  const metrics = [
    {
      title: 'Total Users',
      value: '2,847',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: Users,
      description: 'Active waste generators',
    },
    {
      title: 'Active Vehicles',
      value: '156',
      change: '+3.2%',
      changeType: 'positive' as const,
      icon: Truck,
      description: 'Fleet on road',
    },
    {
      title: 'Today\'s Bookings',
      value: '89',
      change: '-5.1%',
      changeType: 'negative' as const,
      icon: Calendar,
      description: 'Scheduled collections',
    },
    {
      title: 'Pending Manifests',
      value: '23',
      change: '+8.7%',
      changeType: 'negative' as const,
      icon: FileText,
      description: 'Awaiting signatures',
    },
    {
      title: 'Compliance Rate',
      value: '98.5%',
      change: '+0.3%',
      changeType: 'positive' as const,
      icon: CheckCircle,
      description: 'CPCB compliance',
    },
    {
      title: 'Emergency Alerts',
      value: '2',
      change: '-50%',
      changeType: 'positive' as const,
      icon: AlertTriangle,
      description: 'Active incidents',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        const isPositive = metric.changeType === 'positive'
        
        return (
          <Card key={index} className="metric-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center space-x-2 mt-2">
                <div className={`flex items-center space-x-1 text-sm ${
                  isPositive ? 'text-success-600' : 'text-destructive'
                }`}>
                  {isPositive ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  <span className="font-medium">{metric.change}</span>
                </div>
                <span className="text-xs text-muted-foreground">vs last month</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {metric.description}
              </p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

export default DashboardMetrics
