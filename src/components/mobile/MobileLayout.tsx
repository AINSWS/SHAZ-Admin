import React, { ReactNode } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { setCurrentView } from '../../store/slices/appSlice'
import MobileHeader from './MobileHeader'
import MobileBottomNavigation from './MobileBottomNavigation'

interface MobileLayoutProps {
  children: ReactNode
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ children }) => {
  const dispatch = useDispatch()
  const { currentView } = useSelector((state: RootState) => state.app)
  const { user } = useSelector((state: RootState) => state.auth)

  const getPageTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Dashboard'
      case 'booking':
        return 'Book Collection'
      case 'fleet':
        return 'Track Fleet'
      case 'compliance':
        return 'Compliance'
      default:
        return 'HazWaste Connect'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Mobile Header */}
      <MobileHeader 
        title={getPageTitle()}
        user={user}
        onMenuClick={() => {
          // Handle menu click - could open drawer
        }}
      />
      
      {/* Main Content */}
      <main className="flex-1 mobile-content overflow-y-auto mobile-scroll">
        <div className="mobile-container">
          {children}
        </div>
      </main>
      
      {/* Bottom Navigation */}
      <MobileBottomNavigation 
        currentView={currentView}
        onViewChange={(view) => dispatch(setCurrentView(view))}
      />
    </div>
  )
}

export default MobileLayout
