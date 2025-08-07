import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface WasteType {
  id: string
  name: string
  category: string
  hazardClass: string
  unNumber: string
  packingGroup: string
}

interface BookingItem {
  wasteType: WasteType
  quantity: number
  unit: 'kg' | 'litres' | 'tonnes'
  description: string
  photos: string[]
}

interface Booking {
  id: string
  generatorId: string
  collectorId?: string
  items: BookingItem[]
  pickupLocation: {
    address: string
    latitude: number
    longitude: number
    contactPerson: string
    contactPhone: string
  }
  scheduledDate: string
  scheduledTime: string
  status: 'draft' | 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled'
  manifestNumber?: string
  vehicleNumber?: string
  driverName?: string
  driverPhone?: string
  createdAt: string
  updatedAt: string
}

interface BookingState {
  currentBooking: Partial<Booking> | null
  bookings: Booking[]
  draftBookings: Partial<Booking>[]
  selectedWasteTypes: WasteType[]
  recentLocations: Array<{
    address: string
    latitude: number
    longitude: number
  }>
  quickQuantities: number[]
}

const initialState: BookingState = {
  currentBooking: null,
  bookings: [],
  draftBookings: [],
  selectedWasteTypes: [],
  recentLocations: [],
  quickQuantities: [1, 5, 10, 25, 50, 100],
}

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    startNewBooking: (state) => {
      state.currentBooking = {
        id: 'draft-' + Date.now(),
        items: [],
        status: 'draft',
        createdAt: new Date().toISOString(),
      }
    },
    updateCurrentBooking: (state, action: PayloadAction<Partial<Booking>>) => {
      if (state.currentBooking) {
        state.currentBooking = { ...state.currentBooking, ...action.payload }
      }
    },
    addBookingItem: (state, action: PayloadAction<BookingItem>) => {
      if (state.currentBooking) {
        if (!state.currentBooking.items) {
          state.currentBooking.items = []
        }
        state.currentBooking.items.push(action.payload)
      }
    },
    removeBookingItem: (state, action: PayloadAction<number>) => {
      if (state.currentBooking?.items) {
        state.currentBooking.items.splice(action.payload, 1)
      }
    },
    saveDraftBooking: (state) => {
      if (state.currentBooking) {
        const existingDraftIndex = state.draftBookings.findIndex(
          draft => draft.id === state.currentBooking?.id
        )
        if (existingDraftIndex >= 0) {
          state.draftBookings[existingDraftIndex] = state.currentBooking
        } else {
          state.draftBookings.push(state.currentBooking)
        }
      }
    },
    loadDraftBooking: (state, action: PayloadAction<string>) => {
      const draft = state.draftBookings.find(d => d.id === action.payload)
      if (draft) {
        state.currentBooking = draft
      }
    },
    clearCurrentBooking: (state) => {
      state.currentBooking = null
    },
    addRecentLocation: (state, action: PayloadAction<{
      address: string
      latitude: number
      longitude: number
    }>) => {
      const exists = state.recentLocations.find(
        loc => loc.latitude === action.payload.latitude && loc.longitude === action.payload.longitude
      )
      if (!exists) {
        state.recentLocations.unshift(action.payload)
        // Keep only last 10 locations
        if (state.recentLocations.length > 10) {
          state.recentLocations = state.recentLocations.slice(0, 10)
        }
      }
    },
    setBookings: (state, action: PayloadAction<Booking[]>) => {
      state.bookings = action.payload
    },
    updateBookingStatus: (state, action: PayloadAction<{ id: string; status: Booking['status'] }>) => {
      const booking = state.bookings.find(b => b.id === action.payload.id)
      if (booking) {
        booking.status = action.payload.status
        booking.updatedAt = new Date().toISOString()
      }
    },
  },
})

export const {
  startNewBooking,
  updateCurrentBooking,
  addBookingItem,
  removeBookingItem,
  saveDraftBooking,
  loadDraftBooking,
  clearCurrentBooking,
  addRecentLocation,
  setBookings,
  updateBookingStatus,
} = bookingSlice.actions

export default bookingSlice.reducer
