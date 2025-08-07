import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'
import { WifiOff, RefreshCw } from 'lucide-react'

const OfflineIndicator: React.FC = () => {
  const { isOnline } = useSelector((state: RootState) => state.app)

  if (isOnline) return null

  return (
    <div className="offline-indicator animate-slide-down">
      <div className="flex items-center justify-center space-x-2">
        <WifiOff className="w-4 h-4" />
        <span className="font-medium">You're offline</span>
        <RefreshCw className="w-4 h-4 animate-spin" />
      </div>
      <p className="text-xs mt-1 opacity-90">
        Some features may be limited. Changes will sync when connected.
      </p>
    </div>
  )
}

export default OfflineIndicator
