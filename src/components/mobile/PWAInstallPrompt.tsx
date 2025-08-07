import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store/store'
import { hideInstallPrompt } from '../../store/slices/appSlice'
import { Download, X } from 'lucide-react'

const PWAInstallPrompt: React.FC = () => {
  const dispatch = useDispatch()
  const { installPromptEvent } = useSelector((state: RootState) => state.app)

  const handleInstall = async () => {
    if (installPromptEvent) {
      installPromptEvent.prompt()
      const { outcome } = await installPromptEvent.userChoice
      
      if (outcome === 'accepted') {
        console.log('User accepted the install prompt')
      } else {
        console.log('User dismissed the install prompt')
      }
      
      dispatch(hideInstallPrompt())
    }
  }

  const handleDismiss = () => {
    dispatch(hideInstallPrompt())
  }

  return (
    <div className="pwa-install-prompt animate-slide-up">
      <div className="flex items-start space-x-3">
        <div className="bg-white bg-opacity-20 rounded-lg p-2">
          <Download className="w-6 h-6" />
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-white mb-1">
            Install HazWaste Connect
          </h3>
          <p className="text-sm text-white opacity-90 mb-3">
            Get faster access and work offline. Install our app for the best mobile experience.
          </p>
          
          <div className="flex space-x-2">
            <button
              onClick={handleInstall}
              className="bg-white text-primary-600 px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 mobile-transition"
            >
              Install
            </button>
            <button
              onClick={handleDismiss}
              className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-opacity-30 mobile-transition"
            >
              Later
            </button>
          </div>
        </div>
        
        <button
          onClick={handleDismiss}
          className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-1 mobile-transition"
          aria-label="Close install prompt"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

export default PWAInstallPrompt
