import React from 'react'
import { useDispatch } from 'react-redux'
import { setCurrentView } from '../../store/slices/appSlice'
import { Calendar, Truck, Camera, Phone, MapPin, FileText } from 'lucide-react'

const QuickActions: React.FC = () => {
  const dispatch = useDispatch()

  const actions = [
    {
      title: 'Quick Book',
      subtitle: 'New Collection',
      icon: Calendar,
      gradient: 'from-primary-500 to-primary-600',
      action: () => dispatch(setCurrentView('booking')),
    },
    {
      title: 'Track Fleet',
      subtitle: 'Live Location',
      icon: Truck,
      gradient: 'from-blue-500 to-blue-600',
      action: () => dispatch(setCurrentView('fleet')),
    },
    {
      title: 'Scan QR',
      subtitle: 'Quick Access',
      icon: Camera,
      gradient: 'from-purple-500 to-purple-600',
      action: () => {
        // Handle QR scan
      },
    },
    {
      title: 'Emergency',
      subtitle: 'Spill Response',
      icon: Phone,
      gradient: 'from-error-500 to-error-600',
      action: () => {
        // Handle emergency call
      },
    },
  ]

  return (
    <div>
      <h3 className="text-lg font-bold text-secondary-900 mb-5">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={index}
              onClick={action.action}
              className="card p-5 hover:scale-105 active:scale-95 mobile-transition text-left touch-target"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${action.gradient} rounded-2xl flex items-center justify-center mb-4 shadow-mobile`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-bold text-secondary-900 mb-1">{action.title}</p>
                <p className="text-sm text-secondary-600 font-medium">{action.subtitle}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default QuickActions
