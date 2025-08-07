import React from 'react'

const LoadingScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary-600 flex flex-col items-center justify-center text-white">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z"/>
            </svg>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center">HazWaste Connect</h1>
        <p className="text-primary-100 text-center mt-1">Ethical Waste Management</p>
      </div>

      {/* Loading Animation */}
      <div className="flex space-x-2 mb-8">
        <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>

      {/* Loading Text */}
      <p className="text-primary-100 text-center">
        Loading your workspace...
      </p>

      {/* Version Info */}
      <div className="absolute bottom-8 text-center">
        <p className="text-primary-200 text-sm">Version 1.0.0</p>
        <p className="text-primary-300 text-xs mt-1">Made in India 🇮🇳</p>
      </div>
    </div>
  )
}

export default LoadingScreen
