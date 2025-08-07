import React from 'react'
import { AlertTriangle, FileText, Calendar, CheckCircle } from 'lucide-react'

const ComplianceAlerts: React.FC = () => {
  // Mock compliance data - in real app this would come from API
  const alerts = [
    {
      id: '1',
      type: 'deadline',
      title: 'Annual Return Due',
      message: 'Submit your annual hazardous waste return by March 31st',
      daysLeft: 15,
      priority: 'high',
      icon: Calendar,
    },
    {
      id: '2',
      type: 'manifest',
      title: 'Pending Manifests',
      message: '3 manifests require your digital signature',
      count: 3,
      priority: 'medium',
      icon: FileText,
    },
    {
      id: '3',
      type: 'certificate',
      title: 'Certificate Renewal',
      message: 'Authorization certificate expires in 45 days',
      daysLeft: 45,
      priority: 'low',
      icon: CheckCircle,
    },
  ]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-red-200 bg-red-50'
      case 'medium':
        return 'border-yellow-200 bg-yellow-50'
      case 'low':
        return 'border-blue-200 bg-blue-50'
      default:
        return 'border-gray-200 bg-gray-50'
    }
  }

  const getIconColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600'
      case 'medium':
        return 'text-yellow-600'
      case 'low':
        return 'text-blue-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Compliance Alerts</h3>
        <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
          {alerts.filter(a => a.priority === 'high').length} urgent
        </span>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const Icon = alert.icon
          return (
            <div
              key={alert.id}
              className={`rounded-xl p-4 border ${getPriorityColor(alert.priority)} mobile-transition hover:shadow-sm`}
            >
              <div className="flex items-start space-x-3">
                <div className={`flex-shrink-0 ${getIconColor(alert.priority)}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-gray-900 truncate">
                      {alert.title}
                    </h4>
                    {alert.daysLeft && (
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        alert.daysLeft <= 30 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {alert.daysLeft} days
                      </span>
                    )}
                    {alert.count && (
                      <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2 py-1 rounded-full">
                        {alert.count}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-gray-700">{alert.message}</p>
                  
                  <button className="mt-2 text-xs font-medium text-primary-600 hover:text-primary-700">
                    Take Action →
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ComplianceAlerts
