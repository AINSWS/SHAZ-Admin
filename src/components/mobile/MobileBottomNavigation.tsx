import React from 'react'
import { Home, Calendar, Truck, FileText, Plus } from 'lucide-react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'

interface MobileBottomNavigationProps {
  currentView: 'dashboard' | 'booking' | 'fleet' | 'compliance'
  onViewChange: (view: 'dashboard' | 'booking' | 'fleet' | 'compliance') => void
}

const MobileBottomNavigation: React.FC<MobileBottomNavigationProps> = ({
  currentView,
  onViewChange
}) => {
  const { user } = useSelector((state: RootState) => state.auth)
  
  const navItems = [
    {
      id: 'dashboard' as const,
      label: 'Home',
      icon: Home,
    },
    {
      id: 'booking' as const,
      label: 'Book',
      icon: Calendar,
    },
    {
      id: 'fleet' as const,
      label: 'Track',
      icon: Truck,
    },
    {
      id: 'compliance' as const,
      label: 'Docs',
      icon: FileText,
    },
  ]

  return (
    <nav className="mobile-nav sticky bottom-0 z-50 px-5 py-3">
      <div className="flex items-center justify-around relative">
        {navItems.map((item, index) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                flex flex-col items-center justify-center py-2 px-4 rounded-2xl mobile-transition
                touch-target min-w-[64px] relative
                ${isActive 
                  ? 'text-primary-600 bg-primary-50 shadow-mobile' 
                  : 'text-secondary-500 hover:text-secondary-700 hover:bg-secondary-50'
                }
              `}
              aria-label={item.label}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
              <span className={`text-xs mt-1 font-semibold ${isActive ? 'text-primary-600' : 'text-secondary-500'}`}>
                {item.label}
              </span>
              
              {isActive && (
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary-600 rounded-full"></div>
              )}
            </button>
          )
        })}
        
        {/* Floating Action Button */}
        <button
          onClick={() => onViewChange('booking')}
          className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white rounded-2xl w-14 h-14 flex items-center justify-center shadow-mobile-xl hover:shadow-mobile-xl mobile-transition active:scale-95"
          aria-label="Quick booking"
        >
          <Plus className="w-7 h-7" />
        </button>
      </div>
    </nav>
  )
}

export default MobileBottomNavigation
