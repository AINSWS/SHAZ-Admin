import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'
import storage from 'redux-persist/lib/storage'

// Import slices
import authSlice from './slices/authSlice'
import uiSlice from './slices/uiSlice'
import usersSlice from './slices/usersSlice'
import fleetSlice from './slices/fleetSlice'
import bookingsSlice from './slices/bookingsSlice'
import complianceSlice from './slices/complianceSlice'
import analyticsSlice from './slices/analyticsSlice'

// Import API services
import { authApi } from './api/authApi'
import { usersApi } from './api/usersApi'
import { fleetApi } from './api/fleetApi'
import { bookingsApi } from './api/bookingsApi'
import { complianceApi } from './api/complianceApi'
import { analyticsApi } from './api/analyticsApi'

// Persist configuration
const persistConfig = {
  key: 'hazwaste-admin',
  storage,
  whitelist: ['auth', 'ui'], // Only persist auth and UI preferences
  blacklist: ['users', 'fleet', 'bookings', 'compliance', 'analytics'] // Don't persist data slices
}

const rootReducer = {
  // API slices
  [authApi.reducerPath]: authApi.reducer,
  [usersApi.reducerPath]: usersApi.reducer,
  [fleetApi.reducerPath]: fleetApi.reducer,
  [bookingsApi.reducerPath]: bookingsApi.reducer,
  [complianceApi.reducerPath]: complianceApi.reducer,
  [analyticsApi.reducerPath]: analyticsApi.reducer,
  
  // Regular slices
  auth: persistReducer(persistConfig, authSlice),
  ui: uiSlice,
  users: usersSlice,
  fleet: fleetSlice,
  bookings: bookingsSlice,
  compliance: complianceSlice,
  analytics: analyticsSlice,
}

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(
      authApi.middleware,
      usersApi.middleware,
      fleetApi.middleware,
      bookingsApi.middleware,
      complianceApi.middleware,
      analyticsApi.middleware
    ),
  devTools: process.env.NODE_ENV !== 'production',
})

export const persistor = persistStore(store)

// Enable RTK Query refetchOnFocus/refetchOnReconnect behaviors
setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
