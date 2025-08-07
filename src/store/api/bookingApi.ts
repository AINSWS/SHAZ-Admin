import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../store'

interface CreateBookingRequest {
  items: Array<{
    wasteTypeId: string
    quantity: number
    unit: 'kg' | 'litres' | 'tonnes'
    description: string
    photos: string[]
  }>
  pickupLocation: {
    address: string
    latitude: number
    longitude: number
    contactPerson: string
    contactPhone: string
  }
  scheduledDate: string
  scheduledTime: string
  specialInstructions?: string
}

interface Booking {
  id: string
  generatorId: string
  collectorId?: string
  items: Array<{
    wasteType: {
      id: string
      name: string
      category: string
      hazardClass: string
    }
    quantity: number
    unit: string
    description: string
    photos: string[]
  }>
  pickupLocation: {
    address: string
    latitude: number
    longitude: number
    contactPerson: string
    contactPhone: string
  }
  scheduledDate: string
  scheduledTime: string
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled'
  manifestNumber?: string
  vehicleNumber?: string
  driverName?: string
  driverPhone?: string
  estimatedCost?: number
  actualCost?: number
  createdAt: string
  updatedAt: string
}

interface BookingResponse {
  bookings: Booking[]
  total: number
  page: number
  limit: number
}

interface WasteType {
  id: string
  name: string
  category: string
  hazardClass: string
  unNumber: string
  packingGroup: string
  description: string
  handlingInstructions: string
}

export const bookingApi = createApi({
  reducerPath: 'bookingApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/bookings',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token
      if (token) {
        headers.set('authorization', `Bearer ${token}`)
      }
      
      // Add network quality header for mobile optimization
      const connection = (navigator as any).connection
      if (connection) {
        headers.set('x-network-quality', connection.effectiveType)
      }
      
      return headers
    },
  }),
  tagTypes: ['Booking', 'WasteType', 'BookingHistory'],
  endpoints: (builder) => ({
    // Get waste types for selection
    getWasteTypes: builder.query<WasteType[], { search?: string; category?: string }>({
      query: ({ search, category }) => {
        const params = new URLSearchParams()
        if (search) params.append('search', search)
        if (category) params.append('category', category)
        return `waste-types?${params.toString()}`
      },
      providesTags: ['WasteType'],
      // Cache for 1 hour since waste types don't change frequently
      keepUnusedDataFor: 3600,
    }),
    
    // Create new booking with optimistic updates
    createBooking: builder.mutation<Booking, CreateBookingRequest>({
      query: (booking) => ({
        url: '',
        method: 'POST',
        body: booking,
      }),
      // Optimistic update for mobile responsiveness
      async onQueryStarted(booking, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          bookingApi.util.updateQueryData('getBookings', { page: 1, limit: 10 }, (draft) => {
            const optimisticBooking: Booking = {
              id: 'temp-' + Date.now(),
              generatorId: 'current-user',
              items: booking.items.map(item => ({
                wasteType: { id: item.wasteTypeId, name: 'Loading...', category: '', hazardClass: '' },
                quantity: item.quantity,
                unit: item.unit,
                description: item.description,
                photos: item.photos,
              })),
              pickupLocation: booking.pickupLocation,
              scheduledDate: booking.scheduledDate,
              scheduledTime: booking.scheduledTime,
              status: 'pending',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
            draft.bookings.unshift(optimisticBooking)
            draft.total += 1
          })
        )
        
        try {
          await queryFulfilled
        } catch {
          // Rollback on failure
          patchResult.undo()
        }
      },
      invalidatesTags: ['Booking'],
    }),
    
    // Get bookings with mobile pagination
    getBookings: builder.query<BookingResponse, { page?: number; limit?: number; status?: string }>({
      query: ({ page = 1, limit = 10, status }) => {
        const params = new URLSearchParams()
        params.append('page', page.toString())
        params.append('limit', limit.toString())
        if (status) params.append('status', status)
        return `?${params.toString()}`
      },
      providesTags: ['Booking'],
      // Mobile-optimized caching - shorter for real-time updates
      keepUnusedDataFor: 300, // 5 minutes
      // Merge pages for infinite scroll
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName
      },
      merge: (currentCache, newItems, { arg }) => {
        if (arg.page === 1) {
          return newItems
        }
        return {
          ...newItems,
          bookings: [...currentCache.bookings, ...newItems.bookings],
        }
      },
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.page !== previousArg?.page
      },
    }),
    
    // Get single booking details
    getBooking: builder.query<Booking, string>({
      query: (bookingId) => `${bookingId}`,
      providesTags: (result, error, bookingId) => [{ type: 'Booking', id: bookingId }],
    }),
    
    // Upload booking photos with compression
    uploadBookingPhotos: builder.mutation<{ photos: string[] }, { bookingId: string; photos: File[] }>({
      query: ({ bookingId, photos }) => {
        const formData = new FormData()
        photos.forEach((photo, index) => {
          formData.append(`photo_${index}`, photo)
        })
        
        return {
          url: `${bookingId}/photos`,
          method: 'POST',
          body: formData,
        }
      },
      invalidatesTags: (result, error, { bookingId }) => [
        { type: 'Booking', id: bookingId }
      ],
    }),
    
    // Real-time booking tracking
    trackBooking: builder.query<{
      status: string
      currentLocation?: { latitude: number; longitude: number }
      estimatedArrival?: string
      driverLocation?: { latitude: number; longitude: number }
      updates: Array<{
        timestamp: string
        status: string
        message: string
        location?: { latitude: number; longitude: number }
      }>
    }, string>({
      query: (bookingId) => `${bookingId}/track`,
      // Poll every 30 seconds for mobile battery optimization
      pollingInterval: 30000,
      providesTags: (result, error, bookingId) => [{ type: 'Booking', id: bookingId }],
    }),
    
    // Update booking status
    updateBookingStatus: builder.mutation<Booking, { bookingId: string; status: string; notes?: string }>({
      query: ({ bookingId, status, notes }) => ({
        url: `${bookingId}/status`,
        method: 'PUT',
        body: { status, notes },
      }),
      // Optimistic update
      async onQueryStarted({ bookingId, status }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          bookingApi.util.updateQueryData('getBooking', bookingId, (draft) => {
            draft.status = status as any
            draft.updatedAt = new Date().toISOString()
          })
        )
        
        try {
          await queryFulfilled
        } catch {
          patchResult.undo()
        }
      },
      invalidatesTags: (result, error, { bookingId }) => [
        { type: 'Booking', id: bookingId },
        'Booking'
      ],
    }),
    
    // Cancel booking
    cancelBooking: builder.mutation<{ success: boolean }, { bookingId: string; reason: string }>({
      query: ({ bookingId, reason }) => ({
        url: `${bookingId}/cancel`,
        method: 'POST',
        body: { reason },
      }),
      invalidatesTags: (result, error, { bookingId }) => [
        { type: 'Booking', id: bookingId },
        'Booking'
      ],
    }),
    
    // Get booking history for analytics
    getBookingHistory: builder.query<{
      totalBookings: number
      completedBookings: number
      totalWasteCollected: number
      monthlyStats: Array<{
        month: string
        bookings: number
        wasteCollected: number
      }>
    }, { months?: number }>({
      query: ({ months = 6 }) => `history?months=${months}`,
      providesTags: ['BookingHistory'],
      keepUnusedDataFor: 1800, // 30 minutes
    }),
  }),
})

export const {
  useGetWasteTypesQuery,
  useCreateBookingMutation,
  useGetBookingsQuery,
  useGetBookingQuery,
  useUploadBookingPhotosMutation,
  useTrackBookingQuery,
  useUpdateBookingStatusMutation,
  useCancelBookingMutation,
  useGetBookingHistoryQuery,
} = bookingApi
