import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface AppState {
  currentView: 'dashboard' | 'booking' | 'fleet' | 'compliance'
  isOnline: boolean
  showInstallPrompt: boolean
  installPromptEvent: any
  networkQuality: 'slow-2g' | '2g' | '3g' | '4g' | 'unknown'
  location: {
    latitude: number | null
    longitude: number | null
    accuracy: number | null
    timestamp: number | null
  }
  notifications: Array<{
    id: string
    type: 'info' | 'success' | 'warning' | 'error'
    title: string
    message: string
    timestamp: number
    read: boolean
  }>
}

const initialState: AppState = {
  currentView: 'dashboard',
  isOnline: true,
  showInstallPrompt: false,
  installPromptEvent: null,
  networkQuality: 'unknown',
  location: {
    latitude: null,
    longitude: null,
    accuracy: null,
    timestamp: null,
  },
  notifications: [],
}

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setCurrentView: (state, action: PayloadAction<AppState['currentView']>) => {
      state.currentView = action.payload
    },
    setOnlineStatus: (state, action: PayloadAction<boolean>) => {
      state.isOnline = action.payload
    },
    setInstallPrompt: (state, action: PayloadAction<any>) => {
      state.showInstallPrompt = true
      state.installPromptEvent = action.payload
    },
    hideInstallPrompt: (state) => {
      state.showInstallPrompt = false
      state.installPromptEvent = null
    },
    setNetworkQuality: (state, action: PayloadAction<AppState['networkQuality']>) => {
      state.networkQuality = action.payload
    },
    updateLocation: (state, action: PayloadAction<{
      latitude: number
      longitude: number
      accuracy: number
    }>) => {
      state.location = {
        ...action.payload,
        timestamp: Date.now(),
      }
    },
    addNotification: (state, action: PayloadAction<Omit<AppState['notifications'][0], 'id' | 'timestamp' | 'read'>>) => {
      const notification = {
        ...action.payload,
        id: Date.now().toString(),
        timestamp: Date.now(),
        read: false,
      }
      state.notifications.unshift(notification)
      // Keep only last 50 notifications
      if (state.notifications.length > 50) {
        state.notifications = state.notifications.slice(0, 50)
      }
    },
    markNotificationRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(n => n.id === action.payload)
      if (notification) {
        notification.read = true
      }
    },
    clearNotifications: (state) => {
      state.notifications = []
    },
  },
})

export const {
  setCurrentView,
  setOnlineStatus,
  setInstallPrompt,
  hideInstallPrompt,
  setNetworkQuality,
  updateLocation,
  addNotification,
  markNotificationRead,
  clearNotifications,
} = appSlice.actions

export default appSlice.reducer
