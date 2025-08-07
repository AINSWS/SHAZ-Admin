import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../store'
import type { AdminUser } from '../slices/authSlice'

interface LoginRequest {
  email: string
  password: string
  rememberMe?: boolean
}

interface AuthResponse {
  user: AdminUser
  token: string
  refreshToken: string
  expiresIn: number
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/admin/auth',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token
      if (token) {
        headers.set('authorization', `Bearer ${token}`)
      }
      return headers
    },
  }),
  tagTypes: ['Auth', 'Profile'],
  endpoints: (builder) => ({
    // Admin login
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: 'login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth'],
    }),
    
    // Refresh token
    refreshToken: builder.mutation<{
      token: string
      refreshToken: string
      expiresIn: number
    }, void>({
      query: () => ({
        url: 'refresh',
        method: 'POST',
      }),
    }),
    
    // Get current admin profile
    getProfile: builder.query<AdminUser, void>({
      query: () => 'profile',
      providesTags: ['Profile'],
    }),
    
    // Update admin profile
    updateProfile: builder.mutation<AdminUser, Partial<AdminUser>>({
      query: (data) => ({
        url: 'profile',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Profile'],
    }),
    
    // Change password
    changePassword: builder.mutation<{ success: boolean }, {
      currentPassword: string
      newPassword: string
    }>({
      query: (data) => ({
        url: 'change-password',
        method: 'POST',
        body: data,
      }),
    }),
    
    // Logout
    logout: builder.mutation<{ success: boolean }, void>({
      query: () => ({
        url: 'logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth', 'Profile'],
    }),
  }),
})

export const {
  useLoginMutation,
  useRefreshTokenMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useLogoutMutation,
} = authApi
