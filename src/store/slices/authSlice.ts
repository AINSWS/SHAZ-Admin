import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface AdminUser {
  id: string
  name: string
  email: string
  role: 'super_admin' | 'admin' | 'fleet_manager' | 'compliance_officer' | 'sales_executive'
  permissions: string[]
  avatar?: string
  lastLogin: string
  isActive: boolean
}

interface AuthState {
  isAuthenticated: boolean
  user: AdminUser | null
  token: string | null
  refreshToken: string | null
  sessionExpiry: string | null
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  refreshToken: null,
  sessionExpiry: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<{
      user: AdminUser
      token: string
      refreshToken: string
      expiresIn: number
    }>) => {
      state.isAuthenticated = true
      state.user = action.payload.user
      state.token = action.payload.token
      state.refreshToken = action.payload.refreshToken
      state.sessionExpiry = new Date(Date.now() + action.payload.expiresIn * 1000).toISOString()
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.refreshToken = null
      state.sessionExpiry = null
    },
    updateToken: (state, action: PayloadAction<{
      token: string
      refreshToken: string
      expiresIn: number
    }>) => {
      state.token = action.payload.token
      state.refreshToken = action.payload.refreshToken
      state.sessionExpiry = new Date(Date.now() + action.payload.expiresIn * 1000).toISOString()
    },
    updateProfile: (state, action: PayloadAction<Partial<AdminUser>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
      }
    },
  },
})

export const { loginSuccess, logout, updateToken, updateProfile } = authSlice.actions
export default authSlice.reducer
