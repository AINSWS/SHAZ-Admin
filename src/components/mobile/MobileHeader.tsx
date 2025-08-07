import React from 'react'
import { Menu, Bell, Wifi, WifiOff, ArrowLeft } from 'lucide-react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'

interface MobileHeaderProps {
  title: string
  user: any
  onMenuClick: () => void
  showBack?: boolean
  onBackClick?: () => void
}

const MobileHeader: React.FC<MobileHeaderProps> = ({
  title,
  user,
  onMenuClick,
  showBack = false,
  onBackClick
}) => {
  const { isOnline, notifications } = useSelector((state: RootState) => state.app)
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <header className="mobile-header sticky top-0 z-50 px-5 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {showBack ? (
          <button
            onClick={onBackClick}
            className="touch-target flex items-center justify-center rounded-2xl hover:bg-secondary-100 active:bg-secondary-200 mobile-transition p-2"
            aria-label="Go back"
          >
            <ArrowLeft className="w-6 h-6 text-secondary-700" />
          </button>
        ) : (
          <button
            onClick={onMenuClick}
            className="touch-target flex items-center justify-center rounded-2xl hover:bg-secondary-100 active:bg-secondary-200 mobile-transition p-2"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-secondary-700" />
          </button>
        )}
        
        <div className="flex flex-col min-w-0">
          <h1 className="text-lg font-bold text-secondary-900 truncate max-w-[180px]">
            {title}
          </h1>
          {user && (
            <p className="text-sm text-secondary-500 truncate max-w-[180px] -mt-0.5">
              {user.companyName}
            </p>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-2">
        {/* Network Status */}
        <div className="flex items-center">
          {isOnline ? (
            <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
          ) : (
            <div className="w-2 h-2 bg-error-500 rounded-full"></div>
          )}
        </div>

        {/* Notifications */}
        <button
          className="touch-target relative flex items-center justify-center rounded-2xl hover:bg-secondary-100 active:bg-secondary-200 mobile-transition p-2"
          aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
        >
          <Bell className="w-6 h-6 text-secondary-700" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-error-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-lg">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        {/* User Avatar */}
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-mobile">
          <span className="text-white text-sm font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </span>
        </div>
      </div>
    </header>
  )
}

export default MobileHeader
